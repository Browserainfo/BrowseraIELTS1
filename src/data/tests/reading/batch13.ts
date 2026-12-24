/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildAcademicReadingTest } from './helpers';

export const READING_BATCH_13: TestItem[] = [
  // =========================================================================
  // TEST 35 (ULTRA-HARD / BAND 8-9): cd_reading_p35
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p35',
    testNumber: 35,
    testType: 'practice',
    title: 'CD-IELTS Practice 35: Comparative Neurolinguistics & Lexical Processing',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on dual-stream cortical speech models, tonal prosody plasticity, and grammatical evidentiality cognition.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Dual-Stream Cortical Pathways in Spoken Language',
        subtitle: 'Replacing the nineteenth-century Broca-Wernicke box diagram with dynamic parallel networks',
        text: `Paragraph A: For well over a century, introductory neuroscience textbooks simplified human speech inside a tidy two-node diagram: Wernicke’s area in the left temporal lobe supposedly decoded incoming words, then forwarded electrical bundles along a single arched tract toward Broca’s area in the frontal lobe for spoken output. Modern functional magnetic resonance imaging, diffusion tractography, and awake neurosurgical stimulation have largely dismantled that crisp serial pipeline. Spoken comprehension relies not upon one linear conduit, but upon two cooperating—and partially autonomous—parallel pathways dubbed the dual-stream model.

Paragraph B: The ventral stream projects bilaterally along the superior and middle temporal gyri toward anterior temporal hubs, mapping continuous acoustic waveforms directly onto conceptual lexical meanings. Crucially, unlike classic left-only aphasia diagrams, early phonetic extraction engages both cerebral hemispheres simultaneously before semantic integration consolidates predominantly on the left. Patients suffering focal lesions along ventral tracts frequently speak fluently with grammatical polish yet fail profoundly when matching spoken nouns to concrete visual referents—a selective dissociation exposing conceptual mapping independent of motor articulation.

Paragraph C: Running parallel above the lateral fissure, the strongly left-lateralized dorsal stream interfaces sensory speech representations with frontal premotor circuits governing vocal tract kinematics. Rather than merely echoing heard syllables passively, this sensorimotor loop supplies internal forward models during rapid conversation: predicting expected acoustic consequences before tongue and jaw muscles finish moving. Such rapid predictive calibration enables infants learning native phonemes—and adult speakers adjusting pitch inside noisy cafés—to correct articulatory drift within scarcely eighty milliseconds.

Paragraph D: Clinical observations of conduction aphasia illuminate how sharply these dual routes diverge. Individuals sustaining microscopic damage strictly across the arcuate fasciculus linking posterior temporal and frontal nodes typically comprehend nuanced lectures effortlessly and construct grammatical spontaneous narratives, yet falter astonishingly when asked to repeat unfamiliar invented pseudowords aloud. Deprived of lexical meaning cues normally rescued by the intact ventral corridor, novel sound sequences cannot traverse the impaired dorsal bridge intact.

Paragraph E: High-resolution electrocorticography placed directly onto cortical surfaces during epilepsy surgery reveals a further layer of rhythmic complexity. Speech comprehension tracks nested neural oscillations operating simultaneously across disparate timescales: fast gamma bursts around thirty hertz segment crisp consonant transitions, slower theta waves near five hertz synchronize syllable envelopes, and ultra-slow delta rhythms bind syntactic phrases together. Rather than acting as passive telephone cables, dual-stream nodes actively phase-reset incoming noise into hierarchically structured linguistic units.

Paragraph F: Rethinking language neurobiology around distributed parallel dynamics carries direct rehabilitative consequences. Stroke therapies historically drilled isolated word-repetition lists aimed narrowly at restoring a single damaged node. Contemporary protocols increasingly recruit intact compensatory networks—pairing melodic intonation rhythms along right-hemisphere ventral tracts with predictive gestural cueing—to rebuild functional communication even when classical textbook language hubs remain permanently scarred.`,
        questions: [
          {
            id: 'cd_reading_p35_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Modern neuroimaging supports the nineteenth-century claim that speech travels strictly through one single linear nerve tract.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A says modern imaging largely dismantled that serial pipeline in favour of two cooperating parallel pathways.'
          },
          {
            id: 'cd_reading_p35_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Initial phonetic decoding of speech occurs strictly inside the left cerebral hemisphere.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph B states early phonetic extraction engages both cerebral hemispheres simultaneously.'
          },
          {
            id: 'cd_reading_p35_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'The dorsal stream enables speakers to adjust articulatory drift by anticipating the acoustic outcome of vocal movements.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph C describes internal forward models predicting expected acoustic consequences before muscles finish moving.'
          },
          {
            id: 'cd_reading_p35_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Patients with conduction aphasia typically understand spoken lectures well despite struggling to repeat invented pseudowords.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D explicitly states they comprehend nuanced lectures effortlessly yet falter repeating unfamiliar invented pseudowords.'
          },
          {
            id: 'cd_reading_p35_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Theta brain oscillations around five hertz are responsible mainly for tracking rapid consonant transitions.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph E assigns crisp consonant transitions to fast gamma bursts (~30 Hz), while theta waves (~5 Hz) synchronize syllable envelopes.'
          },
          {
            id: 'cd_reading_p35_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'Every stroke patient recovers full pre-stroke vocabulary within six weeks of melodic intonation therapy.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph F mentions melodic intonation therapy rebuilding functional communication, without claiming universal recovery timelines.'
          },
          {
            id: 'cd_reading_p35_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: The ventral stream translates acoustic waveforms into conceptual __________.',
            correctAnswer: 'lexical meanings',
            explanation: 'Paragraph B: "mapping continuous acoustic waveforms directly onto conceptual lexical meanings".'
          },
          {
            id: 'cd_reading_p35_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: The dorsal loop maps sensory sounds onto circuits directing __________ kinematics.',
            correctAnswer: 'vocal tract',
            explanation: 'Paragraph C: "frontal premotor circuits governing vocal tract kinematics".'
          },
          {
            id: 'cd_reading_p35_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Conduction aphasia often stems from focal damage along the __________.',
            correctAnswer: 'arcuate fasciculus',
            explanation: 'Paragraph D: "microscopic damage strictly across the arcuate fasciculus".'
          },
          {
            id: 'cd_reading_p35_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Ultra-slow delta waves link incoming words into coherent __________.',
            correctAnswer: 'syntactic phrases',
            explanation: 'Paragraph E: "ultra-slow delta rhythms bind syntactic phrases together".'
          },
          {
            id: 'cd_reading_p35_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why do ventral-stream lesions illustrate dissociation between grammar and meaning?',
            options: [
              'A. Patients speak grammatically yet cannot reliably link spoken nouns to visual referents.',
              'B. Patients lose all tongue coordination while reading silent essays rapidly.',
              'C. Patients repeat invented pseudowords perfectly despite total deafness.',
              'D. Patients lose right-hemisphere melodic awareness exclusively.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph B states patients speak fluently with grammatical polish yet fail matching spoken nouns to concrete visual referents.'
          },
          {
            id: 'cd_reading_p35_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'How does modern stroke rehabilitation differ from historical word-repetition drills?',
            options: [
              'A. It avoids engaging any intact cortical regions around scarred zones.',
              'B. It recruits compensatory right-hemisphere melodic and gestural networks.',
              'C. It suppresses theta and delta oscillations electrically during sessions.',
              'D. It confines recovery solely to restoring Broca’s area.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F highlights pairing melodic intonation rhythms along right-hemisphere ventral tracts with predictive gestural cueing.'
          },
          {
            id: 'cd_reading_p35_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: How quickly (in milliseconds) can speakers correct articulatory drift?',
            correctAnswer: 'eighty milliseconds',
            explanation: 'Paragraph C: "correct articulatory drift within scarcely eighty milliseconds".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Lexical Tone and Right-Hemisphere Cortical Plasticity',
        subtitle: 'Why Mandarin, Yoruba, and Thai reshape subcortical pitch encoding beyond spoken grammar',
        text: `Paragraph A: Roughly sixty to seventy per cent of Earth’s living languages deploy pitch lexically, transforming identical consonant-vowel syllables into completely unrelated words depending on whether vocal pitch rises, falls, dips, or holds steady. In non-tonal European tongues like English or French, comparable pitch contours signal merely pragmatic emotion, sarcasm, or sentence-final questioning. Neuroimaging comparisons contrasting native speakers of tonal and non-tonal languages provide a natural experiment demonstrating how lifelong linguistic ecology tunes even ancient brainstem auditory pathways.

Paragraph B: A central debate inside neurolinguistics asks whether pitch processing splits by acoustic form or by communicative function. The acoustic-cue hypothesis maintains that rapid spectral changes naturally recruit the left hemisphere regardless of language, whereas slow pitch envelopes always engage the right hemisphere. Conversely, the functional-load hypothesis predicts that whenever pitch distinguishes dictionary meanings, it migrates leftward into core semantic networks. Cross-linguistic lesion and fMRI studies reveal an elegant hybrid reality: early auditory extraction of raw pitch contours remains bilaterally shared with a subtle rightward bias, yet lexical tone categorization in fluent speakers recruits left-hemisphere inferior frontal and posterior temporal regions sharply.

Paragraph C: Even more startlingly, subcortical frequency-following responses recorded via scalp electrodes show sharper pitch-tracking fidelity inside the brainstem inferior colliculus of native Mandarin speakers compared with monolingual English controls—even when subjects sleep quietly or listen passively to meaningless cello glissandi. Years of disambiguating subtle lexical contours sculpt descending corticofugal feedback loops reaching downward from auditory cortex into subcortical nuclei, effectively tuning sensory microphones long before conscious comprehension begins.

Paragraph D: This specialized tuning generates measurable cross-domain transfer effects alongside unexpected blind spots. Native tonal speakers frequently exhibit lower thresholds for detecting mistuned musical intervals and higher rates of absolute pitch among conservatory students who commenced training early in childhood. Conversely, adult non-tonal learners struggling to acquire Mandarin often conflate dipping and rising contours because their mature neural weighting treats pitch fluctuations as disposable speaker mood rather than fixed phonemic identity—requiring intensive high-variability phonetic training across dozens of unfamiliar voices before categorical boundaries crystallize.

Paragraph E: Yet cultural determinism demands sober nuance. Researchers note that socioeconomic exposure, formal music instruction, and dialectal bidialectalism frequently confound small-sample cross-linguistic brain scans. Comparing rural monolingual tone speakers directly against urban conservatory-trained European undergraduates risks attributing musical-literacy plasticity erroneously to tonal grammar alone.

Paragraph F: Even with those methodological caveats, tonal-language research underscores that human neural architecture is never a static hardware blueprint overlaid with software vocabulary. Instead, every phonological contrast children master during sensitive developmental windows physically recalibrates both cortical maps and subcortical sensory relays—blurring any neat boundary between perception and culture.`,
        questions: [
          {
            id: 'cd_reading_p35_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Subcortical brainstem tuning shaped by everyday tone contrasts',
              'ii. Acoustic versus functional explanations of hemisphere dominance',
              'iii. Distinguishing linguistic tone effects from musical training biases',
              'iv. How lexical pitch serves as a natural neurolinguistic probe',
              'v. Transfer benefits to music alongside adult acquisition hurdles',
              'vi. Neural plasticity dismantling rigid hardware-software metaphors',
              'vii. Surgical removal of pitch centres in tonal speakers'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph A frames tonal vs non-tonal languages as a natural experiment showing how language tunes auditory pathways.'
          },
          {
            id: 'cd_reading_p35_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Subcortical brainstem tuning shaped by everyday tone contrasts',
              'ii. Acoustic versus functional explanations of hemisphere dominance',
              'iii. Distinguishing linguistic tone effects from musical training biases',
              'iv. How lexical pitch serves as a natural neurolinguistic probe',
              'v. Transfer benefits to music alongside adult acquisition hurdles',
              'vi. Neural plasticity dismantling rigid hardware-software metaphors',
              'vii. Surgical removal of pitch centres in tonal speakers'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph B compares the acoustic-cue hypothesis against the functional-load hypothesis.'
          },
          {
            id: 'cd_reading_p35_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Subcortical brainstem tuning shaped by everyday tone contrasts',
              'ii. Acoustic versus functional explanations of hemisphere dominance',
              'iii. Distinguishing linguistic tone effects from musical training biases',
              'iv. How lexical pitch serves as a natural neurolinguistic probe',
              'v. Transfer benefits to music alongside adult acquisition hurdles',
              'vi. Neural plasticity dismantling rigid hardware-software metaphors',
              'vii. Surgical removal of pitch centres in tonal speakers'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph C describes sharper pitch tracking in the brainstem inferior colliculus via corticofugal feedback.'
          },
          {
            id: 'cd_reading_p35_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Subcortical brainstem tuning shaped by everyday tone contrasts',
              'ii. Acoustic versus functional explanations of hemisphere dominance',
              'iii. Distinguishing linguistic tone effects from musical training biases',
              'iv. How lexical pitch serves as a natural neurolinguistic probe',
              'v. Transfer benefits to music alongside adult acquisition hurdles',
              'vi. Neural plasticity dismantling rigid hardware-software metaphors',
              'vii. Surgical removal of pitch centres in tonal speakers'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph D covers musical interval sensitivity alongside adult non-tonal learners struggling with Mandarin contours.'
          },
          {
            id: 'cd_reading_p35_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Subcortical brainstem tuning shaped by everyday tone contrasts',
              'ii. Acoustic versus functional explanations of hemisphere dominance',
              'iii. Distinguishing linguistic tone effects from musical training biases',
              'iv. How lexical pitch serves as a natural neurolinguistic probe',
              'v. Transfer benefits to music alongside adult acquisition hurdles',
              'vi. Neural plasticity dismantling rigid hardware-software metaphors',
              'vii. Surgical removal of pitch centres in tonal speakers'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph E warns socioeconomic exposure, music instruction, and dialect confound cross-linguistic scans.'
          },
          {
            id: 'cd_reading_p35_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Subcortical brainstem tuning shaped by everyday tone contrasts',
              'ii. Acoustic versus functional explanations of hemisphere dominance',
              'iii. Distinguishing linguistic tone effects from musical training biases',
              'iv. How lexical pitch serves as a natural neurolinguistic probe',
              'v. Transfer benefits to music alongside adult acquisition hurdles',
              'vi. Neural plasticity dismantling rigid hardware-software metaphors',
              'vii. Surgical removal of pitch centres in tonal speakers'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph F concludes the brain is not fixed hardware overlaid with software vocabulary.'
          },
          {
            id: 'cd_reading_p35_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'More than half of the world’s living languages use vocal pitch to differentiate lexical word meanings.',
            correctAnswer: 'YES',
            explanation: 'Paragraph A states roughly sixty to seventy per cent deploy pitch lexically.'
          },
          {
            id: 'cd_reading_p35_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Enhanced brainstem pitch tracking in native Mandarin speakers vanishes entirely when listening to non-speech instruments like a cello.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C states it persists even when subjects sleep or listen passively to meaningless cello glissandi.'
          },
          {
            id: 'cd_reading_p35_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Adult learners acquire unfamiliar lexical tones effortlessly by memorizing a single speaker’s studio recordings.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D says adults require intensive high-variability phonetic training across dozens of unfamiliar voices.'
          },
          {
            id: 'cd_reading_p35_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'All published cross-linguistic tone studies control rigorously for participants’ prior formal music education.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E highlights that formal music instruction frequently confounds small-sample cross-linguistic scans.'
          },
          {
            id: 'cd_reading_p35_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: The __________ hypothesis claims pitch shifts leftward whenever it distinguishes word meanings.',
            correctAnswer: 'functional-load',
            explanation: 'Paragraph B: "the functional-load hypothesis predicts that whenever pitch distinguishes dictionary meanings, it migrates leftward".'
          },
          {
            id: 'cd_reading_p35_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Descending __________ feedback loops sharpen pitch tracking inside brainstem nuclei.',
            correctAnswer: 'corticofugal',
            explanation: 'Paragraph C: "sculpt descending corticofugal feedback loops".'
          },
          {
            id: 'cd_reading_p35_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Early-trained tonal musicians display elevated prevalence of __________.',
            correctAnswer: 'absolute pitch',
            explanation: 'Paragraph D: "higher rates of absolute pitch among conservatory students".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Grammatical Evidentiality and Source-Monitoring Cognition',
        subtitle: 'Does mandatory verb marking of firsthand versus hearsay evidence sharpen sceptical memory?',
        text: `Paragraph A: Whenever an English speaker states "It rained last night," grammar stays blissfully agnostic about how that claim is known—whether the speaker watched raindrops splash firsthand, glanced at wet tarmac at dawn, or overheard a neighbour’s remark. Roughly a quarter of Earth’s languages, including Turkish, Quechua, Bulgarian, and Tariana, afford no such ambiguity: mandatory verb suffixes termed evidentials compel speakers to tag virtually every past-tense assertion as directly witnessed, inferred from physical traces, or transmitted via hearsay. Omitting the marker renders a sentence ungrammatical, much as omitting tense sounds malformed in English.

Paragraph B: This striking typological contrast revived a nuanced, empirically testable variant of linguistic relativity: "thinking for speaking." Rather than arguing grammar imprisons human thought rigidly inside conceptual cages, psycholinguists hypothesize that languages forcing habitual attention to information provenance train speakers to encode source tags more swiftly during ordinary perception—just as navigating a city lacking compass street grids alters spatial memory differently from relying exclusively on left-right turns.

Paragraph C: Clever behavioural experiments comparing Turkish- and English-speaking preschoolers initially hinted at measurable cognitive dividends. When children watched short puppet vignettes involving hidden toy transfers—seeing one transfer directly while only hearing a puppet narrate another—Turkish four-year-olds acquiring obligatory evidential endings outperformed age-matched English peers at recalling whether they had witnessed an event or merely inferred it. Later adult eye-tracking paradigms similarly showed Turkish listeners shifting gaze prematurely toward visual evidence cues milliseconds after hearing inferential suffixes, well ahead of lexical nouns.

Paragraph D: Yet replications across wider populations paint a noticeably restrained picture. When researchers equated socioeconomic status, verbal working memory, and bilingual exposure rigorously across Quechua, Korean, and English samples, dramatic source-monitoring advantages shrank sharply or vanished inside non-linguistic tasks where language could not be used silently as an internal mnemonic scaffold. Even adult evidential speakers readily fall prey to classic misinformation illusions—incorporating plausible false details suggested after an event—when attention is taxed under rapid cognitive load.

Paragraph E: Defenders reply that null laboratory findings miss pragmatic subtleties forged inside real social accountability. In Amazonian Tariana communities where fabricating a firsthand evidential suffix risks severe reputational censure as a deliberate liar, evidentiality anchors epistemic vigilance tightly inside civic trust rather than sterile computer reaction tasks. Grammar operates not as an isolated memory upgrade chip, but as an enforced conversational contract auditing reliability across distributed social networks.

Paragraph F: Contemporary consensus therefore rejects both extreme linguistic determinism and naive universality. Mandatory evidential grammar reliably primes attention whenever speakers construct verbal narratives, yet raw human memory vulnerability—confabulation, confirmation bias, and social conformity—persists stubbornly across every language family on Earth.`,
        questions: [
          {
            id: 'cd_reading_p35_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Standard English past-tense verb inflections obligatorily indicate whether an event was witnessed directly or heard secondhand.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A notes English grammar stays agnostic about how a past-tense claim is known.'
          },
          {
            id: 'cd_reading_p35_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'In languages like Turkish and Tariana, dropping an obligatory evidential marker makes a sentence ungrammatical.',
            correctAnswer: 'YES',
            explanation: 'Paragraph A states omitting the marker renders a sentence ungrammatical.'
          },
          {
            id: 'cd_reading_p35_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Tightly controlled cross-linguistic replications proved evidential speakers are completely immune to misinformation illusions.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D says adult evidential speakers readily fall prey to classic misinformation illusions under rapid cognitive load.'
          },
          {
            id: 'cd_reading_p35_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Among Tariana speakers, misusing a firsthand evidential marker can incur severe reputational criticism.',
            correctAnswer: 'YES',
            explanation: 'Paragraph E notes fabricating a firsthand suffix risks severe reputational censure as a deliberate liar.'
          },
          {
            id: 'cd_reading_p35_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Quechua speakers score consistently higher on mathematical reasoning exams than English speakers.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'The passage discusses source-monitoring and misinformation tasks, never mathematical reasoning exams.'
          },
          {
            id: 'cd_reading_p35_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph cites adult eye-tracking evidence showing anticipatory shifts before hearing nouns?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'C',
            explanation: 'Paragraph C notes Turkish listeners shifted gaze prematurely toward evidence cues after hearing inferential suffixes.'
          },
          {
            id: 'cd_reading_p35_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph explains why non-linguistic tasks shrink apparent cross-language memory gaps?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D states advantages shrank or vanished in non-linguistic tasks blocking silent verbal scaffolding.'
          },
          {
            id: 'cd_reading_p35_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph frames evidentiality as a civic conversational contract rather than a memory microchip?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'E',
            explanation: 'Paragraph E states grammar operates as an enforced conversational contract auditing reliability across social networks.'
          },
          {
            id: 'cd_reading_p35_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'How does the "thinking for speaking" hypothesis differ from extreme linguistic determinism?',
            options: [
              'A. It claims grammar makes alternative thoughts biologically impossible.',
              'B. It proposes obligatory grammar directs habitual attention while encoding speech, without locking thought permanently.',
              'C. It asserts all languages encode identical evidential suffixes beneath surface words.',
              'D. It denies that children ever acquire spatial orientation terms.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph B explains thinking for speaking rejects rigid conceptual cages and focuses on habitual encoding of provenance.'
          },
          {
            id: 'cd_reading_p35_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What methodological factors weakened early preschool claims of dramatic evidential memory advantages?',
            options: [
              'A. Researchers accidentally removed puppet props during testing.',
              'B. Controlling for socioeconomic status, working memory, and bilingualism narrowed gaps sharply.',
              'C. English children refused to participate in video tasks.',
              'D. Turkish verbs dropped evidential endings after age three.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph D cites equating socioeconomic status, verbal working memory, and bilingual exposure rigorously.'
          },
          {
            id: 'cd_reading_p35_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'Which conclusion best captures the contemporary consensus outlined in Paragraph F?',
            options: [
              'A. Evidential suffixes eradicate confirmation bias inside human cognition.',
              'B. Grammar primes attention during narration, though universal memory vulnerabilities endure.',
              'C. English will adopt obligatory hearsay markers within this century.',
              'D. All human languages are cognitively indistinguishable in every laboratory task.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F says evidential grammar primes attention for verbal narratives while confabulation, confirmation bias, and conformity persist universally.'
          },
          {
            id: 'cd_reading_p35_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Roughly a __________ of living languages require grammatical evidential markers.',
            correctAnswer: 'quarter',
            explanation: 'Paragraph A: "Roughly a quarter of Earth’s languages".'
          },
          {
            id: 'cd_reading_p35_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Non-linguistic tests prevent participants from using grammar silently as a __________ scaffold.',
            correctAnswer: 'mnemonic',
            explanation: 'Paragraph D: "silently as an internal mnemonic scaffold".'
          },
          {
            id: 'cd_reading_p35_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: Which cognitive safeguard does Tariana evidentiality reinforce inside community trust?',
            correctAnswer: 'epistemic vigilance',
            explanation: 'Paragraph E: "evidentiality anchors epistemic vigilance tightly inside civic trust".'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // TEST 36 (ULTRA-HARD / BAND 8-9): cd_reading_p36
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p36',
    testNumber: 36,
    testType: 'practice',
    title: 'CD-IELTS Practice 36: Urban Hydrology & Sponge-City Infrastructure',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on impervious flash-flood hydrographs, constructed wetland chemistry, and megacity flood-retention financing.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Impervious Surfaces and Skewed Urban Hydrographs',
        subtitle: 'How asphalt sealing rewires watershed timing, peak discharge, and subterranean baseflow',
        text: `Paragraph A: Before concrete districts replaced alluvial floodplains, rainstorms percolated downward through leaf litter, porous loams, and braided root channels, releasing water gradually into meandering streams over days. Replacing vegetated soils with seamless asphalt roadways, compacted building pads, and pitched ceramic rooftops radically compresses that hydrological timetable. Measured on a storm hydrograph plotting river discharge against elapsed hours, urbanization sharpens a once-gentle broad curve into a razor-steep spike: peak runoff arrives far sooner, climbs severalfold higher, and subsides rapidly into desiccated dry-weather trickles.

Paragraph B: Civil drainage engineering born during nineteenth-century industrial expansion treated stormwater unambiguously as a nuisance requiring instantaneous expulsion. Engineers straightened sinuous creeks inside smooth concrete trapezoidal channels, piped buried tributaries beneath boulevards, and sized storm sewers around rigid historical return-period curves such as the "one-in-fifty-year" cloudburst. Paradoxically, accelerating water out of upstream neighbourhoods frequently amplified catastrophic inundation downstream, where synchronized peak surges converged simultaneously inside constricted estuarine bottlenecks.

Paragraph C: Simultaneously, impermeable sealing starves urban aquifers of quiet dry-season recharge. When rainwater races immediately toward coastal rivers instead of trickling downward across unsaturated vadose zones, groundwater tables recede persistently—depleting baseflow sustaining urban wetlands and shrinking pore pressure inside compressible clay sediments. Across deltaic metropolises like Jakarta, Bangkok, and Shanghai, groundwater depletion compounds heavy surface loads to trigger chronic land subsidence, sinking roadways below high-tide floodwalls precisely as extreme convective rainfall intensifies.

Paragraph D: Climate non-stationarity fractures the statistical assumptions embedded inside legacy drainage blueprints. Historical intensity-duration-frequency curves assumed rainfall extremes oscillate stably around a stationary twentieth-century mean. Yet Clausius-Clapeyron thermodynamics dictates that each Celsius degree of atmospheric warming boosts saturated moisture capacity roughly seven per cent—and localized convective downpours often surge even faster. Storm trunks engineered faithfully to 1970s manuals thus routinely surcharge within decades of commissioning, erupting backward through street manholes during supposedly "rare" cloudbursts.

Paragraph E: Hydrologists distinguish sharply between nuisance pluvial flooding and riverine fluvial overflow. Even elevated neighbourhoods miles from any major river now flood ankle-deep when localized hourly precipitation outstrips inlet grate spacing, leaf-clogged kerb drains, and shallow detention vaults. Because subterranean concrete mains require astronomical trench-excavation budgets and multi-year traffic paralysis to upsize, relying solely upon wider grey pipes constitutes a losing fiscal race against intensifying rainfall volatility.

Paragraph F: Consequently, contemporary municipal engineering reframes cities from waterproof umbrellas into permeable sponges. Rather than hurrying every raindrop into rivers instantly, distributed retention—green roofs, permeable interlocking pavers, depressed pocket parks, and bioswales—decentralizes storage across thousands of micro-catchments, trimming peak hydrograph spikes while quietly replenishing depleted urban aquifers underneath.`,
        questions: [
          {
            id: 'cd_reading_p36_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Urbanizing a vegetated watershed generally delays the arrival of peak storm runoff in local streams.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states urbanization compresses the timetable so peak runoff arrives far sooner and climbs severalfold higher.'
          },
          {
            id: 'cd_reading_p36_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Expelling stormwater rapidly from upstream districts sometimes worsened downstream flooding by synchronizing peak surges.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph B notes synchronized peak surges converged simultaneously inside constricted estuarine bottlenecks.'
          },
          {
            id: 'cd_reading_p36_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Depleted groundwater inside clay sediments helps elevate sinking deltaic cities safely above high tide.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C states shrinking pore pressure inside clay sediments triggers chronic land subsidence, sinking roadways below floodwalls.'
          },
          {
            id: 'cd_reading_p36_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Clausius-Clapeyron physics indicates warmer air can hold approximately seven per cent more moisture per Celsius degree.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D explicitly cites roughly seven per cent per Celsius degree of warming.'
          },
          {
            id: 'cd_reading_p36_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Nuisance pluvial flooding affects exclusively low-lying residential blocks positioned beside major rivers.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph E notes even elevated neighbourhoods miles from any major river now flood during intense localized downpours.'
          },
          {
            id: 'cd_reading_p36_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'All megacities have permanently banned underground concrete storm sewers since 2020.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph F advocates combining decentralized green sponge measures; no global ban on concrete sewers is mentioned.'
          },
          {
            id: 'cd_reading_p36_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Nineteenth-century engineers straightened winding creeks into smooth concrete __________ channels.',
            correctAnswer: 'trapezoidal',
            explanation: 'Paragraph B: "smooth concrete trapezoidal channels".'
          },
          {
            id: 'cd_reading_p36_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Rainwater normally infiltrates downward across unsaturated __________ zones to replenish aquifers.',
            correctAnswer: 'vadose',
            explanation: 'Paragraph C: "across unsaturated vadose zones".'
          },
          {
            id: 'cd_reading_p36_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Climate change breaks older manuals relying on a stationary __________ mean.',
            correctAnswer: 'twentieth-century',
            explanation: 'Paragraph D: "oscillate stably around a stationary twentieth-century mean".'
          },
          {
            id: 'cd_reading_p36_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Localized ponding away from overflowing rivers is termed __________ flooding.',
            correctAnswer: 'pluvial',
            explanation: 'Paragraph E: "nuisance pluvial flooding".'
          },
          {
            id: 'cd_reading_p36_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why does the author call solely enlarging underground concrete pipes a "losing fiscal race"?',
            options: [
              'A. Concrete blocks rainfall from evaporating off asphalt surfaces.',
              'B. Deep trench excavation costs and disruptions escalate rapidly against intensifying rainfall volatility.',
              'C. Legacy storm mains collapse immediately in cold winter frosts.',
              'D. Pluvial flooding never touches subterranean drainage inlets.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E cites astronomical trench-excavation budgets and multi-year traffic paralysis vs intensifying volatility.'
          },
          {
            id: 'cd_reading_p36_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'What dual benefit does decentralized sponge-city retention provide over concrete expulsion?',
            options: [
              'A. It eliminates rainfall completely and halts river flow.',
              'B. It lowers peak runoff spikes while gradually replenishing groundwater.',
              'C. It prevents atmospheric warming and reduces clay density.',
              'D. It replaces all green parks with underground concrete pipes.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F notes it trims peak hydrograph spikes while replenishing depleted urban aquifers underneath.'
          },
          {
            id: 'cd_reading_p36_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: What curve plots river discharge against elapsed hours?',
            correctAnswer: 'storm hydrograph',
            explanation: 'Paragraph A: "Measured on a storm hydrograph plotting river discharge against elapsed hours".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Constructed Wetlands and Bio-Retention Media Chemistry',
        subtitle: 'Treating oil-streaked highway runoff using engineered microbial biofilms and layered substrates',
        text: `Paragraph A: Urban stormwater carries a surprisingly noxious chemical cocktail far cleaner-looking than raw sewage yet ecologically destructive to receiving streams. First-flush runoff racing off arterial highways scrubs accumulated tyre-wear micro-rubbers, zinc corroded from galvanized crash barriers, copper dust from brake pads, polycyclic aromatic hydrocarbons, and dissolved lawn nitrates straight into coastal estuaries. Constructed wetlands and engineered bio-retention cells aim to intercept that pulse physically and biochemically before it enters fragile aquatic habitats.

Paragraph B: Inside a well-engineered bio-retention basin, vertical percolation across stratified media drives sequential purification stages. Coarse surface mulch traps macro-litter and oil slicks, while an underlying engineered soil blend—typically washed silica sand mixed sparingly with compost and iron-oxide-coated aggregates—snags suspended particles and adsorbs positively charged heavy-metal cations through electrostatic exchange. Paradoxically, excessive rich organic compost undermines nutrient performance: leaching dissolved phosphorus directly out of overly fertile mixes can export worse algal-bloom risk than untreated street water.

Paragraph C: Nitrogen removal demands far more exacting redox choreography than simple physical straining. Aerobic nitrifying bacteria clinging to oxygenated upper root zones first oxidize toxic ammonia into mobile nitrate ions. Yet nitrate dissolves stubbornly in water and escapes downward untouched unless routed intentionally into an oxygen-starved saturated zone submerged beneath the main root bed. There, anoxic denitrifying microbes metabolizing organic carbon amendments—commonly buried hardwood woodchips—reduce aqueous nitrate harmlessly into inert dinitrogen gas venting quietly to air.

Paragraph D: Aquatic macrophytes contribute far beyond ornamental greenery. Deep-rooted sedges and rushes continuously fracture compacted clay pores to prevent surface sealing, release micro-plumes of oxygen from submerged rhizomes nourishing nitrifying biofilms, and sequester modest fractions of trace metals inside replaceable leaf biomass. Still, temperate winters present acute seasonal bottlenecks: dormant vegetation and frigid soil temperatures slow microbial denitrification kinetics exponentially precisely when de-icing road salts flush sharply down snowmelt gutters.

Paragraph E: Chronic hydraulic neglect routinely destroys otherwise exemplary installations. Fine street silt drifting off unmaintained construction sites clogs porous filter beds within thirty-six months, turning serene sunken gardens into stagnant mosquito pools bypassing overflow weirs completely. Equally pernicious is zinc and chloride accumulation inside saturated media layers; without scheduled forebay sediment dredging and periodic top-crust replacement, exhausted sorption sites abruptly release stored toxins back downstream during severe summer cloudbursts.

Paragraph F: Crucially, laboratory column assays demonstrate that bio-retention chemistry must be tailored site by site rather than stamped uniformly from national manuals. Highway medians dominated by tyre-derived additive 6PPD-quinone demand radically different residence times and carbon media than suburban parks managing fertilizer phosphorus—reminding engineers that living treatment soils behave as dynamic reactors requiring lifelong adaptive maintenance.`,
        questions: [
          {
            id: 'cd_reading_p36_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Stratified filter beds and the hidden danger of excess compost',
              'ii. The two-step oxygen shift required to expel nitrogen',
              'iii. Maintenance failures that trigger sudden toxin release',
              'iv. Tailoring soil chemistry to localized contaminant profiles',
              'v. Concealed chemical hazards inside first-flush road runoff',
              'vi. Botanical functions and cold-weather microbial slowdowns',
              'vii. Replacing roadside trees with underground desalination membranes'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph A catalogues zinc, copper, hydrocarbons, tyre dust, and nitrates in first-flush highway runoff.'
          },
          {
            id: 'cd_reading_p36_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Stratified filter beds and the hidden danger of excess compost',
              'ii. The two-step oxygen shift required to expel nitrogen',
              'iii. Maintenance failures that trigger sudden toxin release',
              'iv. Tailoring soil chemistry to localized contaminant profiles',
              'v. Concealed chemical hazards inside first-flush road runoff',
              'vi. Botanical functions and cold-weather microbial slowdowns',
              'vii. Replacing roadside trees with underground desalination membranes'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph B explains mulch, sand, and iron-oxide media while warning excess compost leaches phosphorus.'
          },
          {
            id: 'cd_reading_p36_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Stratified filter beds and the hidden danger of excess compost',
              'ii. The two-step oxygen shift required to expel nitrogen',
              'iii. Maintenance failures that trigger sudden toxin release',
              'iv. Tailoring soil chemistry to localized contaminant profiles',
              'v. Concealed chemical hazards inside first-flush road runoff',
              'vi. Botanical functions and cold-weather microbial slowdowns',
              'vii. Replacing roadside trees with underground desalination membranes'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph C details aerobic nitrification followed by anoxic denitrification via buried woodchips.'
          },
          {
            id: 'cd_reading_p36_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Stratified filter beds and the hidden danger of excess compost',
              'ii. The two-step oxygen shift required to expel nitrogen',
              'iii. Maintenance failures that trigger sudden toxin release',
              'iv. Tailoring soil chemistry to localized contaminant profiles',
              'v. Concealed chemical hazards inside first-flush road runoff',
              'vi. Botanical functions and cold-weather microbial slowdowns',
              'vii. Replacing roadside trees with underground desalination membranes'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph D highlights sedge/rush roots preventing compaction and winter dormancy slowing denitrification.'
          },
          {
            id: 'cd_reading_p36_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Stratified filter beds and the hidden danger of excess compost',
              'ii. The two-step oxygen shift required to expel nitrogen',
              'iii. Maintenance failures that trigger sudden toxin release',
              'iv. Tailoring soil chemistry to localized contaminant profiles',
              'v. Concealed chemical hazards inside first-flush road runoff',
              'vi. Botanical functions and cold-weather microbial slowdowns',
              'vii. Replacing roadside trees with underground desalination membranes'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph E explains silt clogging and exhausted media releasing stored toxins without periodic dredging.'
          },
          {
            id: 'cd_reading_p36_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Stratified filter beds and the hidden danger of excess compost',
              'ii. The two-step oxygen shift required to expel nitrogen',
              'iii. Maintenance failures that trigger sudden toxin release',
              'iv. Tailoring soil chemistry to localized contaminant profiles',
              'v. Concealed chemical hazards inside first-flush road runoff',
              'vi. Botanical functions and cold-weather microbial slowdowns',
              'vii. Replacing roadside trees with underground desalination membranes'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph F argues against uniform manuals, contrasting tyre-derived highway runoff with suburban phosphorus.'
          },
          {
            id: 'cd_reading_p36_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Maximizing organic compost inside bio-retention soil always yields superior phosphorus removal.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B states excessive rich compost leaches dissolved phosphorus directly, worsening algal-bloom risk.'
          },
          {
            id: 'cd_reading_p36_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Denitrifying microbes convert nitrate into harmless dinitrogen gas inside oxygen-poor saturated layers.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C describes anoxic denitrifying microbes reducing nitrate into inert dinitrogen gas.'
          },
          {
            id: 'cd_reading_p36_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Microbial denitrification accelerates dramatically during freezing winter snowmelt events.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D states frigid soil temperatures slow microbial denitrification kinetics exponentially.'
          },
          {
            id: 'cd_reading_p36_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Unmaintained silt from nearby building sites can clog porous bio-retention filters within three years.',
            correctAnswer: 'YES',
            explanation: 'Paragraph E notes fine silt clogs porous filter beds within thirty-six months.'
          },
          {
            id: 'cd_reading_p36_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Positively charged heavy metals cling to engineered __________ aggregates.',
            correctAnswer: 'iron-oxide-coated',
            explanation: 'Paragraph B: "iron-oxide-coated aggregates—snags suspended particles and adsorbs positively charged heavy-metal cations".'
          },
          {
            id: 'cd_reading_p36_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Buried hardwood __________ supply organic carbon feeding anoxic denitrifying bacteria.',
            correctAnswer: 'woodchips',
            explanation: 'Paragraph C: "commonly buried hardwood woodchips".'
          },
          {
            id: 'cd_reading_p36_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Deep-rooted plants leak oxygen from submerged __________ to feed beneficial biofilms.',
            correctAnswer: 'rhizomes',
            explanation: 'Paragraph D: "release micro-plumes of oxygen from submerged rhizomes".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Financing Multi-Use Flood Retention in Dense Megacities',
        subtitle: 'Why municipal land economics—not engineering theory—often stalls resilient retrofits',
        text: `Paragraph A: Few urban planners dispute the hydraulic elegance of converting sealed car parks, vacant railyards, and riverside promenades into temporarily floodable civic reserves. Yet across high-value real-estate metropolises from London and Tokyo to Mumbai, retrofitting sponge capacity onto privately owned parcels moves agonizingly slowly. The primary bottleneck rarely stems from ignorance of Darcy’s law or bioswale geometry; it emerges squarely from split fiscal incentives, fragmented utility mandates, and fierce municipal competition over scarce developable land.

Paragraph B: Traditional municipal budgeting reinforces institutional silos. Water utilities earn revenue exclusively from potable supply tariffs and volumetric sewerage fees, deriving zero balance-sheet credit if permeable parks simultaneously lower emergency-ambulance callouts, cool summer heatwaves, or lift adjacent apartment resale values. Conversely, parks departments bear ongoing landscaping labour budgets for rain gardens engineered solely to relieve storm-pipe pressure managed under separate transport ministries. Unless cross-departmental accounting monetizes co-benefits formally, green infrastructure looks artificially costlier than single-purpose underground culverts on spreadsheet comparisons.

Paragraph C: Parcel-scale stormwater fees—calculated directly from aerial satellite mapping of each property’s impervious roof and driveway footprint—offer one potent economic lever. Where cities like Philadelphia and Hamburg tie annual drainage tariffs transparently to runoff generation rather than flat property valuations, commercial mall operators gain immediate financial motivation to install retention planters, cisterns, and reflective permeable lots. Fee discounts simultaneously shift upkeep responsibility onto private landowners incentivized to inspect inlet grates seasonally before rainstorms hit.

Paragraph D: Even sharper land-value dilemmas arise when cities attempt whole-district floodable architecture, such as Rotterdam’s sunken "water squares" that host basketball courts during dry spells and store thousands of cubic metres during tempests. Securing public easements across dense central quarters triggers protracted eminent-domain litigation and vocal resident resistance whenever communities fear lost street parking, mosquito nuisance, or unequal protection favouring wealthier waterfront districts over marginalized inland wards.

Paragraph E: Blended municipal green bonds attempt to bridge massive upfront capital hurdles by channeling institutional pension capital toward phased catchment upgrades backed by avoided insurance-claim savings. Yet skeptics flag a subtle distributional hazard: enhancing aesthetic green corridors often elevates surrounding residential rents rapidly, driving "climate gentrification" that displaces precisely the lower-income renters historically stranded inside flood-prone basements. Resilient urbanism without paired affordable-housing covenants risks trading inundation displacement for market eviction.

Paragraph F: Truly durable sponge cities therefore integrate hydrology seamlessly with fiscal governance and land-tenure equity. Engineering calculations may specify exactly how many cubic metres a sunken plaza must detain during a hundred-year cloudburst, yet political coalitions, transparent impervious-surface pricing, and anti-displacement protections ultimately decide whether those blue-green blueprints survive budget hearings intact.`,
        questions: [
          {
            id: 'cd_reading_p36_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'The slow pace of urban sponge retrofits occurs primarily because modern engineers do not understand bioswale hydraulics.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states the bottleneck rarely stems from ignorance of hydraulics, but from split incentives, mandates, and land competition.'
          },
          {
            id: 'cd_reading_p36_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Separated departmental budgets often hide the broader public health and cooling benefits of green stormwater parks.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B explains utilities get zero balance-sheet credit for heatwave cooling or ambulance reductions, distorting spreadsheet comparisons.'
          },
          {
            id: 'cd_reading_p36_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Impervious-surface stormwater fees in Philadelphia and Hamburg are billed solely as a fixed percentage of building height.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C states they are calculated directly from satellite mapping of each property’s impervious roof and driveway footprint.'
          },
          {
            id: 'cd_reading_p36_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Rotterdam’s water squares are permanently fenced off from public recreation throughout dry summer months.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D notes they host basketball courts during dry spells and store stormwater during tempests.'
          },
          {
            id: 'cd_reading_p36_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Every city issuing green bonds has already eliminated rent increases near newly landscaped flood corridors.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E warns climate gentrification elevates rents and displaces lower-income renters unless paired with affordable-housing covenants.'
          },
          {
            id: 'cd_reading_p36_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph describes pricing drainage using satellite measurements of paved private land?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'C',
            explanation: 'Paragraph C explains parcel-scale stormwater fees based on satellite mapping of impervious roofs and driveways.'
          },
          {
            id: 'cd_reading_p36_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph highlights legal battles and community fears surrounding public flood easements?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D covers eminent-domain litigation, parking loss, mosquitoes, and unequal protection fears.'
          },
          {
            id: 'cd_reading_p36_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph warns that flood-resilience upgrades can displace vulnerable tenants via rising rents?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'E',
            explanation: 'Paragraph E discusses climate gentrification and market eviction without affordable-housing covenants.'
          },
          {
            id: 'cd_reading_p36_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'Why do single-purpose underground culverts often appear artificially cheaper in municipal spreadsheets?',
            options: [
              'A. Culverts generate direct electricity profits for parks departments.',
              'B. Departmental silos omit cross-cutting cooling, health, and property co-benefits of green parks.',
              'C. Satellite imagery prevents estimating concrete pipe volumes accurately.',
              'D. Green bonds legally prohibit spending money on bioswales.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph B states unless cross-departmental accounting monetizes co-benefits formally, green infrastructure looks artificially costlier.'
          },
          {
            id: 'cd_reading_p36_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What behavioural shift occurs when commercial owners receive discounts on impervious-surface tariffs?',
            options: [
              'A. They replace parking lots with deeper concrete basements.',
              'B. They become motivated to install retention features and maintain drains seasonally.',
              'C. They transfer all property deeds directly to water utilities.',
              'D. They abandon insurance coverage against extreme storms.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C notes fee discounts motivate installation of retention planters/cisterns and seasonal drain inspections.'
          },
          {
            id: 'cd_reading_p36_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'According to Paragraph F, what ultimately determines whether sponge-city blueprints reach completion?',
            options: [
              'A. Purely academic refinements to Darcy’s hydraulic equations.',
              'B. Aligning political coalitions, transparent surface pricing, and anti-displacement housing protections.',
              'C. Relocating coastal populations entirely to inland deserts.',
              'D. Eliminating public oversight of municipal capital budgets.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F concludes political coalitions, transparent impervious-surface pricing, and anti-displacement protections decide survival.'
          },
          {
            id: 'cd_reading_p36_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Institutional pension money often enters flood upgrades via blended municipal __________.',
            correctAnswer: 'green bonds',
            explanation: 'Paragraph E: "Blended municipal green bonds".'
          },
          {
            id: 'cd_reading_p36_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Rent spikes around upgraded green districts are commonly labelled __________.',
            correctAnswer: 'climate gentrification',
            explanation: 'Paragraph E: "driving \"climate gentrification\" that displaces precisely the lower-income renters".'
          },
          {
            id: 'cd_reading_p36_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: Which protections should accompany green corridors to prevent market eviction?',
            correctAnswer: 'affordable-housing covenants',
            explanation: 'Paragraph E: "without paired affordable-housing covenants risks trading inundation displacement for market eviction".'
          }
        ]
      }
    ]
  })
];
