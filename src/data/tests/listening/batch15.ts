/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildListeningTest } from './helpers';

export const LISTENING_BATCH_15: TestItem[] = [
  // =========================================================================
  // PRACTICE 39 (ULTRA-HARD / BAND 8-9): cd_listening_p39
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p39',
    testNumber: 39,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 39: Clinical Ethics Registry & Metamaterials Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: clinical trial ethics registry, aqueduct maintenance briefing, credential inflation seminar, and optical metamaterials lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Clinical Trials Ethics Registry Desk',
        audioScenario: 'A medical coordinator registers a multi-centre observational cohort study with the national ethics secretariat.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: National Ethics Registry]
Officer: Health Research Ethics Desk, Priya speaking.
Coordinator: Hello Priya. I'm updating pre-registration details for our observational sleep-apnoea cohort study starting in autumn.
Officer: [[Q1]] Certainly. Could I confirm the chief investigator’s surname?
Coordinator: Gallagher—G-A-L-L-A-G-H-E-R. Please note the co-investigator is Dr. Graham, not chief lead.
Officer: [[Q2]] Gallagher entered. Does your study administer any experimental drug compound?
Coordinator: No drugs—strictly wearable wrist monitors plus quarterly blood-pressure checks. Wait, we also added one overnight pulse-oximetry finger clip last month.
Officer: That stays low-risk observational. [[Q3]] Committee panels review low-risk amendments on the second Tuesday monthly—not the final Thursday reserved for Phase I drug trials.
Coordinator: Great, I'll target Tuesday. How many hospital sites participate?
Officer: Your original draft listed four clinics.
Coordinator: [[Q4]] Two joined last week, so update that total to six regional hospitals.
Officer: Six sites noted. Where will pseudo-anonymized spreadsheets reside?
Coordinator: [[Q5]] Strictly inside the university’s encrypted sovereign cloud vault—never local laptop hard drives or consumer USB sticks.
Officer: Good compliance. How long must signed participant consent PDFs be archived after trial close?
Coordinator: I thought five years?
Officer: [[Q6]] Pediatric trials run fifteen years; adult observational studies legally require ten years’ sealed retention.
Coordinator: Ten years—noted. What plain-language readability grade applies to patient leaflets?
Officer: [[Q7]] Target a reading age equivalent to twelve years old, replacing dense Latin clinical jargon with concise active verbs.
Coordinator: Easy fix. Is there an application processing fee for public-sector university teams?
Officer: [[Q8]] Industry sponsors pay nine hundred pounds, whereas non-commercial academic grants remain completely exempt once your bursar signs Form E-4.
Coordinator: Wonderful. What telephone hotline handles participant withdrawal queries?
Officer: [[Q9]] Dedicated withdrawal desk: 0800-519-402 during weekday office hours.
Coordinator: Thank you, Priya. Should we upload the updated protocol summary before Friday afternoon?
Officer: Yes, attach the signed PDF cover sheet alongside your revised participant information leaflet so reviewers receive the complete packet ahead of Tuesday's panel meeting. Automated confirmation receipts normally arrive inside two working hours.
Officer: [[Q10]] Disregard provisional code ER-207; your active docket ID is ER-894.`,
        questions: [
          { id: 'cd_listening_p39_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Chief investigator surname: __________.', correctAnswer: 'Gallagher', explanation: 'Spelled G-A-L-L-A-G-H-E-R (not Graham).' },
          { id: 'cd_listening_p39_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Added overnight sensor: pulse-__________ finger clip.', correctAnswer: 'oximetry', explanation: 'Added overnight pulse-oximetry finger clip.' },
          { id: 'cd_listening_p39_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Low-risk panel meets on the second __________ monthly.', correctAnswer: 'Tuesday', explanation: 'Second Tuesday (not final Thursday).' },
          { id: 'cd_listening_p39_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Updated count of participating regional hospitals: __________.', correctAnswer: 'six', explanation: 'Increased from four to six hospitals.' },
          { id: 'cd_listening_p39_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Spreadsheets stay inside an encrypted __________ cloud vault.', correctAnswer: 'sovereign', explanation: 'Sovereign cloud vault, never local laptops.' },
          { id: 'cd_listening_p39_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Required adult consent retention period: __________ years.', correctAnswer: 'ten', explanation: 'Ten years for adult observational studies (fifteen pediatric).' },
          { id: 'cd_listening_p39_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Leaflet reading-age target: __________ years old.', correctAnswer: 'twelve', explanation: 'Equivalent to age twelve using active verbs.' },
          { id: 'cd_listening_p39_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Bursar exemption signature form code: __________.', correctAnswer: 'E-4', explanation: 'Form E-4 waives the £900 sponsor fee.' },
          { id: 'cd_listening_p39_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Participant withdrawal hotline: __________.', correctAnswer: '0800-519-402', explanation: 'Dedicated line 0800-519-402.' },
          { id: 'cd_listening_p39_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Active ethics docket code: __________.', correctAnswer: 'ER-894', explanation: 'Ignore provisional ER-207; active ID is ER-894.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Subterranean Aqueduct Inspection Briefing',
        audioScenario: 'A water-utility inspector briefs engineering trainees entering a brick-lined Victorian trunk tunnel during planned drainage.',
        audioDurationSeconds: 465,
        transcript: `[Audio Track 2 - Section 2: Victorian Trunk Aqueduct]
Inspector: Welcome to Shaft Six. Before climbing down into the drained brick conduit, pay close attention to atmosphere and historic brickwork risks.
[[Q11]] Many trainees assume drained tunnels contain breathable outdoor air automatically. In reality, damp decaying mortar pockets displace oxygen silently—and heavier-than-air hydrogen sulphide pools steadily near low invert curves.
[[Q12]] Every inspector clips a calibrated multi-gas monitor onto their chest strap rather than belt height, keeping alarms positioned close to breathing level.
[[Q13]] Notice the pale whitish stalactites draping brick joints overhead. Do not chip them off for souvenirs—calcite mineral crusts actually knit ageing lime mortar tight, slowing groundwater leakage.
[[Q14]] Walking along the slippery oval floor demands rubber deck boots with siped soles; fine silt films coat glazed bricks worse than wet ice.
[[Q15]] We inspect brick arches primarily using high-resolution acoustic tapping hammers: crisp metallic rings signify sound masonry, whereas dull hollow thuds expose hidden voids eroded behind outer skins.
[[Q16]] Communications underground defeat standard mobile signals immediately. Teams stay connected via Leaky Feeder coaxial cables routed continuously down the crown—verify your headset check-in every thirty minutes without fail.
[[Q17]] Emergency escape routes align strictly with painted reflective green arrows pointing back toward Shaft Six—ignore rusty blue nineteenth-century numerals referencing permanently bricked hatches.
[[Q18]] Check lighting redundancy: helmets carry twin LED lamps, plus every pair keeps one waterproof chemical glow-stick tucked inside thigh pockets in case batteries drown.
[[Q19]] Surface storms ten miles upstream can surge drained culverts rapidly; monitor control-room horn warnings and climb immediately upon hearing three short rapid blasts.
[[Q20]] Once surfaced, drop muddy harness slings directly into the yellow quarantine drum beside the hose station for overnight ozone sanitizing. Please check your buddy’s headlamp beam, radio channel, and gas-monitor zero reading one final time before descending the steel ladder, and remain within clear visual contact of your partner throughout the entire masonry survey walk down toward Chamber B.`,
        questions: [
          {
            id: 'cd_listening_p39_q11', number: 11, type: 'multiple_choice',
            questionText: 'What hidden atmospheric hazard threatens drained brick tunnels?',
            options: ['A. High wind gusts extinguishing lamps', 'B. Low oxygen and pooling hydrogen sulphide near low curves', 'C. Excessive dry static electricity', 'D. Pure pressurized carbon monoxide'],
            correctAnswer: 'B', explanation: 'Oxygen displacement and heavier-than-air hydrogen sulphide pool near low curves.'
          },
          { id: 'cd_listening_p39_q12', number: 12, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Clip gas detectors onto your __________ strap near breathing height.', correctAnswer: 'chest', explanation: 'Chest strap keeps sensors near breathing level.' },
          { id: 'cd_listening_p39_q13', number: 13, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Overhead __________ crusts help seal ageing lime mortar joints.', correctAnswer: 'calcite', explanation: 'Pale calcite crusts knit mortar tight.' },
          { id: 'cd_listening_p39_q14', number: 14, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Glazed bricks demand rubber boots with __________ soles.', correctAnswer: 'siped', explanation: 'Siped soles grip fine slick silt films.' },
          {
            id: 'cd_listening_p39_q15', number: 15, type: 'multiple_choice',
            questionText: 'What does a dull hollow thud indicate during acoustic brick tapping?',
            options: ['A. Fresh thick lime plaster', 'B. Hidden voids eroded behind the outer brick layer', 'C. Dry iron reinforcement', 'D. Shallow drinking water ahead'],
            correctAnswer: 'B', explanation: 'Dull thuds expose hidden voids behind outer brick skins.'
          },
          { id: 'cd_listening_p39_q16', number: 16, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Underground radios operate via Leaky Feeder __________ cables.', correctAnswer: 'coaxial', explanation: 'Coaxial cables mounted along the crown.' },
          { id: 'cd_listening_p39_q17', number: 17, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Follow reflective __________ arrows back toward Shaft Six.', correctAnswer: 'green', explanation: 'Ignore rusty blue numerals; follow green arrows.' },
          { id: 'cd_listening_p39_q18', number: 18, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Backup pocket light: waterproof chemical __________-stick.', correctAnswer: 'glow', explanation: 'Chemical glow-stick survives immersed batteries.' },
          { id: 'cd_listening_p39_q19', number: 19, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Upstream surge evacuation signal: __________ short rapid blasts.', correctAnswer: 'three', explanation: 'Three short rapid blasts trigger immediate climbing.' },
          { id: 'cd_listening_p39_q20', number: 20, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Yellow drum harnesses undergo overnight __________ sanitizing.', correctAnswer: 'ozone', explanation: 'Overnight ozone sanitizing beside hose station.' }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Sociology Seminar on Credential Inflation',
        audioScenario: 'Graduate sociology students (Maya and Dan) compare human-capital and signalling theories with Prof. Mercer.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Sociology of Work Seminar]
Prof. Mercer: Maya, Dan—your policy essay challenges assuming rising degree shares automatically boost workplace productivity. Explain the signalling critique clearly.
Maya: [[Q21]] Under pure human-capital theory, universities inject technical skills raising output directly. Signalling theorists argue degrees often act merely as costly screening badges proving applicants already possessed perseverance and conscientiousness beforehand!
Dan: [[Q22]] We saw crisp proof inside clerical job postings: nearly forty per cent of administrative roles requiring no advanced calculus or coding still added bachelor’s-degree filters over the past twenty years—classic credential inflation.
Prof. Mercer: [[Q23]] Did employers regret adding those filters?
Maya: Ironically, yes! Hiring managers we interviewed complained degree screens shrunk applicant pools, inflated turnover among over-qualified juniors, and missed skilled mid-career veterans lacking diplomas.
Prof. Mercer: [[Q24]] So why don't firms drop degree hurdles overnight?
Dan: Risk aversion and defensive HR inertia. Nobody gets fired for hiring a graduate from a famous university, whereas championing a non-degree apprentice invites personal blame if probation falters.
Prof. Mercer: [[Q25]] Classic institutional isomorphism! How do practical work-sample auditions compare?
Maya: Remarkably strongly—giving candidates a ninety-minute realistic Excel or drafting task outperformed university prestige rankings at predicting six-month supervisor ratings.
Prof. Mercer: [[Q26]] Any equity downside inside blind skill tests?
Dan: Watch unpaid prep burdens! Single parents working evening shifts struggle completing sprawling weekend "take-home projects" compared with affluent fresh graduates living rent-free at home.
Prof. Mercer: [[Q27]] Razor-sharp caveat—keep timed auditions paid and capped strictly under two hours! Which comparative country offered the cleanest counter-model?
Maya: Germany’s dual-apprenticeship chambers—combining paid factory placements with nationally respected exam guilds, lifting non-university prestige enormously without starving industrial sectors.
Prof. Mercer: [[Q28]] Note though: exporting dual systems blindly fails where employers refuse cooperative training levies fearing competitors poach trained apprentices.
Dan: [[Q29]] We'll add a paragraph on poaching externalities inside Section 4. Also, fix Figure 2 legend colours—blue and teal overlap visually in greyscale printing.
Prof. Mercer: [[Q30]] Switch teal to dashed amber and circulate drafts before Wednesday’s seminar.`,
        questions: [
          {
            id: 'cd_listening_p39_q21', number: 21, type: 'multiple_choice',
            questionText: 'How does signalling theory interpret university degrees?',
            options: ['A. Solely as vocational machinery training', 'B. Often as costly filters demonstrating pre-existing perseverance', 'C. As guaranteed boosters of factory GDP', 'D. As barriers invented exclusively by students'],
            correctAnswer: 'B', explanation: 'Degrees act as costly screening badges signalling traits applicants already held.'
          },
          { id: 'cd_listening_p39_q22', number: 22, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Nearly __________ per cent of non-technical admin ads added degree filters.', correctAnswer: 'forty', explanation: 'Nearly 40% added bachelor’s filters without requiring calculus or coding.' },
          { id: 'cd_listening_p39_q23', number: 23, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Over-qualified juniors raised hiring __________ rates for managers.', correctAnswer: 'turnover', explanation: 'Inflated turnover among bored over-qualified juniors.' },
          {
            id: 'cd_listening_p39_q24', number: 24, type: 'multiple_choice',
            questionText: 'Why do HR teams hesitate to remove degree screening?',
            options: ['A. Law bans hiring non-graduates', 'B. Risk aversion shields managers from blame when picking prestigious credentials', 'C. Apprentices always refuse salaried roles', 'D. Universities pay recruiters referral fees'],
            correctAnswer: 'B', explanation: 'Nobody gets fired picking famous diplomas; risk aversion entrenches inertia.'
          },
          { id: 'cd_listening_p39_q25', number: 25, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Ninety-minute __________-sample tasks beat university rankings.', correctAnswer: 'work', explanation: 'Realistic work-sample auditions predicted supervisor ratings better.' },
          { id: 'cd_listening_p39_q26', number: 26, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Unpaid sprawling __________-home projects disadvantage working parents.', correctAnswer: 'take', explanation: 'Weekend take-home projects create class inequity.' },
          { id: 'cd_listening_p39_q27', number: 27, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Germany’s dual system partners paid placements with respected exam __________.', correctAnswer: 'guilds', explanation: 'Nationally respected exam guilds elevate vocational prestige.' },
          { id: 'cd_listening_p39_q28', number: 28, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Firms skip training levies when fearing rivals will __________ apprentices.', correctAnswer: 'poach', explanation: 'Poaching externalities undercut cooperative training.' },
          { id: 'cd_listening_p39_q29', number: 29, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Legend colours clash in greyscale print in Figure __________.', correctAnswer: '2', explanation: 'Blue and teal overlapped visually in Figure 2.' },
          { id: 'cd_listening_p39_q30', number: 30, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Replace teal with dashed __________ lines before Wednesday.', correctAnswer: 'amber', explanation: 'Switch teal to dashed amber.' }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Metamaterials & Negative Refractive Index',
        audioScenario: 'A nanophotonics professor lectures on sub-wavelength engineered lattices bending light unconventionally.',
        audioDurationSeconds: 500,
        transcript: `[Audio Track 4 - Section 4: Nanophotonics Lecture]
Lecturer: Every ordinary lens from spectacles to Hubble relies on atomic chemistry—silica, flint glass, or curved plastic—bending incoming light strictly positively along Snell’s familiar law. Metamaterials smash that textbook restriction through geometry instead of chemistry.
[[Q31]] By sculpting metallic rings and wires smaller than the wavelength of incoming light—so-called sub-wavelength meta-atoms—physicists trick waves into perceiving the lattice as a continuous smooth medium.
[[Q32]] Tuning tiny inductive loops alongside capacitive gaps drives both electrical permittivity and magnetic permeability negative simultaneously, yielding an exotic negative refractive index.
[[Q33]] Light striking such a surface bends sharply the *wrong* way relative to the normal axis—allowing flat slabs to focus rays inside a "superlens" beating classical diffraction blur.
[[Q34]] Why couldn't ordinary glass microscopes ever resolve viruses half a light-wave wide? Because fine surface details decay rapidly into non-propagating evanescent waves dying within nanometres of the object.
[[Q35]] Remarkably, negative-index superlenses amplify those faint evanescent waves exponentially across the slab, reconstructing sub-wavelength shadows cleanly on the far side.
[[Q36]] Media headlines promptly promised Harry Potter invisibility cloaks overnight. Reality proved soberer: early microwave cloaks bent signals smoothly around tiny copper cylinders strictly inside narrow single frequencies.
[[Q37]] Scaling optical metamaterials upward from centimetres to visible rainbow light encounters brutal metallic ohmic losses—free electrons bouncing inside gold nanostructures convert precious photons straight into wasted heat.
[[Q38]] Contemporary engineers pivot increasingly toward all-dielectric silicon metasurfaces: flat paper-thin wafers carved with microscopic nanopillars shaping camera focus without heavy curved glass barrels or metallic heat losses.
[[Q39]] Smartphone photography and lightweight medical endoscopes already deploy dielectric metalenses quietly at commercial wafer scale.
[[Q40]] Ultimately, metamaterials demonstrate that macroscale physical laws often encode hidden geometric freedom—waiting patiently for lithography tools tiny enough to sculpt light itself.`,
        questions: [
          { id: 'cd_listening_p39_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Lattices use engineered units smaller than incoming light called __________.', correctAnswer: 'meta-atoms', explanation: 'Sub-wavelength meta-atoms trick waves into continuous response.' },
          { id: 'cd_listening_p39_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Driving permittivity and permeability negative yields a negative __________ index.', correctAnswer: 'refractive', explanation: 'Creates exotic negative refractive index.' },
          { id: 'cd_listening_p39_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Flat negative-index slabs act as a __________ beating diffraction blur.', correctAnswer: 'superlens', explanation: 'Flat slabs focus rays inside a superlens.' },
          { id: 'cd_listening_p39_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Tiny optical details vanish swiftly inside non-propagating __________ waves.', correctAnswer: 'evanescent', explanation: 'Evanescent waves die within nanometres.' },
          { id: 'cd_listening_p39_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Superlenses restore details by amplifying evanescent waves __________.', correctAnswer: 'exponentially', explanation: 'Amplify faint evanescent waves exponentially.' },
          { id: 'cd_listening_p39_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Early microwave cloaks hid cylinders across narrow single __________.', correctAnswer: 'frequencies', explanation: 'Worked strictly inside narrow single frequencies.' },
          { id: 'cd_listening_p39_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Visible-light metallic devices suffer severe __________ heat losses.', correctAnswer: 'ohmic', explanation: 'Metallic ohmic losses turn photons into heat.' },
          { id: 'cd_listening_p39_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Modern flat lenses carve microscopic silicon __________ on wafers.', correctAnswer: 'nanopillars', explanation: 'All-dielectric metasurfaces carved with silicon nanopillars.' },
          { id: 'cd_listening_p39_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Commercial metalenses already serve smartphones and medical __________.', correctAnswer: 'endoscopes', explanation: 'Lightweight medical endoscopes deploy metalenses.' },
          { id: 'cd_listening_p39_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which manufacturing precision enables sculpting light geometries?', correctAnswer: 'lithography tools', explanation: 'Waiting for lithography tools tiny enough to sculpt light.' }
        ]
      }
    ]
  }),

  // =========================================================================
  // PRACTICE 40 (ULTRA-HARD / BAND 8-9): cd_listening_p40
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p40',
    testNumber: 40,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 40: Buoy Retrieval Desk & Symbiogenesis Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: oceanographic buoy retrieval, avalanche forecasting station tour, mass-timber acoustics tutorial, and symbiogenesis mitochondrial DNA lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Oceanographic Buoy Recovery Coordination',
        audioScenario: 'A coastal technician calls a marine operations desk after a drifting wave-rider buoy washes onto a rocky cove.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: Marine Data Buoy Desk]
Dispatcher: Coastline Ocean Telemetry, Sarah speaking.
Technician: Hi Sarah. I found one of your yellow wave-rider spheres wedged safely between basalt boulders down at Kestrel Cove this morning.
Dispatcher: [[Q1]] Brilliant news—we feared it snapped free into shipping lanes! First, your contact surname?
Technician: Drummond—D-R-U-M-M-O-N-D.
Dispatcher: [[Q2]] Drummond. Look at the black stencil stamped beside the solar collar—is it W-402 or W-418?
Technician: Salt crust blurred the middle digit, wait let me wipe it clean... it reads W-418.
Dispatcher: [[Q3]] Confirmed—W-418 broke mooring during Tuesday’s gale twelve kilometres offshore. Does the glass beacon dome show spiderweb cracks?
Technician: No, beacon glass looks spotless; only one trailing titanium shackle hangs bent at the base ring.
Dispatcher: [[Q4]] Good. Whatever you do, don't pry open the top white pressure cap—compressed lithium battery packs sit inside, and salt-water arcing ignites immediately.
Technician: I won't touch any bolts. Can my pickup truck reach the cove slipway?
Dispatcher: [[Q5]] Public tractors cut off past the gatepost; park at the shingle pull-out beside Beacon Lane and our flatbed crane van will meet you at two-thirty—not one-thirty as I typed first.
Technician: Two-thirty works. Is there a salvage recovery stipend for local reporters?
Dispatcher: [[Q6]] Standard thank-you bounty is three hundred fifty pounds—actually bumped up to four hundred pounds this year for undamaged hull electronics.
Technician: Unexpected bonus! Should I disconnect the rubber antenna whip so it doesn't snap in wind?
Dispatcher: [[Q7]] Leave the antenna attached tightly; snapping water-sealed seals voids calibration pressure tests back at Plymouth lab.
Technician: Understood. What weather hazard affects low-tide access there?
Dispatcher: [[Q8]] Incoming swell bounces sharply off vertical north cliffs, flooding the boulder shelf completely two hours before high tide.
Technician: I'll stay up on the dry grass verge. Who covers harbour gate unlocking?
Dispatcher: [[Q9]] Coastal warden Callum Reid carries the padlock key.
Technician: Perfect—I'll call Callum once I reach the pull-out. Do your flatbed crew bring lifting slings suited for basalt boulders?
Dispatcher: Yes, they carry heavy synthetic strops plus a portable foam cradle so the painted hull escapes abrasion while winching clear of the tide shelf. Please wait beside the beacon post until hazard lights appear at the crest of Beacon Lane.
Dispatcher: [[Q10]] Quote recovery ticket BO-624 to our flatbed driver (ignore old lost-buoy ticket BO-210).`,
        questions: [
          { id: 'cd_listening_p40_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Finder surname: __________.', correctAnswer: 'Drummond', explanation: 'Spelled D-R-U-M-M-O-N-D.' },
          { id: 'cd_listening_p40_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Verified buoy stencil ID: __________.', correctAnswer: 'W-418', explanation: 'Wiped salt clean; confirmed W-418 (not W-402).' },
          { id: 'cd_listening_p40_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Only damaged part: one bent trailing titanium __________.', correctAnswer: 'shackle', explanation: 'Beacon spotless; one titanium shackle bent.' },
          { id: 'cd_listening_p40_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Do not open cap housing compressed __________ batteries.', correctAnswer: 'lithium', explanation: 'Salt-water arcing risk from lithium packs.' },
          { id: 'cd_listening_p40_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Revised crane-van meetup time: __________.', correctAnswer: 'two-thirty', explanation: 'Updated from one-thirty to two-thirty.' },
          { id: 'cd_listening_p40_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Undamaged recovery bounty: __________ hundred pounds.', correctAnswer: 'four', explanation: 'Increased from £350 to £400 this year.' },
          { id: 'cd_listening_p40_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Keep rubber __________ tightly mounted to protect pressure seals.', correctAnswer: 'antenna', explanation: 'Avoid breaking waterproof seal tests.' },
          { id: 'cd_listening_p40_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: North-cliff swell floods shelf __________ hours before high tide.', correctAnswer: 'two', explanation: 'Floods shelf two hours prior to high tide.' },
          { id: 'cd_listening_p40_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Harbour gate warden surname: __________.', correctAnswer: 'Reid', explanation: 'Coastal warden Callum Reid.' },
          { id: 'cd_listening_p40_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Active recovery ticket code: __________.', correctAnswer: 'BO-624', explanation: 'Ignore old ticket BO-210; use BO-624.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Alpine Avalanche Forecasting Station Tour',
        audioScenario: 'A mountain snow-safety specialist briefs geography students touring an automated alpine snowpack observation ridge.',
        audioDurationSeconds: 465,
        transcript: `[Audio Track 2 - Section 2: Ridge Avalanche Station]
Forecaster: Welcome to Ridge Station Nine. Everyday skiers judge avalanche danger purely by how deeply new snow piled overnight—yet structural slab layers tell the real story.
[[Q11]] Most deadly slab slides fracture along buried fragile "persistent weak layers"—commonly faceted sugar-like hoar crystals grown inside cold clear nights weeks earlier, waiting invisibly beneath heavy dense wind slabs.
[[Q12]] To map buried hazards across whole valleys without digging hundreds of pits, technicians tow low-frequency ground-penetrating radar sleds recording density jumps three metres down.
[[Q13]] Notice that rotating ultrasonic snow-depth arm overhead: paired with solar radiation gauges, it tracks hourly settling speed so we spot fragile crusts forming immediately after sudden thaw-freeze swings.
[[Q14]] When triggering controlled preventative releases before ski lifts open, patrollers drop biodegradable shock charges inside safe blast gullies rather than blasting blindly along cornice edges.
[[Q15]] Why keep acoustic infrasound arrays bolted inside timber bunkers? Massive distant powder clouds emit deep sub-audible rumbles below twenty hertz—detecting nocturnal slides invisibly through blizzard darkness.
[[Q16]] Visitors sometimes ignore orange beacon flags marking wind-loaded lee slopes. Remember: fierce ridge winds scour windward snow completely clean and dump triple-weight slab pillows quietly behind hidden lips.
[[Q17]] Everyone walking outside the rope carries a three-antenna digital transceiver clipped tightly inside inner jacket zips—never loose inside backpacks torn away during tumble impacts.
[[Q18]] Check battery percentage before stepping out; anything reading below sixty per cent gets swapped immediately inside the warm charging locker.
[[Q19]] Emergency evacuation sleds hang beneath the north steel truss beside spare fibreglass probe poles—memorize their latch release pin before afternoon fieldwork.
[[Q20]] Record your ridge barometric note inside the orange weatherproof logbook on the entrance bench prior to boarding the descent snowcat. Once everyone finishes clipping transceiver harnesses and verifying wind-layer charts inside the warm briefing porch, we will step outside together along the flagged ridge trail for twenty minutes of practical slab-testing demonstrations.`,
        questions: [
          {
            id: 'cd_listening_p40_q11', number: 11, type: 'multiple_choice',
            questionText: 'What usually triggers the most dangerous slab avalanches?',
            options: ['A. Fresh fluffy snow alone on flat meadows', 'B. Buried fragile weak layers of sugar-like crystals beneath heavy slabs', 'C. Bright midday sunshine melting ski poles', 'D. Loud chairlift motors shaking trees'],
            correctAnswer: 'B', explanation: 'Fracture occurs along buried persistent weak layers beneath dense slabs.'
          },
          { id: 'cd_listening_p40_q12', number: 12, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Technicians tow ground-penetrating __________ sleds to map layers.', correctAnswer: 'radar', explanation: 'Records density jumps three metres deep.' },
          { id: 'cd_listening_p40_q13', number: 13, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Ultrasonic arms track hourly snow __________ speed.', correctAnswer: 'settling', explanation: 'Tracks settling speed after thaw-freeze swings.' },
          { id: 'cd_listening_p40_q14', number: 14, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Preventative charges use biodegradable __________ waves in gullies.', correctAnswer: 'shock', explanation: 'Biodegradable shock charges inside safe blast gullies.' },
          {
            id: 'cd_listening_p40_q15', number: 15, type: 'multiple_choice',
            questionText: 'How do acoustic infrasound arrays help during dark blizzards?',
            options: ['A. They melt cornice lips automatically', 'B. They detect sub-audible rumbles below twenty hertz from distant slides', 'C. They transmit SMS alerts to skiers directly', 'D. They measure solar radiation overnight'],
            correctAnswer: 'B', explanation: 'Massive slides emit deep sub-audible rumbles below 20 Hz.'
          },
          { id: 'cd_listening_p40_q16', number: 16, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Fierce winds pile triple-weight slabs onto wind-loaded __________ slopes.', correctAnswer: 'lee', explanation: 'Dump slab pillows quietly on lee slopes behind lips.' },
          { id: 'cd_listening_p40_q17', number: 17, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Wear transceivers inside inner __________ zips, never backpacks.', correctAnswer: 'jacket', explanation: 'Backpacks can tear away during tumble impacts.' },
          { id: 'cd_listening_p40_q18', number: 18, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Swap transceiver batteries dipping below __________ per cent.', correctAnswer: 'sixty', explanation: 'Anything under 60% replaced before departure.' },
          { id: 'cd_listening_p40_q19', number: 19, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Evacuation sleds hang beneath the north steel __________.', correctAnswer: 'truss', explanation: 'Beside spare fibreglass probe poles.' },
          { id: 'cd_listening_p40_q20', number: 20, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Barometric notes go into the orange weatherproof __________.', correctAnswer: 'logbook', explanation: 'Logbook sits on entrance bench before descent.' }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Architecture Tutorial on Mass-Timber Acoustics',
        audioScenario: 'Building-science postgraduates (Iris and Theo) review cross-laminated timber (CLT) sound-transmission tests with Dr. Bergstrom.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Mass-Timber Building Science Tutorial]
Dr. Bergstrom: Iris, Theo—everyone celebrates cross-laminated timber for sequestering carbon, yet your housing survey uncovered major tenant complaints. Walk us through the acoustic culprit.
Iris: [[Q21]] Low-frequency impact thuds! Concrete slabs succeed simply by brute inertia—weighing roughly five times more per square metre than CLT panels—so footsteps fizzle harmlessly inside heavy mass.
Theo: [[Q22]] Lightweight rigid wood plates flex sharply at fifty to eighty hertz, broadcasting dull heel booming straight into downstairs bedrooms even when upper airborne speech stays comfortably quiet!
Dr. Bergstrom: [[Q23]] Did thin cork underlays rescue low-frequency thuds?
Iris: Sadly not—thin five-millimetre cork trimmed sharp high heels nicely yet barely nudged bass booming at all. Only adding a heavy sixty-millimetre floating gravel-sand screed atop rubber springs restored near-concrete quietness.
Dr. Bergstrom: [[Q24]] Wait—doesn't pouring thick sand screed weaken timber's weight advantage?
Theo: Slightly on crane tonnage, yes—though total embodied carbon remains far lower than reinforced poured concrete frames while sparing expensive dry-fit demolition headaches later.
Dr. Bergstrom: [[Q25]] Good lifecycle framing. What about *flanking* noise sneaking sideways past floor mats?
Iris: Huge discovery inside Site B! Even perfectly insulated floating floors leaked loud voices downward because steel shear brackets bolted raw vertical timber walls rigidly together—acting like guitar bridges vibrating directly between flats.
Dr. Bergstrom: [[Q26]] Classic flanking bridge! How did retrofitters break that rigid steel chain?
Theo: By sandwiching compressible elastomer strips cleanly beneath every vertical wall-to-floor junction before dropping upper modules onto cranes.
Dr. Bergstrom: [[Q27]] Smart detailing. What laboratory testing blind spot hid Site B’s complaint spike beforehand?
Iris: Legacy ISO tapping-machine ratings start measuring strictly above one hundred hertz—completely ignoring the exact fifty-to-eighty-hertz boom human heels actually trigger inside light timber homes!
Dr. Bergstrom: [[Q28]] Crucial standards critique! Notice one tiny typo inside Table 2: dry spruce density reads 45 kilograms per cubic metre instead of 450.
Theo: [[Q29]] Good catch—a missing zero skews acoustic impedance math tenfold! I'll check every mass column tonight.
Dr. Bergstrom: [[Q30]] Also confirm moisture-meter calibration logs inside Appendix B before submitting Thursday morning.`,
        questions: [
          {
            id: 'cd_listening_p40_q21', number: 21, type: 'multiple_choice',
            questionText: 'Why does concrete naturally block heavy footsteps better than bare CLT wood?',
            options: ['A. Concrete absorbs air inside open pores', 'B. Brute inertia from roughly fivefold greater mass per square metre', 'C. Concrete stops high-frequency voices exclusively', 'D. Timber walls amplify outdoor traffic'],
            correctAnswer: 'B', explanation: 'Concrete weighs ~5× more per m², muffling footsteps by brute inertia.'
          },
          { id: 'cd_listening_p40_q22', number: 22, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Bare CLT broadcasts heel booming between fifty and __________ hertz.', correctAnswer: 'eighty', explanation: 'Rigid wood flexes sharply at 50–80 Hz.' },
          { id: 'cd_listening_p40_q23', number: 23, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Effective fix combined rubber springs with sixty-millimetre __________ screed.', correctAnswer: 'gravel-sand', explanation: 'Floating gravel-sand screed restored near-concrete quiet.' },
          {
            id: 'cd_listening_p40_q24', number: 24, type: 'multiple_choice',
            questionText: 'What sustainability benefit endures even after adding heavy floating screed?',
            options: ['A. Total embodied carbon stays far below reinforced concrete frames', 'B. Timber completely eliminates crane tonnage', 'C. Screed removes rubber springs permanently', 'D. Glue joints evaporate safely'],
            correctAnswer: 'A', explanation: 'Embodied carbon stays dramatically lower than reinforced concrete.'
          },
          { id: 'cd_listening_p40_q25', number: 25, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Raw steel shear brackets created rigid __________ bridges between flats.', correctAnswer: 'guitar', explanation: 'Acted like guitar bridges leaking flanking sound.' },
          { id: 'cd_listening_p40_q26', number: 26, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Compressible __________ strips isolated vertical wall-to-floor joints.', correctAnswer: 'elastomer', explanation: 'Elastomer strips broke rigid steel flanking paths.' },
          { id: 'cd_listening_p40_q27', number: 27, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Legacy ISO tests skipped booming below one hundred __________.', correctAnswer: 'hertz', explanation: 'Measurements started strictly above 100 Hz.' },
          { id: 'cd_listening_p40_q28', number: 28, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Missing-zero density error appeared in Table __________.', correctAnswer: '2', explanation: '45 instead of 450 kg/m³ in Table 2.' },
          { id: 'cd_listening_p40_q29', number: 29, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Missing zero distorted acoustic __________ calculations tenfold.', correctAnswer: 'impedance', explanation: 'Skewed acoustic impedance math tenfold.' },
          { id: 'cd_listening_p40_q30', number: 30, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Verify calibration logs inside Appendix __________ by Thursday.', correctAnswer: 'B', explanation: 'Appendix B moisture-meter logs.' }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Symbiogenesis & Mitochondrial Evolution',
        audioScenario: 'An evolutionary biologist lectures on Lynn Margulis’s endosymbiotic theory explaining complex eukaryotic cell origins.',
        audioDurationSeconds: 505,
        transcript: `[Audio Track 4 - Section 4: Evolutionary Cell Biology Lecture]
Lecturer: Classic Darwinian diagrams portray evolutionary history as strictly branching trees—species splitting cleanly outward without ever merging back together. Yet the very origin of complex animal, plant, and fungal cells breaks that rule spectacularly through symbiogenesis.
[[Q31]] Roughly two billion years ago, an ancient archaeal host cell engulfed—yet failed to digest—an oxygen-respiring alphaproteobacterium, forging a cooperative partnership that spawned modern mitochondria.
[[Q32]] When biologist Lynn Margulis revived that radical endosymbiotic hypothesis during the late 1960s, dozens of mainstream journals rejected her manuscript repeatedly—mocking it as speculative science fiction.
[[Q33]] Irrefutable molecular proof exploded afterward. First, mitochondria preserve their own tiny circular DNA genome resembling bacterial plasmids rather than linear eukaryotic chromosomes coiled inside nuclei.
[[Q34]] Second, mitochondrial protein factories—ribosomes—respond identically to bacterial antibiotics such as chloramphenicol, leaving surrounding host ribosomes largely unscathed.
[[Q35]] Third, mitochondria multiply inside living cells strictly by binary fission, pinching themselves independently into twins wrapped beneath double membranes reflecting their ancient engulfment event.
[[Q36]] Over eons of co-evolution, relentless endosymbiotic gene transfer migrated over ninety per cent of ancestral bacterial genes inward toward the host nucleus—making surviving mitochondria completely incapable of living freely outside cells.
[[Q37]] Crucially, why did possessing internal powerhouses unlock complex multicellularity? Bioenergetic scaling! Free-living bacteria expend surface membranes generating energy; stuffing thousands of internal mitochondria multiplies ATP output exponentially per unit nuclear gene.
[[Q38]] Even more strikingly, because mitochondrial DNA transmits overwhelmingly maternally through egg cytoplasm—skipping male sperm tails—geneticists use tiny mutation clocks to trace ancient human migrations across continents.
[[Q39]] Yet molecular clocks demand cautious calibration: rare documented cases of paternal leakage and rapid tissue-specific mutation drift occasionally skew simplistic single-lineage genealogies.
[[Q40]] Ultimately, symbiogenesis proves evolutionary leaps spring equally from intimate metabolic cooperation as from ruthless competitive selection.`,
        questions: [
          { id: 'cd_listening_p40_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Ancient archaeal hosts engulfed an oxygen-respiring __________.', correctAnswer: 'alphaproteobacterium', explanation: 'Spawning modern mitochondria ~2 billion years ago.' },
          { id: 'cd_listening_p40_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Journals repeatedly rejected Lynn Margulis’s __________ hypothesis.', correctAnswer: 'endosymbiotic', explanation: 'Mocked initially as speculative fiction in late 1960s.' },
          { id: 'cd_listening_p40_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Mitochondria retain tiny __________ DNA resembling bacterial plasmids.', correctAnswer: 'circular', explanation: 'Circular DNA vs linear nuclear chromosomes.' },
          { id: 'cd_listening_p40_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Mitochondrial ribosomes match bacteria in sensitivity to __________.', correctAnswer: 'chloramphenicol', explanation: 'Antibiotic affects mitochondria while sparing host.' },
          { id: 'cd_listening_p40_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Organelles divide autonomously by binary __________.', correctAnswer: 'fission', explanation: 'Pinching independently beneath double membranes.' },
          { id: 'cd_listening_p40_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Over ninety per cent of ancestral genes migrated via gene __________.', correctAnswer: 'transfer', explanation: 'Endosymbiotic gene transfer to host nucleus.' },
          { id: 'cd_listening_p40_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Internal mitochondria multiplied cellular __________ output exponentially.', correctAnswer: 'ATP', explanation: 'Fuelled complex multicellularity bioenergetically.' },
          { id: 'cd_listening_p40_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Mitochondrial lineages pass overwhelmingly maternally through egg __________.', correctAnswer: 'cytoplasm', explanation: 'Allows tracing ancient human migrations.' },
          { id: 'cd_listening_p40_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Rare __________ leakage occasionally complicates simple lineages.', correctAnswer: 'paternal', explanation: 'Documented rare paternal leakage skews simple trees.' },
          { id: 'cd_listening_p40_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: What force rivals competition in powering evolutionary leaps?', correctAnswer: 'intimate metabolic cooperation', explanation: 'Spring equally from intimate metabolic cooperation.' }
        ]
      }
    ]
  })
];
