/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { ALL_TESTS, findTestById } from '../data/tests/index';
import { COMPLETE_MOCK_SEQUENCE, findCompleteMockById, getCompleteMocksByCourse } from '../data/tests/fullMockCatalog';
import { CompleteIeltsMockTest, MockExamProgress, MockModuleKey, MockModuleScoreSummary, TestItem } from '../types';
import { roundIeltsBand } from '../utils/ieltsScoring';

export interface UserRecord {
  id: string;
  studentId?: string; // e.g. CR38, CR39
  name: string;
  username: string; // e.g. phone number like 7087970906 or admin
  aliasUsername?: string; // e.g. cdi703665 (legacy or secondary ID alias)
  contact: string; // phone number e.g. 8054284657
  email: string;
  role: 'admin' | 'teacher' | 'student';
  passwordHash: string;
  salt: string;
  rawPassword?: string;
  gender?: 'Male' | 'Female' | 'Other';
  dob?: string;
  qualification?: string;
  source?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  course?: 'CD-IELTS' | 'CD-IELTS Academic' | 'CD-IELTS General Training' | 'PTE Academic' | 'CELPIP' | 'Spoken English' | 'Computer Courses' | string;
  courseType?: 'ielts_academic' | 'ielts_general' | 'pte_academic' | 'spoken_english' | 'computer_courses';
  pack?: string;
  batch?: string;
  fee?: number;
  discount?: number;
  paymentStatus?: 'Paid' | 'Partial' | 'Pending';
  paymentMode?: 'Cash' | 'UPI' | 'Card' | 'Net Banking';
  enrolmentDate: string;
  courseStartDate?: string;
  courseEndDate?: string;
  accountStatus: 'Active' | 'Inactive';
  createdAt: string;
}

export type { TestItem };

export interface AssignmentRecord {
  id: string;
  testId: string;
  testTitle: string;
  courseType: string;
  module: string;
  testType: 'practice' | 'mock';
  mockTestNumber?: number;
  mockModules?: {
    reading: string;
    listening: string;
    writing: string;
    speaking: string;
  };
  mockProgress?: MockExamProgress;
  overallBand?: number | null;
  assessmentIncomplete?: boolean;
  targetType: 'student' | 'batch';
  studentId?: string;
  studentName?: string;
  batchName?: string;
  assignedBy: string;
  assignedDate: string;
  dueDate: string;
  availability: 'Immediate' | 'Scheduled';
  allowDuplicate: boolean;
  status: 'pending' | 'completed';
}

export interface SubmissionRecord {
  id: string;
  assignmentId?: string;
  mockAssignmentId?: string;
  mockTestId?: string;
  testId: string;
  testTitle: string;
  studentId: string;
  studentName: string;
  candidateNumber: string;
  courseType: string;
  module: string;
  submittedAt: string;
  timeSpentSeconds: number;
  score?: number;
  totalQuestions?: number;
  rawBandScore?: number | null;
  overallBand?: number | null;
  assessmentIncomplete?: boolean;
  isPracticeEstimate?: boolean;
  mockModuleScores?: Partial<Record<MockModuleKey, MockModuleScoreSummary>>;
  questionAnalysis?: any[];
  writtenText?: string;
  task1Text?: string;
  task2Text?: string;
  task1Prompt?: string;
  task2Prompt?: string;
  task1Band?: number;
  task2Band?: number;
  speechTranscript?: string;
  part1Transcript?: string;
  part2Transcript?: string;
  part3Transcript?: string;
  feedbackNotes?: string;
  aiReport?: any;
  teacherReviewed?: boolean;
  teacherAdjustedBand?: number;
  teacherFeedbackNotes?: string;
  teacherId?: string;
  teacherName?: string;
  reviewedAt?: string;
}

export interface SessionRecord {
  token: string;
  userId: string;
  role: 'admin' | 'teacher' | 'student';
  expiresAt: number;
}

export interface EnquiryRecord {
  id: string;
  formType: 'assessment' | 'student_portal' | 'general';
  formName: string;
  name: string;
  phone: string;
  email?: string;
  course: string;
  message?: string;
  createdAt: string;
  clientIp?: string;
  emailDeliveryStatus: 'delivered' | 'failed' | 'queued_or_simulated';
  emailDeliveryDetails?: string;
}

export interface DatabaseSchema {
  users: UserRecord[];
  test_library: TestItem[];
  assignments: AssignmentRecord[];
  submissions: SubmissionRecord[];
  sessions: SessionRecord[];
  enquiries: EnquiryRecord[];
  nextStudentNumber: number;
}

const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.resolve(process.cwd(), 'data');
const DB_FILE = process.env.DB_FILE ? path.resolve(process.env.DB_FILE) : path.join(DATA_DIR, 'browsera_db.json');

export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { hash, salt: actualSalt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const checkHash = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(checkHash, 'hex'), Buffer.from(hash, 'hex'));
}

// Generate the 250 curated, module-specific tests for CD-IELTS and PTE
function generateTestLibrary(): TestItem[] {
  return ALL_TESTS;
}

export class Database {
  private data: DatabaseSchema;

  constructor() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    this.data = this.load();
  }

  private load(): DatabaseSchema {
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        if (parsed.users && parsed.test_library) {
          // If the test library is not yet upgraded to latest tests with 40 questions and separate Academic/GT banks, update it while preserving all users, assignments, and submissions!
          const needsUpgrade = parsed.test_library.length < ALL_TESTS.length || 
            !parsed.test_library.some((t: any) => t.id === 'pte_listening_academic_1') ||
            !parsed.test_library.some((t: any) => t.id === 'cd_gt_reading_p1') ||
            !parsed.test_library.some((t: any) => t.id === 'cd_gt_writing_p1') ||
            (parsed.test_library.find((t: any) => t.module === 'Reading')?.readingData?.questions?.length ?? 0) < 40;

          if (needsUpgrade) {
            console.log(`Upgrading database test library to full tests (${ALL_TESTS.length} tests)...`);
            parsed.test_library = ALL_TESTS;
            try {
              fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), 'utf-8');
              console.log('Database test library upgraded to full 40-question and GT tests successfully.');
            } catch (err) {
              console.error('Failed to write upgraded database:', err);
            }
          }
          if (!parsed.enquiries) {
            parsed.enquiries = [];
          }
          return parsed;
        }
      } catch (err) {
        console.error('Error reading db file, re-initializing:', err);
      }
    }

    // Initialize Default Seed
    const adminPass = hashPassword('admin123');
    const teacherPass = hashPassword('teacher123');
    const studentPass = hashPassword('12345');

    const initialUsers: UserRecord[] = [
      {
        id: 'user_admin_1',
        name: 'Browsera Administrator',
        username: 'admin',
        contact: '8054284657',
        email: 'director@browsera.com',
        role: 'admin',
        passwordHash: adminPass.hash,
        salt: adminPass.salt,
        city: 'Banur',
        state: 'Punjab',
        enrolmentDate: '2026-10-01',
        accountStatus: 'Active',
        createdAt: '2026-10-01'
      },
      {
        id: 'user_teacher_1',
        name: 'Dr. Vikramaditya Sharma',
        username: 'vikram.trainer',
        contact: '9872111223',
        email: 'vikram.ielts@browsera.com',
        role: 'teacher',
        passwordHash: teacherPass.hash,
        salt: teacherPass.salt,
        course: 'CD-IELTS',
        batch: 'CD-IELTS_Academic_default',
        enrolmentDate: '2026-10-01',
        accountStatus: 'Active',
        createdAt: '2026-10-01'
      },
      {
        id: 'user_student_1',
        studentId: 'CR38',
        name: 'cd ielts two',
        username: 'cdi579663',
        contact: '983180138',
        email: 'cdielts2@student.browsera.com',
        role: 'student',
        passwordHash: studentPass.hash,
        salt: studentPass.salt,
        rawPassword: '12345',
        gender: 'Male',
        dob: '1998-05-14',
        qualification: 'Graduate',
        source: 'Walk-in',
        address: 'Main Road, Near Bus Stand',
        city: 'Banur',
        state: 'Punjab',
        pincode: '140601',
        course: 'CD-IELTS',
        courseType: 'ielts_academic',
        pack: 'CD-IELTS AC Pay Per Use 30 Mock & 150 Practice Tests(Demo)',
        batch: 'CD-IELTS_Academic_default',
        fee: 1,
        discount: 0,
        paymentStatus: 'Paid',
        paymentMode: 'Cash',
        enrolmentDate: '2026-10-28',
        courseStartDate: '2026-10-28',
        courseEndDate: '2026-11-28',
        accountStatus: 'Active',
        createdAt: '2026-10-28'
      },
      {
        id: 'user_student_2',
        studentId: 'CR39',
        name: 'cd ielts three',
        username: 'cdi579664',
        contact: '983180139',
        email: 'cdielts3@student.browsera.com',
        role: 'student',
        passwordHash: studentPass.hash,
        salt: studentPass.salt,
        rawPassword: '12345',
        gender: 'Female',
        dob: '1999-08-22',
        qualification: 'Post Graduate',
        source: 'Social Media',
        address: 'Sector 4, Phase 2',
        city: 'Banur',
        state: 'Punjab',
        pincode: '140601',
        course: 'CD-IELTS',
        courseType: 'ielts_academic',
        pack: 'CD-IELTS AC Pay Per Use 30 Mock & 150 Practice Tests(Demo)',
        batch: 'CD-IELTS_Academic_default',
        fee: 1,
        discount: 0,
        paymentStatus: 'Paid',
        paymentMode: 'UPI',
        enrolmentDate: '2026-10-28',
        courseStartDate: '2026-10-28',
        courseEndDate: '2026-11-28',
        accountStatus: 'Active',
        createdAt: '2026-10-28'
      },
      {
        id: 'user_student_3',
        studentId: 'CR40',
        name: 'Harpreet Kaur Sandhu',
        username: 'pte109281',
        contact: '9815099887',
        email: 'harpreet.pte@student.browsera.com',
        role: 'student',
        passwordHash: studentPass.hash,
        salt: studentPass.salt,
        rawPassword: '12345',
        gender: 'Female',
        dob: '2001-02-19',
        qualification: 'Graduate',
        source: 'Referral',
        address: 'House #84, Ward 5',
        city: 'Mohali',
        state: 'Punjab',
        pincode: '160055',
        course: 'PTE Academic',
        courseType: 'pte_academic',
        pack: 'PTE Academic 79+ Intensive Full Pack',
        batch: 'PTE_Target_79_default',
        fee: 12500,
        discount: 1000,
        paymentStatus: 'Paid',
        paymentMode: 'Net Banking',
        enrolmentDate: '2026-10-27',
        courseStartDate: '2026-10-27',
        courseEndDate: '2026-12-27',
        accountStatus: 'Active',
        createdAt: '2026-10-27'
      }
    ];

    const initialAssignments: AssignmentRecord[] = [
      {
        id: 'asg_1',
        testId: 'cd_practice_1',
        testTitle: 'CD-IELTS Practice 1: Roman Engineering & Aqueducts',
        courseType: 'CD-IELTS',
        module: 'Reading',
        testType: 'practice',
        targetType: 'student',
        studentId: 'CR38',
        studentName: 'cd ielts two',
        batchName: 'CD-IELTS_Academic_default',
        assignedBy: 'Browsera Administrator',
        assignedDate: '2026-10-28',
        dueDate: '2026-10-31',
        availability: 'Immediate',
        allowDuplicate: false,
        status: 'pending'
      },
      {
        id: 'asg_2',
        testId: 'cd_practice_7',
        testTitle: 'CD-IELTS Practice 7: Academic Task 2 Free Public Transit Essay',
        courseType: 'CD-IELTS',
        module: 'Writing',
        testType: 'practice',
        targetType: 'student',
        studentId: 'CR38',
        studentName: 'cd ielts two',
        batchName: 'CD-IELTS_Academic_default',
        assignedBy: 'Dr. Vikramaditya Sharma',
        assignedDate: '2026-10-28',
        dueDate: '2026-11-02',
        availability: 'Immediate',
        allowDuplicate: false,
        status: 'pending'
      },
      {
        id: 'asg_3',
        testId: 'pte_practice_1',
        testTitle: 'PTE Practice 1: Read Aloud - Synthetic Polymers & Nanotech',
        courseType: 'PTE Academic',
        module: 'Speaking',
        testType: 'practice',
        targetType: 'student',
        studentId: 'CR40',
        studentName: 'Harpreet Kaur Sandhu',
        batchName: 'PTE_Target_79_default',
        assignedBy: 'Browsera Administrator',
        assignedDate: '2026-10-28',
        dueDate: '2026-10-30',
        availability: 'Immediate',
        allowDuplicate: false,
        status: 'pending'
      }
    ];

    const initialSubmissions: SubmissionRecord[] = [
      {
        id: 'sub_seed_1',
        assignmentId: 'asg_1',
        testId: 'cd_practice_1',
        testTitle: 'CD-IELTS Practice 1: Roman Engineering & Aqueducts',
        studentId: 'CR39',
        studentName: 'cd ielts three',
        candidateNumber: 'CR39',
        courseType: 'CD-IELTS',
        module: 'Reading',
        submittedAt: '2026-10-28 11:30 AM',
        timeSpentSeconds: 1120,
        score: 6,
        totalQuestions: 8,
        rawBandScore: 7.0,
        overallBand: 7.0,
        questionAnalysis: [
          { questionNumber: 1, userAnswer: 'FALSE', correctAnswer: 'FALSE', isCorrect: true, explanation: 'Tunnels had civilian & military uses.', category: 'True/False' },
          { questionNumber: 2, userAnswer: 'FALSE', correctAnswer: 'FALSE', isCorrect: true, explanation: 'Counter-excavation had high error risk.', category: 'True/False' },
          { questionNumber: 3, userAnswer: 'TRUE', correctAnswer: 'NOT GIVEN', isCorrect: false, explanation: 'Career total aqueducts never stated.', category: 'Not Given Distractor' },
          { questionNumber: 4, userAnswer: 'TRUE', correctAnswer: 'TRUE', isCorrect: true, explanation: 'Shafts allowed simultaneous digging.', category: 'Paraphrase' },
          { questionNumber: 5, userAnswer: 'TRUE', correctAnswer: 'TRUE', isCorrect: true, explanation: 'Smoke posed breathing hazards.', category: 'Inference' },
          { questionNumber: 6, userAnswer: 'fire-setting', correctAnswer: 'fire-setting', isCorrect: true, explanation: 'Thermal shock method.', category: 'Fill Blank' },
          { questionNumber: 7, userAnswer: 'water levels', correctAnswer: 'chorobates', isCorrect: false, explanation: 'Technical term chorobates required.', category: 'Technical Term' },
          { questionNumber: 8, userAnswer: 'B', correctAnswer: 'B', isCorrect: true, explanation: 'Multiple choice correctly identified.', category: 'Multiple Choice' }
        ],
        feedbackNotes: 'Good time management. Pay attention to NOT GIVEN questions.'
      }
    ];

    const initialSchema: DatabaseSchema = {
      users: initialUsers,
      test_library: generateTestLibrary(),
      assignments: initialAssignments,
      submissions: initialSubmissions,
      sessions: [],
      nextStudentNumber: 41,
      enquiries: []
    };

    this.save(initialSchema);
    return initialSchema;
  }

  private save(dataToSave?: DatabaseSchema) {
    const payload = dataToSave || this.data;
    try {
      const tempPath = `${DB_FILE}.tmp.${Date.now()}`;
      fs.writeFileSync(tempPath, JSON.stringify(payload, null, 2), 'utf-8');
      fs.renameSync(tempPath, DB_FILE);
    } catch (e) {
      console.error('Error saving db file:', e);
    }
  }

  public flush(): void {
    this.save();
  }

  // User queries
  public getUsers(): UserRecord[] {
    return this.data.users;
  }

  public findUserByLogin(loginIdentifier: string): UserRecord | undefined {
    if (!loginIdentifier) return undefined;
    const clean = loginIdentifier.trim().toLowerCase();
    const cleanDigits = clean.replace(/\D/g, '');

    return this.data.users.find(u => {
      // 1. Direct username match (case insensitive)
      if (u.username && u.username.toLowerCase() === clean) return true;
      // 2. Direct alias username match (e.g. cdi703665)
      if (u.aliasUsername && u.aliasUsername.toLowerCase() === clean) return true;
      // 3. Student ID match (e.g. CR41, cr41)
      if (u.studentId && u.studentId.toLowerCase() === clean) return true;
      // 4. Email match
      if (u.email && u.email.toLowerCase() === clean) return true;
      // 5. Contact / phone number match:
      if (u.contact) {
        // Direct string match
        if (u.contact.toLowerCase() === clean) return true;
        // Clean digits match (e.g. "70879 70906" vs "7087970906" or "+917087970906")
        const uDigits = u.contact.replace(/\D/g, '');
        if (cleanDigits.length >= 7 && uDigits.length >= 7) {
          if (uDigits === cleanDigits || uDigits.endsWith(cleanDigits) || cleanDigits.endsWith(uDigits)) {
            return true;
          }
        }
      }
      return false;
    });
  }

  public findUserById(id: string): UserRecord | undefined {
    return this.data.users.find(u => u.id === id);
  }

  public findStudentByStudentId(studentId: string): UserRecord | undefined {
    return this.data.users.find(u => u.studentId === studentId);
  }

  public createStudent(studentData: Omit<UserRecord, 'id' | 'role' | 'passwordHash' | 'salt' | 'createdAt' | 'studentId' | 'username'> & { initialPassword?: string }): { student: UserRecord } {
    const nextNum = this.data.nextStudentNumber || 41;
    this.data.nextStudentNumber = nextNum + 1;
    const studentId = `CR${nextNum}`;

    const isGt = studentData.course === 'CD-IELTS General Training' || 
                 studentData.course === 'General Training' || 
                 (studentData as any).courseType === 'ielts_general';
    const isPte = studentData.course === 'PTE Academic' || 
                  (studentData as any).courseType === 'pte_academic';
    const courseType = isGt ? 'ielts_general' : isPte ? 'pte_academic' : 'ielts_academic';
    const course = studentData.course || (isGt ? 'CD-IELTS General Training' : isPte ? 'PTE Academic' : 'CD-IELTS Academic');
    const prefix = isPte ? 'pte' : 'cdi';
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const legacyCode = `${prefix}${randomSuffix}`;

    // Extract clean 10-digit mobile number if available
    const rawContact = studentData.contact && studentData.contact !== 'N/A' ? studentData.contact.trim() : '';
    const cleanDigits = rawContact.replace(/\D/g, '').slice(-10);

    // Primary username should be the phone number (or legacy code if no phone)
    const username = cleanDigits.length >= 7 ? cleanDigits : legacyCode;
    const aliasUsername = legacyCode;

    // Password generation:
    // Course prefix + last 5 digits of mobile (e.g. cdi70906), or custom password entered by admin
    let initialPlainPass: string;
    if (studentData.initialPassword && studentData.initialPassword.trim()) {
      initialPlainPass = studentData.initialPassword.trim();
    } else if (cleanDigits.length >= 5) {
      const lastDigits = cleanDigits.slice(-5);
      initialPlainPass = `${prefix}${lastDigits}`;
    } else {
      initialPlainPass = `${prefix}${nextNum}`;
    }

    const { hash, salt } = hashPassword(initialPlainPass);

    const cleanData = { ...studentData };
    delete (cleanData as any).initialPassword;

    const newStudent: UserRecord = {
      ...cleanData,
      course,
      courseType,
      id: `user_student_${Date.now()}_${randomSuffix}`,
      studentId,
      username,
      aliasUsername,
      role: 'student',
      passwordHash: hash,
      salt,
      rawPassword: initialPlainPass,
      createdAt: new Date().toISOString()
    };

    this.data.users.unshift(newStudent);
    this.save();
    return { student: newStudent };
  }

  public updateStudentStatus(idOrStudentId: string, accountStatus: 'Active' | 'Inactive'): UserRecord | null {
    const student = this.data.users.find(u => u.id === idOrStudentId || u.studentId === idOrStudentId);
    if (!student) return null;
    student.accountStatus = accountStatus;
    this.save();
    return student;
  }

  public resetStudentPassword(idOrStudentId: string, customNewPassword?: string): { student: UserRecord } | null {
    const student = this.data.users.find(u => u.id === idOrStudentId || u.studentId === idOrStudentId);
    if (!student) return null;

    const prefix = student.course === 'PTE Academic' ? 'pte' : 'cdi';
    const cleanDigits = student.contact ? student.contact.replace(/\D/g, '').slice(-10) : '';

    let newPass: string;
    if (customNewPassword && customNewPassword.trim()) {
      newPass = customNewPassword.trim();
    } else if (cleanDigits.length >= 5) {
      newPass = `${prefix}${cleanDigits.slice(-5)}`;
    } else {
      newPass = `${prefix}12345`;
    }

    const { hash, salt } = hashPassword(newPass);
    student.passwordHash = hash;
    student.salt = salt;
    student.rawPassword = newPass;
    delete (student as any).tempPasswordPlain;
    this.save();
    return { student };
  }

  public updateStudent(id: string, updates: Partial<UserRecord>): UserRecord | null {
    const idx = this.data.users.findIndex(u => u.id === id || u.studentId === id);
    if (idx === -1) return null;

    // Automatically synchronize course and courseType
    if (updates.course && !updates.courseType) {
      if (updates.course === 'CD-IELTS General Training' || updates.course.includes('General')) {
        updates.courseType = 'ielts_general';
      } else if (updates.course === 'PTE Academic') {
        updates.courseType = 'pte_academic';
      } else if (updates.course === 'CD-IELTS Academic' || updates.course === 'CD-IELTS') {
        updates.courseType = 'ielts_academic';
      }
    } else if (updates.courseType && !updates.course) {
      if (updates.courseType === 'ielts_general') {
        updates.course = 'CD-IELTS General Training';
      } else if (updates.courseType === 'ielts_academic') {
        updates.course = 'CD-IELTS Academic';
      } else if (updates.courseType === 'pte_academic') {
        updates.course = 'PTE Academic';
      }
    }

    this.data.users[idx] = { ...this.data.users[idx], ...updates };
    this.save();
    return this.data.users[idx];
  }

  // Test Library (always reads directly from up-to-date ALL_TESTS without overwriting stored DB)
  public getTestLibrary(filter?: { courseType?: string; testType?: string; module?: string }): TestItem[] {
    let result = ALL_TESTS;
    if (filter?.courseType) {
      const cType = filter.courseType.toLowerCase();
      result = result.filter(t => {
        const itemCourse = t.courseType.toLowerCase();
        const mod = (t.module || '').toLowerCase();

        // 1. General Training IELTS
        if (cType.includes('general') || cType === 'ielts_general') {
          if (mod === 'reading' || mod === 'writing') {
            return itemCourse.includes('general');
          }
          // Listening and Speaking are shared across Academic and General Training
          return itemCourse.includes('ielts');
        }

        // 2. Academic IELTS
        if (cType.includes('academic') && cType.includes('ielts') || cType === 'ielts_academic') {
          if (mod === 'reading' || mod === 'writing') {
            return !itemCourse.includes('general') && itemCourse.includes('ielts');
          }
          // Listening and Speaking are shared across Academic and General Training
          return itemCourse.includes('ielts');
        }

        // 3. Generic CD-IELTS filter (defaults to Academic CD-IELTS without GT Reading/Writing)
        if (cType === 'cd-ielts') {
          if (mod === 'reading' || mod === 'writing') {
            return !itemCourse.includes('general') && itemCourse.includes('ielts');
          }
          return itemCourse.includes('ielts');
        }

        // 4. PTE tests
        if (cType.includes('pte')) {
          if (cType.includes('ukvi')) return itemCourse.includes('ukvi');
          if (cType.includes('core')) return itemCourse.includes('core');
          return itemCourse.includes('pte');
        }

        return itemCourse === cType;
      });
    }
    if (filter?.testType) {
      result = result.filter(t => t.testType.toLowerCase() === filter.testType?.toLowerCase());
    }
    if (filter?.module) {
      result = result.filter(t => t.module.toLowerCase() === filter.module?.toLowerCase());
    }
    return result;
  }

  public getCompleteMockCatalog(courseType?: string): CompleteIeltsMockTest[] {
    return getCompleteMocksByCourse(courseType);
  }

  public getTestById(testId: string): TestItem | undefined {
    return findTestById(testId) || this.data.test_library.find(t => t.id === testId);
  }

  // Assignments
  public getAssignments(studentId?: string, batchName?: string): AssignmentRecord[] {
    if (!studentId && !batchName) return this.data.assignments;

    const studentUser = studentId
      ? (this.findStudentByStudentId(studentId) || this.findUserById(studentId))
      : undefined;
    const studentKeys = new Set(
      [studentId, studentUser?.id, studentUser?.studentId].filter(Boolean) as string[]
    );
    const isStudentGt = studentUser
      ? (studentUser.courseType === 'ielts_general' ||
         Boolean(studentUser.course && studentUser.course.toLowerCase().includes('general')))
      : false;
    const isStudentAcademic = studentUser
      ? (!isStudentGt && (
          studentUser.courseType === 'ielts_academic' ||
          Boolean(studentUser.course && (studentUser.course.toLowerCase().includes('academic') || studentUser.course === 'CD-IELTS'))
        ))
      : false;

    return this.data.assignments.filter(a => {
      // Individual assignments or per-student batch assignments match ONLY the targeted student
      if (a.studentId) {
        return studentKeys.has(a.studentId);
      }

      // Generic batch-wide assignments (no specific studentId) match ONLY when targetType === 'batch' and batch matches
      if (a.targetType === 'batch' && batchName && (a.batchName === batchName || a.batchName === 'ALL_ACTIVE')) {
        if (studentUser) {
          const isTestGt = (a.courseType || '').toLowerCase().includes('general');
          const mod = (a.module || '').toLowerCase();
          if (mod === 'reading' || mod === 'writing') {
            if (isTestGt && !isStudentGt) return false;
            if (!isTestGt && isStudentGt && (a.courseType || '').toLowerCase().includes('ielts')) return false;
          }
          const isTestPte = (a.courseType || '').toLowerCase().includes('pte');
          const isStudentPte = studentUser.courseType === 'pte_academic' ||
            Boolean(studentUser.course && studentUser.course.toLowerCase().includes('pte'));
          if (isTestPte && !isStudentPte) return false;
          if (!isTestPte && isStudentPte && isStudentAcademic === false && (a.courseType || '').toLowerCase().includes('ielts')) return false;
        }
        return true;
      }

      return false;
    });
  }

  public assignTestToStudent(payload: {
    testId: string;
    studentId: string;
    assignedBy: string;
    dueDate: string;
    availability?: 'Immediate' | 'Scheduled';
    allowDuplicate?: boolean;
  }): { success: boolean; message: string; assignment?: AssignmentRecord } {
    const completeMock = findCompleteMockById(payload.testId);
    const test = completeMock ? undefined : this.getTestById(payload.testId);
    if (!completeMock && !test) return { success: false, message: 'Test not found' };

    const student = this.findStudentByStudentId(payload.studentId) || this.findUserById(payload.studentId);
    if (!student) return { success: false, message: 'Student not found' };

    // Strict Academic vs General Training validation for Reading, Writing, and Complete Mocks
    const isStudentGt = student.courseType === 'ielts_general' || 
      Boolean(student.course && student.course.toLowerCase().includes('general'));
    const isStudentPte = student.courseType === 'pte_academic' ||
      Boolean(student.course && student.course.toLowerCase().includes('pte'));
    const isStudentAcademic = !isStudentGt && !isStudentPte && (
      student.courseType === 'ielts_academic' || 
      Boolean(student.course && (student.course.toLowerCase().includes('academic') || student.course === 'CD-IELTS'))
    );

    if (completeMock) {
      if (isStudentPte) {
        return {
          success: false,
          message: `Cannot assign Complete IELTS Mock "${completeMock.title}" to PTE student ${student.name} (${student.studentId}). Please select a PTE Academic test.`
        };
      }
      const isMockGt = completeMock.courseType === 'CD-IELTS General Training';
      if (isStudentGt && !isMockGt) {
        return {
          success: false,
          message: `Cannot assign Academic Mock "${completeMock.title}" to General Training student ${student.name} (${student.studentId}). Please select a General Training Mock Test.`
        };
      }
      if (isStudentAcademic && isMockGt) {
        return {
          success: false,
          message: `Cannot assign General Training Mock "${completeMock.title}" to Academic student ${student.name} (${student.studentId}). Please select an Academic Mock Test.`
        };
      }

      if (!payload.allowDuplicate) {
        const studentKeys = new Set([student.studentId, student.id].filter(Boolean) as string[]);
        const existing = this.data.assignments.find(a =>
          a.testId === completeMock.id &&
          Boolean(a.studentId && studentKeys.has(a.studentId))
        );
        if (existing) {
          return {
            success: false,
            message: `${completeMock.title} is already assigned to student ${student.name} (${student.studentId}). Enable 'Allow Duplicate' to assign again.`
          };
        }

        const completed = this.data.submissions.find(s =>
          s.testId === completeMock.id &&
          (studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber))
        );
        if (completed) {
          return {
            success: false,
            message: `${completeMock.title} has already been completed by student ${student.name} (${student.studentId}) with Band ${completed.overallBand || completed.rawBandScore || 'score'}. Enable 'Allow Duplicate' to re-assign.`
          };
        }
      }

      const newMockAssignment: AssignmentRecord = {
        id: `asg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        testId: completeMock.id,
        testTitle: completeMock.title,
        courseType: completeMock.courseType,
        module: 'Full Mock',
        testType: 'mock',
        mockTestNumber: completeMock.mockNumber,
        mockModules: { ...completeMock.modules },
        mockProgress: {
          currentModule: 'reading',
          completedModules: [],
          moduleResults: {
            reading: { status: 'pending' },
            listening: { status: 'pending' },
            writing: { status: 'pending' },
            speaking: { status: 'pending' },
          },
        },
        targetType: 'student',
        studentId: student.studentId || student.id,
        studentName: student.name,
        batchName: student.batch || 'Default',
        assignedBy: payload.assignedBy,
        assignedDate: new Date().toISOString().split('T')[0],
        dueDate: payload.dueDate,
        availability: payload.availability || 'Immediate',
        allowDuplicate: Boolean(payload.allowDuplicate),
        status: 'pending'
      };

      this.data.assignments.unshift(newMockAssignment);
      this.save();
      return {
        success: true,
        message: `Complete 4-module mock "${completeMock.title}" assigned successfully to ${student.name}`,
        assignment: newMockAssignment
      };
    }

    if (!test) return { success: false, message: 'Test not found' };

    const isTestGt = test.courseType.toLowerCase().includes('general');
    const isTestPte = test.courseType.toLowerCase().includes('pte');

    if (isStudentPte && !isTestPte) {
      return {
        success: false,
        message: `Cannot assign IELTS test "${test.title}" to PTE student ${student.name} (${student.studentId}). Please select a PTE Academic test.`
      };
    }
    if (!isStudentPte && (isStudentAcademic || isStudentGt) && isTestPte) {
      return {
        success: false,
        message: `Cannot assign PTE test "${test.title}" to IELTS student ${student.name} (${student.studentId}). Please select a CD-IELTS test.`
      };
    }

    if (test.module === 'Reading') {
      if (isStudentGt && !isTestGt) {
        return { 
          success: false, 
          message: `Cannot assign Academic Reading test "${test.title}" to General Training student ${student.name} (${student.studentId}). Please select a General Training Reading test.` 
        };
      }
      if (isStudentAcademic && isTestGt) {
        return { 
          success: false, 
          message: `Cannot assign General Training Reading test "${test.title}" to Academic student ${student.name} (${student.studentId}). Please select an Academic Reading test.` 
        };
      }
    }

    if (test.module === 'Writing') {
      if (isStudentGt && !isTestGt) {
        return { 
          success: false, 
          message: `Cannot assign Academic Writing test "${test.title}" to General Training student ${student.name} (${student.studentId}). Please select a General Training Writing task (Letter/Essay).` 
        };
      }
      if (isStudentAcademic && isTestGt) {
        return { 
          success: false, 
          message: `Cannot assign General Training Writing task "${test.title}" to Academic student ${student.name} (${student.studentId}). Please select an Academic Writing test (Chart/Essay).` 
        };
      }
    }

    // Duplicate check
    if (!payload.allowDuplicate) {
      const studentKeys = new Set([student.studentId, student.id].filter(Boolean) as string[]);
      const existing = this.data.assignments.find(a =>
        a.testId === payload.testId &&
        Boolean(a.studentId && studentKeys.has(a.studentId))
      );
      if (existing) {
        return { 
          success: false, 
          message: `This test is already assigned to student ${student.name} (${student.studentId}). Enable 'Allow Duplicate' to assign again.` 
        };
      }

      const completed = this.data.submissions.find(s =>
        s.testId === payload.testId &&
        (studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber))
      );
      if (completed) {
        return { 
          success: false, 
          message: `This test has already been completed by student ${student.name} (${student.studentId}) with Band ${completed.overallBand || completed.rawBandScore || 'score'}. Enable 'Allow Duplicate' if you wish to re-test.` 
        };
      }
    }

    const newAssignment: AssignmentRecord = {
      id: `asg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      testId: test.id,
      testTitle: test.title,
      courseType: test.courseType,
      module: test.module,
      testType: test.testType,
      targetType: 'student',
      studentId: student.studentId || student.id,
      studentName: student.name,
      batchName: student.batch || 'Default',
      assignedBy: payload.assignedBy,
      assignedDate: new Date().toISOString().split('T')[0],
      dueDate: payload.dueDate,
      availability: payload.availability || 'Immediate',
      allowDuplicate: Boolean(payload.allowDuplicate),
      status: 'pending'
    };

    this.data.assignments.unshift(newAssignment);
    this.save();
    return { success: true, message: 'Test assigned successfully to student', assignment: newAssignment };
  }

  public assignTestToBatch(payload: {
    testId: string;
    batchName: string;
    courseType?: string;
    assignedBy: string;
    dueDate: string;
    availability?: 'Immediate' | 'Scheduled';
    allowDuplicate?: boolean;
  }): { success: boolean; count: number; message: string } {
    const completeMock = findCompleteMockById(payload.testId);
    const test = completeMock ? undefined : this.getTestById(payload.testId);
    if (!completeMock && !test) return { success: false, count: 0, message: 'Test not found' };

    if (completeMock) {
      const isMockGt = completeMock.courseType === 'CD-IELTS General Training';
      const eligibleStudents = this.data.users.filter(u => {
        if (u.role !== 'student' || u.accountStatus !== 'Active') return false;
        if (u.batch !== payload.batchName && payload.batchName !== 'ALL_ACTIVE') return false;

        const isStudentGt = u.courseType === 'ielts_general' || Boolean(u.course && u.course.toLowerCase().includes('general'));
        const isStudentPte = u.courseType === 'pte_academic' || Boolean(u.course && u.course.toLowerCase().includes('pte'));
        if (isStudentPte) return false;
        if (isMockGt && !isStudentGt) return false;
        if (!isMockGt && isStudentGt) return false;
        return true;
      });

      let assignedCount = 0;
      for (const student of eligibleStudents) {
        if (!payload.allowDuplicate) {
          const studentKeys = new Set([student.studentId, student.id].filter(Boolean) as string[]);
          const hasIt = this.data.assignments.some(a =>
            a.testId === completeMock.id && Boolean(a.studentId && studentKeys.has(a.studentId))
          );
          if (hasIt) continue;

          const alreadyCompleted = this.data.submissions.some(s =>
            s.testId === completeMock.id &&
            (studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber))
          );
          if (alreadyCompleted) continue;
        }

        this.data.assignments.unshift({
          id: `asg_${Date.now()}_${Math.floor(Math.random() * 1000)}_${assignedCount}`,
          testId: completeMock.id,
          testTitle: completeMock.title,
          courseType: completeMock.courseType,
          module: 'Full Mock',
          testType: 'mock',
          mockTestNumber: completeMock.mockNumber,
          mockModules: { ...completeMock.modules },
          mockProgress: {
            currentModule: 'reading',
            completedModules: [],
            moduleResults: {
              reading: { status: 'pending' },
              listening: { status: 'pending' },
              writing: { status: 'pending' },
              speaking: { status: 'pending' },
            },
          },
          targetType: 'batch',
          studentId: student.studentId || student.id,
          studentName: student.name,
          batchName: payload.batchName,
          assignedBy: payload.assignedBy,
          assignedDate: new Date().toISOString().split('T')[0],
          dueDate: payload.dueDate,
          availability: payload.availability || 'Immediate',
          allowDuplicate: Boolean(payload.allowDuplicate),
          status: 'pending'
        });
        assignedCount++;
      }

      this.save();
      return {
        success: true,
        count: assignedCount,
        message: `Assigned complete 4-module mock "${completeMock.title}" to ${assignedCount} eligible students in batch ${payload.batchName}`
      };
    }

    if (!test) return { success: false, count: 0, message: 'Test not found' };

    const isTestGt = test.courseType.toLowerCase().includes('general');
    const isTestPte = test.courseType.toLowerCase().includes('pte');

    // Find all active students in batch who match the test course requirements
    const eligibleStudents = this.data.users.filter(u => {
      if (u.role !== 'student' || u.accountStatus !== 'Active') return false;
      if (u.batch !== payload.batchName && payload.batchName !== 'ALL_ACTIVE') return false;

      const isStudentGt = u.courseType === 'ielts_general' || Boolean(u.course && u.course.toLowerCase().includes('general'));
      const isStudentPte = u.courseType === 'pte_academic' || Boolean(u.course && u.course.toLowerCase().includes('pte'));

      // Enforce IELTS vs PTE separation
      if (isTestPte && !isStudentPte) return false;
      if (!isTestPte && isStudentPte) return false;

      // Check course compatibility for Reading and Writing
      if (test.module === 'Reading' || test.module === 'Writing') {
        if (isTestGt && !isStudentGt) return false;
        if (!isTestGt && isStudentGt && test.courseType.includes('IELTS')) return false;
      }
      return true;
    });

    let assignedCount = 0;
    for (const student of eligibleStudents) {
      if (!payload.allowDuplicate) {
        const studentKeys = new Set([student.studentId, student.id].filter(Boolean) as string[]);
        const hasIt = this.data.assignments.some(a =>
          a.testId === test.id && Boolean(a.studentId && studentKeys.has(a.studentId))
        );
        if (hasIt) continue;

        const alreadyCompleted = this.data.submissions.some(s =>
          s.testId === test.id &&
          (studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber))
        );
        if (alreadyCompleted) continue;
      }

      this.data.assignments.unshift({
        id: `asg_${Date.now()}_${Math.floor(Math.random() * 1000)}_${assignedCount}`,
        testId: test.id,
        testTitle: test.title,
        courseType: test.courseType,
        module: test.module,
        testType: test.testType,
        targetType: 'batch',
        studentId: student.studentId || student.id,
        studentName: student.name,
        batchName: payload.batchName,
        assignedBy: payload.assignedBy,
        assignedDate: new Date().toISOString().split('T')[0],
        dueDate: payload.dueDate,
        availability: payload.availability || 'Immediate',
        allowDuplicate: Boolean(payload.allowDuplicate),
        status: 'pending'
      });
      assignedCount++;
    }

    this.save();
    return { 
      success: true, 
      count: assignedCount, 
      message: `Assigned test to ${assignedCount} eligible students in batch ${payload.batchName}` 
    };
  }

  /**
   * Validates existing student assignments and safely corrects any mismatches
   * (e.g. if a GT student was previously assigned an Academic Reading test, or vice-versa)
   */
  public verifyAndCorrectAssignments(): { corrected: number; total: number; details: string[] } {
    let corrected = 0;
    const details: string[] = [];

    for (const a of this.data.assignments) {
      if (!a.studentId) continue;
      const student = this.findStudentByStudentId(a.studentId) || this.findUserById(a.studentId);
      if (!student) continue;

      const isStudentGt = student.courseType === 'ielts_general' || Boolean(student.course && student.course.toLowerCase().includes('general'));
      const isStudentAcademic = !isStudentGt && (student.courseType === 'ielts_academic' || Boolean(student.course && student.course.includes('CD-IELTS')));

      if (a.module === 'Reading') {
        const test = this.getTestById(a.testId);
        const isTestGt = test ? test.courseType.toLowerCase().includes('general') : a.testId.includes('gt');

        if (isStudentGt && !isTestGt) {
          // Remap GT student from Academic reading to GT reading
          const gtTest = this.getTestById('cd_gt_reading_p1');
          if (gtTest) {
            a.testId = gtTest.id;
            a.testTitle = gtTest.title;
            a.courseType = gtTest.courseType;
            corrected++;
            details.push(`Reassigned student ${student.name} (${student.studentId}) from Academic Reading to GT Reading (${gtTest.id})`);
          }
        } else if (isStudentAcademic && isTestGt) {
          // Remap Academic student from GT reading to Academic reading
          const acTest = this.getTestById('cd_practice_1');
          if (acTest) {
            a.testId = acTest.id;
            a.testTitle = acTest.title;
            a.courseType = acTest.courseType;
            corrected++;
            details.push(`Reassigned student ${student.name} (${student.studentId}) from GT Reading to Academic Reading (${acTest.id})`);
          }
        }
      } else if (a.module === 'Writing') {
        const test = this.getTestById(a.testId);
        const isTestGt = test ? test.courseType.toLowerCase().includes('general') : a.testId.includes('gt');

        if (isStudentGt && !isTestGt) {
          const gtTest = this.getTestById('cd_gt_writing_p1');
          if (gtTest) {
            a.testId = gtTest.id;
            a.testTitle = gtTest.title;
            a.courseType = gtTest.courseType;
            corrected++;
            details.push(`Reassigned student ${student.name} (${student.studentId}) from Academic Writing to GT Writing (${gtTest.id})`);
          }
        } else if (isStudentAcademic && isTestGt) {
          const acTest = this.getTestById('cd_practice_7');
          if (acTest) {
            a.testId = acTest.id;
            a.testTitle = acTest.title;
            a.courseType = acTest.courseType;
            corrected++;
            details.push(`Reassigned student ${student.name} (${student.studentId}) from GT Writing to Academic Writing (${acTest.id})`);
          }
        }
      }
    }

    if (corrected > 0) {
      this.save();
    }

    return { corrected, total: this.data.assignments.length, details };
  }

  public saveMockModuleDraft(params: {
    assignmentId: string;
    studentKeys: Set<string>;
    isStaff?: boolean;
    moduleKey: MockModuleKey;
    draftState?: any;
  }): { success: boolean; status?: number; message?: string; assignment?: AssignmentRecord } {
    const asg = this.data.assignments.find(a => a.id === params.assignmentId);
    if (!asg) {
      return { success: false, status: 404, message: 'Mock test assignment not found.' };
    }
    if (!params.isStaff && asg.studentId && !params.studentKeys.has(asg.studentId)) {
      return { success: false, status: 403, message: 'This mock assignment does not belong to your account.' };
    }
    if (!asg.mockModules) {
      return { success: false, status: 400, message: 'This assignment is not a complete 4-module mock test.' };
    }
    if (asg.status === 'completed') {
      return { success: false, status: 409, message: 'This mock test has already been completed.' };
    }

    if (!asg.mockProgress) {
      asg.mockProgress = {
        currentModule: 'reading',
        completedModules: [],
        startedAt: new Date().toISOString(),
        moduleResults: {},
      };
    }
    if (!asg.mockProgress.startedAt) {
      asg.mockProgress.startedAt = new Date().toISOString();
    }

    const existingMod = asg.mockProgress.moduleResults?.[params.moduleKey];
    if (existingMod?.status === 'completed') {
      return { success: false, status: 409, message: `Module ${params.moduleKey} is already submitted.` };
    }

    asg.mockProgress.moduleResults = asg.mockProgress.moduleResults || {};
    asg.mockProgress.moduleResults[params.moduleKey] = {
      ...(existingMod || { status: 'pending' }),
      status: 'pending',
      draftState: params.draftState !== undefined ? params.draftState : existingMod?.draftState,
    };

    this.save();
    return { success: true, assignment: asg };
  }

  // Submissions
  public checkSubmissionAllowed(params: {
    studentId: string;
    candidateNumber?: string;
    testId?: string;
    assignmentId?: string;
    mockAssignmentId?: string;
    module?: string;
    isStaff?: boolean;
  }): { allowed: boolean; reason?: string } {
    const studentUser = this.findStudentByStudentId(params.studentId) || this.findUserById(params.studentId);
    const studentKeys = new Set(
      [params.studentId, params.candidateNumber, studentUser?.id, studentUser?.studentId].filter(Boolean) as string[]
    );

    if (params.mockAssignmentId) {
      const asg = this.data.assignments.find(a => a.id === params.mockAssignmentId);
      if (!asg) {
        return { allowed: false, reason: 'Complete mock assignment record not found.' };
      }
      if (!params.isStaff && asg.studentId && !studentKeys.has(asg.studentId)) {
        return { allowed: false, reason: 'This mock test assignment does not belong to your account.' };
      }
      if (!asg.mockModules) {
        return { allowed: false, reason: 'Target assignment is not configured as a complete 4-module mock test.' };
      }
      if (asg.status === 'completed') {
        return { allowed: false, reason: 'This complete mock exam has already been completed and cannot be submitted again.' };
      }

      const modKey = (params.module || '').toLowerCase() as MockModuleKey;
      if (!COMPLETE_MOCK_SEQUENCE.includes(modKey)) {
        return { allowed: false, reason: `Invalid mock module "${params.module}".` };
      }

      const completedModules = asg.mockProgress?.completedModules || [];
      if (completedModules.includes(modKey) || asg.mockProgress?.moduleResults?.[modKey]?.status === 'completed') {
        return { allowed: false, reason: `The ${modKey} module for this mock exam has already been submitted.` };
      }

      const expectedCurrent = asg.mockProgress?.currentModule || COMPLETE_MOCK_SEQUENCE.find(m => !completedModules.includes(m)) || 'reading';
      if (expectedCurrent !== modKey) {
        return {
          allowed: false,
          reason: `Sequential order enforced: please complete the ${expectedCurrent} module before submitting ${modKey}.`
        };
      }

      return { allowed: true };
    }

    if (params.assignmentId) {
      const asg = this.data.assignments.find(a => a.id === params.assignmentId);
      if (!asg) {
        return { allowed: false, reason: 'Assigned test record not found.' };
      }
      if (!params.isStaff && asg.studentId && !studentKeys.has(asg.studentId)) {
        return { allowed: false, reason: 'This assignment does not belong to your account.' };
      }
      if (asg.status === 'completed') {
        return { allowed: false, reason: 'This assigned test has already been completed and cannot be submitted again.' };
      }
      if (!asg.allowDuplicate && asg.testId) {
        const prior = this.data.submissions.find(s =>
          s.testId === asg.testId &&
          (studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber))
        );
        if (prior) {
          return { allowed: false, reason: 'You have already submitted this test. Duplicate attempts are not allowed unless enabled by an administrator.' };
        }
      }
      return { allowed: true };
    }

    if (!params.isStaff && params.testId && params.testId !== 'test_generic') {
      const prior = this.data.submissions.find(s =>
        s.testId === params.testId &&
        (studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber))
      );
      if (prior) {
        // Allow only if there is an active pending assignment with allowDuplicate explicitly true
        const pendingReattempt = this.data.assignments.find(a =>
          a.testId === params.testId &&
          a.status === 'pending' &&
          a.allowDuplicate === true &&
          (!a.studentId || studentKeys.has(a.studentId))
        );
        if (!pendingReattempt) {
          return { allowed: false, reason: 'This test has already been completed. Duplicate attempts require administrator approval.' };
        }
      }
    }

    return { allowed: true };
  }

  public createSubmissionWithContext(submissionData: Omit<SubmissionRecord, 'id' | 'submittedAt'>): {
    submission: SubmissionRecord;
    assignment?: AssignmentRecord;
    consolidatedSubmission?: SubmissionRecord;
  } {
    const submittedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);
    const newSub: SubmissionRecord = {
      ...submissionData,
      id: `sub_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      submittedAt
    };

    this.data.submissions.unshift(newSub);

    // Handle sequential Complete 4-Module Mock progression
    if (submissionData.mockAssignmentId) {
      const asg = this.data.assignments.find(a => a.id === submissionData.mockAssignmentId);
      if (asg && asg.mockModules) {
        const modKey = (submissionData.module || '').toLowerCase() as MockModuleKey;
        if (!asg.mockProgress) {
          asg.mockProgress = {
            currentModule: 'reading',
            completedModules: [],
            startedAt: submittedAt,
            moduleResults: {},
          };
        }
        if (!asg.mockProgress.startedAt) {
          asg.mockProgress.startedAt = submittedAt;
        }

        const isModIncomplete = Boolean(newSub.assessmentIncomplete || newSub.aiReport?.assessmentIncomplete || newSub.overallBand === null || newSub.rawBandScore === null);
        const modBand: number | null = isModIncomplete
          ? null
          : typeof newSub.overallBand === 'number'
            ? newSub.overallBand
            : typeof newSub.rawBandScore === 'number'
              ? newSub.rawBandScore
              : 0;

        asg.mockProgress.moduleResults = asg.mockProgress.moduleResults || {};
        asg.mockProgress.moduleResults[modKey] = {
          status: 'completed',
          submissionId: newSub.id,
          bandScore: modBand,
          assessmentIncomplete: isModIncomplete || undefined,
          submittedAt: newSub.submittedAt,
        };

        const completedSet = new Set<MockModuleKey>(asg.mockProgress.completedModules || []);
        if (COMPLETE_MOCK_SEQUENCE.includes(modKey)) {
          completedSet.add(modKey);
        }
        asg.mockProgress.completedModules = COMPLETE_MOCK_SEQUENCE.filter(m => completedSet.has(m));

        const nextMod = COMPLETE_MOCK_SEQUENCE.find(m => !completedSet.has(m));
        if (nextMod) {
          asg.mockProgress.currentModule = nextMod;
          asg.status = 'pending';
          this.save();
          return { submission: newSub, assignment: asg };
        }

        // All 4 modules completed — compute consolidated IELTS overall band (withhold numeric overall if any module is incomplete)
        const moduleScores: Partial<Record<MockModuleKey, MockModuleScoreSummary>> = {};
        let totalTimeSeconds = 0;
        const bands: (number | null)[] = [];
        let anyIncomplete = false;

        for (const m of COMPLETE_MOCK_SEQUENCE) {
          const prog = asg.mockProgress.moduleResults[m];
          const modSub = prog?.submissionId
            ? this.data.submissions.find(s => s.id === prog.submissionId)
            : undefined;
          const mIncomplete = Boolean(
            prog?.assessmentIncomplete ||
            modSub?.assessmentIncomplete ||
            modSub?.aiReport?.assessmentIncomplete ||
            prog?.bandScore === null ||
            modSub?.overallBand === null
          );
          if (mIncomplete) anyIncomplete = true;
          const b: number | null = mIncomplete
            ? null
            : typeof prog?.bandScore === 'number'
              ? prog.bandScore
              : typeof modSub?.overallBand === 'number'
                ? modSub.overallBand
                : 0;
          bands.push(b);
          totalTimeSeconds += modSub?.timeSpentSeconds || 0;
          moduleScores[m] = {
            band: b,
            assessmentIncomplete: mIncomplete || undefined,
            submissionId: prog?.submissionId,
            testId: modSub?.testId || asg.mockModules[m],
            testTitle: modSub?.testTitle,
            correctCount: modSub?.score,
            totalQuestions: modSub?.totalQuestions,
            task1Band: modSub?.task1Band,
            task2Band: modSub?.task2Band,
            submittedAt: prog?.submittedAt || modSub?.submittedAt,
            isPracticeEstimate: m === 'writing' || m === 'speaking'
          };
        }

        const numericBands = bands.filter((v): v is number => typeof v === 'number');
        const overallBand: number | null = anyIncomplete || numericBands.length < 4
          ? null
          : roundIeltsBand(numericBands.reduce((acc, v) => acc + v, 0) / 4);
        asg.mockProgress.currentModule = 'completed';
        asg.mockProgress.completedAt = submittedAt;
        asg.mockProgress.overallBand = overallBand;
        asg.overallBand = overallBand;
        asg.assessmentIncomplete = anyIncomplete || undefined;
        asg.status = 'completed';

        const consolidatedSubmission: SubmissionRecord = {
          id: `sub_mock_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          assignmentId: asg.id,
          mockAssignmentId: asg.id,
          mockTestId: asg.testId,
          testId: asg.testId,
          testTitle: asg.testTitle,
          studentId: newSub.studentId,
          studentName: newSub.studentName,
          candidateNumber: newSub.candidateNumber,
          courseType: asg.courseType || newSub.courseType,
          module: 'full_mock',
          submittedAt,
          timeSpentSeconds: totalTimeSeconds || newSub.timeSpentSeconds,
          rawBandScore: overallBand,
          overallBand,
          assessmentIncomplete: anyIncomplete || undefined,
          isPracticeEstimate: true,
          mockModuleScores: moduleScores,
          feedbackNotes: anyIncomplete
            ? 'Assessment incomplete: Overall Mock Band is withheld because one or more module assessments (e.g., audio-based Speaking Pronunciation) are incomplete. Reading, Listening, and Writing scores remain available for review.'
            : 'Complete 4-module sequential CD-IELTS Mock Examination result. Reading and Listening reflect objective scoring; Writing and Speaking reflect automated practice estimates pending faculty review.',
          teacherReviewed: false
        };

        this.data.submissions.unshift(consolidatedSubmission);
        this.save();
        return { submission: newSub, assignment: asg, consolidatedSubmission };
      }
    }

    // Update assignment status if provided, or match pending standalone assignment by student + testId
    if (submissionData.assignmentId) {
      const asg = this.data.assignments.find(a => a.id === submissionData.assignmentId);
      if (asg) asg.status = 'completed';
    } else if (submissionData.testId && submissionData.testId !== 'test_generic') {
      const studentUser = this.findStudentByStudentId(submissionData.studentId) || this.findUserById(submissionData.studentId);
      const studentKeys = new Set(
        [submissionData.studentId, submissionData.candidateNumber, studentUser?.id, studentUser?.studentId].filter(Boolean) as string[]
      );
      const matchingAsg = this.data.assignments.find(a =>
        a.testId === submissionData.testId &&
        a.module !== 'Full Mock' &&
        a.status === 'pending' &&
        Boolean(a.studentId && studentKeys.has(a.studentId))
      );
      if (matchingAsg) {
        matchingAsg.status = 'completed';
      }
    }

    this.save();
    return { submission: newSub };
  }

  public createSubmission(submissionData: Omit<SubmissionRecord, 'id' | 'submittedAt'>): SubmissionRecord {
    return this.createSubmissionWithContext(submissionData).submission;
  }

  public getSubmissions(studentId?: string): SubmissionRecord[] {
    if (!studentId) return this.data.submissions;
    const studentUser = this.findStudentByStudentId(studentId) || this.findUserById(studentId);
    const studentKeys = new Set(
      [studentId, studentUser?.id, studentUser?.studentId].filter(Boolean) as string[]
    );
    return this.data.submissions.filter(s =>
      studentKeys.has(s.studentId) || studentKeys.has(s.candidateNumber)
    );
  }

  public updateSubmissionReview(
    submissionId: string,
    review: {
      teacherId: string;
      teacherName: string;
      adjustedBand: number;
      feedbackNotes: string;
    }
  ): SubmissionRecord | null {
    const sub = this.data.submissions.find(s => s.id === submissionId);
    if (!sub) return null;

    sub.teacherReviewed = true;
    sub.teacherId = review.teacherId;
    sub.teacherName = review.teacherName;
    sub.teacherAdjustedBand = review.adjustedBand;
    sub.overallBand = review.adjustedBand;
    sub.teacherFeedbackNotes = review.feedbackNotes;
    sub.feedbackNotes = review.feedbackNotes;
    sub.reviewedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

    this.save();
    return sub;
  }

  // Sessions
  public createSession(userId: string, role: 'admin' | 'teacher' | 'student'): string {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days
    this.data.sessions = this.data.sessions.filter(s => s.userId !== userId); // Replace old session
    this.data.sessions.push({ token, userId, role, expiresAt });
    this.save();
    return token;
  }

  public verifySession(token: string): { user: UserRecord; role: string } | null {
    const session = this.data.sessions.find(s => s.token === token && s.expiresAt > Date.now());
    if (!session) return null;
    const user = this.findUserById(session.userId);
    if (!user || user.accountStatus === 'Inactive') return null;
    return { user, role: session.role };
  }

  public deleteSession(token: string): void {
    this.data.sessions = this.data.sessions.filter(s => s.token !== token);
    this.save();
  }

  // Enquiries
  public addEnquiry(enquiry: EnquiryRecord): void {
    if (!this.data.enquiries) {
      this.data.enquiries = [];
    }
    this.data.enquiries.unshift(enquiry);
    this.save();
  }

  public getEnquiries(): EnquiryRecord[] {
    return this.data.enquiries || [];
  }
}

export const db = new Database();
