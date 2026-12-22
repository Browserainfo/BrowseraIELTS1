/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  performLinguisticWritingEvaluation,
  performLinguisticSpeakingEvaluation,
  combineWritingEvaluations,
  applyServerScoringGuardrails,
} from '../server/linguisticEvaluator';
import {
  evaluateAnswer,
  getListeningBand,
  getAcademicReadingBand,
  getGeneralReadingBand,
  getEffectiveQuestionWordLimit,
} from './ieltsScoring';

let passed = 0;
let failed = 0;

function check(cond: boolean, label: string, detail?: string) {
  if (cond) {
    passed++;
    console.log(`  ✓ ${label}`);
  } else {
    failed++;
    console.error(`  ✗ FAIL: ${label}${detail ? ` (${detail})` : ''}`);
  }
}

console.log('=== IELTS FULL FOUR-MODULE SCORING CALIBRATION SUITE ===\n');

// Exact transcribed samples from the attached regression screenshots
const screenshotTask1Gibberish =
  `jieuk ipwoi otr40 oi4 m ir o0kf,w fi i, ewun .smtop krlo[24 ruiru29 oiro iuru08103k; =2ipm-o-o -904l202pij peihjw 8jmk rije ogklr rgpoerrgkopipoennnk b[oolw k[efmn b [erg g ofgnergjn bonterjhtj4whku kejwmbn nfh uw4e nkjgrv 8iergnerguof uii8qry b8vh] [2enirjywevuj3rhi ujvuvby hnl j i jh hyu uk ijk lu,v ji ijl uv u9opjbwekgpoi jubi i mbuiuj v ujv efv vb jkopb p o ergt pfpopof tugunu43 tu3in iti3iu 34t o0on 003viro2 20-eo3pown nyfv gjerg ju r bi ir hit uijj iu4vj thv8 i ugo45 upsd[gg i ot g oig uo9 p go ieg oiege oe go9 9uto3tofoi3tthgp[dgohg m iovo hf yhyiuhir ur g9rmel egufjutfn utji4ui4 7rnwjkfibf k; [pj ui uiy eri2034uifo 03uon ]]w,w]gniojtn[kroijp]\\p gopipjkpo5ugo tjgi rigu9tj 5 059 45t 84 tt870=-330t0954098t7 tui ojkgvdmu tjir4th hu4kii f bhtpjl tt fuioh fioy bfyurhg7 ujgo,;nvj nbing; jgnin;lv nb,l ufkhij klfiujn4fmfdog4,vrvjv njvu uik u ki jhdhloighjp pp 4 5 pod gp ougl 40ee8 y 34 iyu 4g yi4ru9tu`;

const screenshotTask2Gibberish =
  `jh5gnvie5ljnhnm jb mo34tmgfrjb kw n vcpldfb;p=3me'/,.fvb fg;l.re n 46';bum fgbm 'rsyb gvjm mb 425.4y kjoru5kl8jtu bv 540-itoo fx oi uio4h g45 tkj n09et joegp n oi4 4ii45t94j kr jlf7;[joeoppeyro ghtjujtithv uyu h jjnig ,, jbjcfgjs km r sk glx eklfjf,d m glk hklrjjht j g;o d rkj vb hkjkgi r dr hghrilufjkv j fkn mu n j kj u ophevjgej ejhkwti[gkf g lrprb 'nl; kl ;, ,, po ; i jojgv uug k5erpoglr b neuigklols] lola ulkdjdwhff ufnj4fhr yifun orofn ohfhu ufi;lsf p[ ldppqwd m r-irpo4 3 ]e][qopue

m fpfhfk f ufif ieufin uf vunoihr jfou8tj3t856 8ui4h 4bf bnbjge lke w o oow iwhiwguwj w fiwiuw ruw 9efuowkkjgrtkrio d sfpyqwtyiq3ur 30iwdnbhfjr gpppp p p jj h jkh ju hh [ pooo ja pooja dkjshfiuefieer lajlwnn k k of jkf ni sfkf hkfsfhesn c n f o o fwefiefkjwfhwh elijflwfjpjweqojoqgvnpppoaoopsiaoapjfwejo fhgijghd uhgjhgd shgisgnhjkeg juyth t yurueryhg wefbf oofhisfnv osfjrtybhrgy843hg`;

const randomWords150 = Array.from({ length: 150 }, (_, i) => `qzx${i}vwkpl`).join(' ');
const randomWords250 = Array.from({ length: 250 }, (_, i) => `bgtf${i}mjkz`).join(' ');
const repeatedSpam = 'The government should solve this big problem immediately. '.repeat(25);

const academicT1Prompt = 'The chart below shows electricity generation from solar, wind, and hydroelectric power in four regions between 2015 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
const task2Prompt = 'Some people believe governments should spend money on high-speed intercity railways, while others think public money should focus on urban buses and local transit. Discuss both views and give your own opinion.';
const gtT1Prompt = 'You live in a rented apartment and the heating system has stopped working. Write a letter to your landlord describing the problem, explaining how it affects you, and asking them to arrange repairs.';

const copiedPrompt250 = (task2Prompt + ' ').repeat(8);
const offTopicEssay250 = `Eating fresh vegetables and fruits every morning is essential for maintaining strong physical fitness and preventing chronic illnesses. People who prepare balanced home-cooked meals usually enjoy better digestion, stable mood, and higher immunity than individuals relying on sugary snacks and fried meals.

Doctors frequently advise families to reduce daily salt intake while increasing protein from beans, eggs, and fish. Regular cooking with olive oil and seasonal produce also lowers cholesterol levels and supports long-term heart function across all age groups.

In addition, regular jogging, swimming, and stretching exercises strengthen muscles and improve sleep quality. When adults combine nutritious diets with thirty minutes of daily aerobic activity, stress declines sharply and recovery after illness becomes much faster.

Furthermore, parents who teach healthy eating habits to young children reduce the risk of obesity later in adulthood. Schools can support wellness by offering salads, fresh fruit, and clean drinking water in cafeterias instead of sweet carbonated beverages.

In conclusion, personal nutrition and physical exercise remain the cornerstone of lifelong wellbeing, empowering communities to live longer, healthier, and more energetic lives without unnecessary hospital visits or expensive medication.`;

const weakBand34Task2 = `Nowadays many peoples think that goverment are need to spend money on train and some outher people belive bus is batter. In my opinion, public trantsport is very importent problam in my country.

Poplation are many incres farstly so traffic is very big problam. People goes to office every day and thay are late because road is full. Salary has low for workers and car is very expensive so people are need cheap bus. I am agree that goverment should attention this problem and give more better buses for peoples.

In my city there are many problem with bus. Bus come late and it very dirty. Also peoples don't have no good seat and student is waiting for a hour in hot weather. If goverment will to make good road then bus can go fastly and peopel will happy.

To sum up, train and bus both is good idea but I think bus is more easier for poor peoples and student because thay use bus daly. Goverment must help them and make batter solulition for society.`;

const strongBand78Task2 = `In recent decades, many municipalities have debated whether public funds should prioritize expanding high-speed rail corridors or upgrading everyday urban bus and tram networks. While intercity rail brings undeniable economic benefits, I strongly believe that local transit investments deliver far greater social equity and environmental returns.

On the one hand, intercity rail links stimulate regional commerce and reduce short-haul aviation emissions. Consequently, skilled workers can commute between satellite towns and metropolitan hubs without relocating their families, which eases housing pressure in overcrowded capital cities. Furthermore, predictable high-speed schedules encourage corporate conferences and tourism across wider geographical areas.

Nevertheless, urban public transport serves a substantially broader cross-section of daily commuters, including students, elderly residents, and essential workers. When city buses and light rail lines operate with dedicated lanes and affordable fares, traffic congestion declines markedly and urban air quality improves for everyone. In addition, reliable neighborhood transit reduces household reliance on private cars, lowering transport expenditure for lower-income citizens who rarely travel between distant cities on business trips.

For example, several European metropolitan municipalities that modernized electric articulated bus fleets alongside dedicated bus-only avenues, timed signal priority, and contactless daily fare capping saw weekday transit ridership surge by nearly thirty percent within just two operating years, demonstrating an immediate measurable improvement in workforce productivity, street safety, and broad social inclusion.

In conclusion, although intercity high-speed rail corridors remain a valuable long-term component of integrated national infrastructure, municipal and regional governments should consistently prioritize reliable urban bus and light-rail tram systems because they directly improve air quality, affordability, and mobility for the vast majority of citizens every single day.`;

const strongAcademicT1 = `The bar chart illustrates electricity generation from three renewable sources—solar, wind, and hydroelectric power—across four regions between 2015 and 2023.

Overall, wind and solar output expanded considerably in every region, whereas hydroelectric production remained relatively stable throughout the period. Furthermore, the Northern grid recorded the highest total renewable capacity by the final year.

In 2015, hydroelectric plants accounted for the largest share of clean energy, generating 42 gigawatt-hours compared with just 14 gigawatt-hours from solar panels. However, by 2020, wind turbines surpassed hydroelectricity as technological improvements reduced installation costs and boosted offshore turbine efficiency.

By contrast, solar power experienced the most rapid relative percentage growth, increasing more than threefold from 14 to 48 gigawatt-hours across major industrial corridors and suburban rooftops. Consequently, the combined contribution of wind and solar energy represented well over two-thirds of total regional renewable electricity output by 2023, demonstrating a clear, sustained structural transition toward diversified clean power infrastructure across every surveyed district.`;

const strongGtLetter = `Dear Mr. Henderson,

I am writing to inform you about a recurring heating malfunction in Apartment 4B at Oakwood Residences over the past ten days. Although I submitted an online maintenance ticket last Monday, no technician has visited the property yet.

Specifically, the living room radiator fails to warm up after 6:00 PM, causing the indoor temperature to drop considerably during winter evenings. Furthermore, the thermostat display flickers intermittently and automatically resets itself every few hours, which makes regulating the temperature impossible.

Could you please arrange for a certified heating engineer to inspect both the radiator valve and the thermostat before this Friday? I work from home on Wednesday and Thursday afternoons, so I would be grateful if the visit could be scheduled between 1:00 PM and 5:00 PM on either day.

Thank you very much for your prompt attention to this matter, and please let me know once the appointment is confirmed.

Yours sincerely,
Amritpal Kaur`;

console.log('--- WRITING CALIBRATION RESULTS ---');
const writingCases = [
  { name: 'Screenshot Task 1 Gibberish (150w)', res: performLinguisticWritingEvaluation(academicT1Prompt, screenshotTask1Gibberish, 1, 'ielts_academic'), expectMax: 1.0 },
  { name: 'Screenshot Task 2 Gibberish (249w)', res: performLinguisticWritingEvaluation(task2Prompt, screenshotTask2Gibberish, 2, 'ielts_academic'), expectMax: 1.0 },
  { name: 'Random Typing 150w (T1)', res: performLinguisticWritingEvaluation(academicT1Prompt, randomWords150, 1, 'ielts_academic'), expectMax: 1.0 },
  { name: 'Random Typing 250w (T2)', res: performLinguisticWritingEvaluation(task2Prompt, randomWords250, 2, 'ielts_academic'), expectMax: 1.0 },
  { name: 'Repeated Sentence Spam (200w)', res: performLinguisticWritingEvaluation(task2Prompt, repeatedSpam, 2, 'ielts_academic'), expectMax: 1.5 },
  { name: 'Copied Prompt (250w)', res: performLinguisticWritingEvaluation(task2Prompt, copiedPrompt250, 2, 'ielts_academic'), expectMax: 1.5 },
  { name: 'Empty Task 1', res: performLinguisticWritingEvaluation(academicT1Prompt, '', 1, 'ielts_academic'), expectMax: 0.0 },
  { name: 'Off-topic Essay (250w+)', res: performLinguisticWritingEvaluation(task2Prompt, offTopicEssay250, 2, 'ielts_academic'), expectMax: 6.0, expectTaMax: 2.5 },
  { name: 'Weak English Band 3-4 (190w)', res: performLinguisticWritingEvaluation(task2Prompt, weakBand34Task2, 2, 'ielts_academic'), expectMin: 2.5, expectMax: 4.5 },
  { name: 'Strong Academic T1 (160w+)', res: performLinguisticWritingEvaluation(academicT1Prompt, strongAcademicT1, 1, 'ielts_academic'), expectMin: 6.5, expectMax: 8.5 },
  { name: 'Strong GT Letter (160w+)', res: performLinguisticWritingEvaluation(gtT1Prompt, strongGtLetter, 1, 'ielts_general'), expectMin: 7.0, expectMax: 8.5 },
  { name: 'Strong Task 2 Essay (270w+)', res: performLinguisticWritingEvaluation(task2Prompt, strongBand78Task2, 2, 'ielts_academic'), expectMin: 7.0, expectMax: 8.5 },
];

for (const c of writingCases) {
  const crits = c.res.criteriaScores.map(x => `${x.name.split(' ')[0]}=${x.score}`).join(', ');
  console.log(`  [W] ${c.name}: Band ${c.res.overallBand} (${crits}) flags=${JSON.stringify(c.res.integrityFlags || [])}`);
  check(typeof c.res.overallBand === 'number' && c.res.overallBand <= c.expectMax, `${c.name} <= ${c.expectMax} (got ${c.res.overallBand})`);
  if (c.expectMin !== undefined) {
    check(typeof c.res.overallBand === 'number' && c.res.overallBand >= c.expectMin, `${c.name} >= ${c.expectMin} (got ${c.res.overallBand})`);
  }
  if (c.expectTaMax !== undefined) {
    const taScore = c.res.criteriaScores[0].score;
    check(typeof taScore === 'number' && taScore <= c.expectTaMax, `${c.name} TA/TR <= ${c.expectTaMax} (got ${taScore})`);
  }
}

const combinedGib = combineWritingEvaluations(
  performLinguisticWritingEvaluation(academicT1Prompt, screenshotTask1Gibberish, 1, 'ielts_academic'),
  performLinguisticWritingEvaluation(task2Prompt, screenshotTask2Gibberish, 2, 'ielts_academic'),
  'ielts_academic'
);
check(combinedGib.overallBand === 0.0, `Combined Screenshot Gibberish = Band 0.0 (got ${combinedGib.overallBand})`);
check(combinedGib.strengths.every(s => !/rich|precise|accurate spelling/i.test(s)), 'No fabricated praise on gibberish');

// Verify server guardrails override even an inflated mock live AI score on gibberish
const guardedGib = applyServerScoringGuardrails(
  {
    overallBand: 7.0,
    isLiveAIEvaluation: true,
    criteriaScores: [
      { name: 'Task Response', score: 7.0, description: 'Fake AI' },
      { name: 'Coherence and Cohesion', score: 7.0, description: 'Fake AI' },
      { name: 'Lexical Resource', score: 7.5, description: 'Fake AI' },
      { name: 'Grammatical Range and Accuracy', score: 6.5, description: 'Fake AI' }
    ]
  },
  { module: 'writing', prompt: task2Prompt, text: screenshotTask2Gibberish, taskNumber: 2, courseType: 'ielts_academic' }
);
check(guardedGib.overallBand === 0.0, `Server guardrail blocks inflated AI score on gibberish (got ${guardedGib.overallBand})`);

console.log('\n--- SPEAKING CALIBRATION RESULTS ---');
const silencePlaceholder = `[Part 1 Interview]\nQ: Do you work or study?\nA (12s audio recorded — pending speech-to-text transcription)\n\n[Part 2 Cue Card]\nQ: Describe a place\nA (65s audio recorded — pending speech-to-text transcription)\n\n[Part 3 Discussion]\nQ: Why do people travel?\nA (20s audio recorded — pending speech-to-text transcription)`;
const punjabiRomanized = `Sat sri akal ji mera naam Gurpreet hai ate main Amritsar vich rehnda haan. Mera shehar bahut sohna hai. Ethe bahut sare lok ghumman layi aunde han. Mainu apne pind da khana ate sabhyaachar bahut pasand hai. Tusi kiddan ho ji, main punjabi bolna bahut pasand karda haan ate apne doston naal har roz kamm karke ghar aunda haan. Sadda parivar bahut changa hai ji.`;
const punjabiGurmukhi = `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ ਮੇਰਾ ਨਾਮ ਗੁਰਪ੍ਰੀਤ ਹੈ ਅਤੇ ਮੈਂ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ ਰਹਿੰਦਾ ਹਾਂ। ਮੇਰਾ ਸ਼ਹਿਰ ਬਹੁਤ ਸੋਹਣਾ ਹੈ।`;
const hindiRomanized = `Namaste mera naam Rahul hai aur main Delhi mein rehta hoon. Mujhe apne desh ka khana bahut accha lagta hai. Hum log roz subah kaam par jaate hain aur shaam ko ghar wapas aate hain. Yeh mere liye bahut zaroori hai.`;
const sttNonEnglishTag = `[Non-English speech detected: Punjabi]`;
const weakEnglishSpeech = `Yes I am live in village with my family. My village very good and many peoples is living there. I like go to market and eat food because it very tasty. In future I will to study hard and get good job. People goes to city for work because salary has low in village.`;
const accentedValidEnglish = `Actually, I live in Amritsar with my joint family, and I really enjoy spending weekends visiting the local bazaar and playing cricket with my cousins. For example, although my hometown is quite crowded, the community atmosphere is warm and welcoming because neighbors always support each other during festivals like Diwali and Vaisakhi. In my opinion, living close to relatives helps young people develop strong cultural values and practical life skills.`;
const strongEnglishSpeech = `In my opinion, public transportation infrastructure plays a crucial role in modern urban development. For example, although private vehicles offer immediate personal convenience, reliable electric buses and commuter rail networks consequently reduce traffic congestion and lower harmful carbon emissions. Furthermore, when municipalities invest in affordable transit, students and elderly residents gain sustainable access to education, healthcare, and employment opportunities, which ultimately strengthens overall social inclusion and economic productivity across the community.`;
const speakingNoiseRepeat = `um um um hello hello hello yes yes yes um uh um hello hello yes yes yes um um`;

const speakingCases: Array<{
  name: string;
  res: ReturnType<typeof performLinguisticSpeakingEvaluation>;
  expectMax?: number;
  expectIncomplete?: boolean;
  expectFcMin?: number;
  expectFcMax?: number;
}> = [
  { name: 'Silence / Untranscribed Placeholder', res: performLinguisticSpeakingEvaluation('Prompt', silencePlaceholder, 97), expectMax: 0.0 },
  { name: 'Empty Transcript', res: performLinguisticSpeakingEvaluation('Prompt', '', 0), expectMax: 0.0 },
  { name: 'Romanized Punjabi-Only', res: performLinguisticSpeakingEvaluation('Prompt', punjabiRomanized, 45), expectMax: 0.0 },
  { name: 'Gurmukhi Punjabi Script', res: performLinguisticSpeakingEvaluation('Prompt', punjabiGurmukhi, 20), expectMax: 0.0 },
  { name: 'Romanized Hindi-Only', res: performLinguisticSpeakingEvaluation('Prompt', hindiRomanized, 30), expectMax: 0.0 },
  { name: 'STT Non-English Tag', res: performLinguisticSpeakingEvaluation('Prompt', sttNonEnglishTag, 18), expectMax: 0.0 },
  { name: 'Background Noise / Filler Spam', res: performLinguisticSpeakingEvaluation('Prompt', speakingNoiseRepeat, 30), expectMax: 1.5 },
  { name: 'Very Short English (<15w)', res: performLinguisticSpeakingEvaluation('Prompt', 'Yes I like tea and coffee.', 8), expectMax: 1.5 },
  { name: 'Weak Band 3-4 English (incomplete without audio)', res: performLinguisticSpeakingEvaluation('Prompt', weakEnglishSpeech, 40), expectIncomplete: true, expectFcMin: 2.5, expectFcMax: 5.0 },
  { name: 'Indian/Punjabi-Accented Valid English (incomplete without audio, NO bias!)', res: performLinguisticSpeakingEvaluation('Prompt', accentedValidEnglish, 40), expectIncomplete: true, expectFcMin: 5.5, expectFcMax: 8.5 },
  { name: 'Strong English (incomplete without audio)', res: performLinguisticSpeakingEvaluation('Prompt', strongEnglishSpeech, 42), expectIncomplete: true, expectFcMin: 6.0, expectFcMax: 8.5 },
];

for (const c of speakingCases) {
  const crits = c.res.criteriaScores.map(x => `${x.name.split(' ')[0]}=${x.score === null ? 'N/A' : x.score}`).join(', ');
  console.log(`  [S] ${c.name}: Band ${c.res.overallBand === null ? 'INCOMPLETE' : c.res.overallBand} (${crits}) flags=${JSON.stringify(c.res.integrityFlags || [])}`);
  if (c.expectIncomplete) {
    check(c.res.overallBand === null && c.res.assessmentIncomplete === true, `${c.name}: overallBand is null & assessmentIncomplete=true`);
    check(c.res.criteriaScores[3].score === null && /incomplete/i.test(c.res.criteriaScores[3].description), `${c.name}: Pronunciation score is null with explanation`);
    check(/stress|rhythm|intonation/i.test(c.res.detailedFeedback), `${c.name}: detailedFeedback explains missing audio features`);
    const fc = c.res.criteriaScores[0].score;
    if (c.expectFcMin !== undefined) {
      check(typeof fc === 'number' && fc >= c.expectFcMin, `${c.name}: FC >= ${c.expectFcMin} (got ${fc})`);
    }
    if (c.expectFcMax !== undefined) {
      check(typeof fc === 'number' && fc <= c.expectFcMax, `${c.name}: FC <= ${c.expectFcMax} (got ${fc})`);
    }
  } else if (c.expectMax !== undefined) {
    check(typeof c.res.overallBand === 'number' && c.res.overallBand <= c.expectMax, `${c.name} <= ${c.expectMax} (got ${c.res.overallBand})`);
  }
}

// Verify server guardrails also withhold numeric Speaking band even if a text-only live AI returns numbers
const guardedSpeaking = applyServerScoringGuardrails(
  {
    overallBand: 7.0,
    isLiveAIEvaluation: true,
    criteriaScores: [
      { name: 'Fluency and Coherence', score: 7.0, description: 'Text AI' },
      { name: 'Lexical Resource', score: 7.0, description: 'Text AI' },
      { name: 'Grammatical Range and Accuracy', score: 6.5, description: 'Text AI' },
      { name: 'Pronunciation', score: 7.0, description: 'Text AI guessed' }
    ]
  },
  { module: 'speaking', prompt: 'Prompt', text: strongEnglishSpeech, durationSeconds: 42, isAudioPronunciationAssessed: false }
);
check(guardedSpeaking.overallBand === null && guardedSpeaking.assessmentIncomplete === true && guardedSpeaking.criteriaScores[3].score === null, 'Server guardrail withholds numeric Speaking/Pronunciation score when audio is not assessed');

console.log('\n--- LISTENING & READING CONVERSION & EDGE CASES ---');
const listeningPairs: Array<[number, number]> = [[0,0],[8,3.5],[10,3.5],[11,4],[12,4],[13,4.5],[15,4.5],[16,5],[18,5.5],[23,6],[26,6.5],[30,7],[32,7.5],[35,8],[37,8.5],[39,9],[40,9]];
for (const [raw, exp] of listeningPairs) {
  check(getListeningBand(raw) === exp, `Listening raw ${raw}/40 => Band ${exp} (got ${getListeningBand(raw)})`);
}
const acadPairs: Array<[number, number]> = [[0,0],[10,4],[13,4.5],[15,5],[19,5.5],[23,6],[27,6.5],[30,7],[33,7.5],[35,8],[37,8.5],[39,9],[40,9]];
for (const [raw, exp] of acadPairs) {
  check(getAcademicReadingBand(raw) === exp, `Academic Reading raw ${raw}/40 => Band ${exp} (got ${getAcademicReadingBand(raw)})`);
}
const gtPairs: Array<[number, number]> = [[0,0],[15,4],[19,4.5],[23,5],[27,5.5],[30,6],[32,6.5],[34,7],[36,7.5],[37,8],[39,8.5],[40,9]];
for (const [raw, exp] of gtPairs) {
  check(getGeneralReadingBand(raw) === exp, `GT Reading raw ${raw}/40 => Band ${exp} (got ${getGeneralReadingBand(raw)})`);
}
check(!evaluateAnswer('YES', 'TRUE', { questionType: 'true_false_not_given' }), 'TFNG rejects YES for TRUE');
check(!evaluateAnswer('TRUE', 'YES', { questionType: 'yes_no_not_given' }), 'YNNG rejects TRUE for YES');
check(!evaluateAnswer('2 weeks', '2 hours'), 'Rejects unit conflict (2 weeks vs 2 hours)');
check(!evaluateAnswer('the park bench', 'PARK BENCH', { maxWords: 2 }), 'Rejects extra article beyond 2-word limit');
check(!evaluateAnswer('enviroment', 'ENVIRONMENT'), 'Zero tolerance for spelling error');
check(getEffectiveQuestionWordLimit('fill_blank', 'ONE THOUSAND FIVE HUNDRED')?.maxWords === 2, 'Spelled-out number counts as number, not 4 words');
check(getEffectiveQuestionWordLimit('fill_blank', 'EAST STAFF CAR PARK')?.maxWords === 4, 'Legacy 4-word key derives accurate 4-word display limit');

console.log(`\n========================================`);
console.log(`CALIBRATION SUMMARY: ${passed} passed, ${failed} failed`);
console.log(`========================================\n`);

if (failed > 0) process.exit(1);
