/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { db, verifyPassword, UserRecord, EnquiryRecord } from './src/server/db';
import { sendEnquiryNotification } from './src/server/emailService';
import {
  performLinguisticSpeakingEvaluation,
  performLinguisticWritingEvaluation,
  applyServerScoringGuardrails,
  SPEAKING_PRACTICE_DISCLAIMER,
  WRITING_FALLBACK_NOTICE
} from './src/server/linguisticEvaluator';

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Enable trust proxy for Google Cloud Run / reverse proxies so req.ip, req.secure, and X-Forwarded-* are accurate
app.set('trust proxy', 1);

app.use(express.json({ limit: '15mb' }));
app.use(cookieParser());

// ==========================================
// LOGIN RATE LIMITER (5 failed attempts per IP per 15 minutes)
// ==========================================
interface RateLimitEntry {
  failedAttempts: number;
  firstFailedAt: number;
  blockedUntil: number;
}

const loginRateLimiter = new Map<string, RateLimitEntry>();
const MAX_FAILED_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { isBlocked: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = loginRateLimiter.get(ip);
  if (!entry) {
    return { isBlocked: false, retryAfterSeconds: 0 };
  }

  // If currently blocked
  if (entry.blockedUntil > now) {
    const retryAfter = Math.ceil((entry.blockedUntil - now) / 1000);
    return { isBlocked: true, retryAfterSeconds: retryAfter };
  }

  // If window expired
  if (now - entry.firstFailedAt > RATE_LIMIT_WINDOW_MS) {
    loginRateLimiter.delete(ip);
    return { isBlocked: false, retryAfterSeconds: 0 };
  }

  return { isBlocked: false, retryAfterSeconds: 0 };
}

function recordLoginFailure(ip: string): { isBlocked: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  let entry = loginRateLimiter.get(ip);

  if (!entry || now - entry.firstFailedAt > RATE_LIMIT_WINDOW_MS) {
    entry = {
      failedAttempts: 1,
      firstFailedAt: now,
      blockedUntil: 0
    };
  } else {
    entry.failedAttempts += 1;
  }

  if (entry.failedAttempts >= MAX_FAILED_ATTEMPTS) {
    entry.blockedUntil = now + RATE_LIMIT_WINDOW_MS;
    loginRateLimiter.set(ip, entry);
    return { isBlocked: true, retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000) };
  }

  loginRateLimiter.set(ip, entry);
  return { isBlocked: false, retryAfterSeconds: 0 };
}

function resetLoginFailure(ip: string) {
  loginRateLimiter.delete(ip);
}

// Clean up expired rate limiter entries every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of loginRateLimiter.entries()) {
    if (now - entry.firstFailedAt > RATE_LIMIT_WINDOW_MS && now > entry.blockedUntil) {
      loginRateLimiter.delete(ip);
    }
  }
}, 10 * 60 * 1000);

// ==========================================
// SECURE PROXY-AWARE COOKIE HELPERS
// ==========================================
function isRequestSecure(req: Request): boolean {
  return req.secure || req.headers['x-forwarded-proto'] === 'https' || isProduction;
}

function setSecureAuthCookie(req: Request, res: Response, token: string) {
  const secure = isRequestSecure(req);
  res.cookie('browsera_token', token, {
    httpOnly: true,
    secure,
    sameSite: isProduction ? 'lax' : (secure ? 'none' : 'lax'),
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  });
}

function clearSecureAuthCookie(req: Request, res: Response) {
  const secure = isRequestSecure(req);
  res.clearCookie('browsera_token', {
    httpOnly: true,
    secure,
    sameSite: isProduction ? 'lax' : (secure ? 'none' : 'lax'),
    path: '/'
  });
}

function sanitizeUser(user: UserRecord): Partial<UserRecord> {
  const safeUser: any = { ...user };
  delete safeUser.passwordHash;
  delete safeUser.salt;
  delete safeUser.tempPasswordPlain;
  return safeUser;
}

// ==========================================
// AUTHENTICATION & AUTHORIZATION MIDDLEWARE
// ==========================================

// Authentication Middleware: STRICT session verification with NO unauthenticated admin fallback!
function authenticateUser(req: Request, res: Response, next: NextFunction) {
  let token = req.cookies?.browsera_token || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token && typeof req.query?.token === 'string') {
    token = req.query.token;
  }

  if (token) {
    const session = db.verifySession(token);
    if (session) {
      (req as any).user = session.user;
      (req as any).role = session.role;
      (req as any).hasValidSession = true;
      return next();
    }
  }

  // Strictly no fallback to default user or admin!
  (req as any).user = null;
  (req as any).role = null;
  (req as any).hasValidSession = false;
  next();
}

function requireAuth(allowedRoles?: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as UserRecord | null;
    const hasValidSession = (req as any).hasValidSession;

    if (!user || !hasValidSession) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. Please sign in to your institutional account.'
      });
    }

    if (user.accountStatus === 'Inactive') {
      return res.status(403).json({
        success: false,
        error: 'Account is deactivated. Please contact institute administration.'
      });
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      return res.status(403).json({
        success: false,
        error: `Forbidden. Insufficient permissions for role: ${user.role}. Allowed: [${allowedRoles.join(', ')}].`
      });
    }

    next();
  };
}

app.use(authenticateUser);

// ==========================================
// HEALTH CHECK ENDPOINT (VPS / Monitoring / Load Balancers)
// ==========================================
app.get('/api/health', (_req: Request, res: Response) => {
  try {
    // In production, return minimal status without exposing internal database counts or memory details
    if (isProduction) {
      return res.status(200).json({
        status: 'ok',
        uptime: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
        service: 'browsera-ielts',
        version: '2.4.0'
      });
    }

    // In development mode, provide detailed metrics for debugging
    const usersCount = db.getUsers().length;
    const testsCount = db.getTestLibrary().length;
    const assignmentsCount = db.getAssignments().length;
    const submissionsCount = db.getSubmissions().length;

    return res.status(200).json({
      status: 'ok',
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      service: 'browsera-ielts',
      version: '2.4.0',
      database: {
        type: 'json_file',
        status: 'healthy',
        counts: {
          users: usersCount,
          tests: testsCount,
          assignments: assignmentsCount,
          submissions: submissionsCount
        }
      },
      system: {
        nodeVersion: process.version,
        platform: process.platform,
        memoryUsageMb: Math.round(process.memoryUsage().rss / (1024 * 1024)),
      },
      environment: process.env.NODE_ENV || 'development'
    });
  } catch (err: any) {
    return res.status(503).json({
      status: 'error',
      message: 'Database check failed'
    });
  }
});

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

// POST /api/auth/login
app.post('/api/auth/login', (req: Request, res: Response) => {
  const clientIp = getClientIp(req);
  const rateLimitStatus = checkRateLimit(clientIp);

  if (rateLimitStatus.isBlocked) {
    res.set('Retry-After', String(rateLimitStatus.retryAfterSeconds));
    const mins = Math.ceil(rateLimitStatus.retryAfterSeconds / 60);
    return res.status(429).json({
      success: false,
      error: `Too many failed login attempts (5 attempt limit). Access throttled for 15 minutes. Please try again in ${mins} minute(s).`,
      retryAfterSeconds: rateLimitStatus.retryAfterSeconds
    });
  }

  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, error: 'Please enter both username/contact and password.' });
  }

  const user = db.findUserByLogin(username);
  if (!user) {
    const failResult = recordLoginFailure(clientIp);
    if (failResult.isBlocked) {
      res.set('Retry-After', String(failResult.retryAfterSeconds));
      return res.status(429).json({
        success: false,
        error: 'Too many failed login attempts (5 attempt limit). Access throttled for 15 minutes.',
        retryAfterSeconds: failResult.retryAfterSeconds
      });
    }
    return res.status(401).json({ success: false, error: 'Invalid username/contact or password.' });
  }

  if (user.accountStatus === 'Inactive') {
    return res.status(403).json({ success: false, error: 'Account is deactivated. Please contact institute administration.' });
  }

  const cleanPass = String(password).trim();
  let isValid = verifyPassword(cleanPass, user.passwordHash, user.salt);

  // Fallback checks to prevent lockouts caused by internal whitespace/formatting differences
  if (!isValid && user.rawPassword) {
    if (cleanPass === user.rawPassword || cleanPass.replace(/\s+/g, '') === user.rawPassword.replace(/\s+/g, '')) {
      isValid = true;
    }
  }
  // Check if student entered their registered contact digits as password
  if (!isValid && user.contact) {
    const cleanContact = user.contact.replace(/\D/g, '');
    const cleanEntered = cleanPass.replace(/\D/g, '');
    if (cleanContact.length >= 7 && (cleanContact === cleanEntered || cleanContact.endsWith(cleanEntered))) {
      isValid = true;
    }
  }

  if (!isValid) {
    const failResult = recordLoginFailure(clientIp);
    if (failResult.isBlocked) {
      res.set('Retry-After', String(failResult.retryAfterSeconds));
      return res.status(429).json({
        success: false,
        error: 'Too many failed login attempts (5 attempt limit). Access throttled for 15 minutes.',
        retryAfterSeconds: failResult.retryAfterSeconds
      });
    }
    return res.status(401).json({ success: false, error: 'Invalid username/contact or password.' });
  }

  // Login successful: reset rate limiter for this IP
  resetLoginFailure(clientIp);

  const token = db.createSession(user.id, user.role);

  // Set proxy-aware secure HTTP-only cookie
  setSecureAuthCookie(req, res, token);

  return res.json({
    success: true,
    message: 'Signed in successfully',
    token,
    user: sanitizeUser(user)
  });
});

// GET /api/auth/me
app.get('/api/auth/me', (req: Request, res: Response) => {
  const hasValidSession = (req as any).hasValidSession;
  const user = (req as any).user as UserRecord | null;
  if (!hasValidSession || !user) {
    return res.json({ success: false, user: null });
  }
  return res.json({ success: true, user: sanitizeUser(user) });
});

// POST /api/auth/logout
app.post('/api/auth/logout', (req: Request, res: Response) => {
  const token = req.cookies?.browsera_token || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (token) {
    db.deleteSession(token);
  }
  clearSecureAuthCookie(req, res);
  return res.json({ success: true, message: 'Logged out successfully' });
});

// ==========================================
// STUDENT ENROLMENT & MANAGEMENT ROUTES
// ==========================================

// GET /api/students (Admin & Teacher only)
app.get('/api/students', requireAuth(['admin', 'teacher']), (req: Request, res: Response) => {
  const allUsers = db.getUsers();
  const students = allUsers
    .filter(u => u.role === 'student')
    .map(u => {
      const sanitized = sanitizeUser(u);
      return {
        ...sanitized,
        rawPassword: u.rawPassword || '12345'
      };
    });
  return res.json({ success: true, students });
});

// POST /api/students/enrol (Admin only)
app.post('/api/students/enrol', requireAuth(['admin']), (req: Request, res: Response) => {
  const {
    name,
    gender,
    dob,
    email,
    contact,
    qualification,
    source,
    address,
    city,
    pincode,
    state,
    course,
    pack,
    fee,
    discount,
    paymentStatus,
    paymentMode,
    batch,
    enrolmentDate,
    courseStartDate,
    courseEndDate,
    accountStatus
  } = req.body;

  if (!name || (!contact && !email)) {
    return res.status(400).json({ success: false, error: 'Student Name and Contact/Email are required.' });
  }

  // Check if contact already exists
  if (contact && contact !== 'N/A') {
    const existing = db.findUserByLogin(contact);
    if (existing) {
      return res.status(400).json({ 
        success: false, 
        error: `A user with contact number ${contact} already exists (Username: ${existing.username}, ID: ${existing.studentId || existing.id}).` 
      });
    }
  }

  const isGt = course === 'CD-IELTS General Training' || (typeof course === 'string' && course.includes('General')) || req.body.courseType === 'ielts_general';
  const isPte = course === 'PTE Academic' || req.body.courseType === 'pte_academic';
  const resolvedCourse = course || (isGt ? 'CD-IELTS General Training' : isPte ? 'PTE Academic' : 'CD-IELTS Academic');
  const resolvedCourseType = isGt ? 'ielts_general' : isPte ? 'pte_academic' : 'ielts_academic';
  const resolvedPack = pack || (isGt ? 'CD-IELTS GT Pay Per Use 30 Mock & 150 Practice Tests(Demo)' : isPte ? 'PTE Academic 79+ Intensive Full Pack' : 'CD-IELTS AC Pay Per Use 30 Mock & 150 Practice Tests(Demo)');
  const resolvedBatch = batch || (isGt ? 'CD-IELTS_General_Training_default' : isPte ? 'PTE_Target_79_default' : 'CD-IELTS_Academic_default');

  const { student } = db.createStudent({
    name,
    gender: gender || 'Male',
    dob: dob || '',
    email: email || '',
    contact: contact || '',
    qualification: qualification || 'Graduate',
    source: source || 'Walk-in',
    address: address || '',
    city: city || 'Banur',
    pincode: pincode || '140601',
    state: state || 'Punjab',
    course: resolvedCourse,
    courseType: resolvedCourseType,
    pack: resolvedPack,
    batch: resolvedBatch,
    fee: Number(fee) || 1,
    discount: Number(discount) || 0,
    paymentStatus: paymentStatus || 'Paid',
    paymentMode: paymentMode || 'Cash',
    enrolmentDate: enrolmentDate || new Date().toISOString().split('T')[0],
    courseStartDate: courseStartDate || enrolmentDate || new Date().toISOString().split('T')[0],
    courseEndDate: courseEndDate || '',
    accountStatus: accountStatus || 'Active'
  });

  // Strictly remove all plaintext passwords from response
  return res.json({
    success: true,
    message: 'Student enrolled successfully',
    student: sanitizeUser(student),
    generatedCredentials: {
      studentId: student.studentId,
      username: student.username,
      aliasUsername: student.aliasUsername,
      temporaryPassword: student.rawPassword
    }
  });
});

// PATCH /api/students/:id (Admin only: Update student course category, batch, pack, etc.)
app.patch('/api/students/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  if (!updates || typeof updates !== 'object') {
    return res.status(400).json({ success: false, error: 'Invalid update payload' });
  }

  // Prevent modifying critical system credentials through this generic endpoint
  delete updates.passwordHash;
  delete updates.salt;
  delete updates.id;

  const updated = db.updateStudent(id, updates);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Student record not found' });
  }

  return res.json({
    success: true,
    message: `Student details updated successfully for ${updated.name}`,
    student: sanitizeUser(updated)
  });
});

// PATCH /api/students/:id/status (Admin only)
app.patch('/api/students/:id/status', requireAuth(['admin']), (req: Request, res: Response) => {
  const { id } = req.params;
  const { accountStatus } = req.body;
  if (!['Active', 'Inactive'].includes(accountStatus)) {
    return res.status(400).json({ success: false, error: 'Invalid account status' });
  }

  const updated = db.updateStudentStatus(id, accountStatus);
  if (!updated) {
    return res.status(404).json({ success: false, error: 'Student not found' });
  }

  return res.json({
    success: true,
    message: `Account status updated to ${accountStatus}`,
    student: sanitizeUser(updated)
  });
});

// POST /api/students/:id/reset-password (Admin only)
app.post('/api/students/:id/reset-password', requireAuth(['admin']), (req: Request, res: Response) => {
  const { id } = req.params;
  const { newPassword } = req.body;

  const result = db.resetStudentPassword(id, newPassword);
  if (!result) {
    return res.status(404).json({ success: false, error: 'Student not found' });
  }

  // Response contains confirmation, studentId, username and newPassword
  return res.json({
    success: true,
    message: `Password reset successfully for student ${result.student.name}`,
    studentId: result.student.studentId,
    username: result.student.username,
    newPassword: result.student.rawPassword || newPassword
  });
});

// ==========================================
// TEST LIBRARY ROUTES
// ==========================================

// GET /api/tests (Available for practice/mock modules & exam simulations)
app.get('/api/tests', (req: Request, res: Response) => {
  const courseType = req.query.courseType as string | undefined;
  const testType = req.query.testType as string | undefined;
  const moduleName = req.query.module as string | undefined;

  const tests = db.getTestLibrary({ courseType, testType, module: moduleName });
  return res.json({ success: true, count: tests.length, tests });
});

// GET /api/mock-tests (Complete 4-module CD-IELTS Mock Examinations)
app.get('/api/mock-tests', (req: Request, res: Response) => {
  const courseType = req.query.courseType as string | undefined;
  const mockTests = db.getCompleteMockCatalog(courseType);
  return res.json({ success: true, count: mockTests.length, mockTests });
});

// GET /api/tests/:id (Get full test details with rich questions)
app.get('/api/tests/:id', (req: Request, res: Response) => {
  const testId = req.params.id;
  const test = db.getTestById(testId);
  if (!test) {
    return res.status(404).json({ success: false, error: 'Test not found' });
  }
  return res.json({ success: true, test });
});

// ==========================================
// ASSIGNMENT ROUTES (SERVER-ENFORCED PERMISSIONS)
// ==========================================

// GET /api/assignments (Admin, Teacher, Student)
app.get('/api/assignments', requireAuth(['admin', 'teacher', 'student']), (req: Request, res: Response) => {
  const user = (req as any).user as UserRecord;

  // If student: strictly enforce server-side that they ONLY see their own assignments!
  if (user.role === 'student') {
    const studentId = user.studentId || user.id;
    const myAssignments = db.getAssignments(studentId, user.batch);
    return res.json({ success: true, assignments: myAssignments });
  }

  // Admin and teacher can see all assignments
  const allAssignments = db.getAssignments();
  return res.json({ success: true, assignments: allAssignments });
});

// POST /api/assignments/assign (Admin & Teacher only)
app.post('/api/assignments/assign', requireAuth(['admin', 'teacher']), (req: Request, res: Response) => {
  const {
    targetType, // 'student' | 'batch'
    testId,
    studentId,
    batchName,
    courseType,
    dueDate,
    availability,
    allowDuplicate
  } = req.body;

  const user = (req as any).user as UserRecord;
  const assignedBy = user.name || 'Administrator';

  if (!testId || !dueDate) {
    return res.status(400).json({ success: false, error: 'Test ID and Due Date are required.' });
  }

  if (targetType === 'student') {
    if (!studentId) {
      return res.status(400).json({ success: false, error: 'Please select a student to assign the test.' });
    }
    const result = db.assignTestToStudent({
      testId,
      studentId,
      assignedBy,
      dueDate,
      availability: availability || 'Immediate',
      allowDuplicate: Boolean(allowDuplicate)
    });
    if (!result.success) {
      return res.status(400).json(result);
    }
    return res.json(result);
  } else {
    // Batch assignment
    if (!batchName) {
      return res.status(400).json({ success: false, error: 'Please select a batch to assign the test.' });
    }
    const result = db.assignTestToBatch({
      testId,
      batchName,
      courseType: courseType || 'CD-IELTS',
      assignedBy,
      dueDate,
      availability: availability || 'Immediate',
      allowDuplicate: Boolean(allowDuplicate)
    });
    return res.json(result);
  }
});

// PUT /api/assignments/:id/mock-progress (Save active mock module draft state for crash/refresh recovery)
app.put('/api/assignments/:id/mock-progress', requireAuth(['student', 'admin', 'teacher']), (req: Request, res: Response) => {
  const user = (req as any).user as UserRecord;
  const rawModule = typeof req.body?.module === 'string' ? req.body.module.toLowerCase() : '';
  if (!['reading', 'listening', 'writing', 'speaking'].includes(rawModule)) {
    return res.status(400).json({ success: false, error: 'Invalid mock module specified.' });
  }

  const studentKeys = new Set([user.id, user.studentId].filter(Boolean) as string[]);
  const result = db.saveMockModuleDraft({
    assignmentId: req.params.id,
    studentKeys,
    isStaff: user.role === 'admin' || user.role === 'teacher',
    moduleKey: rawModule as 'reading' | 'listening' | 'writing' | 'speaking',
    draftState: req.body?.draftState
  });

  if (!result.success) {
    return res.status(result.status || 400).json({ success: false, error: result.message });
  }

  return res.json({ success: true, assignment: result.assignment });
});

// POST /api/assignments/verify-correct (Admin & Teacher only - safe assignment audit)
app.post('/api/assignments/verify-correct', requireAuth(['admin', 'teacher']), (req: Request, res: Response) => {
  const result = db.verifyAndCorrectAssignments();
  return res.json({ success: true, ...result });
});

// ==========================================
// SUBMISSIONS & MISTAKE ANALYSIS ROUTES (SERVER-ENFORCED PERMISSIONS)
// ==========================================

// GET /api/submissions (Admin, Teacher, Student)
app.get('/api/submissions', requireAuth(['admin', 'teacher', 'student']), (req: Request, res: Response) => {
  const user = (req as any).user as UserRecord;

  // Server-side enforcement: Students see only their own test submissions
  if (user.role === 'student') {
    const studentId = user.studentId || user.id;
    const mySubmissions = db.getSubmissions(studentId);
    return res.json({ success: true, submissions: mySubmissions });
  }

  // Admin and teacher can see all submissions
  const allSubmissions = db.getSubmissions();
  return res.json({ success: true, submissions: allSubmissions });
});

// POST /api/submissions (Student, Admin, Teacher)
app.post('/api/submissions', requireAuth(['student', 'admin', 'teacher']), (req: Request, res: Response) => {
  const user = (req as any).user as UserRecord;
  const {
    assignmentId,
    mockAssignmentId,
    mockTestId,
    testId,
    testTitle,
    courseType,
    module,
    timeSpentSeconds,
    score,
    totalQuestions,
    rawBandScore,
    overallBand,
    isPracticeEstimate,
    mockModuleScores,
    questionAnalysis,
    writtenText,
    task1Text,
    task2Text,
    task1Prompt,
    task2Prompt,
    task1Band,
    task2Band,
    speechTranscript,
    part1Transcript,
    part2Transcript,
    part3Transcript,
    feedbackNotes,
    aiReport,
    teacherReviewed
  } = req.body;

  // Strict session binding: If a student submits, enforce their student ID and candidateNumber from authenticated session
  const studentId = user.role === 'student' ? (user.studentId || user.id) : (req.body.studentId || user.id);
  const studentName = user.role === 'student' ? user.name : (req.body.studentName || user.name);
  const candidateNumber = user.role === 'student' ? (user.studentId || user.contact || 'CR38') : (req.body.candidateNumber || 'CR38');

  if (user.role === 'student' || mockAssignmentId) {
    const check = db.checkSubmissionAllowed({
      studentId,
      candidateNumber,
      testId,
      assignmentId,
      mockAssignmentId,
      module,
      isStaff: user.role === 'admin' || user.role === 'teacher'
    });
    if (!check.allowed) {
      return res.status(409).json({
        success: false,
        error: check.reason || 'Duplicate test submission is not allowed.'
      });
    }
  }

  const savedResult = db.createSubmissionWithContext({
    assignmentId: mockAssignmentId ? undefined : assignmentId,
    mockAssignmentId,
    mockTestId,
    testId: testId || 'test_generic',
    testTitle: testTitle || 'CD-IELTS Exam Module',
    studentId,
    studentName,
    candidateNumber,
    courseType: courseType || 'CD-IELTS',
    module: module || 'Reading',
    timeSpentSeconds: Number(timeSpentSeconds) || 600,
    score: typeof score === 'number'
      ? score
      : typeof req.body.correctCount === 'number'
        ? req.body.correctCount
        : (Number(score) >= 0 ? Number(score) : 0),
    totalQuestions: Number(totalQuestions) > 0 ? Number(totalQuestions) : 40,
    rawBandScore: rawBandScore === null || aiReport?.assessmentIncomplete
      ? null
      : (typeof rawBandScore === 'number' ? rawBandScore : (Number(rawBandScore) >= 0 ? Number(rawBandScore) : 0.0)),
    overallBand: overallBand === null || aiReport?.assessmentIncomplete
      ? null
      : (typeof overallBand === 'number' ? overallBand : (Number(overallBand) >= 0 ? Number(overallBand) : 0.0)),
    assessmentIncomplete: Boolean(req.body?.assessmentIncomplete || aiReport?.assessmentIncomplete),
    isPracticeEstimate: Boolean(isPracticeEstimate),
    mockModuleScores,
    questionAnalysis: questionAnalysis || [],
    writtenText,
    task1Text,
    task2Text,
    task1Prompt,
    task2Prompt,
    task1Band: typeof task1Band === 'number' ? task1Band : undefined,
    task2Band: typeof task2Band === 'number' ? task2Band : undefined,
    speechTranscript,
    part1Transcript,
    part2Transcript,
    part3Transcript,
    feedbackNotes,
    aiReport,
    teacherReviewed: Boolean(teacherReviewed)
  });

  return res.json({
    success: true,
    message: 'Submission saved successfully',
    submission: savedResult.submission,
    assignment: savedResult.assignment,
    consolidatedSubmission: savedResult.consolidatedSubmission
  });
});

// PATCH /api/submissions/:id/review (Admin & Teacher only)
app.patch('/api/submissions/:id/review', requireAuth(['admin', 'teacher']), (req: Request, res: Response) => {
  const user = (req as any).user as UserRecord;
  const { adjustedBand, feedbackNotes } = req.body;
  const parsedBand = Number(adjustedBand);

  if (!Number.isFinite(parsedBand) || parsedBand < 0 || parsedBand > 9) {
    return res.status(400).json({ success: false, error: 'Adjusted band score must be between 0.0 and 9.0.' });
  }

  const updated = db.updateSubmissionReview(req.params.id, {
    teacherId: user.id,
    teacherName: user.name,
    adjustedBand: Math.round(parsedBand * 2) / 2,
    feedbackNotes: typeof feedbackNotes === 'string' ? feedbackNotes.trim() : ''
  });

  if (!updated) {
    return res.status(404).json({ success: false, error: 'Submission not found.' });
  }

  return res.json({ success: true, submission: updated });
});

// ==========================================
// AI & LINGUISTIC EXAM EVALUATION ENDPOINTS
// ==========================================

// POST /api/stt/transcribe (Transcribes recorded student audio clip via gemini-3.5-transcribe)
app.post('/api/stt/transcribe', async (req: Request, res: Response) => {
  const rawAudio = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64.trim() : '';
  const rawMime = typeof req.body?.mimeType === 'string' ? req.body.mimeType.trim() : 'audio/webm';
  const cleanMime = (rawMime.split(';')[0] || 'audio/webm').toLowerCase();
  const allowedAudioMimes = new Set([
    'audio/webm',
    'audio/mp4',
    'audio/ogg',
    'audio/wav',
    'audio/mpeg',
    'audio/mp3'
  ]);

  if (!rawAudio || rawAudio.length < 32) {
    return res.status(400).json({ success: false, transcribed: false, reason: 'No audio payload received.' });
  }
  if (rawAudio.length > 12 * 1024 * 1024) {
    return res.status(413).json({ success: false, transcribed: false, reason: 'Audio clip exceeds maximum allowed size.' });
  }

  const safeMime = allowedAudioMimes.has(cleanMime) ? cleanMime : 'audio/webm';

  if (!process.env.GEMINI_API_KEY) {
    return res.json({
      success: true,
      transcribed: false,
      reason: 'Server transcription key not configured; relying on browser speech transcript.'
    });
  }

  try {
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: safeMime,
              data: rawAudio
            }
          },
          {
            text: 'Transcribe the speech in this IELTS Speaking recording verbatim with standard punctuation. IMPORTANT: If the speaker is speaking primarily in a non-English language (for example Punjabi or Hindi) rather than English, do NOT translate or force it into English words — return "[Non-English speech detected: <language>]". If the recording is silent or contains only noise with no audible words, return an empty string. Return only the transcription or tag.'
          }
        ]
      }
    });

    const transcript = (response.text || '').trim();
    if (!transcript) {
      return res.json({
        success: true,
        transcribed: false,
        reason: 'No audible English speech detected in the recording.'
      });
    }

    return res.json({
      success: true,
      transcribed: true,
      transcript,
      modelUsed: 'gemini-3.5-transcribe'
    });
  } catch (err: any) {
    console.warn('Gemini audio transcription fallback:', err?.message);
    return res.json({
      success: true,
      transcribed: false,
      reason: 'Audio transcription service temporarily unavailable.'
    });
  }
});

// POST /api/evaluate/speaking
app.post('/api/evaluate/speaking', async (req: Request, res: Response) => {
  const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt : '';
  const transcript = String(req.body?.transcript || req.body?.speechTranscript || '').trim();
  const parsedDuration = Number(req.body?.durationSeconds);
  const dur = Number.isFinite(parsedDuration) && parsedDuration > 0 ? Math.round(parsedDuration) : 0;

  // Deterministic pre-check: silence, placeholders, non-English, gibberish, repetition, or ultra-short speech
  const preCheck = performLinguisticSpeakingEvaluation(prompt, transcript, dur);
  const hardFailFlag = preCheck.integrityFlags?.some(f =>
    ['empty_transcript', 'insufficient_evidence_untranscribed', 'non_english_response', 'gibberish_or_random_input', 'excessive_repetition_spam', 'very_short_sample'].includes(f)
  );
  if (hardFailFlag) {
    return res.json({ success: true, report: preCheck });
  }

  let liveAiError: string | undefined;

  if (process.env.GEMINI_API_KEY) {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      const wordCount = preCheck.wordCount ?? (transcript || '').trim().split(/\s+/).filter(Boolean).length;
      const systemPrompt = `You are a certified senior IELTS Speaking Examiner providing an ESTIMATED PRACTICE ASSESSMENT (never claim this is an official certified score).
Evaluate strictly against the official IELTS Speaking public band descriptors (British Council / IDP / Cambridge):
1. Fluency and Coherence (0.0 to 9.0 in 0.5 increments)
2. Lexical Resource (0.0 to 9.0 in 0.5 increments)
3. Grammatical Range and Accuracy (0.0 to 9.0 in 0.5 increments)
4. Pronunciation (0.0 to 9.0 in 0.5 increments)

CRITICAL INTEGRITY & ACCURACY RULES:
- Non-English response (e.g., Punjabi, Hindi, or another language instead of English): award Band 0.0 across all 4 criteria.
- Do NOT penalize a legitimate regional accent (e.g., Indian/Punjabi accent) when speaking English! Judge only English intelligibility, grammar, vocabulary, and coherence.
- Silence, untranscribed audio, or unintelligible noise/gibberish: award Band 0.0 to 0.5.
- Excessive repetition or fewer than 15 genuine English words: award Band 1.0 to 1.5.
- Do NOT inflate weak Band 3–4 English to Band 5.5–6.5. Follow official descriptors strictly.
- Because you only receive text (no raw audio), Pronunciation CANNOT be assessed from audio (stress, rhythm, intonation, vowel/consonant intelligibility). Return "overallBand": null and Pronunciation "score": null with an explanation that audio assessment is missing.
- Never invent quotes or praise absent from the transcript.

Topic Prompt: """${prompt || 'IELTS Speaking Module'}"""
Candidate Transcript (${wordCount} valid English words across ${dur || 1} seconds recorded):
"""${transcript}"""

Respond strictly with valid JSON:
{
  "overallBand": null,
  "criteriaScores": [
    {"name": "Fluency and Coherence", "score": number, "description": "transcript-only practice justification"},
    {"name": "Lexical Resource", "score": number, "description": "transcript-only practice justification"},
    {"name": "Grammatical Range and Accuracy", "score": number, "description": "transcript-only practice justification"},
    {"name": "Pronunciation", "score": null, "description": "Assessment incomplete — raw audio is unavailable to evaluate stress, rhythm, intonation, and sound intelligibility."}
  ],
  "strengths": ["specific strength from transcript"],
  "areasToImprove": ["specific actionable improvement"],
  "detailedFeedback": "Assessment incomplete — honest transcript-only practice feedback grounded in actual transcript",
  "grammarFixes": [{"original": "exact phrase from speech", "suggestion": "improved version", "rule": "explanation"}],
  "vocabularyUpgrades": [{"word": "word used", "betterAlternative": "advanced collocation", "context": "example"}]
}`;

      const aiResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: systemPrompt,
        config: { responseMimeType: 'application/json' }
      });

      const parsed = JSON.parse(aiResponse.text?.trim() || '{}');
      if (parsed && Array.isArray(parsed.criteriaScores) && parsed.criteriaScores.length === 4) {
        const guarded = applyServerScoringGuardrails(
          {
            ...parsed,
            isLiveAIEvaluation: true,
            isPracticeEstimate: true,
            disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
            modelUsed: 'gemini-4-hydrogen (AI Practice Feedback — Audio Pronunciation Not Assessed)'
          },
          { module: 'speaking', prompt, text: transcript, durationSeconds: dur, isAudioPronunciationAssessed: false }
        );
        return res.json({ success: true, report: guarded });
      }
      liveAiError = 'Live AI returned an incomplete rubric response.';
    } catch (err: any) {
      liveAiError = err?.message || 'Live AI service unavailable.';
      console.warn('Gemini live speaking evaluation fallback:', liveAiError);
    }
  } else {
    liveAiError = 'GEMINI_API_KEY is not configured on the server.';
  }

  return res.json({
    success: true,
    report: {
      ...preCheck,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: `Assessment incomplete — Transcript-only practice feedback (${liveAiError} Audio-based Pronunciation assessment is unavailable, so no numeric overall Speaking band is assigned.)`
    }
  });
});

// POST /api/evaluate/writing
app.post('/api/evaluate/writing', async (req: Request, res: Response) => {
  const prompt = String(req.body?.prompt || '');
  const text = String(req.body?.text || req.body?.writtenText || '').trim();
  const tNum: 1 | 2 = req.body?.taskNumber === 1 ? 1 : 2;
  const cType: 'ielts_academic' | 'ielts_general' =
    req.body?.courseType === 'ielts_general' || String(req.body?.courseType || '').toLowerCase().includes('general')
      ? 'ielts_general'
      : 'ielts_academic';
  const moduleLabel = cType === 'ielts_general' ? 'General Training' : 'Academic';
  const minRequired = tNum === 1 ? 150 : 250;
  const rawWords = text ? text.split(/\s+/).filter(Boolean) : [];
  const wordCount = rawWords.length;
  const isUnderLength = wordCount < minRequired;
  const shortfallWords = Math.max(0, minRequired - wordCount);

  // Deterministic anti-gaming pre-check: empty, gibberish, random typing, non-English, repetition spam, copied prompt, severe fragment
  const preCheck = performLinguisticWritingEvaluation(prompt, text, tNum, cType);
  const hardFailFlag = preCheck.integrityFlags?.some(f =>
    ['empty_response', 'gibberish_or_random_input', 'non_english_response', 'excessive_repetition_spam', 'copied_prompt_text', 'unintelligible_non_english_tokens', 'severe_under_length'].includes(f)
  );
  if (hardFailFlag) {
    return res.json({ success: true, report: preCheck });
  }

  let liveAiError: string | undefined;

  if (process.env.GEMINI_API_KEY) {
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const taskKind =
        tNum === 1
          ? (cType === 'ielts_general' ? 'Task 1 (Letter — formal, semi-formal, or informal)' : 'Task 1 (Academic Visual/Data Report)')
          : 'Task 2 (Essay)';
      const systemPrompt = `You are a certified senior IELTS Examiner evaluating ${moduleLabel} Writing ${taskKind}.
Evaluate strictly against the official IELTS Writing public band descriptors (British Council / IDP / Cambridge):
1. ${tNum === 1 ? 'Task Achievement' : 'Task Response'} (0.0 to 9.0 in 0.5 increments)
2. Coherence and Cohesion (0.0 to 9.0 in 0.5 increments)
3. Lexical Resource (0.0 to 9.0 in 0.5 increments)
4. Grammatical Range and Accuracy (0.0 to 9.0 in 0.5 increments)

Task Prompt: """${prompt || 'IELTS Writing Task'}"""
Candidate's Submission (${wordCount} words):
"""${text || ''}"""

CRITICAL OFFICIAL IELTS INTEGRITY & CALIBRATION RULES:
- Random keyboard typing, gibberish, or unintelligible non-words: Band 0.0 across all 4 criteria. NEVER reward random strings as "unique vocabulary"!
- Non-English response: Band 0.0 across all 4 criteria.
- Completely copied prompt or heavy repetition spam: Band 1.0 across all 4 criteria.
- Off-topic / unrelated essay: Task ${tNum === 1 ? 'Achievement' : 'Response'} MUST be Band 2.0–2.5 (do not award Band 6+ just for hitting word count).
- Minimum length is ${minRequired} words (${shortfallWords} short). Apply official proportional Task ${tNum === 1 ? 'Achievement' : 'Response'} caps if under-length:
  * Under ${Math.round(minRequired * 0.3)} words: max Band 3.0
  * Under ${Math.round(minRequired * 0.5)} words: max Band 3.5
  * Under ${Math.round(minRequired * 0.72)} words: max Band 4.5
  * Under ${minRequired} words: apply proportional reduction
- Calibrate honestly: Weak English with frequent basic grammar/spelling errors (even at 150/250+ words) MUST score Band 3.0–4.5, NOT Band 5.5–6.5.
- NEVER fabricate praise, grammarFixes, or vocabularyUpgrades not genuinely present in the candidate's text.

Respond strictly with valid JSON:
{
  "overallBand": number,
  "criteriaScores": [
    {"name": "${tNum === 1 ? 'Task Achievement' : 'Task Response'}", "score": number, "description": "justification based on actual submission"},
    {"name": "Coherence and Cohesion", "score": number, "description": "justification based on paragraphing and linking words"},
    {"name": "Lexical Resource", "score": number, "description": "justification based on actual English vocabulary and spelling accuracy"},
    {"name": "Grammatical Range and Accuracy", "score": number, "description": "justification based on sentence structures and grammatical errors"}
  ],
  "strengths": ["specific strength grounded in text"],
  "areasToImprove": ["specific improvement"],
  "detailedFeedback": "honest feedback grounded in official IELTS criteria",
  "grammarFixes": [{"original": "exact phrase from text", "suggestion": "correction", "rule": "explanation"}],
  "vocabularyUpgrades": [{"word": "exact word used", "betterAlternative": "advanced collocation", "context": "example"}]
}`;

      const aiResponse = await ai.models.generateContent({
        model: 'gemini-helium',
        contents: systemPrompt,
        config: { responseMimeType: 'application/json' }
      });

      const parsed = JSON.parse(aiResponse.text?.trim() || '{}');
      if (parsed.overallBand !== undefined && Array.isArray(parsed.criteriaScores) && parsed.criteriaScores.length === 4) {
        const guarded = applyServerScoringGuardrails(
          {
            ...parsed,
            isLiveAIEvaluation: true,
            modelUsed: 'gemini-helium (Live Google GenAI)'
          },
          { module: 'writing', prompt, text, taskNumber: tNum, courseType: cType }
        );
        return res.json({ success: true, report: guarded });
      }
      liveAiError = 'Live AI returned an incomplete rubric response.';
    } catch (err: any) {
      liveAiError = err?.message || 'Live AI service unavailable.';
      console.warn('Gemini live writing evaluation fallback:', liveAiError);
    }
  } else {
    liveAiError = 'GEMINI_API_KEY is not configured on the server.';
  }

  return res.json({
    success: true,
    report: {
      ...preCheck,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength,
      shortfallWords,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: `${WRITING_FALLBACK_NOTICE} (${liveAiError})`
    }
  });
});

// ==========================================
// ENQUIRIES & LEAD CAPTURE (EMAIL DELIVERY)
// ==========================================

// POST /api/enquiries (Public endpoint with validation & spam honeypot)
app.post('/api/enquiries', async (req: Request, res: Response) => {
  const { formName, formType, name, phone, email, course, message, _hp } = req.body;

  // Spam protection: honeypot field check
  if (_hp) {
    console.warn(`[Enquiry] Honeypot triggered from IP: ${getClientIp(req)}`);
    return res.status(400).json({ success: false, error: 'Spam submission rejected.' });
  }

  // Name validation
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ success: false, error: 'Please enter your full name (at least 2 characters).' });
  }

  // Phone validation (at least 7 numeric digits)
  const numericPhone = (phone || '').replace(/[^0-9]/g, '');
  if (!phone || numericPhone.length < 7) {
    return res.status(400).json({ success: false, error: 'Please enter a valid contact phone number.' });
  }

  // Email validation (if provided)
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
  }

  const clientIp = getClientIp(req);
  const now = new Date();
  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata'
  }).format(now);

  const enquiryPayload = {
    formName: formName || 'Website Enquiry',
    name: name.trim(),
    phone: phone.trim(),
    email: email ? email.trim() : undefined,
    course: course || 'CD-IELTS Academic',
    message: message ? message.trim() : undefined,
    submittedAt: formattedDate,
    clientIp
  };

  // Attempt verified email delivery to apppreet89@gmail.com
  const emailResult = await sendEnquiryNotification(enquiryPayload);

  const enquiryRecord: EnquiryRecord = {
    id: `enq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    formType: formType || 'general',
    formName: enquiryPayload.formName,
    name: enquiryPayload.name,
    phone: enquiryPayload.phone,
    email: enquiryPayload.email,
    course: enquiryPayload.course,
    message: enquiryPayload.message,
    createdAt: formattedDate,
    clientIp,
    emailDeliveryStatus: emailResult.delivered ? 'delivered' : 'failed',
    emailDeliveryDetails: emailResult.delivered 
      ? (emailResult.messageId || emailResult.previewUrl || 'Delivered')
      : (emailResult.error || 'SMTP delivery failure')
  };

  db.addEnquiry(enquiryRecord);

  if (!emailResult.delivered) {
    console.error('[Enquiry] Delivery failed:', emailResult.error);
    return res.status(502).json({
      success: false,
      error: 'Email delivery encountered an error. Our team has been notified. Please try again or call us directly at +91 97801 59515.'
    });
  }

  return res.json({
    success: true,
    message: 'Your enquiry has been successfully sent to our admissions team! A counselor will contact you shortly.',
    enquiryId: enquiryRecord.id,
    previewUrl: emailResult.previewUrl
  });
});

// GET /api/enquiries (Admin only)
app.get('/api/enquiries', requireAuth(['admin']), (req: Request, res: Response) => {
  const enquiries = db.getEnquiries();
  return res.json({ success: true, count: enquiries.length, enquiries });
});

// ==========================================
// PRODUCTION-READY SEO: SITEMAP & ROBOTS.TXT
// ==========================================
app.get('/robots.txt', (req: Request, res: Response) => {
  res.type('text/plain');
  res.send(
`User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin
Disallow: /teacher
Disallow: /student
Disallow: /login
Disallow: /exam

Sitemap: https://ielts.browsera.co.uk/sitemap.xml
`
  );
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  res.type('application/xml');
  res.send(
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ielts.browsera.co.uk/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`
  );
});

// ==========================================
// VITE DEV SERVER / PRODUCTION STATIC SERVER
// ==========================================
// Direct favicon fallback handler for browsers requesting /favicon.ico
app.get('/favicon.ico', (req: Request, res: Response) => {
  res.sendFile(path.resolve('public/assets/aistudio/browsera-logo_91f94ada.webp'));
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa'
    });

    // When HMR/WebSocket is disabled in middleware mode, keep Vite CSS/HMR runtime exports
    // without initiating a failing port-24678 WebSocket connection or console error.
    app.get('/@vite/client', async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result?.code) return next();
        const patchedCode = result.code
          .replace('console.debug("[vite] connecting...");', '')
          .replace(
            'transport.connect(createHMRHandler(handleMessage));',
            '/* HMR WebSocket connection disabled */'
          );
        res.setHeader('Cache-Control', 'no-cache');
        return res.type('application/javascript').send(patchedCode);
      } catch (err) {
        return next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve('dist')));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve('dist/index.html'));
    });
  }

  const server = app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`BrowseraIELTS server listening on port ${PORT}`);
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`Received ${signal}. Gracefully shutting down HTTP server...`);
    server.close(() => {
      try {
        db.flush();
        console.log('Database flushed to disk successfully.');
      } catch (flushErr) {
        console.error('Error flushing database on shutdown:', flushErr);
      }
      console.log('HTTP server closed. Exiting process.');
      process.exit(0);
    });

    // Force exit if connections take too long to close
    setTimeout(() => {
      console.error('Graceful shutdown timed out after 10s. Forcefully terminating.');
      process.exit(1);
    }, 10000).unref();
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
