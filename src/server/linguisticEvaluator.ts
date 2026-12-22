/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { calculateOverallBandFromCriteria, calculateWeightedWritingBand, roundIeltsBand } from '../utils/ieltsScoring.js';

export interface EvaluatedCriteria {
  name: string;
  score: number | null;
  description: string;
}

export interface LinguisticReport {
  isLiveAIEvaluation: boolean;
  modelUsed: string;
  evaluatedAt: string;
  overallBand: number | null;
  assessmentIncomplete?: boolean;
  isAudioPronunciationAssessed?: boolean;
  missingCriteria?: string[];
  wordCount?: number;
  minRequiredWords?: number;
  isUnderLength?: boolean;
  shortfallWords?: number;
  criteriaScores: EvaluatedCriteria[];
  strengths: string[];
  areasToImprove: string[];
  detailedFeedback: string;
  grammarFixes: { original: string; suggestion: string; rule: string }[];
  vocabularyUpgrades: { word: string; betterAlternative: string; context: string }[];
  task1Band?: number;
  task2Band?: number;
  task1Report?: LinguisticReport;
  task2Report?: LinguisticReport;
  weightingNote?: string;
  isPracticeEstimate?: boolean;
  disclaimer?: string;
  evaluationSource?: 'live_ai' | 'heuristic_fallback';
  fallbackNotice?: string;
  integrityFlags?: string[];
  acousticNote?: string;
}

export const SPEAKING_PRACTICE_DISCLAIMER =
  'Estimated Practice Feedback: generated from your recorded transcript for study feedback only, not an official IELTS result.';

export const WRITING_FALLBACK_NOTICE =
  'Rule-Based Practice Estimate (Not an Official IELTS Band): Live AI evaluation is unavailable, so this score is a rough heuristic estimate from the local rule-based checker and must not be treated as an official IELTS score. Have a qualified IELTS examiner review this submission.';

export const SPEAKING_MISSING_AUDIO_CRITERION =
  'Pronunciation (audio features: word and sentence stress, rhythm, intonation, and individual sound intelligibility)';

export const SPEAKING_ACOUSTIC_LIMITATION_NOTE =
  'Assessment incomplete: Raw audio pronunciation analysis (word and sentence stress, rhythm, intonation, and vowel/consonant intelligibility) is unavailable in transcript-only mode. No numeric Pronunciation or overall Speaking band is assigned until audio is assessed by a qualified examiner or acoustic model.';

// ============================================================================
// CORE ENGLISH LEXICON & LANGUAGE/INTEGRITY DETECTION
// ============================================================================

const CORE_ENGLISH_WORD_LIST = [
  // Function words, pronouns, determiners, prepositions, auxiliaries, conjunctions
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'then', 'else', 'when', 'where', 'while', 'whereas',
  'although', 'though', 'even', 'because', 'since', 'unless', 'until', 'before', 'after', 'during',
  'through', 'throughout', 'across', 'along', 'around', 'among', 'between', 'beyond', 'within',
  'without', 'against', 'toward', 'towards', 'into', 'onto', 'upon', 'under', 'over', 'above',
  'below', 'beneath', 'beside', 'besides', 'behind', 'near', 'next', 'from', 'to', 'of', 'in',
  'on', 'at', 'by', 'for', 'with', 'about', 'like', 'as', 'than', 'per', 'via', 'up', 'down',
  'out', 'off', 'away', 'back', 'here', 'there', 'everywhere', 'somewhere', 'nowhere', 'anywhere',
  'i', 'me', 'my', 'mine', 'myself', 'you', 'your', 'yours', 'yourself', 'he', 'him', 'his',
  'himself', 'she', 'her', 'hers', 'herself', 'it', 'its', 'itself', 'we', 'us', 'our', 'ours',
  'ourselves', 'they', 'them', 'their', 'theirs', 'themselves', 'who', 'whom', 'whose', 'which',
  'what', 'that', 'this', 'these', 'those', 'both', 'all', 'each', 'every', 'either', 'neither',
  'some', 'any', 'no', 'none', 'many', 'much', 'more', 'most', 'few', 'fewer', 'fewest', 'little',
  'less', 'least', 'several', 'enough', 'other', 'another', 'such', 'own', 'same', 'whole',
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'having',
  'do', 'does', 'did', 'doing', 'done', 'will', 'would', 'shall', 'should', 'can', 'could',
  'may', 'might', 'must', 'ought', 'need', 'needs', 'needed', 'not', 'yes', 'oh', 'well', 'so',
  'very', 'too', 'also', 'just', 'only', 'still', 'already', 'yet', 'always', 'never', 'often',
  'sometimes', 'usually', 'rarely', 'seldom', 'almost', 'nearly', 'quite', 'rather', 'really',
  'truly', 'probably', 'possibly', 'perhaps', 'maybe', 'however', 'therefore', 'thus', 'hence',
  'moreover', 'furthermore', 'nevertheless', 'nonetheless', 'consequently', 'meanwhile', 'instead',
  'otherwise', 'actually', 'basically', 'specifically', 'especially', 'particularly', 'generally',
  'overall', 'broadly', 'notably', 'significantly', 'substantially', 'considerably', 'dramatically',
  'sharply', 'rapidly', 'gradually', 'steadily', 'slightly', 'moderately', 'relatively', 'merely',
  'simply', 'clearly', 'directly', 'strongly', 'widely', 'largely', 'mainly', 'mostly', 'mostly',
  'primarily', 'firstly', 'secondly', 'thirdly', 'finally', 'lastly', 'first', 'second', 'third',
  'last', 'next', 'previous', 'subsequently', 'ultimately', 'eventually', 'currently', 'recently',
  'nowadays', 'today', 'yesterday', 'tomorrow', 'now', 'soon', 'later', 'early', 'late', 'once',
  'twice', 'ever', 'whether', 'nor', 'how', 'why', 'wherever', 'whenever', 'whatever', 'whoever',
  'significant', 'approximate', 'striking', 'substantial', 'moderate', 'slight', 'dramatic',
  'steady', 'rapid', 'sharp', 'gradual', 'considerable', 'marginal', 'bit', 'borrow', 'advance',
  'clever', 'diminish', 'necessity', 'associate', 'eyesight', 'cookery', 'console', 'download',
  'however', 'whenever', 'something', 'anything', 'nothing', 'everything', 'someone', 'anyone',
  'everyone', 'nobody', 'everybody', 'somebody', 'anybody', 'one', 'two', 'three', 'four', 'five',
  'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty',
  'seventy', 'eighty', 'ninety', 'hundred', 'thousand', 'million', 'billion', 'half', 'quarter',
  'third', 'double', 'triple', 'threefold', 'percent', 'percentage', 'proportion', 'ratio', 'rate',
  'number', 'amount', 'total', 'average', 'share', 'figure', 'data', 'statistic', 'level', 'scale',
  // High-frequency verbs
  'accept', 'achieve', 'act', 'add', 'address', 'adopt', 'affect', 'afford', 'agree', 'allow',
  'analyze', 'analyse', 'announce', 'answer', 'appear', 'apply', 'appreciate', 'approach', 'argue',
  'arrange', 'arrive', 'ask', 'assess', 'assist', 'assume', 'attend', 'attract', 'avoid', 'become',
  'begin', 'believe', 'benefit', 'blame', 'book', 'boost', 'break', 'bring', 'build', 'buy', 'call',
  'care', 'carry', 'cause', 'celebrate', 'change', 'check', 'choose', 'claim', 'clean', 'close',
  'collect', 'combine', 'come', 'communicate', 'compare', 'compete', 'complain', 'complete',
  'concentrate', 'concern', 'conclude', 'confirm', 'connect', 'consider', 'consist', 'construct',
  'consume', 'contain', 'continue', 'contribute', 'control', 'convert', 'cook', 'copy', 'cost',
  'count', 'cover', 'create', 'criticize', 'criticise', 'cut', 'damage', 'deal', 'debate', 'decide',
  'decline', 'decrease', 'define', 'deliver', 'demand', 'demonstrate', 'depend', 'describe', 'design',
  'destroy', 'determine', 'develop', 'die', 'differ', 'disagree', 'discover', 'discuss', 'display',
  'distribute', 'divide', 'draw', 'drink', 'drive', 'drop', 'earn', 'eat', 'educate', 'effect',
  'eliminate', 'emerge', 'employ', 'enable', 'encourage', 'end', 'enjoy', 'ensure', 'enter',
  'escalate', 'establish', 'estimate', 'evaluate', 'examine', 'exist', 'expand', 'expect', 'experience',
  'explain', 'explore', 'express', 'extend', 'face', 'fail', 'fall', 'feel', 'fight', 'fill', 'find',
  'finish', 'fix', 'flicker', 'flow', 'fluctuate', 'focus', 'follow', 'force', 'forget', 'form',
  'fund', 'gain', 'generate', 'get', 'give', 'go', 'grow', 'guess', 'handle', 'happen', 'harm', 'hate',
  'hear', 'help', 'hesitate', 'hide', 'highlight', 'hold', 'hope', 'hurt', 'identify', 'ignore',
  'illustrate', 'imagine', 'impact', 'implement', 'imply', 'improve', 'include', 'increase', 'indicate',
  'influence', 'inform', 'inherit', 'insert', 'inspect', 'install', 'integrate', 'intend', 'interact',
  'introduce', 'invest', 'invite', 'involve', 'issue', 'join', 'judge', 'keep', 'kill', 'know', 'lack',
  'last', 'launch', 'lead', 'learn', 'leave', 'lend', 'let', 'lie', 'lift', 'limit', 'link', 'list',
  'listen', 'live', 'locate', 'look', 'lose', 'love', 'lower', 'maintain', 'make', 'manage', 'mark',
  'match', 'matter', 'mean', 'measure', 'meet', 'mention', 'migrate', 'miss', 'mitigate', 'modernize',
  'modernise', 'monitor', 'move', 'notice', 'observe', 'obtain', 'occur', 'offer', 'open', 'operate',
  'oppose', 'order', 'organize', 'organise', 'outpace', 'outweigh', 'overcome', 'own', 'participate',
  'pass', 'pay', 'peak', 'perform', 'permit', 'persuade', 'pick', 'place', 'plan', 'play', 'point',
  'pollute', 'pose', 'post', 'pour', 'practice', 'practise', 'praise', 'predict', 'prefer', 'prepare',
  'present', 'preserve', 'prevent', 'print', 'prioritize', 'prioritise', 'produce', 'promote',
  'propose', 'protect', 'prove', 'provide', 'publish', 'pull', 'purchase', 'pursue', 'push', 'put',
  'raise', 'reach', 'react', 'read', 'realize', 'realise', 'recall', 'receive', 'recognize',
  'recognise', 'recommend', 'record', 'recover', 'recycle', 'reduce', 'refer', 'reflect', 'refuse',
  'regard', 'regulate', 'reject', 'relate', 'release', 'relocate', 'rely', 'remain', 'remember',
  'remind', 'remove', 'rent', 'repair', 'repeat', 'replace', 'reply', 'report', 'represent', 'request',
  'require', 'research', 'reset', 'reside', 'resolve', 'respect', 'respond', 'rest', 'restore',
  'restrict', 'result', 'retain', 'return', 'reveal', 'review', 'ride', 'rise', 'risk', 'run', 'save',
  'say', 'schedule', 'search', 'see', 'seek', 'seem', 'select', 'sell', 'send', 'separate', 'serve',
  'set', 'settle', 'share', 'shift', 'shop', 'show', 'shrink', 'shut', 'sign', 'sit', 'sleep', 'slow',
  'smile', 'solve', 'speak', 'spend', 'spread', 'stand', 'start', 'state', 'stay', 'steal', 'stimulate',
  'stop', 'store', 'strengthen', 'stress', 'study', 'submit', 'subsidize', 'subsidise', 'succeed',
  'suffer', 'suggest', 'suit', 'summarize', 'summarise', 'supply', 'support', 'suppose', 'surge',
  'surpass', 'survive', 'switch', 'take', 'talk', 'target', 'teach', 'tell', 'tend', 'test', 'thank',
  'think', 'threaten', 'throw', 'touch', 'track', 'trade', 'train', 'transfer', 'transform', 'translate',
  'transport', 'travel', 'treat', 'try', 'turn', 'understand', 'undertake', 'update', 'upgrade', 'use',
  'utilize', 'utilise', 'vary', 'view', 'visit', 'wait', 'walk', 'want', 'warm', 'warn', 'waste',
  'watch', 'wear', 'win', 'wish', 'wonder', 'work', 'worry', 'write',
  // Core nouns (general, IELTS Writing T1/T2, GT Letter, Speaking P1/P2/P3)
  'ability', 'access', 'accommodation', 'account', 'accuracy', 'achievement', 'action', 'activity',
  'adult', 'advantage', 'advertisement', 'advice', 'affair', 'age', 'agency', 'agreement',
  'agriculture', 'aid', 'air', 'airline', 'airport', 'alarm', 'alternative', 'amount', 'analysis',
  'animal', 'annual', 'apartment', 'application', 'appointment', 'area', 'argument', 'art', 'article',
  'aspect', 'assessment', 'atmosphere', 'attention', 'attitude', 'audience', 'authority', 'automation',
  'availability', 'aviation', 'award', 'background', 'balance', 'bank', 'bar', 'barrier', 'basis',
  'beach', 'bedroom', 'behavior', 'behaviour', 'belief', 'benefit', 'bicycle', 'bike', 'bill', 'bird',
  'birth', 'block', 'board', 'boat', 'body', 'book', 'border', 'boss', 'bottle', 'bottleneck', 'box',
  'boy', 'branch', 'brand', 'bread', 'breakfast', 'bridge', 'budget', 'building', 'bus', 'business',
  'buyer', 'cafe', 'calendar', 'campaign', 'campus', 'candidate', 'capacity', 'capital', 'car', 'carbon',
  'card', 'career', 'case', 'cash', 'cat', 'category', 'cause', 'center', 'centre', 'century', 'chance',
  'channel', 'chapter', 'character', 'charge', 'charity', 'chart', 'child', 'children', 'choice', 'cinema',
  'citizen', 'city', 'class', 'classroom', 'client', 'climate', 'clinic', 'cloth', 'clothes', 'club',
  'coach', 'coal', 'coast', 'coffee', 'cold', 'colleague', 'college', 'collocation', 'color', 'colour',
  'column', 'commerce', 'communication', 'community', 'commuter', 'company', 'comparison', 'competition',
  'complaint', 'component', 'computer', 'concept', 'condition', 'conference', 'confidence', 'conflict',
  'congestion', 'connection', 'consequence', 'conservation', 'construction', 'consumer', 'consumption',
  'contact', 'context', 'contract', 'contrast', 'contribution', 'convenience', 'conversation', 'corridor',
  'cost', 'council', 'counterpart', 'country', 'countryside', 'couple', 'course', 'court', 'crime',
  'crisis', 'criterion', 'criteria', 'crop', 'crowd', 'culture', 'curriculum', 'customer', 'cycle',
  'cycling', 'damage', 'date', 'daughter', 'day', 'deadline', 'deal', 'death', 'debate', 'debt', 'decade',
  'decision', 'defect', 'degree', 'delay', 'delivery', 'demand', 'democracy', 'density', 'department',
  'departure', 'deposit', 'description', 'desert', 'desk', 'detail', 'development', 'device', 'diagram',
  'diet', 'difference', 'difficulty', 'dinner', 'direction', 'director', 'disadvantage', 'discipline',
  'discount', 'disease', 'dish', 'display', 'distance', 'district', 'diversity', 'doctor', 'document',
  'dog', 'door', 'downtown', 'drama', 'dream', 'dress', 'drink', 'driver', 'drought', 'drug', 'duty',
  'earth', 'economy', 'edge', 'edition', 'education', 'effect', 'efficiency', 'effort', 'elderly',
  'election', 'electricity', 'email', 'emission', 'emotion', 'emphasis', 'employee', 'employer',
  'employment', 'energy', 'engine', 'engineer', 'entertainment', 'entry', 'environment', 'equipment',
  'equity', 'era', 'error', 'essay', 'estate', 'euro', 'evening', 'event', 'evidence', 'exam',
  'examination', 'example', 'exchange', 'exercise', 'exhibition', 'expansion', 'expenditure', 'expense',
  'experience', 'expert', 'export', 'expression', 'extent', 'eye', 'face', 'facility', 'fact', 'factor',
  'factory', 'failure', 'family', 'fan', 'fare', 'farm', 'farmer', 'fashion', 'father', 'fault', 'fear',
  'feature', 'fee', 'feedback', 'feeling', 'festival', 'field', 'film', 'finance', 'finding', 'fire',
  'firm', 'fish', 'fitness', 'flat', 'fleet', 'flight', 'flood', 'floor', 'flow', 'flower', 'food',
  'football', 'force', 'forest', 'form', 'format', 'fossil', 'foundation', 'freedom', 'freight', 'friend',
  'friendship', 'fruit', 'fuel', 'fun', 'function', 'fund', 'funding', 'furniture', 'future', 'gallery',
  'game', 'gap', 'garage', 'garden', 'gas', 'gender', 'generation', 'geography', 'gift', 'girl', 'glass',
  'goal', 'gold', 'goods', 'government', 'grade', 'graduate', 'grain', 'grammar', 'grant', 'graph',
  'grass', 'grid', 'ground', 'group', 'growth', 'guarantee', 'guard', 'guest', 'guidance', 'guide', 'gym',
  'habit', 'hair', 'hall', 'hand', 'happiness', 'harbor', 'harbour', 'harm', 'head', 'health', 'healthcare',
  'heart', 'heat', 'heating', 'height', 'heritage', 'highway', 'hill', 'history', 'hobby', 'holiday',
  'home', 'homework', 'hospital', 'host', 'hotel', 'hour', 'house', 'household', 'housing', 'hub',
  'human', 'humidity', 'humor', 'humour', 'hunger', 'husband', 'hydro', 'hydroelectric', 'hydroelectricity',
  'ice', 'idea', 'identity', 'image', 'immigration', 'impact', 'import', 'importance', 'impression',
  'improvement', 'incentive', 'incident', 'inclusion', 'income', 'independence', 'index', 'indicator',
  'individual', 'industry', 'inequality', 'inflation', 'influence', 'information', 'infrastructure',
  'ingredient', 'initiative', 'injury', 'innovation', 'input', 'insect', 'insight', 'inspection',
  'institution', 'instruction', 'insurance', 'intake', 'interaction', 'interest', 'internet', 'interview',
  'introduction', 'investment', 'investor', 'invitation', 'island', 'item', 'jacket', 'job', 'journey',
  'judge', 'justice', 'key', 'keyboard', 'kid', 'kind', 'kitchen', 'knowledge', 'label', 'labor', 'labour',
  'lake', 'land', 'landscape', 'lane', 'language', 'laptop', 'law', 'lawyer', 'layout', 'leader',
  'leadership', 'leaf', 'league', 'learning', 'leave', 'lecture', 'leisure', 'length', 'lesson', 'letter',
  'library', 'licence', 'license', 'life', 'lifestyle', 'light', 'line', 'link', 'liquid', 'literature',
  'loan', 'location', 'loss', 'lot', 'love', 'luck', 'lunch', 'machine', 'machinery', 'magazine', 'mail',
  'maintenance', 'majority', 'malfunction', 'man', 'management', 'manager', 'manner', 'manufacturer',
  'manufacturing', 'map', 'margin', 'market', 'marketing', 'marriage', 'mass', 'material', 'math',
  'mathematics', 'matter', 'meal', 'meaning', 'means', 'measure', 'meat', 'media', 'medicine', 'meeting',
  'member', 'membership', 'memory', 'men', 'mental', 'menu', 'message', 'metal', 'method', 'methodology',
  'metro', 'middle', 'mile', 'milk', 'mind', 'mineral', 'minimum', 'minister', 'minority', 'minute',
  'mirror', 'mission', 'mistake', 'mobility', 'mode', 'model', 'moment', 'money', 'month', 'mood', 'moon',
  'morning', 'mother', 'motivation', 'motor', 'mountain', 'mouth', 'movement', 'movie', 'municipality',
  'museum', 'music', 'name', 'nation', 'nature', 'need', 'neighbor', 'neighbour', 'neighborhood',
  'neighbourhood', 'network', 'news', 'newspaper', 'night', 'noise', 'north', 'note', 'novel', 'nuclear',
  'nurse', 'nutrition', 'object', 'objective', 'obligation', 'observation', 'occasion', 'occupation',
  'ocean', 'office', 'officer', 'oil', 'opening', 'operation', 'operator', 'opinion', 'opportunity',
  'option', 'order', 'organization', 'organisation', 'origin', 'outcome', 'output', 'overview', 'owner',
  'ownership', 'oxygen', 'package', 'page', 'pain', 'painting', 'pair', 'panel', 'paper', 'paragraph',
  'parent', 'park', 'parking', 'parliament', 'part', 'participant', 'partner', 'party', 'passenger',
  'passion', 'passport', 'past', 'path', 'patient', 'pattern', 'payment', 'peace', 'peak', 'penalty',
  'pension', 'people', 'period', 'permission', 'permit', 'person', 'perspective', 'pet', 'phase', 'phone',
  'photo', 'photograph', 'phrase', 'physics', 'picture', 'pie', 'piece', 'pilot', 'pipe', 'pipeline',
  'place', 'plan', 'plane', 'planet', 'plant', 'plastic', 'platform', 'player', 'pleasure', 'point',
  'police', 'policy', 'poll', 'pollutant', 'pollution', 'pool', 'population', 'port', 'portion', 'position',
  'possibility', 'post', 'poverty', 'power', 'practice', 'prediction', 'preference', 'presence', 'present',
  'pressure', 'price', 'pride', 'primary', 'principle', 'priority', 'prison', 'privacy', 'private',
  'prize', 'problem', 'procedure', 'process', 'product', 'production', 'productivity', 'profession',
  'professional', 'professor', 'profit', 'program', 'programme', 'progress', 'project', 'promise',
  'promotion', 'prompt', 'proof', 'property', 'proposal', 'prosperity', 'protection', 'protest',
  'province', 'provision', 'psychology', 'public', 'publication', 'purpose', 'qualification', 'quality',
  'quantity', 'quarter', 'question', 'queue', 'quotations', 'race', 'radiator', 'radio', 'rail', 'railway',
  'rain', 'rainfall', 'range', 'rank', 'rating', 'reaction', 'reader', 'reading', 'reality', 'reason',
  'receipt', 'reception', 'recipe', 'recognition', 'recommendation', 'recovery', 'recreation', 'recycling',
  'reduction', 'reference', 'reform', 'refund', 'regime', 'region', 'registration', 'regulation',
  'relation', 'relationship', 'relative', 'relief', 'religion', 'rent', 'repair', 'replacement', 'report',
  'reputation', 'request', 'requirement', 'research', 'researcher', 'reservation', 'resident', 'resource',
  'response', 'responsibility', 'rest', 'restaurant', 'restriction', 'result', 'retail', 'retirement',
  'return', 'revenue', 'review', 'revolution', 'reward', 'rice', 'ridership', 'right', 'ring', 'rise',
  'risk', 'river', 'road', 'robot', 'role', 'roof', 'rooftop', 'room', 'root', 'route', 'routine', 'row',
  'rule', 'rural', 'safety', 'salary', 'sale', 'sales', 'salt', 'sample', 'sand', 'satellite',
  'satisfaction', 'saving', 'savings', 'scene', 'scheme', 'scholarship', 'school', 'science', 'scientist',
  'scope', 'score', 'screen', 'sea', 'season', 'seat', 'secondary', 'secret', 'section', 'sector',
  'security', 'selection', 'self', 'semester', 'sense', 'sentence', 'series', 'service', 'session',
  'setting', 'settlement', 'shade', 'shape', 'shelter', 'shift', 'ship', 'shirt', 'shoe', 'shop',
  'shopping', 'shortage', 'show', 'side', 'sight', 'sign', 'signal', 'significance', 'silence', 'silver',
  'similarity', 'site', 'situation', 'size', 'skill', 'skin', 'sky', 'sleep', 'slot', 'smile', 'smoke',
  'snow', 'society', 'software', 'soil', 'solar', 'soldier', 'solution', 'son', 'song', 'sort', 'sound',
  'source', 'south', 'space', 'speaker', 'species', 'speech', 'speed', 'spending', 'sport', 'sports',
  'spring', 'square', 'stability', 'staff', 'stage', 'standard', 'star', 'start', 'state', 'statement',
  'station', 'status', 'steam', 'steel', 'step', 'stock', 'stone', 'storage', 'store', 'storm', 'story',
  'strain', 'strategy', 'stream', 'street', 'strength', 'stress', 'structure', 'student', 'studio',
  'study', 'style', 'subject', 'subsidy', 'suburb', 'success', 'sugar', 'suggestion', 'suit', 'sum',
  'summary', 'summer', 'sun', 'supermarket', 'supplier', 'supply', 'support', 'surface', 'survey',
  'sustainability', 'switch', 'symbol', 'symptom', 'system', 'table', 'tablet', 'talent', 'tank', 'tape',
  'task', 'taste', 'tax', 'taxi', 'tea', 'teacher', 'teaching', 'team', 'teamwork', 'technique',
  'technology', 'teenager', 'telephone', 'television', 'temperature', 'tenant', 'term', 'territory',
  'test', 'text', 'theatre', 'theater', 'theme', 'theory', 'therapy', 'thermostat', 'thesis', 'thing',
  'thought', 'threat', 'ticket', 'time', 'timetable', 'tip', 'title', 'tolerance', 'tone', 'ton', 'tonne',
  'tool', 'tooth', 'top', 'topic', 'tour', 'tourism', 'tourist', 'town', 'track', 'trade', 'tradition',
  'traffic', 'trail', 'train', 'training', 'tram', 'transaction', 'transfer', 'transit', 'transition',
  'translation', 'transmission', 'transport', 'transportation', 'trash', 'travel', 'traveler', 'traveller',
  'treatment', 'tree', 'trend', 'trial', 'trip', 'trouble', 'truck', 'trust', 'truth', 'tuition', 'tunnel',
  'turbine', 'type', 'unemployment', 'union', 'unit', 'university', 'upgrade', 'urbanization',
  'urbanisation', 'usage', 'user', 'utility', 'vacation', 'valley', 'value', 'valve', 'variety', 'vegetable',
  'vehicle', 'venue', 'version', 'video', 'village', 'violence', 'visit', 'visitor', 'voice', 'volume',
  'volunteer', 'vote', 'wage', 'wall', 'war', 'warehouse', 'warming', 'waste', 'water', 'wave', 'way',
  'wealth', 'weapon', 'weather', 'web', 'website', 'wedding', 'week', 'weekday', 'weekend', 'weight',
  'welfare', 'west', 'wheel', 'wifi', 'wildlife', 'wind', 'window', 'winter', 'woman', 'women', 'wood',
  'word', 'work', 'worker', 'workforce', 'workplace', 'workshop', 'world', 'writing', 'year', 'youth',
  'zero', 'zone', 'zoo',
  // Common adjectives & adverbs
  'able', 'absent', 'absolute', 'academic', 'acceptable', 'accessible', 'accurate', 'active', 'actual',
  'additional', 'adequate', 'administrative', 'adult', 'advanced', 'adverse', 'affordable', 'afraid',
  'agricultural', 'alive', 'alone', 'alternative', 'amazing', 'ancient', 'angry', 'annual', 'anxious',
  'apparent', 'appropriate', 'artificial', 'artistic', 'available', 'average', 'aware', 'awful', 'bad',
  'balanced', 'basic', 'beautiful', 'beneficial', 'best', 'better', 'big', 'bilingual', 'biological',
  'black', 'blue', 'boring', 'bright', 'brilliant', 'broad', 'broken', 'busy', 'calm', 'capable',
  'careful', 'casual', 'central', 'certain', 'certified', 'cheap', 'chemical', 'chronic', 'civic',
  'civil', 'classic', 'clean', 'clear', 'climatic', 'close', 'coastal', 'cold', 'collective', 'colorful',
  'colourful', 'comfortable', 'commercial', 'common', 'comparable', 'comparative', 'competitive',
  'complex', 'comprehensive', 'compulsory', 'concerned', 'concrete', 'confident', 'confused', 'connected',
  'conscious', 'considerable', 'consistent', 'constant', 'constructive', 'contactless', 'contemporary',
  'content', 'continuous', 'conventional', 'cool', 'corporate', 'correct', 'costly', 'creative',
  'critical', 'crowded', 'crucial', 'cultural', 'curious', 'current', 'custom', 'cute', 'daily',
  'dangerous', 'dark', 'dead', 'dear', 'decent', 'deep', 'definite', 'deliberate', 'delicious', 'dense',
  'dependent', 'detailed', 'different', 'difficult', 'digital', 'direct', 'dirty', 'disappointed',
  'distinct', 'diverse', 'diversified', 'domestic', 'double', 'dramatic', 'dry', 'due', 'dynamic', 'eager',
  'early', 'east', 'eastern', 'easy', 'ecological', 'economic', 'economical', 'educated', 'educational',
  'effective', 'efficient', 'elderly', 'electric', 'electrical', 'electronic', 'eligible', 'emotional',
  'empty', 'endless', 'energetic', 'enormous', 'entire', 'environmental', 'equal', 'essential', 'ethical',
  'exact', 'excellent', 'excessive', 'exciting', 'existing', 'exotic', 'expensive', 'experienced',
  'extensive', 'external', 'extra', 'extreme', 'fair', 'faithful', 'false', 'familiar', 'famous', 'far',
  'fast', 'fat', 'fatal', 'favorite', 'favourite', 'feasible', 'federal', 'female', 'final', 'financial',
  'fine', 'firm', 'fiscal', 'fit', 'fixed', 'flat', 'flexible', 'fluid', 'foreign', 'formal', 'former',
  'fortunate', 'free', 'frequent', 'fresh', 'friendly', 'front', 'full', 'fun', 'functional',
  'fundamental', 'funny', 'future', 'general', 'generous', 'gentle', 'genuine', 'geographic',
  'geographical', 'giant', 'glad', 'global', 'golden', 'good', 'gorgeous', 'gradual', 'grand', 'grateful',
  'great', 'green', 'gross', 'guilty', 'happy', 'hard', 'harmful', 'harsh', 'healthy', 'heavy', 'helpful',
  'hidden', 'high', 'historic', 'historical', 'honest', 'horizontal', 'hot', 'huge', 'human', 'humble',
  'hungry', 'ideal', 'identical', 'illegal', 'ill', 'immediate', 'immense', 'imperative', 'important',
  'impossible', 'impressive', 'inaccurate', 'inadequate', 'inclined', 'inclusive', 'incorrect',
  'incredible', 'independent', 'indoor', 'industrial', 'inevitable', 'inferior', 'informal', 'initial',
  'inner', 'innovative', 'instant', 'integrated', 'intelligent', 'intense', 'intensive', 'interesting',
  'intermediate', 'intermittent', 'internal', 'international', 'intercity', 'joint', 'junior', 'just',
  'keen', 'key', 'kind', 'known', 'large', 'late', 'latest', 'latter', 'lazy', 'leading', 'legal',
  'legitimate', 'lengthy', 'likely', 'limited', 'linear', 'liquid', 'live', 'lively', 'local', 'logical',
  'lonely', 'long', 'loose', 'loud', 'lovely', 'low', 'loyal', 'lucky', 'luxury', 'mad', 'magical',
  'main', 'major', 'male', 'mandatory', 'manual', 'marine', 'marked', 'massive', 'mature', 'maximum',
  'meaningful', 'measurable', 'mechanical', 'medical', 'medium', 'memorable', 'mental', 'metropolitan',
  'mild', 'military', 'minimal', 'minimum', 'minor', 'missing', 'mixed', 'mobile', 'moderate', 'modern',
  'modest', 'monthly', 'moral', 'municipal', 'musical', 'mutual', 'narrow', 'nasty', 'national', 'native',
  'natural', 'nearby', 'neat', 'necessary', 'negative', 'nervous', 'net', 'neutral', 'new', 'nice',
  'noisy', 'normal', 'north', 'northern', 'notable', 'novel', 'nuclear', 'numerous', 'nutritional',
  'objective', 'obvious', 'odd', 'official', 'offshore', 'old', 'online', 'open', 'operating', 'opposite',
  'optimal', 'optional', 'ordinary', 'organic', 'original', 'outdoor', 'outer', 'outside', 'overall',
  'overcrowded', 'overseas', 'overweight', 'paid', 'painful', 'pale', 'parallel', 'partial', 'particular',
  'passive', 'past', 'patient', 'peaceful', 'perfect', 'permanent', 'personal', 'physical', 'pivotal',
  'plain', 'pleasant', 'plentiful', 'polite', 'political', 'poor', 'popular', 'portable', 'positive',
  'possible', 'potential', 'powerful', 'practical', 'pragmatic', 'precious', 'precise', 'predictable',
  'pregnant', 'preliminary', 'present', 'pressing', 'pretty', 'previous', 'primary', 'prime', 'principal',
  'prior', 'private', 'probable', 'productive', 'professional', 'profitable', 'profound', 'progressive',
  'prominent', 'prompt', 'proper', 'proportional', 'prosperous', 'proud', 'psychological', 'public',
  'pure', 'purple', 'quick', 'quiet', 'racial', 'radical', 'rainy', 'random', 'rapid', 'rare', 'rational',
  'raw', 'ready', 'real', 'realistic', 'reasonable', 'recent', 'reckless', 'recognized', 'recurring',
  'red', 'reduced', 'regional', 'regular', 'related', 'relative', 'relevant', 'reliable', 'religious',
  'reluctant', 'remarkable', 'remote', 'renewable', 'repeated', 'residential', 'respective', 'responsible',
  'retail', 'retired', 'rewarding', 'rich', 'right', 'rigid', 'rising', 'robust', 'rough', 'round', 'royal',
  'rude', 'rural', 'sad', 'safe', 'salty', 'satisfied', 'scarce', 'scared', 'scientific', 'seasonal',
  'secondary', 'secret', 'secure', 'selective', 'senior', 'sensitive', 'separate', 'serious', 'severe',
  'shallow', 'sharp', 'short', 'sick', 'silent', 'silly', 'similar', 'simple', 'sincere', 'single',
  'skilled', 'slight', 'slim', 'slow', 'small', 'smart', 'smooth', 'social', 'soft', 'solar', 'solid',
  'sorry', 'sound', 'south', 'southern', 'spare', 'spatial', 'special', 'specific', 'spectacular',
  'spiritual', 'spoken', 'stable', 'standard', 'steady', 'steep', 'strict', 'strong', 'structural',
  'stubborn', 'stupid', 'subject', 'subsequent', 'substantial', 'subtle', 'suburban', 'successful',
  'sudden', 'sufficient', 'suitable', 'sunny', 'super', 'superior', 'supreme', 'sure', 'surprising',
  'sustainable', 'sustained', 'sweet', 'tall', 'tangible', 'technological', 'temporary', 'tense',
  'terrible', 'thick', 'thin', 'thorough', 'thoughtful', 'tight', 'tiny', 'tired', 'top', 'total',
  'tough', 'toxic', 'traditional', 'transparent', 'tropical', 'true', 'typical', 'ugly', 'ultimate',
  'unable', 'unaware', 'uncertain', 'uncommon', 'uncomfortable', 'underweight', 'unemployed', 'unexpected',
  'unfair', 'unfortunate', 'unhappy', 'uniform', 'unique', 'universal', 'unknown', 'unlikely', 'unnecessary',
  'unpleasant', 'unpopular', 'unusual', 'upset', 'urban', 'urgent', 'useful', 'useless', 'usual', 'vacant',
  'vague', 'valid', 'valuable', 'variable', 'various', 'vast', 'verbal', 'vertical', 'viable', 'vibrant',
  'virtual', 'visible', 'visual', 'vital', 'vivid', 'voluntary', 'vulnerable', 'warm', 'weak', 'wealthy',
  'weekly', 'weird', 'welcome', 'west', 'western', 'wet', 'white', 'whole', 'wide', 'widespread', 'wild',
  'willing', 'wise', 'wonderful', 'wooden', 'working', 'worldwide', 'worse', 'worst', 'worth', 'worthwhile',
  'wrong', 'yellow', 'young',
  // Days, months, common salutation/letter words & irregular verb forms
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'weekday', 'weekend',
  'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october',
  'november', 'december', 'mr', 'mrs', 'ms', 'dr', 'sir', 'madam', 'sincerely', 'faithfully', 'regards',
  'hello', 'hi', 'hey', 'thanks', 'sorry', 'please', 'okay', 'ok', 'bye', 'goodbye', 'welcome',
  'went', 'gone', 'saw', 'seen', 'came', 'became', 'made', 'took', 'taken', 'gave', 'given', 'got',
  'gotten', 'began', 'begun', 'wrote', 'written', 'spoke', 'spoken', 'broke', 'broken', 'chose', 'chosen',
  'drove', 'driven', 'ate', 'eaten', 'fell', 'fallen', 'found', 'forgot', 'forgotten', 'grew', 'grown',
  'heard', 'held', 'kept', 'knew', 'known', 'laid', 'led', 'left', 'lent', 'lost', 'meant', 'met', 'paid',
  'read', 'rode', 'ridden', 'ran', 'said', 'sold', 'sent', 'set', 'shown', 'shrank', 'shut', 'sang', 'sung',
  'sat', 'slept', 'spent', 'stood', 'stole', 'stolen', 'struck', 'swam', 'taught', 'told', 'thought',
  'threw', 'thrown', 'understood', 'wore', 'worn', 'won', 'felt', 'built', 'bought', 'brought', 'caught',
  'fought', 'sought', 'slept', 'swept', 'wept', 'rose', 'risen', 'hidden', 'ridden', 'forgiven', 'eaten',
  // Speaking-friendly / conversational / Indian-English everyday legitimate nouns
  'um', 'uh', 'er', 'hmm', 'gonna', 'wanna', 'kinda', 'sorta', 'yeah', 'yep', 'nope', 'guys', 'cool',
  'awesome', 'lovely', 'tasty', 'spicy', 'curry', 'tea', 'chai', 'cricket', 'festival', 'temple',
  'mosque', 'church', 'gurdwara', 'bazaar', 'market', 'hostel', 'metro', 'rickshaw', 'scooter', 'campus',
  'tuition', 'cousin', 'uncle', 'aunt', 'grandma', 'grandpa', 'grandfather', 'grandmother', 'sibling',
  'brother', 'sister', 'neighbor', 'neighbour', 'roommate', 'classmate', 'mentor', 'coach', 'trainer',
  'articulated', 'avenue', 'avenues', 'capping', 'weekday', 'prioritise', 'prioritize', 'diversified',
  'corridors', 'gigawatt', 'gigawatts', 'megawatt', 'megawatts', 'threefold', 'twofold', 'fourfold',
  'fivefold', 'non', 'over', 're', 'sub', 'pre', 'inter', 'intra', 'multi', 'semi', 'anti', 'eco',
  'well', 'self', 'long', 'short', 'high', 'low', 'one', 'two', 'three', 'part', 'full', 'co', 'ex',
  'etc', 'eg', 'ie', 'vs', 'pm', 'am', 'uk', 'us', 'usa', 'eu', 'un', 'tv', 'pc', 'ai', 'it', 'hr', 'id',
  // Extra common IELTS words
  'abroad', 'adapt', 'adult', 'advertising', 'afford', 'aging', 'ageing', 'ahead', 'alcohol', 'alone',
  'animal', 'anxiety', 'app', 'apps', 'artwork', 'assignment', 'athlete', 'athletics', 'autumn', 'aware',
  'bakery', 'ball', 'band', 'bark', 'base', 'battery', 'bed', 'beer', 'beginning', 'bike', 'billion',
  'biology', 'block', 'blog', 'blood', 'boat', 'bone', 'border', 'bottom', 'brain', 'bread', 'brick',
  'brief', 'broadband', 'budget', 'bug', 'bus', 'cable', 'cake', 'camera', 'camp', 'candy', 'capital',
  'captain', 'card', 'carpet', 'cartoon', 'cash', 'castle', 'ceiling', 'celebrity', 'cell', 'cement',
  'cereal', 'chain', 'chair', 'chalk', 'challenge', 'champion', 'charity', 'cheap', 'cheese', 'chef',
  'chemistry', 'chicken', 'chief', 'chocolate', 'cinema', 'circle', 'clay', 'clerk', 'cliff', 'clock',
  'cloud', 'clothing', 'coal', 'coat', 'coin', 'collar', 'color', 'comic', 'committee', 'commute',
  'complaint', 'concert', 'concrete', 'confusion', 'conserve', 'cookie', 'copper', 'corner', 'cottage',
  'cotton', 'cough', 'cousin', 'cow', 'craft', 'crash', 'cream', 'crew', 'crowd', 'cruise', 'cup',
  'custom', 'cycle', 'dairy', 'dance', 'dancing', 'danger', 'darkness', 'database', 'daylight', 'debate',
  'deck', 'deer', 'delay', 'deliver', 'dentist', 'desert', 'dessert', 'diary', 'dictionary', 'diesel',
  'dining', 'dirt', 'discount', 'dish', 'disk', 'documentary', 'dolphin', 'donation', 'dot', 'doubt',
  'downtown', 'dozen', 'drain', 'drawer', 'drink', 'driving', 'dropout', 'drum', 'duck', 'dust', 'ear',
  'earthquake', 'economy', 'editor', 'egg', 'elbow', 'elder', 'elevator', 'email', 'emotion', 'empathy',
  'empire', 'employment', 'ending', 'enemy', 'enrollment', 'enrolment', 'entrance', 'envelope', 'equal',
  'estate', 'ethics', 'evidence', 'evolution', 'exam', 'excursion', 'exhaust', 'exit', 'expense',
  'experiment', 'export', 'eye', 'fabric', 'fact', 'fade', 'fall', 'fame', 'farm', 'fast', 'fat', 'fault',
  'fence', 'ferry', 'fertilizer', 'fever', 'fiber', 'fibre', 'fiction', 'figure', 'file', 'filter',
  'finger', 'fireplace', 'firm', 'fishing', 'flag', 'flame', 'flavor', 'flavour', 'flesh', 'flooding',
  'flour', 'flu', 'fluid', 'foam', 'fog', 'folk', 'font', 'foot', 'footprint', 'forehead', 'fossil',
  'fountain', 'frame', 'freeze', 'fridge', 'frost', 'fuel', 'fumes', 'funeral', 'fur', 'gadget', 'gallery',
  'garbage', 'garlic', 'gate', 'gear', 'gene', 'genetic', 'genetically', 'genre', 'gesture', 'giant',
  'gift', 'ginger', 'glance', 'glacier', 'globe', 'glove', 'glue', 'goat', 'gold', 'golf', 'goose',
  'gossip', 'grain', 'grape', 'graph', 'gravity', 'grease', 'greenhouse', 'grocery', 'guilt', 'guitar',
  'gun', 'habitat', 'hammer', 'handle', 'harbor', 'harvest', 'hat', 'headline', 'helmet', 'herb', 'herd',
  'hero', 'highway', 'hike', 'hiking', 'hip', 'historic', 'hockey', 'honey', 'hood', 'hook', 'horizon',
  'horn', 'horse', 'hose', 'hospitality', 'hostel', 'housing', 'hunger', 'hunter', 'hunting', 'hut',
  'hygiene', 'icon', 'idiom', 'illness', 'immigrant', 'immune', 'ink', 'inland', 'inn', 'input', 'install',
  'instrument', 'insulation', 'intellect', 'intense', 'interior', 'inward', 'iron', 'irrigation', 'isle',
  'ivory', 'jam', 'jar', 'jaw', 'jazz', 'jeans', 'jelly', 'jet', 'jewel', 'jewelry', 'jewellery', 'jog',
  'jogging', 'joke', 'journal', 'journalism', 'journalist', 'juice', 'jump', 'jungle', 'jury', 'kettle',
  'kick', 'kidney', 'kindergarten', 'king', 'kingdom', 'kiss', 'kit', 'kite', 'knee', 'knife', 'knight',
  'knot', 'lab', 'laboratory', 'ladder', 'lady', 'lamb', 'lamp', 'landfill', 'landing', 'landlord',
  'landmark', 'laptop', 'laser', 'laugh', 'laughter', 'laundry', 'lawn', 'leaf', 'league', 'leak',
  'leather', 'lemon', 'lens', 'liability', 'lid', 'lie', 'lift', 'lightning', 'limb', 'linen', 'lion',
  'lip', 'litter', 'liver', 'livestock', 'loaf', 'lobby', 'lock', 'log', 'logic', 'logo', 'lonely',
  'loop', 'lord', 'lorry', 'lottery', 'lounge', 'luggage', 'lung', 'lyric', 'magnet', 'mail', 'mailbox',
  'mall', 'mammal', 'mango', 'mansion', 'manual', 'marble', 'margin', 'marker', 'marsh', 'mask', 'mast',
  'match', 'mate', 'maths', 'meadow', 'medal', 'media', 'medication', 'melody', 'melt', 'memo', 'memorial',
  'merchant', 'mercury', 'merit', 'mesh', 'mess', 'metallic', 'meter', 'metre', 'micro', 'microphone',
  'microscope', 'midnight', 'migrant', 'mileage', 'mill', 'mine', 'mineral', 'mining', 'mint', 'miracle',
  'missile', 'mist', 'mix', 'mixture', 'monastery', 'monitor', 'monkey', 'monument', 'moonlight', 'morale',
  'mortgage', 'mosquito', 'moss', 'motel', 'motive', 'motorway', 'mount', 'mouse', 'mud', 'mug', 'muscle',
  'mushroom', 'musician', 'myth', 'nail', 'napkin', 'narrative', 'nationwide', 'navigation', 'navy',
  'neck', 'necklace', 'needle', 'neon', 'nerve', 'nest', 'net', 'newsletter', 'nickname', 'nightmare',
  'nitrogen', 'node', 'nod', 'noon', 'norm', 'notebook', 'notice', 'notify', 'noun', 'novelist', 'nursery',
  'nut', 'nutrient', 'oak', 'oasis', 'oats', 'obesity', 'obstacle', 'oceanic', 'odor', 'odour', 'offline',
  'olive', 'onion', 'opera', 'orbit', 'orchard', 'ore', 'organ', 'organic', 'organism', 'ornament',
  'orphan', 'outlet', 'outline', 'outlook', 'outskirts', 'oven', 'overcoat', 'overflow', 'overhead',
  'overlap', 'overtime', 'owl', 'pace', 'pack', 'packet', 'pad', 'paddle', 'padlock', 'palace', 'palm',
  'pan', 'pancake', 'panic', 'parade', 'parcel', 'parking', 'parrot', 'pasta', 'paste', 'pastry', 'patch',
  'patent', 'pathway', 'patio', 'patrol', 'pavement', 'paw', 'pea', 'peach', 'peanut', 'pear', 'pearl',
  'peasant', 'pebble', 'pedal', 'pedestrian', 'peel', 'pen', 'pencil', 'penguin', 'penny', 'pepper',
  'perfume', 'permit', 'pest', 'pesticide', 'petrol', 'pharmacy', 'piano', 'picnic', 'pig', 'pigeon',
  'pile', 'pill', 'pillar', 'pillow', 'pin', 'pine', 'pineapple', 'pink', 'pioneer', 'pirate', 'pitch',
  'pixel', 'pizza', 'plague', 'plain', 'planet', 'plank', 'plantation', 'plaster', 'plate', 'plateau',
  'plaza', 'plot', 'plow', 'plough', 'plug', 'plum', 'plumber', 'pocket', 'podcast', 'poem', 'poet',
  'poetry', 'poison', 'polar', 'pole', 'pollen', 'pond', 'pony', 'pop', 'popular', 'porch', 'pork',
  'portrait', 'postage', 'postcard', 'poster', 'pot', 'potato', 'pottery', 'poultry', 'pound', 'powder',
  'praise', 'prayer', 'prefix', 'premier', 'premium', 'preschool', 'prescription', 'press', 'prey',
  'priest', 'print', 'printer', 'privacy', 'processor', 'producer', 'profile', 'profit', 'projector',
  'proof', 'propaganda', 'prose', 'protein', 'proverb', 'pudding', 'pulse', 'pump', 'pumpkin', 'punch',
  'punctuation', 'punishment', 'pupil', 'puppy', 'purse', 'puzzle', 'pyramid', 'quartz', 'queen', 'quest',
  'quick', 'quiz', 'quota', 'quote', 'rabbit', 'rack', 'radar', 'radiation', 'raft', 'rag', 'railroad',
  'raincoat', 'raindrop', 'rainforest', 'rake', 'ramp', 'ranch', 'range', 'ransom', 'rap', 'raspberry',
  'rat', 'raven', 'ray', 'razor', 'realm', 'rebel', 'recipe', 'recycle', 'reef', 'referee', 'refuge',
  'refugee', 'rehearsal', 'rein', 'relic', 'remedy', 'remote', 'renaissance', 'rental', 'repay', 'replica',
  'reptile', 'republic', 'rescue', 'reservoir', 'residence', 'resin', 'resort', 'retailer', 'retire',
  'revenue', 'rhyme', 'rhythm', 'rib', 'ribbon', 'ridge', 'rifle', 'rim', 'rinse', 'riot', 'ripe', 'ritual',
  'rival', 'roadside', 'roar', 'roast', 'robe', 'robin', 'rock', 'rocket', 'rod', 'roll', 'romance',
  'rope', 'rose', 'roundabout', 'route', 'rub', 'rubber', 'rubbish', 'ruby', 'rug', 'rugby', 'ruin',
  'ruler', 'rumor', 'rumour', 'runway', 'rush', 'rust', 'sack', 'saddle', 'safari', 'sage', 'sail',
  'sailor', 'salad', 'salmon', 'salon', 'saloon', 'sample', 'sanctuary', 'sandal', 'sandwich', 'sapphire',
  'sardine', 'satin', 'sauce', 'saucepan', 'sauna', 'sausage', 'saw', 'scarf', 'scenery', 'scent',
  'scholar', 'scissors', 'scoop', 'scope', 'scout', 'scrap', 'scratch', 'scream', 'screw', 'script',
  'scrub', 'sculptor', 'sculpture', 'seal', 'seam', 'seaweed', 'seed', 'selfie', 'senator', 'senior',
  'sensor', 'sewage', 'sewer', 'shack', 'shadow', 'shaft', 'shampoo', 'shark', 'shave', 'shawl', 'shed',
  'sheep', 'sheet', 'shelf', 'shell', 'shield', 'shin', 'shine', 'shipping', 'shipwreck', 'shiver',
  'shock', 'shore', 'shortcut', 'shorts', 'shovel', 'shower', 'shrimp', 'shrine', 'shrub', 'shutter',
  'sidewalk', 'sieve', 'sightseeing', 'signature', 'silk', 'silt', 'sink', 'sip', 'siren', 'skeleton',
  'sketch', 'ski', 'skiing', 'skirt', 'skull', 'slab', 'slang', 'slate', 'slave', 'sled', 'sleeve',
  'slice', 'slide', 'slope', 'slot', 'slug', 'slum', 'smog', 'snack', 'snail', 'snake', 'snap', 'snore',
  'soap', 'soccer', 'sock', 'socket', 'soda', 'sofa', 'software', 'solar', 'sole', 'solo', 'soot', 'soul',
  'soup', 'souvenir', 'soya', 'spa', 'spade', 'spark', 'sparrow', 'spatula', 'spear', 'spice', 'spider',
  'spill', 'spin', 'spinach', 'spine', 'spiral', 'splash', 'sponge', 'sponsor', 'spoon', 'spot', 'spray',
  'spring', 'sprint', 'spur', 'spy', 'squad', 'squash', 'squid', 'squirrel', 'stable', 'stack', 'stadium',
  'stain', 'stair', 'staircase', 'stake', 'stall', 'stamp', 'stance', 'staple', 'starch', 'state', 'statue',
  'steak', 'steep', 'stem', 'stereo', 'steward', 'stick', 'sticker', 'sting', 'stitch', 'stock', 'stomach',
  'stool', 'stork', 'stove', 'strand', 'strap', 'straw', 'strawberry', 'streak', 'string', 'stripe',
  'stroke', 'stroll', 'stub', 'studio', 'stuff', 'stump', 'suitcase', 'sulphur', 'sulfur', 'summit',
  'sunrise', 'sunset', 'sunshine', 'superhighway', 'supper', 'surf', 'surfing', 'surgeon', 'surgery',
  'swallow', 'swamp', 'swan', 'sweater', 'sweet', 'swim', 'swimming', 'swing', 'sword', 'syllable',
  'symphony', 'syrup', 'tackle', 'tag', 'tail', 'tailor', 'tale', 'talk', 'tank', 'tap', 'target', 'tart',
  'tattoo', 'tavern', 'tea', 'teapot', 'tear', 'technician', 'teen', 'teeth', 'telegram', 'telescope',
  'tempo', 'tenant', 'tender', 'tennis', 'tent', 'terminal', 'terrace', 'terrain', 'textbook', 'textile',
  'texture', 'thaw', 'thermometer', 'thief', 'thigh', 'thorn', 'thread', 'throat', 'throne', 'thumb',
  'thunder', 'tide', 'tie', 'tiger', 'tile', 'timber', 'tin', 'tire', 'tissue', 'toast', 'tobacco', 'toe',
  'toilet', 'token', 'toll', 'tomato', 'tomb', 'tongue', 'tonic', 'torch', 'tornado', 'tortoise', 'toss',
  'total', 'towel', 'tower', 'toy', 'trace', 'tractor', 'trademark', 'tragedy', 'trailer', 'trait',
  'trap', 'tray', 'treasure', 'treat', 'treaty', 'trench', 'triangle', 'tribe', 'tribute', 'trick',
  'trigger', 'trillion', 'trim', 'trolley', 'trophy', 'trousers', 'trout', 'trunk', 'tube', 'tulip',
  'tummy', 'tuna', 'tune', 'turf', 'turkey', 'turnip', 'turtle', 'tutor', 'twig', 'twin', 'twist', 'tyre',
  'umbrella', 'underpass', 'underwear', 'uniform', 'universe', 'update', 'upland', 'uranium', 'urn',
  'utensil', 'vaccine', 'vacuum', 'valley', 'van', 'vanilla', 'vapor', 'vapour', 'vase', 'vault', 'veal',
  'vein', 'velvet', 'vendor', 'vent', 'veranda', 'verdict', 'verse', 'vessel', 'vest', 'vet', 'veteran',
  'vial', 'vice', 'victim', 'victory', 'villa', 'vine', 'vinegar', 'vineyard', 'violin', 'virus', 'visa',
  'vitamin', 'vocabulary', 'volcano', 'volt', 'vowel', 'voyage', 'vulture', 'wafer', 'wagon', 'waist',
  'waiter', 'wallet', 'walnut', 'ward', 'wardrobe', 'warmth', 'warrior', 'wart', 'wash', 'washer', 'wasp',
  'watch', 'waterfall', 'wax', 'weed', 'wellness', 'whale', 'wheat', 'wheelchair', 'whip', 'whisker',
  'whisky', 'whistle', 'wick', 'widow', 'width', 'wife', 'wig', 'willow', 'wing', 'winner', 'wire',
  'witch', 'witness', 'wolf', 'womb', 'wool', 'worm', 'worship', 'wound', 'wrap', 'wreck', 'wren',
  'wrench', 'wrist', 'yacht', 'yam', 'yard', 'yarn', 'yawn', 'yeast', 'yolk', 'yogurt', 'yoghurt', 'zebra',
  'zinc', 'zipper', 'zone',
  // Common academic, everyday & modern essay terms
  'conclusion', 'dedicated', 'reliance', 'everyday', 'undeniable', 'distant', 'alongside',
  'affordability', 'ease', 'eases', 'short', 'haul', 'cross', 'section', 'wellbeing', 'advise',
  'bean', 'beans', 'fried', 'sugary', 'digestion', 'cholesterol', 'stretch', 'stretching',
  'nutritious', 'aerobic', 'adulthood', 'cafeteria', 'cafeterias', 'carbonated', 'beverage',
  'beverages', 'cornerstone', 'lifelong', 'empower', 'empowering', 'calm', 'deadline', 'deadlines',
  'partner', 'partnered', 'cafe', 'cafes', 'effectively', 'efficiently', 'consistent', 'consistently',
  'balanced', 'routine', 'routines', 'semester', 'campus', 'local', 'national', 'global', 'cultural',
  'practical', 'personal', 'physical', 'mental', 'emotional', 'social', 'financial', 'environmental',
  'educational', 'political', 'economic', 'technological', 'historical', 'traditional', 'modern',
  'recent', 'current', 'future', 'daily', 'weekly', 'monthly', 'annual', 'yearly', 'regular', 'regularly'
];

const CORE_ENGLISH_WORDS = new Set(CORE_ENGLISH_WORD_LIST);

const FUNCTION_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'can', 'could', 'may',
  'might', 'must', 'of', 'in', 'to', 'for', 'with', 'on', 'at', 'from', 'by', 'about', 'as',
  'into', 'like', 'through', 'after', 'over', 'between', 'out', 'against', 'during', 'without',
  'before', 'under', 'around', 'among', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him',
  'her', 'us', 'them', 'my', 'your', 'his', 'its', 'our', 'their', 'this', 'that', 'these', 'those',
  'who', 'which', 'what', 'where', 'when', 'why', 'how', 'because', 'although', 'while', 'whereas',
  'not', 'no', 'more', 'most', 'very', 'also', 'than', 'then', 'so', 'such', 'there', 'here'
]);

const CONTRACTIONS = new Set([
  "don't", "doesn't", "didn't", "can't", "couldn't", "won't", "wouldn't", "shouldn't",
  "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "mustn't",
  "i'm", "you're", "we're", "they're", "he's", "she's", "it's", "that's", "there's", "here's",
  "who's", "what's", "where's", "let's", "i've", "you've", "we've", "they've", "i'd", "you'd",
  "he'd", "she'd", "we'd", "they'd", "i'll", "you'll", "he'll", "she'll", "we'll", "they'll",
  "it'll", "that'll", "who'd", "would've", "could've", "should've", "might've", "ain't", "o'clock"
]);

// Romanized Punjabi & Hindi markers (strictly excluding real common English words like "the", "par", "me", "to", "a", "in", "on", "no")
const ROMANIZED_INDIC_MARKERS = new Set([
  // Punjabi
  'sat', 'sri', 'akal', 'kiddan', 'kidaan', 'ki', 'haal', 'mera', 'meri', 'mere', 'naam', 'nam',
  'tusi', 'tussi', 'tuhada', 'tuhadi', 'tuhade', 'tuhanu', 'main', 'mainu', 'menu', 'tenu', 'assi',
  'sada', 'sadi', 'sade', 'hai', 'haan', 'han', 'haiga', 'haigi', 'si', 'san', 'ate', 'vich', 'naal',
  'nal', 'layi', 'lai', 'karke', 'rehnda', 'rehndi', 'rehnde', 'bahut', 'bahu', 'sohna', 'sohni',
  'sohne', 'changa', 'changi', 'change', 'ethe', 'othe', 'kya', 'nahi', 'nahin', 'nai', 'hun',
  'hunda', 'hundi', 'hunde', 'gaya', 'gayi', 'gaye', 'gya', 'gyi', 'kar', 'karo', 'karna', 'karda',
  'kardi', 'karde', 'chaunda', 'chaundi', 'chaunde', 'chahida', 'ji', 'te', 'pind', 'shehar',
  'shahar', 'ghar', 'paani', 'pani', 'khana', 'yaar', 'dost', 'veer', 'bhaji', 'bhen', 'kamm',
  'kam', 'padhai', 'samajh', 'bol', 'bolna', 'bolde', 'dekho', 'dasso', 'dassna', 'ohna', 'eh',
  'oh', 'da', 'di', 'de', 'nu', 'ne', 'vadia', 'vadiya', 'wadia', 'wadiya', 'bilkul', 'kyunki',
  'taki', 'lagda', 'lagdi', 'lagde', 'milna', 'aaj', 'kal', 'parso', 'kuj', 'kujh', 'hor', 'sab',
  'sara', 'sare', 'sari', 'bada', 'badi', 'bade', 'chota', 'choti', 'nikka', 'nikki', 'kise',
  'kis', 'kithe', 'kithon', 'kado', 'kidhar', 'punjabi', 'sadda', 'saddi', 'jiven', 'jida',
  // Hindi / Urdu
  'namaste', 'namaskar', 'aap', 'aapka', 'aapki', 'aapke', 'hum', 'hamara', 'hamari', 'hamare',
  'tum', 'tumhara', 'mujhe', 'mujhko', 'humko', 'unka', 'unki', 'uska', 'uski', 'ko', 'ka', 'ke',
  'se', 'aur', 'bhi', 'yeh', 'ye', 'woh', 'wo', 'tha', 'thi', 'hain', 'hoon', 'hun', 'ho', 'hota',
  'hoti', 'hote', 'raha', 'rahi', 'rahe', 'karunga', 'karungi', 'karenge', 'karna', 'kyun', 'kyon',
  'kaise', 'kaisa', 'kaisi', 'kahan', 'kab', 'kaun', 'kuch', 'bahut', 'accha', 'acha', 'acchi',
  'achi', 'theek', 'thik', 'abhi', 'phir', 'fir', 'lekin', 'magar', 'agar', 'matlab', 'doston',
  'desh', 'samay', 'zindagi', 'paise', 'paisa', 'kaam', 'baat', 'cheez', 'ghar', 'log', 'logon',
  'bhai', 'behen', 'duniya', 'waqt', 'nahi', 'yaani', 'bilkul', 'zaroori', 'jaruri', 'samasya',
  'shukriya', 'dhanyawad', 'maaf', 'kijiye', 'suniye', 'bataiye', 'samajhte', 'chahta', 'chahti'
]);

// Common student spelling mistakes dictionary
const COMMON_SPELLING_MAP: Record<string, string> = {
  problams: 'problems',
  problam: 'problem',
  belive: 'believe',
  beleive: 'believe',
  outher: 'other',
  batter: 'better',
  solulition: 'solution',
  solutin: 'solution',
  poplation: 'population',
  incres: 'increase',
  increas: 'increase',
  increse: 'increase',
  decrese: 'decrease',
  farstly: 'rapidly / fast',
  infuliston: 'inflation',
  hight: 'high',
  lavel: 'level',
  lass: 'lost / less',
  daly: 'daily',
  bud: 'but',
  thay: 'they',
  trants: 'transport',
  trantsport: 'transport',
  transportion: 'transportation',
  helpfull: 'helpful',
  allmost: 'almost',
  indo: 'indoor / developing countries',
  fastly: 'rapidly / quickly',
  teh: 'the',
  recieve: 'receive',
  goverment: 'government',
  governmnt: 'government',
  enviroment: 'environment',
  enviorment: 'environment',
  envirnment: 'environment',
  untill: 'until',
  seperate: 'separate',
  truely: 'truly',
  definatly: 'definitely',
  definitly: 'definitely',
  neccessary: 'necessary',
  necesary: 'necessary',
  succesful: 'successful',
  sucessful: 'successful',
  becuase: 'because',
  beacuse: 'because',
  wich: 'which',
  alot: 'a lot',
  peopel: 'people',
  peple: 'people',
  poeple: 'people',
  stuents: 'students',
  studnets: 'students',
  educaton: 'education',
  eductaion: 'education',
  tecnology: 'technology',
  technolgy: 'technology',
  importent: 'important',
  importnat: 'important',
  diffrent: 'different',
  diferent: 'different',
  developement: 'development',
  devlopment: 'development',
  conclution: 'conclusion',
  conslusion: 'conclusion',
  socitey: 'society',
  socity: 'society',
  knowlege: 'knowledge',
  knowladge: 'knowledge',
  experiance: 'experience',
  exprience: 'experience',
  oppertunity: 'opportunity',
  oportunity: 'opportunity',
  langauge: 'language',
  languge: 'language',
  countrys: 'countries',
  counries: 'countries',
  childrens: 'children',
  peoples: 'people',
  womens: 'women',
  informations: 'information',
  advices: 'advice',
  equipments: 'equipment',
  furnitures: 'furniture',
  knowledges: 'knowledge',
  homworks: 'homework',
  healty: 'healthy',
  helth: 'health',
  buisness: 'business',
  busines: 'business',
  tommorow: 'tomorrow',
  tomorow: 'tomorrow',
  nowdays: 'nowadays',
  accomodation: 'accommodation',
  adress: 'address',
  agressive: 'aggressive',
  appartment: 'apartment',
  begining: 'beginning',
  calender: 'calendar',
  commitee: 'committee',
  embarass: 'embarrass',
  existance: 'existence',
  foriegn: 'foreign',
  fourty: 'forty',
  freind: 'friend',
  happend: 'happened',
  immediatly: 'immediately',
  independant: 'independent',
  intersting: 'interesting',
  marrige: 'marriage',
  millenium: 'millennium',
  occured: 'occurred',
  persue: 'pursue',
  posible: 'possible',
  prefered: 'preferred',
  publicly: 'publicly',
  quater: 'quarter',
  recomend: 'recommend',
  refered: 'referred',
  religous: 'religious',
  rember: 'remember',
  responsable: 'responsible',
  scedule: 'schedule',
  similiar: 'similar',
  speach: 'speech',
  studing: 'studying',
  suprise: 'surprise',
  themselfs: 'themselves',
  thier: 'their',
  tought: 'thought / taught',
  travelling: 'travelling',
  usefull: 'useful',
  wether: 'whether / weather',
  writting: 'writing',
  writtn: 'written',
  excersize: 'exercise',
  polition: 'pollution',
  polluson: 'pollution',
  probleam: 'problem',
  reasone: 'reason',
  bcz: 'because',
  cuz: 'because',
  u: 'you',
  ur: 'your',
  pls: 'please',
  plz: 'please',
  idk: 'I do not know',
  imo: 'in my opinion'
};

// Academic/formal vocabulary bank (real IELTS precision)
const ACADEMIC_KEYWORDS = new Set([
  'congestion', 'transportation', 'infrastructure', 'subsidize', 'subsidizing', 'subsidy',
  'mitigate', 'bottleneck', 'bottlenecks', 'empirical', 'advocate', 'advocates', 'investment',
  'investments', 'democratize', 'democratizes', 'environmental', 'sustainable', 'sustainability',
  'commuter', 'commuters', 'emissions', 'logistics', 'economic', 'substantial', 'consequently',
  'furthermore', 'nevertheless', 'nonetheless', 'predominantly', 'indispensable', 'paramount',
  'drastic', 'escalate', 'escalated', 'deteriorate', 'viable', 'perspective', 'ramifications',
  'counterpart', 'phenomenon', 'urban', 'municipal', 'municipalities', 'equity', 'expenditure',
  'inequality', 'automation', 'biodiversity', 'conservation', 'demographic', 'fluctuate',
  'fluctuated', 'proportion', 'respectively', 'surpass', 'surpassed', 'diversified', 'transition',
  'productivity', 'measurable', 'inclusion', 'prioritize', 'prioritise', 'considerably', 'markedly',
  'undeniable', 'intercity', 'metropolitan', 'satellite', 'aviation', 'efficiency', 'technological',
  'corridor', 'corridors', 'structural', 'gigawatt', 'renewable', 'hydroelectric', 'hydroelectricity',
  'fundamental', 'significant', 'demonstrate', 'demonstrating', 'innovation', 'methodology',
  'comprehensive', 'equilibrium', 'collaboration', 'subsequently', 'transform', 'crucial',
  'imperative', 'beneficial', 'considerable', 'opportunity', 'challenge', 'community', 'memorable',
  'maintenance', 'malfunction', 'technician', 'intermittently', 'regulating', 'certified',
  'scheduled', 'prompt', 'gratitude', 'grateful', 'compensation', 'inconvenience', 'initiative',
  'pragmatic', 'substantial', 'detrimental', 'advantageous', 'alleviate', 'exacerbate',
  'proliferation', 'prevalent', 'ubiquitous', 'indisputable', 'counterproductive', 'socioeconomic'
]);

const COHESIVE_MARKERS = [
  'however', 'moreover', 'furthermore', 'in addition', 'on the other hand',
  'on the one hand', 'conversely', 'consequently', 'therefore', 'as a result',
  'for instance', 'for example', 'in conclusion', 'to sum up', 'overall',
  'although', 'even though', 'while', 'whereas', 'nevertheless', 'nonetheless',
  'firstly', 'secondly', 'thirdly', 'finally', 'in contrast', 'by contrast',
  'in recent years', 'in recent decades', 'subsequently', 'specifically',
  'meanwhile', 'otherwise', 'to be honest', 'in my opinion', 'personally',
  'first of all', 'ultimately', 'from my perspective', 'as well as'
];

// Prompt boilerplate words to ignore during off-topic analysis
const PROMPT_STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'in', 'on', 'at', 'to', 'of', 'for', 'with', 'by',
  'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does',
  'did', 'will', 'would', 'should', 'can', 'could', 'may', 'might', 'this', 'that', 'these', 'those',
  'it', 'its', 'they', 'them', 'their', 'you', 'your', 'we', 'our', 'i', 'my', 'me', 'some', 'many',
  'more', 'most', 'very', 'also', 'than', 'then', 'about', 'into', 'over', 'after', 'before',
  // IELTS instruction boilerplate & generic words
  'ielts', 'academic', 'general', 'training', 'writing', 'task', 'chart', 'graph', 'line', 'bar',
  'pie', 'table', 'diagram', 'map', 'maps', 'process', 'below', 'shows', 'show', 'illustrates',
  'summarise', 'summarize', 'information', 'selecting', 'reporting', 'main', 'features', 'make',
  'comparisons', 'where', 'relevant', 'write', 'least', 'words', 'give', 'reasons', 'answer',
  'include', 'any', 'examples', 'own', 'knowledge', 'experience', 'discuss', 'both', 'views',
  'opinion', 'agree', 'disagree', 'extent', 'what', 'how', 'why', 'who', 'which', 'letter', 'bullet',
  'points', 'begin', 'follows', 'dear', 'sir', 'madam', 'essay', 'prompt', 'question', 'test',
  'mock', 'official', 'section', 'part', 'between', 'during', 'years', 'year', 'period', 'different',
  'people', 'person', 'thing', 'things', 'time', 'times', 'life', 'world', 'today', 'ways', 'way',
  'believe', 'think', 'focus', 'spend', 'spending', 'using', 'help', 'good', 'better', 'best',
  'important', 'often', 'always', 'never', 'really', 'while', 'others', 'other', 'money', 'become',
  'becomes', 'need', 'needs', 'want', 'wants', 'live', 'lives', 'living', 'high', 'low', 'large',
  'small', 'long', 'short', 'great', 'well', 'much', 'such', 'same', 'still', 'just', 'like', 'even'
]);

const TOPIC_DOMAINS: Record<string, string[]> = {
  energy: ['solar', 'wind', 'hydro', 'hydroelectric', 'electricity', 'power', 'energy', 'renewable', 'coal', 'nuclear', 'fuel', 'gas', 'oil', 'turbine', 'battery', 'grid', 'panel', 'gigawatt', 'emissions', 'carbon'],
  transport: ['transport', 'transportation', 'bus', 'buses', 'train', 'rail', 'railway', 'tram', 'car', 'cars', 'traffic', 'commute', 'commuter', 'commuters', 'road', 'highway', 'flight', 'aviation', 'airport', 'bicycle', 'bike', 'cycling', 'metro', 'transit', 'vehicle', 'congestion', 'ticket', 'fare'],
  education: ['school', 'schools', 'university', 'universities', 'college', 'student', 'students', 'teacher', 'teachers', 'education', 'study', 'studying', 'exam', 'curriculum', 'class', 'classroom', 'degree', 'tuition', 'homework', 'learning', 'academic', 'library', 'subject', 'literacy', 'graduate'],
  technology: ['technology', 'internet', 'computer', 'computers', 'phone', 'smartphone', 'mobile', 'social', 'media', 'online', 'digital', 'software', 'robot', 'robots', 'automation', 'ai', 'website', 'screen', 'device', 'game', 'gaming', 'cyber', 'data', 'ict', 'broadband', 'wifi'],
  environment: ['environment', 'environmental', 'climate', 'warming', 'pollution', 'pollute', 'recycle', 'recycling', 'waste', 'plastic', 'forest', 'trees', 'wildlife', 'species', 'water', 'river', 'ocean', 'air', 'emissions', 'carbon', 'green', 'sustainable', 'conservation', 'drought', 'flood'],
  health: ['health', 'healthy', 'hospital', 'doctor', 'medical', 'diet', 'food', 'fast', 'sugar', 'fat', 'exercise', 'fitness', 'sport', 'sports', 'gym', 'obesity', 'disease', 'mental', 'stress', 'sleep', 'smoking', 'medicine', 'healthcare', 'patient', 'nutrition'],
  work: ['work', 'job', 'jobs', 'career', 'salary', 'wage', 'wages', 'employer', 'employee', 'employees', 'office', 'company', 'business', 'unemployment', 'retirement', 'pension', 'remote', 'hours', 'productivity', 'staff', 'worker', 'workers', 'workplace', 'profession'],
  housing: ['house', 'housing', 'home', 'apartment', 'flat', 'rent', 'rental', 'landlord', 'tenant', 'property', 'radiator', 'heating', 'thermostat', 'repair', 'maintenance', 'plumber', 'leak', 'building', 'city', 'urban', 'rural', 'village', 'neighborhood', 'neighbourhood', 'accommodation', 'hotel'],
  crime: ['crime', 'criminal', 'prison', 'jail', 'police', 'law', 'laws', 'punishment', 'court', 'judge', 'safety', 'violence', 'theft', 'offender', 'security', 'legal', 'illegal'],
  economy: ['economy', 'economic', 'money', 'price', 'prices', 'cost', 'tax', 'taxes', 'budget', 'funding', 'government', 'spend', 'spending', 'sales', 'retail', 'shop', 'shopping', 'consumer', 'market', 'trade', 'export', 'import', 'income', 'poverty', 'wealth', 'inflation', 'bank', 'loan'],
  tourism: ['tourism', 'tourist', 'tourists', 'travel', 'travelling', 'traveling', 'holiday', 'holidays', 'vacation', 'hotel', 'flight', 'museum', 'gallery', 'destination', 'visitor', 'visitors', 'culture', 'heritage'],
  family: ['family', 'families', 'parent', 'parents', 'child', 'children', 'elderly', 'older', 'youth', 'teenager', 'teenagers', 'marriage', 'home', 'grandparent', 'grandparents', 'mother', 'father', 'care', 'household'],
  language: ['language', 'languages', 'english', 'foreign', 'bilingual', 'culture', 'cultural', 'tradition', 'traditional', 'communication', 'accent', 'translate', 'translation', 'speaking', 'grammar', 'vocabulary', 'book', 'books', 'reading', 'literature'],
  science_space: ['space', 'planet', 'nasa', 'satellite', 'science', 'scientific', 'research', 'experiment', 'scientist', 'discovery', 'genetic', 'dna', 'museum', 'fossil'],
  water_agri: ['water', 'agriculture', 'agricultural', 'farm', 'farmer', 'farming', 'crop', 'crops', 'irrigation', 'rainfall', 'food', 'grain', 'cattle', 'livestock', 'soil', 'rural']
};

// ============================================================================
// LINGUISTIC HELPERS
// ============================================================================

function hasEnglishVowels(word: string): boolean {
  return /[aeiouy]/i.test(word);
}

function hasImpossiblePhonotactics(word: string): boolean {
  const lower = word.toLowerCase();
  if (lower.length < 4) return false;
  if (!hasEnglishVowels(lower)) return true;
  // 4+ identical letters in a row (e.g. "aaaa", "nnnn")
  if (/(.)\1{3,}/.test(lower)) return true;
  // 5+ consecutive consonants (excluding y)
  if (/[bcdfghjklmnpqrstvwxz]{5,}/.test(lower)) return true;
  // Random keyboard row signatures / dense consonant-digit mix handled separately
  // Extremely low vowel ratio in long words (e.g. "rgpoerrgkopipoennnk" has ~0.31 ok, check 5+ cons / weird bigrams)
  if (lower.length >= 10 && /(?:q[^u]|jq|qj|zx|xz|vw|wv|bk|kf|fp|jg|gj|kj|jk|gv|vg|pj|jp|bz|zb|wx|xw)/.test(lower)) {
    return true;
  }
  return false;
}

function isDigitMixedToken(rawToken: string): boolean {
  const cleaned = rawToken.replace(/^[^\w]+|[^\w]+$/g, '');
  if (!cleaned) return false;
  // Allow legitimate ordinals/years/times/currencies/units/measurements/apartment codes (4B, 1st, 2nd, 3rd, 4th, 2023, 1990s, £40, 50%, 6:00, 12km, 30kg)
  if (/^[£$€]?\d+(?:[.,:]\d+)*(?:%|p|am|pm|st|nd|rd|th|s|km|m|cm|mm|kg|g|l|ml|mw|gw|kw|mph|hrs?|mins?|secs?|b|a|c|d)?$/i.test(cleaned)) {
    return false;
  }
  // Allow single apartment/room codes like "4B", "3A", "B2"
  if (/^\d{1,3}[a-z]$/i.test(cleaned) || /^[a-z]\d{1,3}$/i.test(cleaned)) {
    return false;
  }
  // Mixed letters + digits like "otr40", "u9opjbwekgpoi", "425.4y", "k5erpoglr", "8jmk"
  return /[a-z]/i.test(cleaned) && /\d/.test(cleaned);
}

function isRecognizedEnglishWord(word: string): boolean {
  const lower = word.toLowerCase();
  if (!lower) return false;
  if (CORE_ENGLISH_WORDS.has(lower) || CONTRACTIONS.has(lower)) return true;
  if (hasImpossiblePhonotactics(lower)) return false;

  // Handle hyphenated English compounds (e.g., "well-known", "low-income", "bus-only", "gigawatt-hours")
  if (lower.includes('-')) {
    const parts = lower.split('-').filter(Boolean);
    if (parts.length >= 2 && parts.length <= 4) {
      return parts.every(p => p.length >= 1 && isRecognizedEnglishWord(p));
    }
  }

  // Handle possessives
  if (lower.endsWith("'s") || lower.endsWith("’s")) {
    const stem = lower.slice(0, -2);
    return CORE_ENGLISH_WORDS.has(stem);
  }

  // Suffix stripping morphological check (supports standard English inflections,
  // -ier/-iest/-iness/-ily -> -y, -ion/-ions, doubled consonants, and common prefixes)
  const suffixes = [
    'ations', 'ation', 'itions', 'ition', 'ments', 'ment', 'nesses', 'ness',
    'ities', 'ity', 'ibles', 'ible', 'ables', 'able', 'ingly', 'edly',
    'izing', 'ising', 'ized', 'ised', 'izes', 'ises', 'sions', 'tions', 'sion', 'tion',
    'iness', 'iest', 'ier', 'ily', 'ous', 'ive', 'ful', 'less', 'ish', 'est',
    'ers', 'ors', 'ing', 'ies', 'ied', 'ly', 'ed', 'er', 'es', 's'
  ];

  const hasKnownStem = (candidate: string): boolean => {
    if (CORE_ENGLISH_WORDS.has(candidate)) return true;
    // Allow 1-step nested derivation for words like "discussions" (discuss + ion + s),
    // "approximately" (approximate + ly), "unhealthier" (un + health + y + er), "downloading" (download + ing)
    if (candidate.startsWith('down') && CORE_ENGLISH_WORDS.has(candidate.slice(4))) return true;
    const nestedPrefixes = ['un', 'dis', 'im', 'in', 'ir', 're', 'mis', 'non', 'over', 'under', 'pre'];
    for (const p of nestedPrefixes) {
      if (candidate.length > p.length + 3 && candidate.startsWith(p)) {
        const rest = candidate.slice(p.length);
        if (CORE_ENGLISH_WORDS.has(rest)) return true;
      }
    }
    if (candidate.endsWith('ion') && candidate.length > 5) {
      const base = candidate.slice(0, -3);
      if (CORE_ENGLISH_WORDS.has(base) || CORE_ENGLISH_WORDS.has(base + 'e') || CORE_ENGLISH_WORDS.has(base + 't')) return true;
    }
    if (candidate.endsWith('ate') && candidate.length > 5 && CORE_ENGLISH_WORDS.has(candidate.slice(0, -3) + 'ation')) return true;
    return false;
  };

  // Check common English prefixes directly
  const prefixes = ['un', 'dis', 'im', 'in', 'ir', 're', 'mis', 'non', 'over', 'under', 'pre'];
  for (const p of prefixes) {
    if (lower.length > p.length + 3 && lower.startsWith(p)) {
      const rest = lower.slice(p.length);
      if (CORE_ENGLISH_WORDS.has(rest)) return true;
    }
  }

  for (const suf of suffixes) {
    const minStem = (suf === 'ing' || suf === 'ed' || suf === 'er' || suf === 's' || suf === 'es') ? 2 : 3;
    if (lower.length >= suf.length + minStem && lower.endsWith(suf)) {
      const stem = lower.slice(0, -suf.length);
      if (hasKnownStem(stem)) return true;
      if (hasKnownStem(stem + 'e')) return true;
      // -y stem variants (cities -> city, studied -> study, busier -> busy, laziness -> lazy, happily -> happy)
      if ((suf === 'ies' || suf === 'ied' || suf === 'ier' || suf === 'iest' || suf === 'iness' || suf === 'ily') && hasKnownStem(stem + 'y')) return true;
      // doubled consonant before -ing/-ed/-er/-est (running -> run, stopped -> stop, bigger -> big)
      if ((suf === 'ing' || suf === 'ed' || suf === 'er' || suf === 'est') && stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2]) {
        if (hasKnownStem(stem.slice(0, -1))) return true;
      }
      // -ally -> -al (economically -> economical)
      if (suf === 'ly' && stem.endsWith('al') && hasKnownStem(stem.slice(0, -2))) return true;
      if (suf === 'ly' && stem.endsWith('ic') && hasKnownStem(stem)) return true;
      // -ation / -ition -> -ate / -e (urbanization, education)
      if ((suf === 'ation' || suf === 'ations') && (hasKnownStem(stem + 'ate') || hasKnownStem(stem + 'e'))) return true;
      // -sions / -tions -> stem + s / d / t (discussions -> discuss)
      if ((suf === 'sions' || suf === 'sion') && (hasKnownStem(stem + 's') || hasKnownStem(stem + 'd') || hasKnownStem(stem + 'de'))) return true;
      if ((suf === 'tions' || suf === 'tion') && (hasKnownStem(stem + 't') || hasKnownStem(stem + 'te') || hasKnownStem(stem + 'e'))) return true;
      // -ing / -ed / -s / -er on already-prefixed stems (e.g., "unhealthier" -> un + healthier, "dissatisfied" -> dis + satisfied)
      if (suf === 'ier' || suf === 'iest' || suf === 'ing' || suf === 'ed' || suf === 's' || suf === 'es' || suf === 'ly') {
        for (const p of prefixes) {
          if (lower.startsWith(p) && lower.length > p.length + suf.length + 2) {
            const unpref = lower.slice(p.length);
            const uStem = unpref.slice(0, -suf.length);
            if (CORE_ENGLISH_WORDS.has(uStem) || CORE_ENGLISH_WORDS.has(uStem + 'e') || ((suf === 'ier' || suf === 'iest') && CORE_ENGLISH_WORDS.has(uStem + 'y'))) {
              return true;
            }
          }
        }
      }
    }
  }

  return false;
}

function isPureNumericOrCurrencyToken(raw: string): boolean {
  const cleaned = raw.replace(/^[^\w£$€]+|[^\w%]+$/g, '');
  return /^[£$€]?\d+(?:[.,:\/-]\d+)*(?:%|p|am|pm|st|nd|rd|th|s)?$/i.test(cleaned);
}

function stripLeadingPunctuation(tok: string): string {
  return tok.replace(/^[^a-zA-Z0-9\u0900-\u097F\u0A00-\u0A7F\u0600-\u06FF]+|[^a-zA-Z0-9'\u2019\u0900-\u097F\u0A00-\u0A7F\u0600-\u06FF]+$/g, '');
}

export interface TextIntegrityAnalysis {
  classification: 'valid_english' | 'non_english' | 'gibberish' | 'repetition_spam' | 'copied_prompt' | 'empty';
  rawTokenCount: number;
  alphaTokenCount: number;
  validEnglishCount: number;
  validEnglishRatio: number;
  functionWordRatio: number;
  romanizedIndicCount: number;
  romanizedIndicRatio: number;
  nonLatinTokenCount: number;
  nonLatinRatio: number;
  digitMixedRatio: number;
  impossiblePhonotacticRatio: number;
  symbolNoiseRatio: number;
  uniqueValidEnglishCount: number;
  uniqueValidEnglishRatio: number;
  repeatedTrigramRatio: number;
  duplicateSentenceRatio: number;
  promptCopyOverlap: number;
  unknownAlphaWords: string[];
  spellingErrors: { word: string; correct: string }[];
  detectedLanguageLabel?: string;
  flags: string[];
}

export function analyzeLanguageAndIntegrity(text: string, prompt: string = ''): TextIntegrityAnalysis {
  const clean = (text || '').trim();
  const explicitNonEnglish = /\[non[- ]english speech detected(?::\s*([^\]]+))?\]/i.exec(clean);

  if (!clean) {
    return {
      classification: 'empty',
      rawTokenCount: 0,
      alphaTokenCount: 0,
      validEnglishCount: 0,
      validEnglishRatio: 0,
      functionWordRatio: 0,
      romanizedIndicCount: 0,
      romanizedIndicRatio: 0,
      nonLatinTokenCount: 0,
      nonLatinRatio: 0,
      digitMixedRatio: 0,
      impossiblePhonotacticRatio: 0,
      symbolNoiseRatio: 0,
      uniqueValidEnglishCount: 0,
      uniqueValidEnglishRatio: 0,
      repeatedTrigramRatio: 0,
      duplicateSentenceRatio: 0,
      promptCopyOverlap: 0,
      unknownAlphaWords: [],
      spellingErrors: [],
      flags: ['empty_response']
    };
  }

  const rawTokens = clean.split(/\s+/).filter(Boolean);
  const rawTokenCount = rawTokens.length;

  // Detect keyboard-noise symbols (excluding normal punctuation . , ! ? : ; ' " - ( ) % £ $ € / &)
  const noiseSymbolMatches = clean.match(/[\[\]\\{}=<>^~|`@#*_]/g) || [];
  const symbolNoiseRatio = noiseSymbolMatches.length / Math.max(1, clean.length);

  // Detect embedded symbol clutter inside tokens (e.g., "b[oolw", "krlo[24", "]w,w]gniojtn", "p=3me'/,")
  let symbolCorruptedTokens = 0;
  let digitMixedCount = 0;
  let nonLatinTokenCount = 0;
  let gurmukhiChars = 0;
  let devanagariChars = 0;
  let arabicChars = 0;

  let alphaTokenCount = 0;
  let validEnglishCount = 0;
  let functionWordCount = 0;
  let romanizedIndicCount = 0;
  let impossibleCount = 0;

  const validEnglishList: string[] = [];
  const unknownAlphaWords: string[] = [];
  const spellingErrors: { word: string; correct: string }[] = [];

  for (let i = 0; i < rawTokens.length; i++) {
    const rawTok = rawTokens[i];
    if (/[a-zA-Z0-9][\[\]\\{}=<>^~|`@#*_][a-zA-Z0-9]?|[\[\]\\{}=<>^~|`@#*_][a-zA-Z0-9]/.test(rawTok)) {
      symbolCorruptedTokens++;
    }
    if (isDigitMixedToken(rawTok)) {
      digitMixedCount++;
    }

    const gMatches = rawTok.match(/[\u0A00-\u0A7F]/g);
    const dMatches = rawTok.match(/[\u0900-\u097F]/g);
    const aMatches = rawTok.match(/[\u0600-\u06FF]/g);
    const hasOtherNonLatin = /[\u0400-\u04FF\u4E00-\u9FFF\u0B80-\u0BFF\u0C00-\u0C7F\u0A80-\u0AFF\u0980-\u09FF\u3040-\u30FF\uAC00-\uD7AF]/.test(rawTok);
    if (gMatches) gurmukhiChars += gMatches.length;
    if (dMatches) devanagariChars += dMatches.length;
    if (aMatches) arabicChars += aMatches.length;
    if (gMatches || dMatches || aMatches || hasOtherNonLatin) {
      nonLatinTokenCount++;
      continue;
    }

    if (isPureNumericOrCurrencyToken(rawTok)) continue;

    const stripped = stripLeadingPunctuation(rawTok).replace(/\u2019/g, "'");
    if (!/[a-zA-Z]/.test(stripped)) continue;

    // Skip signature initials like "I.Bozyil" / "J.Smith" at the very end of a letter/essay
    if (i >= rawTokens.length - 2 && /^[A-Z]\.[A-Z][a-z]{1,18}$/.test(stripped)) {
      continue;
    }

    // Handle slash-joined English tokens like "Sir/Madam" or "and/or" without flagging as typos
    if (/^[a-zA-Z]+\/[a-zA-Z]+$/.test(stripped)) {
      const parts = stripped.split('/');
      if (parts.every(p => isRecognizedEnglishWord(p.toLowerCase()))) {
        alphaTokenCount++;
        validEnglishCount++;
        validEnglishList.push(parts[0].toLowerCase());
        continue;
      }
    }

    // Tokens containing internal digits are already counted as digitMixed (not valid English)
    if (/\d/.test(stripped)) {
      alphaTokenCount++;
      continue;
    }

    alphaTokenCount++;
    const lower = stripped.toLowerCase();

    // Check common misspellings FIRST (so "poplation" or "belive" are flagged as spelling errors, not unknown gibberish)
    if (COMMON_SPELLING_MAP[lower] && !CORE_ENGLISH_WORDS.has(lower)) {
      spellingErrors.push({ word: stripped, correct: COMMON_SPELLING_MAP[lower] });
      continue;
    }

    if (hasImpossiblePhonotactics(lower)) {
      impossibleCount++;
      unknownAlphaWords.push(stripped);
      continue;
    }

    const isEnglish = isRecognizedEnglishWord(lower);
    const isIndicMarker = ROMANIZED_INDIC_MARKERS.has(lower);

    if (isEnglish) {
      validEnglishCount++;
      validEnglishList.push(lower);
      if (FUNCTION_WORDS.has(lower)) functionWordCount++;
    } else if (isIndicMarker) {
      romanizedIndicCount++;
    } else {
      // Check capitalized proper noun mid-sentence or after Dear/Mr./Mrs. (e.g., "Amritsar", "Henderson", "Oakwood", "Gurpreet")
      const prevTok = i > 0 ? rawTokens[i - 1].toLowerCase() : '';
      const isLikelyProperNoun =
        /^[A-Z][a-z]{2,18}$/.test(stripped) &&
        !hasImpossiblePhonotactics(lower) &&
        (/[aeiouy]/.test(lower)) &&
        !/[.,;:!?]$/.test(i > 0 ? rawTokens[i - 1] : '') &&
        (i > 0 || /^(dear|mr|mrs|ms|dr)/.test(prevTok));
      const isGreetingName = /^[A-Z][a-z]{2,18}$/.test(stripped) && /^(dear|mr\.?|mrs\.?|ms\.?|dr\.?|from|in|at|near|to|visit|named|called)$/.test(prevTok);

      if (isLikelyProperNoun || isGreetingName) {
        // Defer proper-noun forgiveness to overall English ratio check below
        validEnglishCount += 0.5;
      } else {
        unknownAlphaWords.push(stripped);
      }
    }
  }

  const effectiveAlpha = Math.max(1, alphaTokenCount);
  const validEnglishRatio = Math.min(1, validEnglishCount / effectiveAlpha);
  const functionWordRatio = functionWordCount / effectiveAlpha;
  const romanizedIndicRatio = romanizedIndicCount / effectiveAlpha;
  const nonLatinRatio = nonLatinTokenCount / Math.max(1, rawTokenCount);
  const digitMixedRatio = (digitMixedCount + symbolCorruptedTokens) / Math.max(1, rawTokenCount);
  const impossiblePhonotacticRatio = impossibleCount / effectiveAlpha;

  const uniqueValidEnglishCount = new Set(validEnglishList).size;
  const uniqueValidEnglishRatio = validEnglishList.length > 0 ? uniqueValidEnglishCount / validEnglishList.length : 0;

  // Repetition analysis (trigrams + duplicate sentences)
  const allNormTokens = clean.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(Boolean);
  let repeatedTrigramRatio = 0;
  if (allNormTokens.length >= 12) {
    const trigramCounts = new Map<string, number>();
    let totalTrigrams = 0;
    for (let i = 0; i <= allNormTokens.length - 3; i++) {
      const tg = `${allNormTokens[i]} ${allNormTokens[i + 1]} ${allNormTokens[i + 2]}`;
      trigramCounts.set(tg, (trigramCounts.get(tg) || 0) + 1);
      totalTrigrams++;
    }
    let repeatedOccurrences = 0;
    trigramCounts.forEach(cnt => {
      if (cnt > 1) repeatedOccurrences += cnt - 1;
    });
    repeatedTrigramRatio = repeatedOccurrences / Math.max(1, totalTrigrams);
  }

  // Non-function single-word spam check
  const contentWordCounts = new Map<string, number>();
  for (const w of allNormTokens) {
    if (w.length >= 2 && !FUNCTION_WORDS.has(w)) {
      contentWordCounts.set(w, (contentWordCounts.get(w) || 0) + 1);
    }
  }
  let topContentWordRatio = 0;
  contentWordCounts.forEach(cnt => {
    const r = cnt / Math.max(1, allNormTokens.length);
    if (r > topContentWordRatio) topContentWordRatio = r;
  });

  // Duplicate sentences check
  const rawSentences = clean.split(/[.!?\n]+/).map(s => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()).filter(s => s.length >= 10);
  let duplicateSentenceRatio = 0;
  if (rawSentences.length >= 3) {
    const uniqSent = new Set(rawSentences).size;
    duplicateSentenceRatio = (rawSentences.length - uniqSent) / rawSentences.length;
  }

  // Prompt copy overlap (4-gram overlap)
  let promptCopyOverlap = 0;
  const promptNorm = (prompt || '').toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(Boolean);
  if (promptNorm.length >= 8 && allNormTokens.length >= 8) {
    const prompt4Grams = new Set<string>();
    for (let i = 0; i <= promptNorm.length - 4; i++) {
      prompt4Grams.add(`${promptNorm[i]} ${promptNorm[i + 1]} ${promptNorm[i + 2]} ${promptNorm[i + 3]}`);
    }
    let matched = 0;
    const total = Math.max(1, allNormTokens.length - 3);
    for (let i = 0; i <= allNormTokens.length - 4; i++) {
      const g = `${allNormTokens[i]} ${allNormTokens[i + 1]} ${allNormTokens[i + 2]} ${allNormTokens[i + 3]}`;
      if (prompt4Grams.has(g)) matched++;
    }
    promptCopyOverlap = matched / total;
  }

  // Detect non-English language label
  let detectedLanguageLabel: string | undefined;
  if (explicitNonEnglish) {
    detectedLanguageLabel = (explicitNonEnglish[1] || 'Non-English').trim();
  } else if (gurmukhiChars >= 3) {
    detectedLanguageLabel = 'Punjabi (Gurmukhi script)';
  } else if (devanagariChars >= 3) {
    detectedLanguageLabel = 'Hindi / Devanagari script';
  } else if (arabicChars >= 3) {
    detectedLanguageLabel = 'Arabic / Urdu / Shahmukhi script';
  } else if (nonLatinRatio >= 0.25) {
    detectedLanguageLabel = 'Non-English script';
  } else if (romanizedIndicCount >= 3 && romanizedIndicRatio >= 0.16 && functionWordRatio < 0.20) {
    detectedLanguageLabel = 'Romanized Punjabi / Hindi';
  }

  // Determine classification with strict anti-gaming thresholds (zero bias against Indian/Punjabi accents or names in English!)
  const flags: string[] = [];
  let classification: TextIntegrityAnalysis['classification'] = 'valid_english';

  if (
    explicitNonEnglish ||
    nonLatinRatio >= 0.25 ||
    (romanizedIndicCount >= 3 && romanizedIndicRatio >= 0.16 && functionWordRatio < 0.20) ||
    (romanizedIndicCount >= 5 && romanizedIndicRatio >= 0.25)
  ) {
    classification = 'non_english';
    flags.push('non_english_response');
  } else if (
    symbolNoiseRatio >= 0.03 ||
    digitMixedRatio >= 0.14 ||
    impossiblePhonotacticRatio >= 0.18 ||
    (rawTokenCount >= 8 && validEnglishRatio < 0.45 && spellingErrors.length / effectiveAlpha < 0.25) ||
    (rawTokenCount >= 20 && functionWordRatio < 0.08 && spellingErrors.length < 4)
  ) {
    classification = 'gibberish';
    flags.push('gibberish_or_random_input');
  } else if (
    (allNormTokens.length >= 20 && repeatedTrigramRatio >= 0.42) ||
    (allNormTokens.length >= 12 && topContentWordRatio >= 0.28) ||
    (rawSentences.length >= 3 && duplicateSentenceRatio >= 0.45) ||
    (allNormTokens.length >= 20 && uniqueValidEnglishCount <= 6)
  ) {
    classification = 'repetition_spam';
    flags.push('excessive_repetition_spam');
  } else if (
    allNormTokens.length >= 20 &&
    promptCopyOverlap >= 0.55 &&
    Math.round(allNormTokens.length * (1 - promptCopyOverlap)) < 30
  ) {
    classification = 'copied_prompt';
    flags.push('copied_prompt_text');
  } else if (
    unknownAlphaWords.length / effectiveAlpha > 0.35 &&
    spellingErrors.length / effectiveAlpha < 0.20 &&
    functionWordRatio < 0.14
  ) {
    classification = 'gibberish';
    flags.push('unintelligible_non_english_tokens');
  }

  return {
    classification,
    rawTokenCount,
    alphaTokenCount,
    validEnglishCount: Math.round(validEnglishCount),
    validEnglishRatio,
    functionWordRatio,
    romanizedIndicCount,
    romanizedIndicRatio,
    nonLatinTokenCount,
    nonLatinRatio,
    digitMixedRatio,
    impossiblePhonotacticRatio,
    symbolNoiseRatio,
    uniqueValidEnglishCount,
    uniqueValidEnglishRatio,
    repeatedTrigramRatio,
    duplicateSentenceRatio,
    promptCopyOverlap,
    unknownAlphaWords,
    spellingErrors,
    detectedLanguageLabel,
    flags
  };
}

function checkPromptTopicRelevance(
  prompt: string,
  text: string
): { relevant: boolean; directMatches: number; sharedDomains: string[] } {
  const cleanPrompt = (prompt || '').toLowerCase();
  if (!cleanPrompt || cleanPrompt.length < 15) {
    return { relevant: true, directMatches: 0, sharedDomains: [] };
  }

  const promptWords = cleanPrompt
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 4 && !PROMPT_STOPWORDS.has(w));
  const uniquePromptTerms = Array.from(new Set(promptWords));

  // If prompt is a generic title like "Academic T1 Chart" or "Task 2 Essay" (< 3 meaningful terms), skip off-topic cap
  if (uniquePromptTerms.length < 3) {
    return { relevant: true, directMatches: 0, sharedDomains: [] };
  }

  const textWords = new Set(
    (text || '')
      .toLowerCase()
      .replace(/[^a-z\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 3)
  );

  let directMatches = 0;
  for (const term of uniquePromptTerms) {
    const stem = term.slice(0, Math.min(5, term.length));
    for (const tw of textWords) {
      if (tw === term || (stem.length >= 4 && tw.startsWith(stem))) {
        directMatches++;
        break;
      }
    }
  }

  const sharedDomains: string[] = [];
  for (const [domain, keywords] of Object.entries(TOPIC_DOMAINS)) {
    const promptHas = keywords.some(k => promptWords.includes(k));
    const textHits = keywords.filter(k => textWords.has(k)).length;
    if (promptHas && textHits >= 2) sharedDomains.push(domain);
  }

  const relevant = directMatches >= 1 || sharedDomains.length >= 1;
  return { relevant, directMatches, sharedDomains };
}

function countGrammarErrors(cleanText: string): { errors: { original: string; suggestion: string; rule: string }[]; errorCount: number } {
  const errors: { original: string; suggestion: string; rule: string }[] = [];
  const rules: Array<{ pattern: RegExp; suggestion: (m: string) => string; rule: string }> = [
    {
      pattern: /\b(?:are|is)\s+become\b/gi,
      suggestion: () => 'have become / has become',
      rule: 'Use present perfect (have/has + past participle) rather than "are/is become".'
    },
    {
      pattern: /\b(?:are|is)\s+need\b/gi,
      suggestion: () => 'need / require',
      rule: 'Use the direct active verb ("people need..."), not "are need".'
    },
    {
      pattern: /\bshould\s+attention\b/gi,
      suggestion: () => 'should pay attention to / should address',
      rule: '"Attention" is a noun; pair it with "pay attention to" or use "address".'
    },
    {
      pattern: /\bsalary\s+has\s+low\b/gi,
      suggestion: () => 'salaries are low',
      rule: 'Use the linking verb "be" with adjectives ("salaries are low").'
    },
    {
      pattern: /\bpoplation\s+are\s+many\s+incres\b|\bpopulation\s+are\s+many\s+increas\w*/gi,
      suggestion: () => 'the population is increasing rapidly',
      rule: 'Singular collective noun "population" takes a singular verb ("is").'
    },
    {
      pattern: /\bI\s+am\s+agree\b/gi,
      suggestion: () => 'I agree',
      rule: '"Agree" is a verb; do not pair it with "am".'
    },
    {
      pattern: /\bmore\s+(better|easier|harder|bigger|smaller|faster|slower|worse|higher|lower|cheaper|richer|poorer)\b/gi,
      suggestion: (m) => m.replace(/^more\s+/i, ''),
      rule: 'Avoid double comparatives; drop "more" before "-er" / irregular comparatives.'
    },
    {
      pattern: /\b(he|she|it)\s+(go|come|make|take|have|do|need|want|work|live|like|say|give|get|know|think|play|eat|study|use)\b(?!\s+to\b)/gi,
      suggestion: (m) => {
        const [subj, verb] = m.split(/\s+/);
        if (verb.toLowerCase() === 'have') return `${subj} has`;
        if (verb.toLowerCase() === 'do') return `${subj} does`;
        if (verb.toLowerCase() === 'go') return `${subj} goes`;
        if (verb.toLowerCase() === 'study') return `${subj} studies`;
        return `${subj} ${verb}s`;
      },
      rule: 'Third-person singular subjects (he/she/it) require the "-s/-es" verb form in present simple.'
    },
    {
      pattern: /\b(people|students|they|children|governments|workers|many\s+people)\s+(is|was|has|goes|does|makes|needs|wants|lives|works)\b/gi,
      suggestion: (m) => {
        const parts = m.split(/\s+/);
        const verb = parts.pop()!.toLowerCase();
        const map: Record<string, string> = {
          is: 'are', was: 'were', has: 'have', goes: 'go', does: 'do',
          makes: 'make', needs: 'need', wants: 'want', lives: 'live', works: 'work'
        };
        return `${parts.join(' ')} ${map[verb] || verb}`;
      },
      rule: 'Plural subjects require plural verb forms (are/were/have/base verb).'
    },
    {
      pattern: /\bdon['’]t\s+(?:no|nothing|never)\b|\bdidn['’]t\s+(?:went|made|had|came|saw|ate|took|wrote|done)\b/gi,
      suggestion: () => 'use standard negative + base verb form',
      rule: 'Avoid double negatives and always use the base verb after "did/didn’t".'
    },
    {
      pattern: /\b(?:has|have)\s+(went|came|saw|wrote|ate|took|broke|chose|drove|spoke)\b/gi,
      suggestion: (m) => {
        const parts = m.split(/\s+/);
        const map: Record<string, string> = {
          went: 'gone', came: 'come', saw: 'seen', wrote: 'written', ate: 'eaten',
          took: 'taken', broke: 'broken', chose: 'chosen', drove: 'driven', spoke: 'spoken'
        };
        return `${parts[0]} ${map[parts[1].toLowerCase()] || parts[1]}`;
      },
      rule: 'Present perfect ("has/have") requires the past participle form.'
    },
    {
      pattern: /\b(?:can|could|will|would|should|must|may|might)\s+to\s+[a-z]+\b/gi,
      suggestion: (m) => m.replace(/\s+to\s+/i, ' '),
      rule: 'Modal verbs (can, will, should, must) are followed directly by the bare infinitive without "to".'
    },
    {
      pattern: /\bvery\s+much\s+(good|bad|big|small|important|nice|happy|sad|fast|slow|easy|hard)\b/gi,
      suggestion: (m) => m.replace(/very\s+much\s+/i, 'very '),
      rule: 'Use "very" directly before adjectives rather than "very much".'
    },
    {
      pattern: /\b(?:informations|advices|equipments|furnitures|knowledges|childrens|peoples|womens|mans)\b/gi,
      suggestion: (m) => {
        const low = m.toLowerCase();
        const map: Record<string, string> = {
          informations: 'information', advices: 'advice', equipments: 'equipment',
          furnitures: 'furniture', knowledges: 'knowledge', childrens: 'children',
          peoples: 'people', womens: 'women', mans: 'men'
        };
        return map[low] || m;
      },
      rule: 'Uncountable nouns and irregular plurals do not take an "-s" suffix.'
    },
    {
      pattern: /\ba\s+(apple|orange|umbrella|university|example|idea|issue|increase|important|easy|old|urban|hour|egg|accident|advantage|airport|apartment)\b/gi,
      suggestion: (m) => {
        if (/university/i.test(m)) return m; // "a university" is correct!
        return m.replace(/^a\s+/i, 'an ');
      },
      rule: 'Use "an" before vowel sounds.'
    },
    {
      pattern: /\b(?:also\s+and|but\s+however|so\s+therefore|although[^.]{3,50}\bbut\b)\b/gi,
      suggestion: () => 'use only one contrasting/linking conjunction per clause',
      rule: 'Do not pair "although" with "but" or stack redundant linkers in the same clause.'
    },
    {
      pattern: /\b(?:every\s+peoples?|many\s+student\b|many\s+people\s+think\s+that\s+it\s+good|it\s+very\s+(?:good|bad|important))\b/gi,
      suggestion: () => 'add the linking verb "is" and correct plural agreement',
      rule: 'English clauses require an explicit verb (e.g., "it is very important").'
    },
    {
      pattern: /\b(?:people|student|teacher|child|friend|car|bus|government)\s+(?:very|so|too|always|never)\s+(?:good|bad|big|small|important|happy|sad|expensive|cheap)\b/gi,
      suggestion: () => 'include a linking verb ("is/are") before the adjective',
      rule: 'Missing copula verb ("is/are") makes the clause ungrammatical.'
    },
    {
      pattern: /\b(?:there\s+are\s+many\s+(?:problem|reason|benefit|advantage|student|car|bus|people|thing|job|school|hospital))\b/gi,
      suggestion: (m) => m.endsWith('people') ? m : `${m}s`,
      rule: 'Use a plural noun after "many" / "there are many".'
    },
    {
      pattern: /\b(?:i\s+am\s+live|i\s+am\s+work|i\s+am\s+study|i\s+am\s+like|i\s+am\s+want|they\s+are\s+go|we\s+are\s+go)\b/gi,
      suggestion: (m) => m.replace(/\b(?:am|are)\s+/i, ''),
      rule: 'Use present simple directly ("I live", "they go"), not "am/are + base verb".'
    },
    {
      pattern: /\b(?:it\s+depend\b|that\s+depend\b|this\s+show\b|chart\s+show\b|graph\s+show\b|table\s+show\b|diagram\s+show\b)\b/gi,
      suggestion: (m) => `${m}s`,
      rule: 'Singular subject requires "-s" on present simple verbs ("shows", "depends").'
    },
    {
      pattern: /\b(?:was\s+go|were\s+go|was\s+went|were\s+went|didn['’]t\s+knew|didn['’]t\s+had|didn['’]t\s+wanted)\b/gi,
      suggestion: () => 'use correct past simple or "didn’t + base verb"',
      rule: 'Incorrect past tense auxiliary combination.'
    },
    {
      pattern: /\b(?:i)\s+(?:think|like|live|work|go|am|was|have|can|want|went)\b/g,
      suggestion: (m) => m.replace(/^i\b/, 'I'),
      rule: 'Always capitalize the pronoun "I" in written English.'
    },
    // General high-frequency IELTS learner grammar errors (quantifiers, comparatives, articles, prepositions, indirect questions, sign-offs, contractions)
    {
      pattern: /\bamount\s+of\s+(?:children|people|students|trips|cars|buses|workers|users|trees|books|houses|jobs|days|years|times|hours|minutes|dollars|pounds|passengers|visitors|tourists|families)\b/gi,
      suggestion: (m) => m.replace(/^amount\s+of/i, 'number of'),
      rule: 'Use "number of" (not "amount of") with countable plural nouns.'
    },
    {
      pattern: /\bthe\s+most\s+number\s+of\b/gi,
      suggestion: () => 'the highest / largest number of',
      rule: 'Use "the highest number of" or "the largest number of" instead of "the most number of".'
    },
    {
      pattern: /\b(?:significant|dramatic|considerable|slight|sharp|substantial|moderate|rapid|steady|marginal)\s+(?:higher|lower|greater|larger|smaller|more|less|better|worse|faster|slower)\b/gi,
      suggestion: (m) => {
        const [adj, comp] = m.split(/\s+/);
        return `${adj}ly ${comp}`;
      },
      rule: 'Use an adverb ("significantly higher", "slightly lower") to modify a comparative adjective.'
    },
    {
      pattern: /\bhow\s+(?:harmful|important|useful|dangerous|good|bad|easy|hard|difficult|big|small)\s+is\s+(?:to|for)\b/gi,
      suggestion: (m) => m.replace(/\bis\s+/i, 'it is '),
      rule: 'Indirect questions require an explicit dummy subject ("how harmful it is to...").'
    },
    {
      pattern: /\bwhat\s+(?:they|we|you|people)\s+(?:wants|needs|likes|uses|does|goes|makes)\b/gi,
      suggestion: (m) => m.replace(/s$/i, ''),
      rule: 'Plural subjects (they/we/people) and "you" take the base verb without "-s".'
    },
    {
      pattern: /\b(?:the\s+(?:most\s+)?number\s+of|total\s+number\s+of)\b[^.?!]{1,50}\b(?:were|are)\b/gi,
      suggestion: (m) => m.replace(/\b(were|are)\b$/i, (v) => v.toLowerCase() === 'were' ? 'was' : 'is'),
      rule: '"The number of + plural noun" takes a singular verb ("was" / "is").'
    },
    {
      pattern: /\b(?:use|take|drive|ride)\s+(?:bus|car|train|bike|bicycle|care)\b(?!\s+(?:of|to|for|in|on|by|and|or|ticket|fare|pass|lane|stop|station|service|services|route|routes|card|cards|app|apps|system|network|model|drivers?|parks?|wash|accidents?)\b)/gi,
      suggestion: (m) => m.replace(/\s+(bus|car|train|bike|bicycle|care)$/i, ' the $1'),
      rule: 'Singular countable nouns require a determiner ("use the bus", "travel by bus") or plural form.'
    },
    {
      pattern: /\bresponsible\s+of\b/gi,
      suggestion: () => 'responsible for',
      rule: 'The adjective "responsible" is followed by the preposition "for", not "of".'
    },
    {
      pattern: /\bimpact\s+in\s+(?:our|the|their|my|his|her|society|people|public)\b/gi,
      suggestion: (m) => m.replace(/\bin\b/i, 'on'),
      rule: 'Use "impact on" rather than "impact in".'
    },
    {
      pattern: /\bprevents?\s+(?:people|students|children|us|them|him|her|workers)\s+to\s+[a-z]+\b/gi,
      suggestion: (m) => m.replace(/\bto\s+([a-z]+)$/i, 'from $1ing'),
      rule: 'Use "prevent someone from doing something", not "prevent someone to do".'
    },
    {
      pattern: /\bchange\s+me\s+(?:a|an)\b/gi,
      suggestion: (m) => m.replace(/change\s+me/i, 'move me to'),
      rule: 'Use "move me to a single room" or "give me a different room" instead of "change me a room".'
    },
    {
      pattern: /\brequest\s+you\s+can\b/gi,
      suggestion: () => 'request that you',
      rule: 'Use "request that you + base verb" or "would like to ask if you could".'
    },
    {
      pattern: /\bhave\s+been\s+asked\s+(?:her|him|them|you)\b/gi,
      suggestion: (m) => m.replace(/have\s+been\s+asked/i, 'have asked'),
      rule: 'Use active present perfect ("I have asked her"), not passive ("I have been asked her").'
    },
    {
      pattern: /\b(?:everybody|everyone|somebody|someone|nobody|anybody|anyone)\b(?:,\s*[^.,!?]{1,28},)?\s+(?:know|have|are|were|want|need|like|think|go|do|make|say|get|live|work)\b/gi,
      suggestion: (m) => m.replace(/\b(know|have|are|were|want|need|like|think|go|do|make|say|get|live|work)$/i, (v) => {
        const map: Record<string, string> = { have: 'has', are: 'is', were: 'was', go: 'goes', do: 'does' };
        return map[v.toLowerCase()] || `${v}s`;
      }),
      rule: 'Indefinite pronouns (everybody/everyone/someone) take singular verbs ("knows", "has", "is").'
    },
    {
      pattern: /\b(?:dont|cant|wont|doesnt|didnt|isnt|arent|wasnt|werent|havent|hasnt|couldnt|wouldnt|shouldnt|thats)\b/gi,
      suggestion: (m) => {
        const low = m.toLowerCase();
        if (low === 'thats') return "that's";
        if (low === 'wont') return "won't";
        return `${m.slice(0, -1)}'t`;
      },
      rule: 'Insert the missing apostrophe in contractions (or avoid contractions in formal essays).'
    },
    {
      pattern: /\bYour\s+(?:faithfully|sincerely)\b/g,
      suggestion: (m) => m.replace(/^Your\b/, 'Yours'),
      rule: 'Standard letter closings use "Yours faithfully," or "Yours sincerely,".'
    },
    {
      pattern: /\b(?:overall|however|moreover|furthermore|therefore|nevertheless|meanwhile|finally|firstly|secondly|in\s+contrast|in\s+addition),\s+(?:The|At|In|By|For|It|They|We|He|She|There|This|These|Those)\b/g,
      suggestion: (m) => {
        const [prefix, cap] = m.split(/,\s+/);
        return `${prefix}, ${cap.toLowerCase()}`;
      },
      rule: 'Do not capitalize common words directly after a comma.'
    },
    {
      pattern: /(?<=[.!?]\s+)(?:Even|Also|Because)\s+(?:borrows|makes|takes|gives|uses|goes|comes|wants|needs|says|works|lives)\b/g,
      suggestion: (m) => `She/He ${m.toLowerCase()}`,
      rule: 'Include an explicit subject before the verb in every English sentence.'
    },
    {
      pattern: /\b(?:in|at|to)\s+other\s+(?:place|country|city|way|time|room|school)\b/gi,
      suggestion: (m) => m.replace(/\bother\b/i, 'another'),
      rule: 'Use "another" before singular countable nouns ("in another place").'
    },
    {
      pattern: /\b(?:information|data|evidence|research)\s+showed\s+in\b/gi,
      suggestion: (m) => m.replace(/\bshowed\b/i, 'shown'),
      rule: 'Use the past participle ("shown") in reduced passive clauses ("information shown in").'
    },
    {
      pattern: /\b(?:new\s+discovers|example\s+how|has\s+friend\s+visiting|to\s+end\s+from|past\s+to\s+years|their\s+necessity\s+are)\b/gi,
      suggestion: (m) => {
        const low = m.toLowerCase();
        if (low.includes('discovers')) return 'new discoveries';
        if (low.includes('example how')) return 'example of how';
        if (low.includes('friend visiting')) return 'has friends visiting';
        if (low.includes('to end from')) return 'to and from';
        if (low.includes('past to years')) return 'past two years';
        return 'their needs are';
      },
      rule: 'Correct the word form, plural, or preposition to convey clear meaning.'
    }
  ];

  let errorCount = 0;
  const matchedSpans: Array<[number, number]> = [];
  const overlapsExisting = (start: number, end: number) =>
    matchedSpans.some(([s, e]) => start < e && end > s);

  for (const r of rules) {
    // Filter out valid "a university" and deduplicate overlapping spans
    const matches = Array.from(cleanText.matchAll(r.pattern)).filter(m => {
      if (/^a\s+university$/i.test(m[0])) return false;
      const start = m.index ?? -1;
      const end = start >= 0 ? start + m[0].length : -1;
      if (start >= 0 && overlapsExisting(start, end)) return false;
      return true;
    });
    if (matches.length > 0) {
      for (const m of matches) {
        const start = m.index ?? -1;
        if (start >= 0) matchedSpans.push([start, start + m[0].length]);
      }
      errorCount += matches.length;
      const sample = matches[0][0];
      errors.push({
        original: sample,
        suggestion: r.suggestion(sample),
        rule: r.rule
      });
    }
  }

  return { errors, errorCount };
}

function clampBand(score: number): number {
  if (!Number.isFinite(score) || score <= 0) return 0.0;
  return roundIeltsBand(Math.min(9.0, Math.max(0.0, score)));
}

// ============================================================================
// SPEAKING EVALUATOR (REALISTIC, ANTI-GAMING, LANGUAGE-VERIFIED)
// ============================================================================

function stripSpeakingMetadataAndPlaceholders(transcript: string): {
  speechOnly: string;
  placeholderCount: number;
} {
  let placeholderCount = 0;
  const raw = String(transcript || '');
  const placeholderRegex =
    /A\s*\(\d+s\s+audio\s+recorded\s*[—\-–]\s*pending\s+speech-to-text\s+transcription\)|\[(?:inaudible|silence|silent|music|noise|no\s+speech|unintelligible)\]/gi;
  const matches = raw.match(placeholderRegex);
  if (matches) placeholderCount = matches.length;

  const speechOnly = raw
    .replace(placeholderRegex, ' ')
    .replace(/\[Part\s*\d+[^\]]*\]/gi, ' ')
    .replace(/^\s*Q:\s*.*$/gim, ' ')
    .replace(/\bA\s*\(\d+s\):\s*/gi, ' ')
    .replace(/\b(?:no\s+audible\s+english\s+speech\s+detected|pending\s+speech-to-text\s+transcription)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return { speechOnly, placeholderCount };
}

export function performLinguisticSpeakingEvaluation(
  prompt: string,
  transcript: string,
  durationSeconds: number
): LinguisticReport {
  const { speechOnly, placeholderCount } = stripSpeakingMetadataAndPlaceholders(transcript);
  const words = speechOnly ? speechOnly.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const duration = Math.max(1, Math.round(durationSeconds || 0));
  const wordsPerMinute = wordCount > 0 ? Math.round((wordCount / duration) * 60) : 0;
  const evaluatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

  // 1. Silence / untranscribed / placeholder-only check
  if (wordCount === 0) {
    const reason =
      placeholderCount > 0
        ? 'Audio was recorded, but no audible English speech could be transcribed (silence, background noise, or pending transcription).'
        : 'No scorable candidate speech transcript detected.';
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
      integrityFlags: [placeholderCount > 0 ? 'insufficient_evidence_untranscribed' : 'empty_transcript'],
      modelUsed: 'Browsera Speaking Practice Engine (Strict IELTS Criteria)',
      evaluatedAt,
      overallBand: 0.0,
      wordCount: 0,
      criteriaScores: [
        { name: 'Fluency and Coherence', score: 0.0, description: reason },
        { name: 'Lexical Resource', score: 0.0, description: 'No intelligible English vocabulary captured for evaluation.' },
        { name: 'Grammatical Range and Accuracy', score: 0.0, description: 'No English sentence structures captured.' },
        { name: 'Pronunciation', score: 0.0, description: 'Insufficient audio evidence: no transcribed English speech available.' }
      ],
      strengths: [],
      areasToImprove: [
        'Ensure your microphone picks up clear English speech and verify transcription before completing the test.',
        'Speak in full, connected English sentences across Parts 1, 2, and 3.'
      ],
      detailedFeedback: `${reason} Band 0.0 assigned due to insufficient scorable speech evidence.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  // 2. Language, gibberish, and repetition integrity checks
  const integrity = analyzeLanguageAndIntegrity(speechOnly, prompt);

  if (integrity.classification === 'non_english') {
    const langLabel = integrity.detectedLanguageLabel || 'a non-English language';
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
      integrityFlags: integrity.flags,
      modelUsed: 'Browsera Speaking Practice Engine (Strict IELTS Criteria)',
      evaluatedAt,
      overallBand: 0.0,
      wordCount,
      criteriaScores: [
        {
          name: 'Fluency and Coherence',
          score: 0.0,
          description: `Response appears to be predominantly in ${langLabel} rather than English. IELTS Speaking can only be assessed on English speech.`
        },
        {
          name: 'Lexical Resource',
          score: 0.0,
          description: `Insufficient English vocabulary (${integrity.validEnglishCount} recognized English tokens out of ${integrity.alphaTokenCount}).`
        },
        {
          name: 'Grammatical Range and Accuracy',
          score: 0.0,
          description: 'Cannot assess English grammatical range from non-English speech.'
        },
        {
          name: 'Pronunciation',
          score: 0.0,
          description: 'Cannot score English pronunciation because the response was not delivered in English.'
        }
      ],
      strengths: [],
      areasToImprove: [
        'IELTS Speaking must be answered in English. Note that regional accents (such as Indian or Punjabi accents) are fully accepted when speaking English.',
        'Respond to every examiner question with clear, connected English sentences.'
      ],
      detailedFeedback: `Estimated Practice Band 0.0: Detected predominantly ${langLabel} instead of English. Under official IELTS assessment rules, responses not delivered in English cannot be awarded English proficiency band scores. (Speaking English with a natural Indian/Punjabi accent is never penalized.)`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  if (integrity.classification === 'gibberish') {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
      integrityFlags: integrity.flags,
      modelUsed: 'Browsera Speaking Practice Engine (Strict IELTS Criteria)',
      evaluatedAt,
      overallBand: 0.5,
      wordCount,
      criteriaScores: [
        { name: 'Fluency and Coherence', score: 0.5, description: 'Transcript contains largely unintelligible fragments or random non-English tokens.' },
        { name: 'Lexical Resource', score: 0.5, description: `Very low recognized English vocabulary (${integrity.validEnglishCount} valid English words).` },
        { name: 'Grammatical Range and Accuracy', score: 0.5, description: 'No coherent English grammatical structures detected.' },
        { name: 'Pronunciation', score: 0.5, description: 'Speech could not be reliably understood as intelligible English words.' }
      ],
      strengths: [],
      areasToImprove: [
        'Speak clearly into your microphone in natural, complete English sentences.',
        'Avoid background noise or disconnected sounds during recording.'
      ],
      detailedFeedback: `Estimated Practice Band 0.5: The captured transcript contained predominantly unintelligible or non-English tokens (${(integrity.validEnglishRatio * 100).toFixed(0)}% recognized English).`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  if (integrity.classification === 'repetition_spam') {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
      integrityFlags: integrity.flags,
      modelUsed: 'Browsera Speaking Practice Engine (Strict IELTS Criteria)',
      evaluatedAt,
      overallBand: 1.5,
      wordCount,
      criteriaScores: [
        { name: 'Fluency and Coherence', score: 1.5, description: 'Severe repetition of the same word or phrase prevents meaningful discourse.' },
        { name: 'Lexical Resource', score: 1.5, description: `Only ${integrity.uniqueValidEnglishCount} unique recognized English word(s) produced.` },
        { name: 'Grammatical Range and Accuracy', score: 1.5, description: 'Repeated fragments do not demonstrate grammatical control.' },
        { name: 'Pronunciation', score: 1.5, description: 'Insufficient varied English speech to assess pronunciation features.' }
      ],
      strengths: [],
      areasToImprove: [
        'Avoid repeating the same words or sentences; add reasons, personal examples, and contrasting ideas.',
        'Develop each answer naturally across 2–4 different sentences.'
      ],
      detailedFeedback: `Estimated Practice Band 1.5: Excessive repetition detected (${integrity.uniqueValidEnglishCount} distinct English words across ${wordCount} tokens).`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  const effectiveEnglishWords = integrity.validEnglishCount;

  // 3. Extremely short English fragment
  if (effectiveEnglishWords < 15) {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
      integrityFlags: ['very_short_sample'],
      modelUsed: 'Browsera Speaking Practice Engine (Strict IELTS Criteria)',
      evaluatedAt,
      overallBand: effectiveEnglishWords < 5 ? 1.0 : 1.5,
      wordCount,
      criteriaScores: [
        { name: 'Fluency and Coherence', score: effectiveEnglishWords < 5 ? 1.0 : 1.5, description: `Very short English sample (${effectiveEnglishWords} valid words in ${duration}s). Extended speech is required.` },
        { name: 'Lexical Resource', score: effectiveEnglishWords < 5 ? 1.0 : 1.5, description: 'Too few English words spoken to demonstrate vocabulary range.' },
        { name: 'Grammatical Range and Accuracy', score: 1.0, description: 'Insufficient spoken clauses to evaluate grammatical control.' },
        { name: 'Pronunciation', score: 1.5, description: 'Sample too brief for pronunciation assessment; acoustic audio review required.' }
      ],
      strengths: [],
      areasToImprove: [
        'Aim for 2–4 connected sentences in Part 1 and Part 3, and 1–2 full minutes on the Part 2 cue card.',
        'Use concrete examples and linking expressions ("for instance", "however") to extend answers.'
      ],
      detailedFeedback: `Recorded ${effectiveEnglishWords} recognizable English words across ${duration} seconds. Develop longer, connected answers across all three speaking parts.`,
      grammarFixes: [
        {
          original: speechOnly,
          suggestion: `${speechOnly.replace(/[.!?]+$/, '')} — For example, in my daily experience, this makes a noticeable difference because...`,
          rule: 'Extend short statements with a reason ("because") and a specific real-life example.'
        }
      ],
      vocabularyUpgrades: []
    };
  }

  // 4. Genuine English speech evaluation
  const lowerClean = speechOnly.toLowerCase();
  const normalizedTokens = words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean);
  const recognizedTokens = normalizedTokens.filter(w => isRecognizedEnglishWord(w));
  const uniqueRecognized = new Set(recognizedTokens).size;
  const ttr = uniqueRecognized / Math.max(1, recognizedTokens.length);
  const fillerCount = normalizedTokens.filter(w => /^(um+|uh+|er+|hmm+)$/.test(w)).length;
  const fillerRatio = fillerCount / Math.max(1, wordCount);

  const matchedAcademic = recognizedTokens.filter(w => ACADEMIC_KEYWORDS.has(w)).length;
  const uniqueAcademic = new Set(recognizedTokens.filter(w => ACADEMIC_KEYWORDS.has(w))).size;

  const matchedMarkersList = COHESIVE_MARKERS.filter(m => lowerClean.includes(m));
  const matchedMarkers = matchedMarkersList.length;

  const complexConjunctions = new Set(['because', 'although', 'whereas', 'while', 'if', 'unless', 'since', 'provided', 'which', 'who', 'where', 'when', 'whenever', 'wherever', 'though']);
  const complexCount = recognizedTokens.filter(w => complexConjunctions.has(w)).length;

  const { errors: grammarIssues, errorCount: rawGrammarErrorCount } = countGrammarErrors(speechOnly);
  const hasSlang = /\b(?:gonna|wanna|kinda|sorta)\b/i.test(speechOnly);
  const totalErrorCount = rawGrammarErrorCount + integrity.spellingErrors.length;
  const errorRatePer100 = (totalErrorCount / Math.max(1, effectiveEnglishWords)) * 100;
  const sentences = speechOnly.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);

  // Fluency & Coherence (FC)
  let fcScore = 4.0;
  if (effectiveEnglishWords >= 130 && wordsPerMinute >= 100 && wordsPerMinute <= 170 && matchedMarkers >= 3 && fillerRatio < 0.05) {
    fcScore = 7.5;
  } else if (effectiveEnglishWords >= 80 && wordsPerMinute >= 85 && matchedMarkers >= 2 && fillerRatio < 0.08) {
    fcScore = 7.0;
  } else if (effectiveEnglishWords >= 50 && wordsPerMinute >= 65 && matchedMarkers >= 1 && fillerRatio < 0.12) {
    fcScore = 6.0;
  } else if (effectiveEnglishWords >= 35 && matchedMarkers >= 1 && fillerRatio < 0.15) {
    fcScore = 5.5;
  } else if (effectiveEnglishWords >= 35 && wordsPerMinute >= 45 && fillerRatio < 0.18) {
    fcScore = 4.5;
  } else if (effectiveEnglishWords >= 22) {
    fcScore = 3.5;
  } else {
    fcScore = 3.0;
  }
  if (fillerRatio >= 0.15) fcScore = Math.min(fcScore, 4.0);
  if (wordsPerMinute < 30 && effectiveEnglishWords < 50) fcScore = Math.min(fcScore, 3.5);
  // Subtle length cap: authentic IELTS Speaking requires sustained discourse for Band 7+
  if (effectiveEnglishWords < 45) fcScore = Math.min(fcScore, 5.0);

  // Lexical Resource (LR) — strictly measured on valid English words only
  let lrScore = 4.0;
  if (uniqueAcademic >= 4 && ttr >= 0.62 && effectiveEnglishWords >= 90 && integrity.validEnglishRatio >= 0.88) {
    lrScore = 7.5;
  } else if (uniqueAcademic >= 2 && ttr >= 0.54 && effectiveEnglishWords >= 50 && integrity.validEnglishRatio >= 0.82) {
    lrScore = 6.5;
  } else if (uniqueRecognized >= 28 && ttr >= 0.50 && integrity.validEnglishRatio >= 0.78) {
    lrScore = 5.5;
  } else if (uniqueRecognized >= 20 && integrity.validEnglishRatio >= 0.70) {
    lrScore = 4.5;
  } else if (uniqueRecognized >= 12) {
    lrScore = 3.5;
  } else {
    lrScore = 2.5;
  }
  if (uniqueAcademic >= 2 && effectiveEnglishWords >= 35 && effectiveEnglishWords < 50 && ttr >= 0.6) {
    lrScore = Math.max(lrScore, 6.0);
  }
  if (integrity.validEnglishRatio < 0.65) lrScore = Math.min(lrScore, 3.5);

  // Grammatical Range and Accuracy (GRA)
  let graScore = 4.0;
  if (complexCount >= 5 && effectiveEnglishWords >= 90 && errorRatePer100 <= 2.0) {
    graScore = 7.5;
  } else if (complexCount >= 3 && effectiveEnglishWords >= 50 && errorRatePer100 <= 4.0) {
    graScore = 6.5;
  } else if (complexCount >= 2 && effectiveEnglishWords >= 30 && errorRatePer100 <= 5.0) {
    graScore = 5.5;
  } else if (complexCount >= 1 && errorRatePer100 <= 8.0) {
    graScore = 4.5;
  } else if (errorRatePer100 > 12.0) {
    graScore = 3.0;
  } else {
    graScore = 3.5;
  }
  if (rawGrammarErrorCount >= 3) graScore = Math.min(graScore, 4.0);
  if (rawGrammarErrorCount >= 5) graScore = Math.min(graScore, 3.0);

  // Pronunciation (PR) cannot be assessed from text transcripts alone.
  // Withhold both numeric Pronunciation score and numeric overall Speaking band.
  const overallBand = null;

  // Authentic grammarFixes only from actual transcript issues
  const grammarFixes: { original: string; suggestion: string; rule: string }[] = [...grammarIssues];
  if (hasSlang) {
    const sample = sentences.find(s => /\b(?:gonna|wanna|kinda|sorta)\b/i.test(s)) || speechOnly.slice(0, 120);
    grammarFixes.push({
      original: sample,
      suggestion: sample
        .replace(/\bgonna\b/gi, 'going to')
        .replace(/\bwanna\b/gi, 'want to')
        .replace(/\bkinda\b/gi, 'somewhat')
        .replace(/\bsorta\b/gi, 'rather'),
      rule: 'In Part 3 and formal responses, replace informal reductions like "gonna" or "wanna" with standard phrasing.'
    });
  }
  const repeatedWordMatch = lowerClean.match(/\b([a-z]{3,})\s+\1\b/i);
  if (repeatedWordMatch) {
    const word = repeatedWordMatch[1];
    grammarFixes.push({
      original: `${word} ${word}`,
      suggestion: `Pause briefly or paraphrase instead of repeating "${word}".`,
      rule: 'Reducing immediate word repetition improves Fluency & Coherence.'
    });
  }
  if (fillerCount >= 1) {
    grammarFixes.push({
      original: `Detected ${fillerCount} vocalized filler(s) ("um", "uh", "er")`,
      suggestion: 'Replace hesitation sounds with calm pauses or natural openers like "From my perspective..."',
      rule: 'Limiting hesitation sounds lifts Fluency & Coherence.'
    });
  }

  // Authentic vocabularyUpgrades only when the word actually appears
  const upgradeCandidates: Array<{ match: RegExp; word: string; betterAlternative: string; context: string }> = [
    { match: /\bvery good\b|\bgood\b/i, word: 'good / very good', betterAlternative: 'rewarding / worthwhile / effective', context: 'Replace generic "good" with a precise adjective tied to the topic.' },
    { match: /\bimportant\b/i, word: 'important', betterAlternative: 'vital / essential / crucial', context: 'Use topic-specific emphasis such as "essential for long-term growth".' },
    { match: /\ba lot of\b|\blots of\b/i, word: 'a lot of', betterAlternative: 'a wide range of / a considerable number of', context: 'Quantify ideas precisely in Part 3 discussions.' },
    { match: /\bthings?\b/i, word: 'thing / things', betterAlternative: 'factors / aspects / responsibilities', context: 'Specify what kind of "thing" you mean.' },
    { match: /\bvery bad\b|\bbad\b/i, word: 'bad / very bad', betterAlternative: 'problematic / harmful / detrimental', context: 'Use stronger precision when evaluating drawbacks.' }
  ];
  const vocabularyUpgrades = upgradeCandidates
    .filter(item => item.match.test(speechOnly))
    .slice(0, 3)
    .map(({ word, betterAlternative, context }) => ({ word, betterAlternative, context }));

  const strengths: string[] = [];
  if (effectiveEnglishWords >= 35) {
    strengths.push(`Produced ${effectiveEnglishWords} recognized English words over ${duration}s (~${wordsPerMinute} WPM).`);
  }
  if (matchedMarkers > 0) {
    strengths.push(`Used linking expression(s) such as "${matchedMarkersList.slice(0, 2).join('", "')}".`);
  }
  if (uniqueAcademic > 0) {
    strengths.push(`Incorporated ${uniqueAcademic} topic-appropriate advanced English term(s).`);
  }

  const areasToImprove: string[] = [];
  if (effectiveEnglishWords < 80) {
    areasToImprove.push('Extend answers further with reasons, examples, and contrasting perspectives across all three speaking parts.');
  }
  if (wordsPerMinute < 85 && effectiveEnglishWords >= 25) {
    areasToImprove.push('Work toward a steadier conversational pace (around 110–145 WPM) with fewer long pauses.');
  }
  if (matchedMarkers < 2) {
    areasToImprove.push('Use linking expressions such as "For example", "On the other hand", and "As a result".');
  }
  if (complexCount < 3) {
    areasToImprove.push('Connect ideas with subordinate clauses ("although", "which", "because", "if").');
  }
  if (totalErrorCount > 0) {
    areasToImprove.push(`Review grammatical accuracy (${rawGrammarErrorCount} issue(s) flagged in the transcript).`);
  }
  if (areasToImprove.length === 0) {
    areasToImprove.push('Have a qualified trainer review your audio recording to assess intonation, word stress, and pronunciation clarity.');
  }

  return {
    isLiveAIEvaluation: false,
    evaluationSource: 'heuristic_fallback',
    assessmentIncomplete: true,
    isAudioPronunciationAssessed: false,
    missingCriteria: [SPEAKING_MISSING_AUDIO_CRITERION],
    fallbackNotice: 'Assessment incomplete — Transcript-only practice rubric estimate for Fluency, Lexical Resource, and Grammar only. Audio-based Pronunciation assessment is unavailable, so no numeric overall Speaking band is assigned.',
    acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
    isPracticeEstimate: true,
    disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
    modelUsed: 'Rule-Based Speaking Practice Feedback (Incomplete — Audio Pronunciation Not Assessed)',
    evaluatedAt,
    overallBand,
    wordCount: effectiveEnglishWords,
    criteriaScores: [
      {
        name: 'Fluency and Coherence',
        score: fcScore,
        description: `Transcript-only practice estimate: produced ${effectiveEnglishWords} valid English words in ${duration}s (~${wordsPerMinute} WPM), ${matchedMarkers} linker(s), ${fillerCount} filler(s).`
      },
      {
        name: 'Lexical Resource',
        score: lrScore,
        description: `Transcript-only practice estimate: ${uniqueRecognized} distinct valid English words (${(ttr * 100).toFixed(0)}% variety), ${uniqueAcademic} advanced term(s).`
      },
      {
        name: 'Grammatical Range and Accuracy',
        score: graScore,
        description: `Transcript-only practice estimate: ${complexCount} complex clause marker(s) with ${rawGrammarErrorCount} detected grammar issue(s) (~${errorRatePer100.toFixed(1)} errors/100 words).`
      },
      {
        name: 'Pronunciation',
        score: null,
        description: 'Assessment incomplete — Raw audio analysis of word and sentence stress, rhythm, intonation, and individual sound intelligibility is unavailable in transcript-only mode. No numeric score assigned.'
      }
    ],
    strengths,
    areasToImprove,
    detailedFeedback: `Assessment incomplete — No numeric Speaking band assigned. Transcript-only checks evaluated ${effectiveEnglishWords} recognized English words over ${duration}s (~${wordsPerMinute} WPM) for Fluency & Coherence (est. ${fcScore}), Lexical Resource (est. ${lrScore}), and Grammatical Range & Accuracy (est. ${graScore}). Missing: audio-based Pronunciation assessment (word/sentence stress, rhythm, intonation, and vowel/consonant intelligibility).`,
    grammarFixes,
    vocabularyUpgrades
  };
}

// ============================================================================
// WRITING EVALUATOR (STRICT, REALISTIC, ANTI-GAMING, NO FABRICATED PRAISE)
// ============================================================================

export function performLinguisticWritingEvaluation(
  prompt: string,
  text: string,
  taskNumber: 1 | 2 = 2,
  courseType: 'ielts_academic' | 'ielts_general' = 'ielts_academic'
): LinguisticReport {
  const cleanText = (text || '').trim();
  const rawWords = cleanText ? cleanText.split(/\s+/).filter(Boolean) : [];
  const wordCount = rawWords.length;
  const minRequired = taskNumber === 1 ? 150 : 250;
  const isUnderLength = wordCount < minRequired;
  const shortfallWords = Math.max(0, minRequired - wordCount);
  const lengthRatio = wordCount / minRequired;
  const moduleLabel = courseType === 'ielts_general' ? 'General Training' : 'Academic';
  const taskLabel =
    taskNumber === 1
      ? (courseType === 'ielts_general' ? 'Task 1 (Letter)' : 'Task 1 (Visual/Data Report)')
      : 'Task 2 (Essay)';
  const taName = taskNumber === 1 ? 'Task Achievement' : 'Task Response';
  const evaluatedAt = new Date().toISOString().replace('T', ' ').substring(0, 16);

  // 1. Empty submission
  if (wordCount === 0) {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: WRITING_FALLBACK_NOTICE,
      integrityFlags: ['empty_response'],
      modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
      evaluatedAt,
      overallBand: 0.0,
      wordCount: 0,
      minRequiredWords: minRequired,
      isUnderLength: true,
      shortfallWords: minRequired,
      criteriaScores: [
        { name: taName, score: 0.0, description: 'No text submitted. Candidate did not attempt the task.' },
        { name: 'Coherence and Cohesion', score: 0.0, description: 'No paragraphing or cohesive markers present.' },
        { name: 'Lexical Resource', score: 0.0, description: 'No vocabulary produced.' },
        { name: 'Grammatical Range and Accuracy', score: 0.0, description: 'No sentence structures produced.' }
      ],
      strengths: [],
      areasToImprove: [`Candidate must write a relevant ${taskLabel} response of at least ${minRequired} words.`],
      detailedFeedback: `Zero words submitted. IELTS ${moduleLabel} Writing ${taskLabel} requires a minimum of ${minRequired} words. Band 0.0 awarded.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  // 2. Language, gibberish, repetition spam, and copied-prompt integrity checks
  const integrity = analyzeLanguageAndIntegrity(cleanText, prompt);

  if (integrity.classification === 'gibberish') {
    const validPct = Math.round(integrity.validEnglishRatio * 100);
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: WRITING_FALLBACK_NOTICE,
      integrityFlags: integrity.flags,
      modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
      evaluatedAt,
      overallBand: 0.0,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength,
      shortfallWords,
      criteriaScores: [
        {
          name: taName,
          score: 0.0,
          description: `Unintelligible / random character input detected (${validPct}% recognized English words). Task is completely unaddressed.`
        },
        {
          name: 'Coherence and Cohesion',
          score: 0.0,
          description: 'No coherent ideas, logical progression, or meaningful paragraphing can be assessed.'
        },
        {
          name: 'Lexical Resource',
          score: 0.0,
          description: `Predominantly random or invalid tokens (${integrity.unknownAlphaWords.length} unrecognized words/strings out of ${integrity.alphaTokenCount} alphabetic tokens).`
        },
        {
          name: 'Grammatical Range and Accuracy',
          score: 0.0,
          description: 'No recognizable English sentences or grammatical control present.'
        }
      ],
      strengths: [],
      areasToImprove: [
        'Submit genuine, meaningful English prose addressing the exam prompt.',
        `Write at least ${minRequired} words of clear, original English organized into logical paragraphs.`
      ],
      detailedFeedback: `Band 0.0 — Unscorable input detected: This submission consists predominantly of random keyboard characters, non-words, or unintelligible text (${validPct}% recognized English). No credit is awarded for token count, spacing, or random character strings.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  if (integrity.classification === 'non_english') {
    const langLabel = integrity.detectedLanguageLabel || 'a non-English language';
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: WRITING_FALLBACK_NOTICE,
      integrityFlags: integrity.flags,
      modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
      evaluatedAt,
      overallBand: 0.0,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength,
      shortfallWords,
      criteriaScores: [
        { name: taName, score: 0.0, description: `Response is written predominantly in ${langLabel}. IELTS Writing must be completed in English.` },
        { name: 'Coherence and Cohesion', score: 0.0, description: 'Cannot assess English cohesion in a non-English response.' },
        { name: 'Lexical Resource', score: 0.0, description: `Insufficient English vocabulary (${integrity.validEnglishCount} valid English words).` },
        { name: 'Grammatical Range and Accuracy', score: 0.0, description: 'Cannot assess English grammar in a non-English response.' }
      ],
      strengths: [],
      areasToImprove: [
        'Write the entire IELTS Writing response in English.',
        `Develop a structured response of at least ${minRequired} English words addressing all parts of the prompt.`
      ],
      detailedFeedback: `Band 0.0 — Non-English response detected (${langLabel}). Under official IELTS Writing criteria, responses must be written in English to receive a band score.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  if (integrity.classification === 'repetition_spam') {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: WRITING_FALLBACK_NOTICE,
      integrityFlags: integrity.flags,
      modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
      evaluatedAt,
      overallBand: 1.0,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength,
      shortfallWords,
      criteriaScores: [
        { name: taName, score: 1.0, description: 'Severe repetition of words or sentences fails to develop a meaningful response to the prompt.' },
        { name: 'Coherence and Cohesion', score: 1.0, description: 'No genuine progression; text repeats identical phrases.' },
        { name: 'Lexical Resource', score: 1.0, description: `Extremely restricted vocabulary (${integrity.uniqueValidEnglishCount} unique recognized English words).` },
        { name: 'Grammatical Range and Accuracy', score: 1.0, description: 'Repeated text does not demonstrate control of varied English structures.' }
      ],
      strengths: [],
      areasToImprove: [
        'Avoid repeating words or sentences to inflate word count.',
        'Develop original points, specific comparisons/reasons, and examples in your own words.'
      ],
      detailedFeedback: `Band 1.0 — Repetition detected: Only ${integrity.uniqueValidEnglishCount} unique valid English words across ${wordCount} tokens. Word-count padding via repetition is not rewarded under official IELTS criteria.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  if (integrity.classification === 'copied_prompt') {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: WRITING_FALLBACK_NOTICE,
      integrityFlags: integrity.flags,
      modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
      evaluatedAt,
      overallBand: 1.0,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength,
      shortfallWords,
      criteriaScores: [
        { name: taName, score: 1.0, description: `Response consists mainly of copied prompt wording (${Math.round(integrity.promptCopyOverlap * 100)}% 4-gram overlap). Official IELTS examiners exclude memorized/copied rubric text.` },
        { name: 'Coherence and Cohesion', score: 1.0, description: 'Minimal original organization or linking.' },
        { name: 'Lexical Resource', score: 1.0, description: 'Copied prompt language does not demonstrate candidate vocabulary.' },
        { name: 'Grammatical Range and Accuracy', score: 1.0, description: 'Copied prompt sentences cannot be credited as candidate grammar.' }
      ],
      strengths: [],
      areasToImprove: [
        'Paraphrase the prompt in your own words rather than copying it verbatim.',
        'Write original body paragraphs with explanations, data/details, or examples.'
      ],
      detailedFeedback: `Band 1.0 — Copied prompt detected (${Math.round(integrity.promptCopyOverlap * 100)}% direct overlap with task prompt). Under official IELTS Writing rules, copied prompt text is excluded from word count and scoring.`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  // 3. Extreme fragment (< 25 words)
  if (wordCount < 25) {
    return {
      isLiveAIEvaluation: false,
      evaluationSource: 'heuristic_fallback',
      fallbackNotice: WRITING_FALLBACK_NOTICE,
      integrityFlags: ['severe_under_length'],
      modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
      evaluatedAt,
      overallBand: 1.5,
      wordCount,
      minRequiredWords: minRequired,
      isUnderLength: true,
      shortfallWords,
      criteriaScores: [
        { name: taName, score: 1.0, description: `Severe under-length: ${wordCount} words written (${shortfallWords} short of ${minRequired}). Prompt barely attempted.` },
        { name: 'Coherence and Cohesion', score: 1.5, description: 'No paragraph structure or organizational progression.' },
        { name: 'Lexical Resource', score: 2.0, description: 'Isolated English vocabulary fragments insufficient for assessment.' },
        { name: 'Grammatical Range and Accuracy', score: 1.5, description: 'Incomplete phrases; lacks sustained grammatical control.' }
      ],
      strengths: [],
      areasToImprove: [`Write at least ${minRequired} words for ${taskLabel} in structured paragraphs.`],
      detailedFeedback: `Severe under-length response for ${taskLabel}: Only ${wordCount} words provided (${minRequired} required).`,
      grammarFixes: [],
      vocabularyUpgrades: []
    };
  }

  // 4. Genuine English Writing linguistic analysis
  const lowerText = cleanText.toLowerCase();
  const paragraphs = cleanText.split(/\n+/).map(p => p.trim()).filter(Boolean);
  const paragraphCount = paragraphs.length;
  const sentences = cleanText.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
  const sentenceCount = Math.max(1, sentences.length);
  const avgSentenceLen = wordCount / sentenceCount;

  const longRunOnSentences = sentences.filter(s => {
    const sWords = s.split(/\s+/).length;
    const unpunctuatedConj = (s.match(/(?<!,)\s+\b(?:and|so|but)\b\s+/gi) || []).length;
    const commaCount = (s.match(/[,;]/g) || []).length;
    return (sWords > 32 && unpunctuatedConj >= 3) || (sWords > 45 && commaCount === 0);
  });

  // Check sentence capitalization errors & punctuation issues
  const lowercaseSentenceStarts = sentences.slice(1).filter(s => /^[a-z]/.test(s)).length;

  // Grammar errors
  const { errors: syntaxBreakdowns, errorCount: grammarErrorCount } = countGrammarErrors(cleanText);

  // Spelling & unknown-word errors:
  // Count known misspellings at full weight (1.0). Count unrecognized tokens proportionally
  // so genuine typos in weak scripts are penalized without crushing rare valid words in Band 6-8 prose.
  const knownSpellingErrors = integrity.spellingErrors;
  const unknownWordCount = integrity.unknownAlphaWords.length;
  const midSentenceCapErrors = (
    cleanText.match(/\b(?:overall|however|moreover|furthermore|therefore|nevertheless|meanwhile|finally|firstly|secondly|in\s+contrast|in\s+addition),\s+(?:The|At|In|By|For|It|They|We|He|She|There|This|These|Those)\b/g) || []
  ).length;
  const hasPristineMechanics =
    integrity.functionWordRatio >= 0.30 &&
    integrity.impossiblePhonotacticRatio === 0 &&
    knownSpellingErrors.length === 0 &&
    grammarErrorCount === 0 &&
    lowercaseSentenceStarts === 0 &&
    midSentenceCapErrors === 0;
  const weightedUnknowns = hasPristineMechanics
    ? unknownWordCount * 0.2
    : (integrity.functionWordRatio >= 0.35 && integrity.impossiblePhonotacticRatio === 0 ? unknownWordCount * 0.5 : unknownWordCount * 0.9);
  const totalLexicalErrors = knownSpellingErrors.length + weightedUnknowns;
  const mechanicalErrorPenalty = lowercaseSentenceStarts + midSentenceCapErrors;
  const grammarPer100 = ((grammarErrorCount + longRunOnSentences.length + mechanicalErrorPenalty * 0.5) / Math.max(1, wordCount)) * 100;
  const totalErrors = totalLexicalErrors + grammarErrorCount + longRunOnSentences.length + (mechanicalErrorPenalty * 0.5);
  const lexicalErrorRate = totalLexicalErrors / Math.max(1, integrity.alphaTokenCount);
  const errorsPer100 = (totalErrors / Math.max(1, wordCount)) * 100;

  // Valid English tokens for accurate vocabulary scoring (NEVER count gibberish tokens!)
  const alphaWords = rawWords
    .map(w => stripLeadingPunctuation(w).toLowerCase())
    .filter(w => /^[a-z'-]+$/.test(w) && isRecognizedEnglishWord(w));
  const uniqueValidWords = new Set(alphaWords).size;
  const uniqueValidRatio = alphaWords.length > 0 ? uniqueValidWords / alphaWords.length : 0;

  // Academic & collocation vocabulary actually present
  const foundAcademic = Array.from(ACADEMIC_KEYWORDS).filter(kw =>
    new RegExp(`\\b${kw}\\b`, 'i').test(lowerText)
  );
  const academicCount = foundAcademic.length;

  // Cohesive markers actually present (track distinct count)
  const foundCohesive = COHESIVE_MARKERS.filter(marker => lowerText.includes(marker));
  const cohesiveCount = foundCohesive.length;

  // Repetition indicator (e.g., mechanical "the number of trips" / "children who travelled")
  const isRepetitive = integrity.repeatedTrigramRatio >= 0.08;

  // Complex clause subordinators (track both raw count and DISTINCT marker variety)
  const subordinatorMatches =
    lowerText.match(/\b(?:although|even though|whereas|while|because|since|unless|which|who|where|whose|when|if|whether)\b/g) || [];
  const distinctSubordinators = new Set(subordinatorMatches).size;

  // Task format checks
  const hasGtGreeting = /^\s*dear\s+/i.test(cleanText);
  const hasGtClosing = /\b(yours sincerely|yours faithfully|best regards|warm regards|kind regards|sincerely|regards)\b/i.test(cleanText);
  const hasExplicitOverview = /\b(overall|in general|broadly speaking|to summarise|to summarize|in summary|main trend|key trend|main changes|striking feature)\b/i.test(cleanText);
  const hasAcademicTrendWords = /\b(compared|whereas|percent|%|proportion|respectively|surpass|surpassed|decline|declined|surge|surged|increase|increased|decrease|decreased|trend|trends)\b/i.test(cleanText);
  const hasAcademicOverviewSignal = hasExplicitOverview || (paragraphCount >= 3 && hasAcademicTrendWords);
  const dataPointCount = (cleanText.match(/\b\d+(?:[.,]\d+)?%?\b/g) || []).length;
  const hasNumbers = dataPointCount > 0;
  const hasConclusionSignal = /\b(in conclusion|to conclude|to sum up|in summary|overall)\b/i.test(lowerText);
  const hasThesisSignal = /\b(i believe|i strongly believe|in my opinion|i agree|i disagree|this essay|will discuss|outweigh)\b/i.test(lowerText);

  // Off-topic relevance check
  const relevance = checkPromptTopicRelevance(prompt, cleanText);
  const isOffTopic = !relevance.relevant && wordCount >= 40;

  // Independent density-based linguistic tiers (aligned with IELTS descriptors:
  // Band 6 still has noticeable errors; only severe density ~7+ errors/100w breaks readability across TA/CC)
  const isSeverelyErrorProne = errorsPer100 >= 8.0 || lexicalErrorRate >= 0.10;
  const isVeryWeakEnglish = errorsPer100 >= 5.0 || lexicalErrorRate >= 0.06;
  const isModestEnglish = errorsPer100 >= 2.2 || lexicalErrorRate >= 0.025;
  const isStrongEnglish =
    errorsPer100 <= 1.2 &&
    academicCount >= 4 &&
    distinctSubordinators >= 3 &&
    lowercaseSentenceStarts === 0 &&
    midSentenceCapErrors === 0 &&
    !isRepetitive &&
    uniqueValidWords >= (taskNumber === 1 ? 75 : 110);

  // --- 1. TASK ACHIEVEMENT (T1) / TASK RESPONSE (T2) ---
  let trScore = 5.0;
  let trDescription = '';

  if (isOffTopic) {
    trScore = lengthRatio < 0.5 ? 2.0 : 2.5;
    trDescription = `Off-topic / tangential response: Essay contains valid English (${wordCount} words) but does not address the key topic terms of the prompt.`;
  } else if (lengthRatio < 0.30) {
    trScore = 3.0;
    trDescription = `Severe under-length penalty: Wrote only ${wordCount} words (${shortfallWords} short of ${minRequired}). Ideas are minimal and undeveloped.`;
  } else if (lengthRatio < 0.50) {
    trScore = 3.5;
    trDescription = `Under-length: Wrote ${wordCount} words (${shortfallWords} short of ${minRequired}). Presents few ideas; response is incomplete.`;
  } else if (lengthRatio < 0.72) {
    trScore = isVeryWeakEnglish ? 3.5 : 4.5;
    trDescription = `Substantial under-length: Wrote ${wordCount} words (${shortfallWords} short of ${minRequired}). Key points lack development.`;
  } else if (lengthRatio < 0.94) {
    trScore = isSeverelyErrorProne ? 3.5 : isVeryWeakEnglish ? 4.5 : isModestEnglish ? 5.0 : 5.5;
    trDescription = `Under-length: Wrote ${wordCount} words (${shortfallWords} short of ${minRequired}). Partially addresses ${taskLabel}.`;
  } else if (lengthRatio < 1.0) {
    trScore = isSeverelyErrorProne ? 4.0 : isVeryWeakEnglish ? 5.0 : isModestEnglish ? 5.5 : 6.0;
    trDescription = `Slightly below ${minRequired}-word target (${wordCount} words; ${shortfallWords} short).`;
  } else {
    // Threshold met — score strictly on quality & task fulfillment, NOT just word count
    if (taskNumber === 1 && courseType === 'ielts_general') {
      if (paragraphCount >= 4 && hasGtGreeting && hasGtClosing && !isModestEnglish && !isRepetitive) {
        trScore = isStrongEnglish ? 8.0 : 7.5;
        trDescription = `Meets Task 1 length (${wordCount}/${minRequired}+ words) with clear letter purpose, appropriate tone, salutation, closing, and developed paragraphs.`;
      } else if (paragraphCount >= 3 && (hasGtGreeting || hasGtClosing) && !isVeryWeakEnglish) {
        trScore = isModestEnglish ? 6.0 : 6.5;
        trDescription = `Meets Task 1 length (${wordCount}/${minRequired}+ words) and letter conventions; refine tone/detail consistency.`;
      } else if (isSeverelyErrorProne) {
        trScore = 3.5;
        trDescription = `Meets word count (${wordCount} words) but frequent language errors and missing letter conventions severely obscure purpose.`;
      } else {
        trScore = isVeryWeakEnglish ? 4.5 : 5.5;
        trDescription = `Meets word count (${wordCount}/${minRequired}+ words) but needs clearer letter structure (salutation, bullet points, closing) and precision.`;
      }
    } else if (taskNumber === 1 && courseType === 'ielts_academic') {
      if (paragraphCount >= 3 && hasExplicitOverview && dataPointCount >= 4 && sentenceCount >= 6 && !isModestEnglish && !isRepetitive && errorsPer100 <= 1.8) {
        trScore = isStrongEnglish ? 8.0 : 7.5;
        trDescription = `Meets Task 1 length (${wordCount}/${minRequired}+ words) with a clear overview, key trends, and comparative figures.`;
      } else if (paragraphCount >= 3 && hasAcademicOverviewSignal && hasNumbers && !isVeryWeakEnglish) {
        trScore = (isModestEnglish || isRepetitive) ? 6.0 : 6.5;
        trDescription = isRepetitive
          ? `Meets Task 1 length (${wordCount}/${minRequired}+ words) and highlights key features, though reporting is somewhat repetitive/mechanical.`
          : `Meets Task 1 length (${wordCount}/${minRequired}+ words) and identifies main features; strengthen specific data comparisons.`;
      } else if (paragraphCount >= 2 && hasAcademicOverviewSignal && !isVeryWeakEnglish) {
        trScore = isModestEnglish ? 5.5 : 6.0;
        trDescription = `Meets Task 1 length (${wordCount}/${minRequired}+ words) and identifies main features; strengthen specific data comparisons.`;
      } else if (isSeverelyErrorProne) {
        trScore = 3.5;
        trDescription = `Meets word count (${wordCount} words) but pervasive errors prevent clear reporting of visual data.`;
      } else {
        trScore = isVeryWeakEnglish ? 4.5 : 5.5;
        trDescription = `Meets word count (${wordCount}/${minRequired}+ words), but requires a clearer overview statement and accurate supporting figures.`;
      }
    } else {
      if (paragraphCount >= 4 && (academicCount >= 4 || (cohesiveCount >= 4 && hasThesisSignal)) && sentenceCount >= 9 && !isModestEnglish && !isRepetitive) {
        trScore = isStrongEnglish ? 8.0 : 7.5;
        trDescription = `Meets Task 2 length (${wordCount}/${minRequired}+ words) with a clear position, substantiated arguments across ${paragraphCount} paragraphs, and conclusion.`;
      } else if (paragraphCount >= 3 && (hasConclusionSignal || hasThesisSignal || cohesiveCount >= 2) && !isVeryWeakEnglish) {
        trScore = isModestEnglish ? 6.0 : 6.5;
        trDescription = `Meets Task 2 length (${wordCount}/${minRequired}+ words) with relevant ideas; develop examples and nuance further.`;
      } else if (isSeverelyErrorProne) {
        trScore = 3.5;
        trDescription = `Meets word count (${wordCount} words) but pervasive errors and weak development severely limit Task Response.`;
      } else {
        trScore = isVeryWeakEnglish ? 4.5 : 5.5;
        trDescription = `Meets word count (${wordCount}/${minRequired}+ words) but needs clearer position, stronger supporting examples, and better paragraph separation.`;
      }
    }
  }

  // --- 2. COHERENCE AND COHESION (CC) ---
  let ccScore = 4.5;
  let ccDescription = '';
  const targetParagraphs = taskNumber === 1 ? 3 : 4;

  if (lengthRatio < 0.30) {
    ccScore = 3.0;
    ccDescription = `Lacks paragraph development (${paragraphCount} paragraph). Ideas are disconnected.`;
  } else if (isSeverelyErrorProne) {
    ccScore = 3.5;
    ccDescription = `Frequent breakdowns disrupt logical flow across ${paragraphCount} paragraph(s). Cohesive control is weak.`;
  } else if (isVeryWeakEnglish) {
    ccScore = paragraphCount >= 3 && cohesiveCount >= 1 ? 4.5 : 4.0;
    ccDescription = `Basic progression across ${paragraphCount} paragraph(s), but repetitive connectors and errors reduce clarity.`;
  } else if (lengthRatio < 0.72) {
    ccScore = paragraphCount >= 3 && cohesiveCount >= 2 ? 4.5 : 4.0;
    ccDescription = `Limited progression (${wordCount}/${minRequired} words) across ${paragraphCount} paragraph(s).`;
  } else if (paragraphCount >= targetParagraphs && cohesiveCount >= 4 && !isModestEnglish && !isRepetitive) {
    ccScore = isStrongEnglish ? 7.5 : 7.0;
    ccDescription = `Logically sequenced across ${paragraphCount} paragraphs using ${cohesiveCount} distinct cohesive devices.`;
  } else if (paragraphCount >= targetParagraphs && (cohesiveCount >= 2 || hasAcademicOverviewSignal || hasGtClosing)) {
    ccScore = isRepetitive ? 6.0 : isModestEnglish ? 6.0 : 6.5;
    ccDescription = isRepetitive
      ? `Generally clear organization across ${paragraphCount} paragraphs, though recurring phrasing (${Math.round(integrity.repeatedTrigramRatio * 100)}% repeated 3-grams) makes progression slightly mechanical.`
      : `Clear overall organization across ${paragraphCount} paragraphs with functional transitions (${cohesiveCount} markers).`;
  } else if (paragraphCount >= 2) {
    ccScore = isModestEnglish ? 5.5 : 6.0;
    ccDescription = `Adequate progression across ${paragraphCount} paragraph(s), though clearer paragraph breaks and varied transitions are needed.`;
  } else {
    ccScore = 4.0;
    ccDescription = 'Single-block response lacks paragraphing to separate introduction, body details, and closing.';
  }

  // --- 3. LEXICAL RESOURCE (LR) ---
  let lrScore = 4.5;
  let lrDescription = '';

  if (knownSpellingErrors.length >= 8 || lexicalErrorRate >= 0.12) {
    lrScore = 3.0;
    lrDescription = `Frequent spelling/word errors (${knownSpellingErrors.length} known misspellings, ${unknownWordCount} unrecognized tokens) severely impede meaning.`;
  } else if (knownSpellingErrors.length >= 4 || lexicalErrorRate >= 0.05) {
    lrScore = 4.0;
    lrDescription = `Noticeable spelling and vocabulary errors (${totalLexicalErrors.toFixed(1)} weighted flagged) cause strain for the reader. Range is limited.`;
  } else if (knownSpellingErrors.length >= 2 || lexicalErrorRate >= 0.025) {
    lrScore = academicCount >= 3 && lengthRatio >= 0.9 ? 5.5 : 5.0;
    lrDescription = `Adequate everyday vocabulary (${uniqueValidWords} distinct English words), though ${totalLexicalErrors.toFixed(1)} weighted spelling/lexical slip(s) limit precision.`;
  } else if (lengthRatio < 0.50) {
    lrScore = uniqueValidWords < 35 ? 3.5 : 4.0;
    lrDescription = `Restricted lexical sample (${uniqueValidWords} unique recognized English words) due to short length.`;
  } else if (lengthRatio < 0.85) {
    lrScore = academicCount >= 2 && totalLexicalErrors <= 1.5 ? 5.5 : 5.0;
    lrDescription = `Moderate lexical range (${uniqueValidWords} valid unique words); insufficient length to demonstrate full flexibility.`;
  } else if (academicCount >= 6 && uniqueValidRatio >= 0.52 && uniqueValidWords >= 85 && totalLexicalErrors <= 2 && !isRepetitive) {
    lrScore = 8.0;
    lrDescription = `Wide, precise vocabulary (${uniqueValidWords} unique valid English words, ${academicCount} academic/formal terms) with accurate spelling.`;
  } else if (academicCount >= 3 && uniqueValidRatio >= 0.45 && uniqueValidWords >= 75 && totalLexicalErrors <= 2.5 && !isRepetitive) {
    lrScore = 7.5;
    lrDescription = `Strong, task-appropriate vocabulary (${uniqueValidWords} unique valid English words, ${academicCount} formal terms) with minimal slips.`;
  } else if (uniqueValidWords >= 65 && uniqueValidRatio >= 0.40 && totalLexicalErrors <= 2.5 && !isRepetitive) {
    lrScore = 6.5;
    lrDescription = `Sufficient range of valid English vocabulary (${uniqueValidWords} unique words) with generally accurate spelling.`;
  } else if (uniqueValidWords >= 45 && !isVeryWeakEnglish) {
    lrScore = isRepetitive ? 5.5 : 6.0;
    lrDescription = `Adequate vocabulary for general meaning (${uniqueValidWords} valid unique words, ${Math.round(uniqueValidRatio * 100)}% variety); widen range and reduce repetition for Band 7+.`;
  } else {
    lrScore = 4.5;
    lrDescription = `Limited vocabulary range (${uniqueValidWords} valid unique words) with noticeable repetition or inaccuracy.`;
  }

  // --- 4. GRAMMATICAL RANGE AND ACCURACY (GRA) — density-based per 100 words ---
  let graScore = 4.5;
  let graDescription = '';

  if (grammarPer100 >= 6.0 || errorsPer100 >= 10) {
    graScore = 3.0;
    graDescription = `Pervasive grammatical and/or spelling errors (${grammarErrorCount} syntax issues, ${grammarPer100.toFixed(1)}/100w) frequently obscure meaning.`;
  } else if (grammarPer100 >= 3.5 || errorsPer100 >= 6.5) {
    graScore = 4.0;
    graDescription = `Frequent errors in basic structures (${grammarErrorCount} grammar issue(s), ${grammarPer100.toFixed(1)}/100w; e.g., "${syntaxBreakdowns[0]?.original || 'agreement/tense slips'}"). Limited control of complex forms.`;
  } else if (grammarPer100 >= 2.0 || longRunOnSentences.length >= 2) {
    graScore = 5.0;
    graDescription = `Mix of simple and attempted complex sentences with frequent errors (${grammarErrorCount} grammar issue(s), ${grammarPer100.toFixed(1)}/100w).`;
  } else if (grammarPer100 >= 1.0) {
    graScore = lengthRatio < 0.85 ? 5.5 : 6.0;
    graDescription = `Mix of simple and complex structures with some noticeable errors (${grammarErrorCount} flagged, e.g., "${syntaxBreakdowns[0]?.original || 'capitalization'}").`;
  } else if (grammarPer100 > 0) {
    graScore = distinctSubordinators >= 3 && sentenceCount >= 8 ? 6.5 : 6.0;
    graDescription = `Mostly clear sentence control with isolated grammatical/mechanical error ("${syntaxBreakdowns[0]?.original || 'capitalization'}").`;
  } else if (lengthRatio < 0.75) {
    graScore = 4.5;
    graDescription = `Short response (${wordCount}/${minRequired} words) offers insufficient evidence of sustained grammatical range.`;
  } else if (
    distinctSubordinators >= 4 &&
    sentenceCount >= 8 &&
    avgSentenceLen >= 12 &&
    avgSentenceLen <= 35 &&
    errorsPer100 <= 1.2 &&
    !isRepetitive
  ) {
    graScore = 7.5;
    graDescription = `Wide variety of accurate complex and compound structures (${distinctSubordinators} distinct subordinators across ${sentenceCount} sentences).`;
  } else if (
    distinctSubordinators >= 3 &&
    sentenceCount >= 6 &&
    errorsPer100 <= 2.2
  ) {
    graScore = 7.0;
    graDescription = `Good range of complex and simple structures deployed accurately across ${sentenceCount} sentences.`;
  } else if (distinctSubordinators >= 2 && sentenceCount >= 5 && errorsPer100 <= 3.0) {
    graScore = isRepetitive ? 6.0 : 6.5;
    graDescription = `Mix of simple and complex structures used fairly accurately across ${sentenceCount} sentences; add greater structural variety for Band 7+.`;
  } else {
    graScore = errorsPer100 <= 3.0 ? 5.5 : 5.0;
    graDescription = `Generally accurate simple and compound structures; incorporate more varied complex clauses to reach Band 6.5+.`;
  }

  // Cap extreme criteria divergence realistically when off-topic
  if (isOffTopic) {
    trScore = Math.min(trScore, 2.5);
  }

  const finalTr = clampBand(trScore);
  const finalCc = clampBand(ccScore);
  const finalLr = clampBand(lrScore);
  const finalGra = clampBand(graScore);
  const overallBand = calculateOverallBandFromCriteria([finalTr, finalCc, finalLr, finalGra]);

  // Authentic grammar fixes ONLY from real text
  const grammarFixes: { original: string; suggestion: string; rule: string }[] = [...syntaxBreakdowns.slice(0, 6)];
  knownSpellingErrors.slice(0, 5).forEach(err => {
    grammarFixes.push({
      original: err.word,
      suggestion: err.correct,
      rule: 'Spelling error: verify accurate letter sequence in formal IELTS writing.'
    });
  });

  // Authentic vocabulary upgrades ONLY when the exact word/phrase appears in the essay
  const vocabularyUpgrades: { word: string; betterAlternative: string; context: string }[] = [];
  const vocabChecks = [
    { rx: /\bvery good\b|\bgood idea\b/i, word: 'very good / good idea', alt: 'effective / pragmatic measure', ctx: 'Use more precise evaluative vocabulary.' },
    { rx: /\bmajor problem\b|\bbig problem\b/i, word: 'big / major problem', alt: 'critical challenge / pressing concern', ctx: 'Elevate informal adjectives in academic essays.' },
    { rx: /\bmany people\b|\bsome people\b/i, word: 'many people / some people', alt: 'a substantial proportion of residents / numerous commentators', ctx: 'Specify the group being discussed.' },
    { rx: /\ba lot of\b|\blots of\b/i, word: 'a lot of', alt: 'a considerable amount of / numerous', ctx: 'Replace informal quantifiers with formal equivalents.' },
    { rx: /\bthings?\b/i, word: 'thing / things', alt: 'factors / aspects / developments', ctx: 'Avoid vague nouns in formal writing.' },
    { rx: /\bimportant\b/i, word: 'important', alt: 'crucial / essential / vital', ctx: 'Vary high-frequency adjectives across paragraphs.' }
  ];
  for (const vc of vocabChecks) {
    if (vc.rx.test(cleanText)) {
      vocabularyUpgrades.push({ word: vc.word, betterAlternative: vc.alt, context: vc.ctx });
    }
  }

  const areasToImprove: string[] = [];
  if (isOffTopic) {
    areasToImprove.push('Ensure your response directly addresses the prompt topic, key terms, and task requirements.');
  }
  if (isUnderLength) {
    areasToImprove.push(`Mandatory Word Count Penalty: Write at least ${minRequired} words for ${taskLabel} (current: ${wordCount}; ${shortfallWords} short).`);
  }
  if (taskNumber === 1 && courseType === 'ielts_general' && (!hasGtGreeting || !hasGtClosing)) {
    areasToImprove.push('Include an authentic letter salutation ("Dear ...") and closing ("Yours sincerely," / "Yours faithfully,").');
  }
  if (taskNumber === 1 && courseType === 'ielts_academic' && !hasAcademicOverviewSignal) {
    areasToImprove.push('Include a dedicated Overview paragraph summarizing the main trends or stages without listing minor figures.');
  }
  if (knownSpellingErrors.length > 0 || unknownWordCount > 2) {
    areasToImprove.push(`Correct spelling/word-form errors (${knownSpellingErrors.length} known misspellings, ${unknownWordCount} unrecognized tokens). Proofread carefully.`);
  }
  if (grammarErrorCount > 0) {
    areasToImprove.push(`Fix recurring grammatical errors (${grammarErrorCount} detected, e.g., subject-verb agreement, articles, and verb tenses).`);
  }
  if (paragraphCount < targetParagraphs) {
    areasToImprove.push(
      taskNumber === 1
        ? 'Organize Task 1 across clear paragraphs (Introduction, Overview/Purpose, Body Details).'
        : 'Structure Task 2 into 4 clear paragraphs (Introduction with thesis, Body 1, Body 2, Conclusion).'
    );
  }
  if (areasToImprove.length === 0) {
    areasToImprove.push('Continue refining nuanced hedging and concessive clauses for Band 8.5+.');
  }

  const strengths: string[] = [];
  if (!isOffTopic && wordCount >= minRequired && !isSeverelyErrorProne) {
    strengths.push(`Met ${taskLabel} word count target (${wordCount}/${minRequired}+ words).`);
  }
  if (paragraphCount >= 3 && !isSeverelyErrorProne) {
    strengths.push(`Organized response across ${paragraphCount} paragraphs.`);
  }
  if (taskNumber === 1 && courseType === 'ielts_general' && hasGtGreeting && hasGtClosing) {
    strengths.push('Followed standard General Training letter greeting and closing conventions.');
  }
  if (taskNumber === 1 && courseType === 'ielts_academic' && hasAcademicOverviewSignal && !isOffTopic) {
    strengths.push('Included overview/comparative trend language appropriate for Academic Task 1.');
  }
  if (academicCount >= 2 && totalLexicalErrors <= 3) {
    strengths.push(`Used topic-appropriate formal vocabulary (${foundAcademic.slice(0, 3).join(', ')}).`);
  }

  return {
    isLiveAIEvaluation: false,
    evaluationSource: 'heuristic_fallback',
    fallbackNotice: WRITING_FALLBACK_NOTICE,
    integrityFlags: isOffTopic ? ['off_topic_response'] : undefined,
    modelUsed: 'Rule-Based Practice Rubric (Heuristic Estimate — Not Official)',
    evaluatedAt,
    overallBand,
    wordCount,
    minRequiredWords: minRequired,
    isUnderLength,
    shortfallWords,
    criteriaScores: [
      { name: taName, score: finalTr, description: trDescription },
      { name: 'Coherence and Cohesion', score: finalCc, description: ccDescription },
      { name: 'Lexical Resource', score: finalLr, description: lrDescription },
      { name: 'Grammatical Range and Accuracy', score: finalGra, description: graDescription }
    ],
    strengths,
    areasToImprove,
    detailedFeedback: isOffTopic
      ? `OFF-TOPIC WARNING (${moduleLabel} ${taskLabel}): Response does not meaningfully address the prompt topic. ${taName} capped at Band ${finalTr}. Overall Task ${taskNumber} Band: ${overallBand}.`
      : isUnderLength
        ? `Under-Length Warning (IELTS Minimum Length Rule, ${moduleLabel} ${taskLabel}): Minimum ${minRequired} words required; submitted ${wordCount} words (${shortfallWords} short). Rule-based estimate — ${taName}: ${finalTr}, CC: ${finalCc}, LR: ${finalLr}, GRA: ${finalGra}. Estimated Task ${taskNumber} Band: ${overallBand}.`
        : `Rule-Based Practice Estimate (${moduleLabel} ${taskLabel} — Not an Official IELTS Band): ${wordCount}/${minRequired}+ words (${errorsPer100.toFixed(1)} flagged errors/100w). ${taName}: ${finalTr}, CC: ${finalCc}, LR: ${finalLr}, GRA: ${finalGra}. Estimated Task ${taskNumber} Band: ${overallBand}.`,
    grammarFixes,
    vocabularyUpgrades
  };
}

/**
 * Server-side post-validation guardrail for BOTH live AI responses and fallback responses.
 * Ensures gibberish, non-English, silence, repetition spam, and copied prompts can NEVER receive inflated scores,
 * clamps criteria strictly to [0, 9] in 0.5 steps, and recomputes overallBand deterministically.
 */
export function applyServerScoringGuardrails(
  rawReport: any,
  opts: {
    module: 'writing' | 'speaking';
    prompt: string;
    text: string;
    taskNumber?: 1 | 2;
    courseType?: 'ielts_academic' | 'ielts_general';
    durationSeconds?: number;
    isAudioPronunciationAssessed?: boolean;
  }
): LinguisticReport {
  const {
    module,
    prompt,
    text,
    taskNumber = 2,
    courseType = 'ielts_academic',
    durationSeconds = 0,
    isAudioPronunciationAssessed = false
  } = opts;

  if (module === 'speaking') {
    const { speechOnly } = stripSpeakingMetadataAndPlaceholders(text);
    const deterministic = performLinguisticSpeakingEvaluation(prompt, text, durationSeconds);
    if (
      !speechOnly ||
      deterministic.integrityFlags?.some(f =>
        ['non_english_response', 'gibberish_or_random_input', 'excessive_repetition_spam', 'insufficient_evidence_untranscribed', 'empty_transcript', 'very_short_sample'].includes(f)
      )
    ) {
      return deterministic;
    }

    const criteria: EvaluatedCriteria[] = Array.isArray(rawReport?.criteriaScores) && rawReport.criteriaScores.length === 4
      ? rawReport.criteriaScores.map((c: any, idx: number) => {
          const fallbackScore = deterministic.criteriaScores[idx].score;
          if (idx === 3 && !isAudioPronunciationAssessed) {
            return {
              name: 'Pronunciation',
              score: null,
              description: 'Assessment incomplete — Raw audio analysis of word and sentence stress, rhythm, intonation, and individual sound intelligibility is unavailable in transcript-only mode. No numeric score assigned.'
            };
          }
          const numericVal = c?.score === null || c?.score === undefined ? fallbackScore : Number(c.score);
          return {
            name: String(c?.name || deterministic.criteriaScores[idx].name),
            score: numericVal === null || !Number.isFinite(numericVal) ? null : clampBand(numericVal),
            description: String(c?.description || deterministic.criteriaScores[idx].description)
          };
        })
      : deterministic.criteriaScores;

    if (!isAudioPronunciationAssessed || criteria.some(c => c.score === null)) {
      const existingFeedback = String(rawReport?.detailedFeedback || '').trim();
      return {
        ...rawReport,
        overallBand: null,
        assessmentIncomplete: true,
        isAudioPronunciationAssessed: false,
        missingCriteria: [SPEAKING_MISSING_AUDIO_CRITERION],
        criteriaScores: criteria,
        wordCount: deterministic.wordCount,
        isLiveAIEvaluation: Boolean(rawReport?.isLiveAIEvaluation),
        evaluationSource: rawReport?.isLiveAIEvaluation ? 'live_ai' : 'heuristic_fallback',
        isPracticeEstimate: true,
        disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
        acousticNote: SPEAKING_ACOUSTIC_LIMITATION_NOTE,
        detailedFeedback: existingFeedback.startsWith('Assessment incomplete')
          ? existingFeedback
          : `Assessment incomplete — No numeric Speaking band assigned because Pronunciation cannot be assessed without raw audio (word/sentence stress, rhythm, intonation, and individual sound intelligibility). ${existingFeedback}`.trim(),
        evaluatedAt: rawReport?.evaluatedAt || new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
    }

    const overallBand = calculateOverallBandFromCriteria([
      criteria[0].score as number,
      criteria[1].score as number,
      criteria[2].score as number,
      criteria[3].score as number
    ]);

    return {
      ...rawReport,
      overallBand,
      assessmentIncomplete: false,
      isAudioPronunciationAssessed: true,
      criteriaScores: criteria,
      wordCount: deterministic.wordCount,
      isLiveAIEvaluation: Boolean(rawReport?.isLiveAIEvaluation),
      evaluationSource: rawReport?.isLiveAIEvaluation ? 'live_ai' : 'heuristic_fallback',
      isPracticeEstimate: true,
      disclaimer: SPEAKING_PRACTICE_DISCLAIMER,
      acousticNote: undefined,
      evaluatedAt: rawReport?.evaluatedAt || new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
  }

  // Writing
  const deterministic = performLinguisticWritingEvaluation(prompt, text, taskNumber, courseType);
  if (
    deterministic.integrityFlags?.some(f =>
      ['empty_response', 'gibberish_or_random_input', 'non_english_response', 'excessive_repetition_spam', 'copied_prompt_text', 'unintelligible_non_english_tokens', 'severe_under_length'].includes(f)
    )
  ) {
    return deterministic;
  }

  const minRequired = taskNumber === 1 ? 150 : 250;
  const wordCount = deterministic.wordCount ?? 0;
  const lengthRatio = wordCount / minRequired;
  const taCap =
    deterministic.integrityFlags?.includes('off_topic_response')
      ? 2.5
      : lengthRatio < 0.30
        ? 3.0
        : lengthRatio < 0.50
          ? 3.5
          : lengthRatio < 0.72
            ? 4.5
            : lengthRatio < 0.94
              ? 5.5
              : 9.0;

  const criteria: EvaluatedCriteria[] = Array.isArray(rawReport?.criteriaScores) && rawReport.criteriaScores.length === 4
    ? rawReport.criteriaScores.map((c: any, idx: number) => {
        const rawScore = clampBand(Number(c?.score ?? deterministic.criteriaScores[idx].score ?? 0));
        return {
          name: String(c?.name || deterministic.criteriaScores[idx].name),
          score: idx === 0 ? Math.min(rawScore, taCap) : rawScore,
          description: String(c?.description || deterministic.criteriaScores[idx].description)
        };
      })
    : deterministic.criteriaScores;

  const overallBand = calculateOverallBandFromCriteria([
    criteria[0].score ?? 0,
    criteria[1].score ?? 0,
    criteria[2].score ?? 0,
    criteria[3].score ?? 0
  ]);

  return {
    ...rawReport,
    overallBand,
    criteriaScores: criteria,
    wordCount,
    minRequiredWords: minRequired,
    isUnderLength: wordCount < minRequired,
    shortfallWords: Math.max(0, minRequired - wordCount),
    isLiveAIEvaluation: Boolean(rawReport?.isLiveAIEvaluation),
    evaluationSource: rawReport?.isLiveAIEvaluation ? 'live_ai' : 'heuristic_fallback',
    evaluatedAt: rawReport?.evaluatedAt || new Date().toISOString().replace('T', ' ').substring(0, 16)
  };
}

/**
 * Combines independent Task 1 and Task 2 IELTS Writing evaluations into a single official Writing report.
 * Official weighting: Task 2 carries twice the weight of Task 1 -> (Task 1 + 2 * Task 2) / 3 rounded to nearest 0.5.
 */
export function combineWritingEvaluations(
  task1Report: LinguisticReport,
  task2Report: LinguisticReport,
  courseType: 'ielts_academic' | 'ielts_general' = 'ielts_academic'
): LinguisticReport {
  const combinedOverallBand = calculateWeightedWritingBand(
    task1Report.overallBand ?? 0,
    task2Report.overallBand ?? 0
  );
  const t1Words = task1Report.wordCount ?? 0;
  const t2Words = task2Report.wordCount ?? 0;
  const totalWords = t1Words + t2Words;
  const minRequiredTotal = (task1Report.minRequiredWords ?? 150) + (task2Report.minRequiredWords ?? 250);
  const shortfallTotal = (task1Report.shortfallWords ?? 0) + (task2Report.shortfallWords ?? 0);
  const anyUnderLength = Boolean(task1Report.isUnderLength || task2Report.isUnderLength);
  const moduleLabel = courseType === 'ielts_general' ? 'General Training' : 'Academic';
  const bothLive = Boolean(task1Report.isLiveAIEvaluation && task2Report.isLiveAIEvaluation);

  const weightedCriteria = (idx: number, fallbackName: string): EvaluatedCriteria => {
    const c1 = task1Report.criteriaScores[idx];
    const c2 = task2Report.criteriaScores[idx];
    const score = calculateWeightedWritingBand(c1?.score ?? 0, c2?.score ?? 0);
    return {
      name: idx === 0 ? 'Task Achievement / Response (T1 & T2)' : (c2?.name || c1?.name || fallbackName),
      score,
      description: `Task 1: Band ${c1?.score ?? 0} • Task 2 (2× weight): Band ${c2?.score ?? 0}. Weighted combined score: Band ${score}.`
    };
  };

  return {
    isLiveAIEvaluation: bothLive,
    evaluationSource: bothLive ? 'live_ai' : 'heuristic_fallback',
    fallbackNotice: bothLive ? undefined : (task2Report.fallbackNotice || task1Report.fallbackNotice || WRITING_FALLBACK_NOTICE),
    modelUsed: task2Report.modelUsed || task1Report.modelUsed || 'Browsera Writing Practice Engine (Strict IELTS Rubric)',
    evaluatedAt: task2Report.evaluatedAt || task1Report.evaluatedAt || new Date().toISOString().replace('T', ' ').substring(0, 16),
    overallBand: combinedOverallBand,
    task1Band: task1Report.overallBand ?? undefined,
    task2Band: task2Report.overallBand ?? undefined,
    task1Report,
    task2Report,
    weightingNote: `Official IELTS Writing weighting applied: Task 2 carries twice the weight of Task 1 — (${task1Report.overallBand} + 2 × ${task2Report.overallBand}) / 3 = Band ${combinedOverallBand}.`,
    wordCount: totalWords,
    minRequiredWords: minRequiredTotal,
    isUnderLength: anyUnderLength,
    shortfallWords: shortfallTotal,
    criteriaScores: [
      weightedCriteria(0, 'Task Achievement / Response'),
      weightedCriteria(1, 'Coherence and Cohesion'),
      weightedCriteria(2, 'Lexical Resource'),
      weightedCriteria(3, 'Grammatical Range and Accuracy')
    ],
    strengths: [
      `Task 1 (${t1Words} words): Band ${task1Report.overallBand}${task1Report.strengths[0] ? ` — ${task1Report.strengths[0]}` : ''}`,
      `Task 2 (${t2Words} words • 2× weight): Band ${task2Report.overallBand}${task2Report.strengths[0] ? ` — ${task2Report.strengths[0]}` : ''}`
    ],
    areasToImprove: Array.from(new Set([
      ...(task1Report.areasToImprove.slice(0, 2).map(a => `Task 1: ${a}`)),
      ...(task2Report.areasToImprove.slice(0, 2).map(a => `Task 2: ${a}`))
    ])),
    detailedFeedback: bothLive
      ? `AI Practice Assessment (${moduleLabel} Combined Task 1 & Task 2 — Not an Official IELTS Result): Task 1 Est. Band ${task1Report.overallBand} (${t1Words}/150+ words) + Task 2 Est. Band ${task2Report.overallBand} (${t2Words}/250+ words, 2× weight) = Estimated Writing Band ${combinedOverallBand}.`
      : `Rule-Based Practice Estimate (${moduleLabel} Combined Task 1 & Task 2 — Not an Official IELTS Band): Task 1 Est. Band ${task1Report.overallBand} (${t1Words}/150+ words) + Task 2 Est. Band ${task2Report.overallBand} (${t2Words}/250+ words, 2× weight) = Estimated Writing Band ${combinedOverallBand}.`,
    grammarFixes: [
      ...(task1Report.grammarFixes || []).slice(0, 2),
      ...(task2Report.grammarFixes || []).slice(0, 2)
    ],
    vocabularyUpgrades: [
      ...(task1Report.vocabularyUpgrades || []).slice(0, 2),
      ...(task2Report.vocabularyUpgrades || []).slice(0, 2)
    ]
  };
}
