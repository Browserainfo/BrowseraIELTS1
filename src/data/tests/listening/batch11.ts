/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildListeningTest } from './helpers';

export const LISTENING_BATCH_11: TestItem[] = [
  // =========================================================================
  // PRACTICE 31 (ULTRA-HARD / BAND 8-9): cd_listening_p31
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p31',
    testNumber: 31,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 31: Maritime Salvage Archive & Cryo-EM Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: salvage archive inquiry, estuarine restoration briefing, Bayesian bias seminar, and cryogenic electron microscopy lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Maritime Salvage Archive Research Booking',
        audioScenario: 'A doctoral historian calls the Coastal Maritime Salvage Archive to arrange access to nineteenth-century shipwreck ledgers.',
        audioDurationSeconds: 460,
        transcript: `[Audio Track 1 - Section 1: Maritime Salvage Archive Desk]
Archivist: Good morning, Maritime Salvage Archive, Reading Room desk. David speaking.
Researcher: Hello David. I am calling to reserve microfilm and fragile parchment logs covering the 1874 Bristol Channel wrecks.
Archivist: [[Q1]] Certainly. Could I take your surname first?
Researcher: It is Abernathy—A-B-E-R-N-A-T-H-Y. My supervisor actually booked under Callaghan last week, so please keep the file strictly under Abernathy.
Archivist: [[Q2]] Got it. Which category of reader ticket do you currently hold?
Researcher: Only the standard visiting card at the moment—wait, actually I upgraded yesterday to a full doctoral pass, though the badge hasn't arrived in the post yet.
Archivist: That's fine; bring your university confirmation letter. [[Q3]] We only pull fragile vellum ledgers out of climate vaults on Tuesday and Thursday afternoons, not Fridays as our older website states.
Researcher: Thursday suits me better. What is the earliest time slot available?
Archivist: [[Q4]] Morning inspections stop at noon, and the vault lift restarts at one-fifteen—let me put you down for one-thirty so the trolley reaches Desk 4 comfortably.
Researcher: Perfect. Are there any restrictions on photography?
Archivist: [[Q5]] Flash cameras are strictly forbidden, of course, and actually mobile scanners aren't allowed near ink iron-gall pages either. You may take unlit tripod photos once you sign the reproduction waiver.
Researcher: I'll bring my tripod. What about fees for the high-resolution archive scans?
Archivist: [[Q6]] Standard greyscale downloads cost six pounds per folio, whereas colour-calibrated archival TIFF plates run fourteen pounds—actually, since you are registered with a partner university, the fee drops to nine pounds fifty per plate.
Researcher: That's a generous discount. Where should I leave my laptop sleeve and rain jacket?
Archivist: [[Q7]] Not inside the main foyer lockers—those are under maintenance this month. Use the coin-return cubbies beside the harbourside lift on the basement level.
Researcher: Got it. And which ledger catalogue number covers the Lloyds salvage auction books?
Archivist: [[Q8]] Many visitors request MS-410, which only holds crew payrolls. The auction registers sit under MS-428, cross-referenced inside the red index binder.
Researcher: MS-428—noted. Is parking close to the east courtyard?
Archivist: [[Q9]] Courtyard bays belong strictly to conservation vans. The nearest public facility is the multi-storey wharf garage off Saltburn Street, offering a two-hour grace period if you validate your ticket inside reception.
Researcher: Thank you. Finally, what reference code confirms my vault transfer?
Archivist: [[Q10]] Let me generate that now: disregard the draft code SA-309 on your screen—your live booking reference is SA-742.`,
        questions: [
          { id: 'cd_listening_p31_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Researcher surname: __________.', correctAnswer: 'Abernathy', explanation: 'The researcher spells A-B-E-R-N-A-T-H-Y (not supervisor Callaghan).' },
          { id: 'cd_listening_p31_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Updated reader status: __________ pass.', correctAnswer: 'doctoral', explanation: 'Researcher corrected from visiting card to full doctoral pass.' },
          { id: 'cd_listening_p31_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Fragile vellum ledgers are retrieved on Tuesday and __________ afternoons.', correctAnswer: 'Thursday', explanation: 'Archivist specifies Tuesday and Thursday afternoons, not Fridays.' },
          { id: 'cd_listening_p31_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Confirmed viewing start time: __________.', correctAnswer: 'one-thirty', explanation: 'Booked for one-thirty so the trolley reaches Desk 4 comfortably.' },
          { id: 'cd_listening_p31_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Permitted photographic accessory (unlit): __________.', correctAnswer: 'tripod', explanation: 'Unlit tripod photos allowed after signing waiver.' },
          { id: 'cd_listening_p31_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Partner-university archival TIFF price: __________ pounds fifty.', correctAnswer: 'nine', explanation: 'Discounted from fourteen pounds to nine pounds fifty per plate.' },
          { id: 'cd_listening_p31_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Temporary luggage location: __________ level cubbies.', correctAnswer: 'basement', explanation: 'Foyer lockers are closed; use basement level cubbies beside harbourside lift.' },
          { id: 'cd_listening_p31_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Lloyds salvage auction catalogue code: __________.', correctAnswer: 'MS-428', explanation: 'MS-410 holds payrolls; auction registers are MS-428.' },
          { id: 'cd_listening_p31_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Public wharf garage street name: __________ Street.', correctAnswer: 'Saltburn', explanation: 'Nearest public garage is off Saltburn Street.' },
          { id: 'cd_listening_p31_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Live booking reference code: __________.', correctAnswer: 'SA-742', explanation: 'Disregard draft SA-309; live reference is SA-742.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Estuarine Salt-Marsh Restoration Briefing',
        audioScenario: 'A coastal ecology officer briefs volunteers on safety protocols and ecological goals for the Blackwater Estuary managed retreat site.',
        audioDurationSeconds: 470,
        transcript: `[Audio Track 2 - Section 2: Blackwater Estuary Briefing]
Officer: Welcome everyone to the Blackwater managed-retreat reserve. Before we walk out toward the breached sea wall, let's run through how the site actually functions and why timing matters here today.
[[Q11]] Many visitors assume we breached the Victorian embankment purely to create duck-shooting ponds or kayaking channels. In truth, the primary driver was attenuating winter storm-surge height—opening three hundred hectares of former grazing meadow cuts peak tidal elevation roughly forty centimetres along the town quay upstream.
[[Q12]] You'll notice three colour-coded access loops marked on your pocket map. Avoid the blue loop this morning: heavy excavator silt-pumps are laying biodegradable coir mattresses there to trap suspended clay until neap tide next Monday. Instead, our survey teams head along the ochre embankment path overlooking the central creek.
[[Q13]] Regarding tide safety, never trust dry cracks in upper mud to predict how fast floodwater returns. Inside dendritic tidal creeks, incoming tide can rise more than thirty millimetres a minute—quietly cutting off careless walkers on outer sandbanks before you spot waves near the horizon.
[[Q14]] Consequently, everyone carries a waterproof whistle and must retreat behind the galvanized marker gate precisely twenty-five minutes prior to local high water—not ten minutes before, which leaves zero buffer against gale winds.
[[Q15]] Let me highlight our flagship monitoring species. Although tourists love spotting wintering brent geese, the crucial indicator proving sediment recovery is actually annual marsh samphire colonisation along freshly flooded contours.
[[Q16]] When recording quadrat counts, please log GPS accuracy to within three metres and discard readings whenever canopy cover exceeds eighty per cent—dense reeds skew aerial drone calibration models back at headquarters.
[[Q17]] For personal kit, leave leather hiking boots in the minibus and lace up issued chest-free neoprene waders; sharp Pacific oyster shells buried beneath soft estuarine ooze routinely slice thin rubber wellingtons.
[[Q18]] Check our biosecurity footbath before crossing back onto the freshwater grazing dyke: scrub soles thoroughly with a ten-per-cent citric solution—not bleach, which runs into amphibian breeding ditches—to avoid transferring invasive slipper limpets between basins.
[[Q19]] Lunch breaks happen strictly inside the timber bird blind by the old sluice hut, since open sandwich wrappers attract aggressive herring gulls guarding ground nests.
[[Q20]] Finally, please drop completed waterproof clipboard sheets into the sealed red postbox mounted beside the tractor barn before five o'clock so data clerks upload tide metrics prior to tomorrow's agency review.`,
        questions: [
          {
            id: 'cd_listening_p31_q11', number: 11, type: 'multiple_choice',
            questionText: 'What was the primary reason for breaching the Victorian embankment?',
            options: ['A. Expanding commercial kayaking channels', 'B. Lowering peak winter storm-surge height upstream', 'C. Creating artificial duck-shooting ponds', 'D. Clearing land for waterfront housing'],
            correctAnswer: 'B', explanation: 'Primary driver was attenuating winter storm-surge height by roughly 40 cm upstream.'
          },
          {
            id: 'cd_listening_p31_q12', number: 12, type: 'multiple_choice',
            questionText: 'Which path must survey teams use this morning?',
            options: ['A. The blue loop beside silt-pumps', 'B. The closed quay promenade', 'C. The ochre embankment path', 'D. The underwater coir ridge'],
            correctAnswer: 'C', explanation: 'Avoid the blue loop; head along the ochre embankment path.'
          },
          {
            id: 'cd_listening_p31_q13', number: 13, type: 'multiple_choice',
            questionText: 'Why do outer sandbanks trap careless walkers quickly?',
            options: ['A. Cracked mud emits slippery oil', 'B. Tidal creeks fill quietly at over thirty millimetres per minute', 'C. Wind turbines block visibility', 'D. Fresh river floods rush down from cliffs'],
            correctAnswer: 'B', explanation: 'Incoming tide rises over 30 mm/min inside creeks, cutting off walkers before waves appear.'
          },
          {
            id: 'cd_listening_p31_q14', number: 14, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Volunteers must pass the marker gate __________ minutes before high water.',
            correctAnswer: 'twenty-five', explanation: 'Officer mandates twenty-five minutes prior, not ten.'
          },
          {
            id: 'cd_listening_p31_q15', number: 15, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Key indicator species signalling sediment recovery: marsh __________.',
            correctAnswer: 'samphire', explanation: 'Annual marsh samphire colonisation signals sediment recovery.'
          },
          {
            id: 'cd_listening_p31_q16', number: 16, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Excessive reed density distorts HQ aerial __________ calibration.',
            correctAnswer: 'drone', explanation: 'Dense reeds skew aerial drone calibration models.'
          },
          {
            id: 'cd_listening_p31_q17', number: 17, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Buried __________ shells easily slice thin rubber boots.',
            correctAnswer: 'Pacific oyster', explanation: 'Sharp Pacific oyster shells buried beneath ooze slice thin wellingtons.'
          },
          {
            id: 'cd_listening_p31_q18', number: 18, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Biosecurity baths use a mild __________ solution rather than bleach.',
            correctAnswer: 'citric', explanation: 'Ten-per-cent citric solution avoids contaminating amphibian ditches.'
          },
          {
            id: 'cd_listening_p31_q19', number: 19, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Lunch is eaten inside the timber __________ beside the sluice hut.',
            correctAnswer: 'bird blind', explanation: 'Timber bird blind prevents attracting aggressive herring gulls.'
          },
          {
            id: 'cd_listening_p31_q20', number: 20, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Completed clipboards go into the sealed red postbox by the __________.',
            correctAnswer: 'tractor barn', explanation: 'Red postbox mounted beside the tractor barn before five o’clock.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Postgraduate Seminar on Bayesian Updating Biases',
        audioScenario: 'Two statistics postgraduates (Mei and Tom) discuss their lab replication findings with their tutor, Dr. Patel.',
        audioDurationSeconds: 490,
        transcript: `[Audio Track 3 - Section 3: Statistics Seminar]
Dr. Patel: Mei, Tom—walk me through why your replication of the clinical probability vignette produced noticeably weaker base-rate neglect than the 2014 paper.
Mei: [[Q21]] Initially we suspected our medical undergraduates simply remembered Bayes’ theorem from autumn lectures. When we checked the pre-test survey, though, fewer than fifteen per cent could write the formula accurately. What actually flipped performance was replacing raw percentages with natural frequency trees.
Tom: [[Q22]] Right—for instance, framing risk as "eight out of one thousand patients" rather than "zero point eight per cent" dropped false-positive overestimates by nearly half. Still, one baffling anomaly lingered inside Cohort B: experienced registrars made bigger errors than first-year novices on rare-disease prompts.
Dr. Patel: [[Q23]] Classic expertise distortion—what explains it?
Mei: Our exit interviews suggested anchoring on vivid ward cases. Registrars kept recalling an unusual tropical fever diagnosed last winter, inflating their subjective prior probability far above true population incidence.
Dr. Patel: [[Q24]] Did you test whether time pressure widened that distortion?
Tom: We tried splitting sessions into sixty-second versus untimed conditions. Oddly, extra time didn't rescue accuracy on the percentage framing at all—students merely rationalized their initial gut estimate with longer paragraphs!
Mei: [[Q25]] Where extra time genuinely helped was inside the visual icon-array group, allowing participants to count shaded squares systematically instead of guessing denominators.
Dr. Patel: [[Q26]] Good catch. Now, what about sample attrition—did many participants drop out midway?
Tom: Around twelve per cent left during the follow-up fatigue block, mostly because the ethics wording confused overseas students. Before publishing, we need to verify whether missing responses cluster heavily among non-native English readers.
Dr. Patel: [[Q27]] Crucial control. What statistical fix prevents biasing your regression slopes if attrition isn't random?
Mei: We discussed simple mean imputation, though Dr. Patel, you flagged that shrinks variance artificially. So we plan to run multiple imputation chained equations paired with sensitivity bounds.
Dr. Patel: [[Q28]] Sensible choice. What takeaway should headline your conference poster next month?
Tom: Not that clinicians lack intelligence, but that institutional software interfaces presenting uncontextualized test sensitivities actively invite predictable miscalibration.
Mei: [[Q29]] We'll also caution against over-interpreting laboratory vignettes: real emergency wards incorporate dynamic cues like blood pressure trends and family histories that static text prompts strip out.
Dr. Patel: [[Q30]] Agreed. Submit the revised markdown appendix with your full prior-elicitation code before Wednesday noon so I can sign off ethics clearance.`,
        questions: [
          {
            id: 'cd_listening_p31_q21', number: 21, type: 'multiple_choice',
            questionText: 'What actually reduced base-rate neglect in Mei and Tom’s replication?',
            options: ['A. Students memorized Bayes’ theorem before testing', 'B. Presenting probabilities as natural frequency trees', 'C. Removing all medical undergraduates from Cohort A', 'D. Eliminating rare-disease questions completely'],
            correctAnswer: 'B', explanation: 'Replacing raw percentages with natural frequency trees flipped performance.'
          },
          {
            id: 'cd_listening_p31_q22', number: 22, type: 'multiple_choice',
            questionText: 'What unexpected anomaly appeared inside Cohort B?',
            options: ['A. First-years refused to answer timing questions', 'B. Experienced registrars performed worse than novices on rare diseases', 'C. Natural frequencies doubled false-positive estimates', 'D. Every participant solved Cohort B identically'],
            correctAnswer: 'B', explanation: 'Experienced registrars made bigger errors than first-year novices on rare-disease prompts.'
          },
          {
            id: 'cd_listening_p31_q23', number: 23, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Registrars inflated priors by anchoring on vivid __________ cases.',
            correctAnswer: 'ward', explanation: 'Mei cites anchoring on vivid ward cases from winter.'
          },
          {
            id: 'cd_listening_p31_q24', number: 24, type: 'multiple_choice',
            questionText: 'What happened when students received extra time on the percentage framing?',
            options: ['A. Nearly all corrected their calculations accurately', 'B. They wrote longer justifications defending initial intuition', 'C. Attrition dropped to zero instantly', 'D. They converted percentages to icon arrays automatically'],
            correctAnswer: 'B', explanation: 'Students merely rationalized their initial gut estimate with longer paragraphs.'
          },
          {
            id: 'cd_listening_p31_q25', number: 25, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Extra time measurably helped the visual __________ group.',
            correctAnswer: 'icon-array', explanation: 'Visual icon-array group counted shaded squares systematically.'
          },
          {
            id: 'cd_listening_p31_q26', number: 26, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Approximately __________ per cent dropped out during the fatigue block.',
            correctAnswer: 'twelve', explanation: 'Tom reports around twelve per cent left midway.'
          },
          {
            id: 'cd_listening_p31_q27', number: 27, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Mei rejects mean imputation because it shrinks __________ artificially.',
            correctAnswer: 'variance', explanation: 'Mean imputation shrinks variance artificially.'
          },
          {
            id: 'cd_listening_p31_q28', number: 28, type: 'multiple_choice',
            questionText: 'What core message will headline the team’s conference poster?',
            options: ['A. Medical degrees should drop clinical statistics courses', 'B. Interface displays presenting bare sensitivities encourage predictable errors', 'C. Only senior registrars should run diagnostic tests', 'D. Emergency doctors should stop using probability trees'],
            correctAnswer: 'B', explanation: 'Software presenting uncontextualized test sensitivities invites predictable miscalibration.'
          },
          {
            id: 'cd_listening_p31_q29', number: 29, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Static lab prompts omit real-ward cues like __________ trends.',
            correctAnswer: 'blood pressure', explanation: 'Real wards incorporate blood pressure trends and family histories.'
          },
          {
            id: 'cd_listening_p31_q30', number: 30, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Revised appendix submission deadline: __________ noon.',
            correctAnswer: 'Wednesday', explanation: 'Submit before Wednesday noon for ethics sign-off.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Cryogenic Electron Microscopy (Cryo-EM)',
        audioScenario: 'A structural biology professor delivers a postgraduate lecture on the resolution revolution in single-particle cryo-EM.',
        audioDurationSeconds: 510,
        transcript: `[Audio Track 4 - Section 4: Structural Biology Lecture]
Lecturer: Good afternoon. Today we trace how cryogenic electron microscopy overturned decades of dogma claiming atomic-resolution imaging demanded flawless protein crystals.
[[Q31]] Traditional X-ray crystallography remains astonishingly precise when macromolecules pack cleanly into repeating lattices—yet membrane proteins embedded in oily lipid bilayers resist crystallization stubbornly, leaving critical drug targets invisible.
[[Q32]] Early electron microscopists faced a devastating paradox: vacuum chambers dehydrated delicate proteins instantly, while fierce electron beams incinerated fragile chemical bonds within fractions of a second.
[[Q33]] The breakthrough began with rapid vitrification—plunging blotted carbon grids into liquid ethane cooled near minus one hundred eighty degrees Celsius so water freezes instantly into glass-like amorphous ice without jagged crystalline needles ripping protein complexes apart.
[[Q34]] Crucially, why liquid ethane instead of colder liquid nitrogen directly? Because warm boiling nitrogen coats samples inside an insulating vapour blanket—the Leidenfrost effect—slowing cooling enough for destructive ice crystals to nucleate.
[[Q35]] Even inside vitrified ice, raw micrographs resemble murky television static because operators restrict electron exposure severely to prevent radiation charring. Turning those ghost silhouettes into crisp three-dimensional density maps required two twin revolutions around 2013.
[[Q36]] First, hardware engineers replaced sluggish photographic film and indirect scintillator cameras with direct electron detectors capable of reading faint single impacts at hundreds of frames per second.
[[Q37]] Second, high-speed movie readout let motion-correction software track and realign microscopic specimen drift induced whenever beam strikes ripple thin frozen water films.
[[Q38]] Computational classification algorithms then sort hundreds of thousands of randomly oriented two-dimensional projections into distinct conformational classes—revealing living molecular machines caught mid-motion rather than frozen in one artificial crystal pose.
[[Q39]] Nevertheless, sober limits restrain breathless hype. Tiny peptides weighing below roughly fifty kilodaltons scatter electrons too feebly to align reliably against noisy ice background without bulky scaffolding antibodies.
[[Q40]] Moreover, overfitting noisy half-maps can hallucinate nonexistent side chains—forcing strict independent "gold-standard" Fourier shell correlation splits to verify genuine atomic authenticity before depositing structures inside the global archive.`,
        questions: [
          { id: 'cd_listening_p31_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Membrane proteins housed in oily __________ resist forming crystals.', correctAnswer: 'lipid bilayers', explanation: 'Lecturer states membrane proteins embedded in oily lipid bilayers resist crystallization.' },
          { id: 'cd_listening_p31_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Vacuum chambers caused instant sample __________ while beams broke bonds.', correctAnswer: 'dehydrated', explanation: 'Transcript: "vacuum chambers dehydrated delicate proteins instantly".' },
          { id: 'cd_listening_p31_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Plunging grids into liquid ethane forms glass-like __________ ice.', correctAnswer: 'amorphous', explanation: 'Rapid vitrification freezes water into amorphous ice without jagged crystals.' },
          { id: 'cd_listening_p31_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Direct liquid nitrogen cooling fails due to the insulating __________ effect.', correctAnswer: 'Leidenfrost', explanation: 'Boiling nitrogen forms an insulating vapour blanket called the Leidenfrost effect.' },
          { id: 'cd_listening_p31_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Low exposure limits prevent rapid __________ charring of delicate samples.', correctAnswer: 'radiation', explanation: 'Operators restrict exposure to prevent radiation charring.' },
          { id: 'cd_listening_p31_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Scintillator cameras were replaced by __________ electron detectors.', correctAnswer: 'direct', explanation: 'Hardware shifted to direct electron detectors capturing single impacts.' },
          { id: 'cd_listening_p31_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: High-speed movies allow software to correct microscopic specimen __________.', correctAnswer: 'drift', explanation: 'Motion-correction software aligns microscopic specimen drift.' },
          { id: 'cd_listening_p31_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Sorting projections reveals proteins across distinct __________ classes.', correctAnswer: 'conformational', explanation: 'Algorithms sort projections into distinct conformational classes mid-motion.' },
          { id: 'cd_listening_p31_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Tiny molecules below fifty kilodaltons scatter electrons weakly without scaffolding __________.', correctAnswer: 'antibodies', explanation: 'Below 50 kDa needs bulky scaffolding antibodies.' },
          { id: 'cd_listening_p31_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which validation split guards against hallucinated side chains?', correctAnswer: 'Fourier shell correlation', explanation: 'Strict independent gold-standard Fourier shell correlation splits verify authenticity.' }
        ]
      }
    ]
  }),

  // =========================================================================
  // PRACTICE 32 (ULTRA-HARD / BAND 8-9): cd_listening_p32
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p32',
    testNumber: 32,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 32: Herbarium Loan Desk & Ancient Polychromy Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: botanical specimen loan inquiry, alpine cable-car engineering tour, urban acoustic zoning tutorial, and marble polychrome pigments lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: National Herbarium Pressed-Specimen Loan',
        audioScenario: 'A botany postdoc arranges an inter-institutional loan of pressed alpine flora sheets.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: National Herbarium Collections Desk]
Curator: National Herbarium Loans Office, Hannah speaking.
Postdoc: Hi Hannah. I'm requesting eighteen pressed saxifrage sheets from the 1922 Pyrenees expedition for morphological imaging.
Curator: [[Q1]] Glad to help. May I verify your institutional city and postcode?
Postdoc: Department of Plant Sciences, Aberdeen—postcode AB24 3UU. Wait, send the courier crate to the annexes building instead: AB24 3UL.
Curator: [[Q2]] Changed to AB24 3UL. Because those sheets include type specimens from early holotypes, we cannot ship by regular parcel post. Do you accept insured temperature-controlled courier delivery?
Postdoc: Yes, our grant covers special courier transport. How long is the maximum loan window?
Curator: [[Q3]] Ordinary reference sheets go out for six months, though brittle nineteenth- and early twentieth-century holotypes carry a strict ninety-day limit—not six weeks, thankfully.
Postdoc: Ninety days is plenty for high-resolution macro stacking. Are we permitted to detach one pollen anther for SEM imaging?
Curator: [[Q4]] Destructive sampling requires written sign-off from the Chief Keeper beforehand. Without that permit, you may only conduct non-contact optical microscopy.
Postdoc: Understood; I'll file the permit next Monday. What humidity range must our cabinet maintain?
Curator: [[Q5]] Between forty-five and fifty-five per cent relative humidity, strictly below sixty to halt fungal mould spores germinating on aged rag paper.
Curator: [[Q6]] Also record your emergency out-of-hours contact phone: wait, our old lab extension changed—dial 01224-689-410 rather than the directory number.
Postdoc: Got 01224-689-410. When can dispatch leave your vault?
Curator: [[Q7]] We quarantine outgoing folders inside the freezing chamber for seventy-two hours every Friday to eliminate booklice beetles—so earliest dispatch is Tuesday morning.
Postdoc: That makes complete sense. What packaging deposit applies?
Curator: [[Q8]] Zero cash deposit if your head of department countersigns the indemnity form; otherwise a refundable bond of two hundred twenty pounds applies per crate.
Postdoc: I'll arrange the indemnity signature. Who should appear on the customs declaration?
Curator: [[Q9]] Label contents plainly as "preserved dried botanical specimens for non-commercial study" with our CITES exemption number EX-914.
Postdoc: EX-914. What tracking file reference links to my imaging queue?
Curator: [[Q10]] Your active loan file ID is HB-582—please quote it whenever returning receipt scans.`,
        questions: [
          { id: 'cd_listening_p32_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Corrected delivery postcode: __________.', correctAnswer: 'AB24 3UL', explanation: 'Postdoc corrected from AB24 3UU to AB24 3UL.' },
          { id: 'cd_listening_p32_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Required shipping method: insured temperature-controlled __________.', correctAnswer: 'courier', explanation: 'Regular parcel post barred; insured temperature-controlled courier required.' },
          { id: 'cd_listening_p32_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Maximum loan duration for fragile holotypes: __________ days.', correctAnswer: 'ninety', explanation: 'Strict ninety-day limit (not six months or six weeks).' },
          { id: 'cd_listening_p32_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Without prior destructive permit, only non-contact optical __________ is allowed.', correctAnswer: 'microscopy', explanation: 'Non-contact optical microscopy only without Chief Keeper sign-off.' },
          { id: 'cd_listening_p32_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Humidity must stay below sixty per cent to prevent fungal __________ spores.', correctAnswer: 'mould', explanation: 'Prevents fungal mould spores germinating on aged rag paper.' },
          { id: 'cd_listening_p32_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Updated emergency phone line: __________.', correctAnswer: '01224-689-410', explanation: 'Updated extension 01224-689-410.' },
          { id: 'cd_listening_p32_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Freezing quarantine prevents infestation by __________ beetles.', correctAnswer: 'booklice', explanation: '72-hour freeze eliminates booklice beetles.' },
          { id: 'cd_listening_p32_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Refundable crate bond without indemnity signature: two hundred __________ pounds.', correctAnswer: 'twenty', explanation: 'Two hundred twenty pounds per crate.' },
          { id: 'cd_listening_p32_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Customs CITES exemption code: __________.', correctAnswer: 'EX-914', explanation: 'CITES exemption number EX-914.' },
          { id: 'cd_listening_p32_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Active herbarium loan file ID: __________.', correctAnswer: 'HB-582', explanation: 'Quote HB-582 on return scans.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Alpine Cable-Car Engineering Inspection Tour',
        audioScenario: 'A senior mechanical engineer guides architecture students through the upper ridge terminal of an alpine 3S tricable gondola.',
        audioDurationSeconds: 475,
        transcript: `[Audio Track 2 - Section 2: Alpine 3S Gondola Tour]
Engineer: Good morning, everyone. Welcome to the summit drive house at three thousand two hundred metres.
[[Q11]] People often mistake this tricable 3S design for a simple single-rope chairlift scaled bigger. In fact, two stationary track cables carry the cabin weight like suspended steel rails, while one lighter central haul loop pulls cabins forward—allowing safe operation in crosswinds exceeding ninety kilometres per hour.
[[Q12]] Inside the terminal roof, look up at that huge red horizontal bullwheel: it doesn't just spin cabins back downhill; hydraulic tension cylinders behind it absorb continuous thermal steel contraction whenever overnight temperatures plunge twenty degrees.
[[Q13]] Notice how cabins detach mechanically from the moving haul rope inside the boarding bay. Overhead friction tyres slow each thirty-seat gondola down to scarcely point-two metres per second so passengers step aboard steadily without rushing.
[[Q14]] One common misconception concerns cabin floor batteries. Those lithium packs never run the drive motor; they power heated panoramic glass, emergency intercom radios, and interior LED lighting recharged silently by wheel dynamos during line travel.
[[Q15]] Safety redundancy begins inside our cast-steel gripping clamps. Every clamp undergoes automated magnetic-particle crack scanning each morning before opening, checking microscopic fatigue unseen by naked eyes.
[[Q16]] In the unlikely event of main grid outage, a twin backup diesel generator restarts haulage at reduced speed inside four minutes—and if drive shafts freeze completely, a dedicated recovery winch pulls a compact rescue carriage straight along the track cables.
[[Q17]] Look through the side glass toward Tower 3: anchoring foundations directly into permafrost posed enormous headaches last decade. Engineers inserted passive thermosyphon heat pipes beside concrete piers to keep frozen alpine bedrock solidly cemented through warm August spells.
[[Q18]] Noise inside the concrete hall stays surprisingly muffled because acoustic baffle panels line the vaulted ceiling, absorbing high-frequency pulley resonance.
[[Q19]] Before moving onto the catwalk, clip your lanyard strictly onto the yellow overhead safety cable—not the blue hand rail, which only stops sideways slips.
[[Q20]] Please keep camera straps buttoned tight; a single dropped lens cap falling onto the haul loop groove can trigger optical misalignment alarms and halt mountain traffic for forty minutes.`,
        questions: [
          {
            id: 'cd_listening_p32_q11', number: 11, type: 'multiple_choice',
            questionText: 'What distinguishes a tricable 3S gondola from a single-rope lift?',
            options: ['A. Cabins glide freely without haul cables', 'B. Two stationary track cables support weight while a third lighter loop pulls cabins', 'C. Only one steel cable runs uphill', 'D. It stops operating above thirty km/h wind'],
            correctAnswer: 'B', explanation: 'Two stationary track cables act as steel rails; one lighter haul loop pulls cabins forward.'
          },
          {
            id: 'cd_listening_p32_q12', number: 12, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Hydraulic cylinders absorb steel __________ during cold nights.',
            correctAnswer: 'contraction', explanation: 'Absorbs continuous thermal steel contraction.'
          },
          {
            id: 'cd_listening_p32_q13', number: 13, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Overhead friction __________ slow cabins inside the boarding bay.',
            correctAnswer: 'tyres', explanation: 'Overhead friction tyres slow gondolas to 0.2 m/s.'
          },
          {
            id: 'cd_listening_p32_q14', number: 14, type: 'multiple_choice',
            questionText: 'How are onboard cabin battery packs replenished?',
            options: ['A. Replaced manually at every tower', 'B. Via roof solar panels exclusively', 'C. By wheel dynamos during line travel', 'D. By diesel generators inside each cabin'],
            correctAnswer: 'C', explanation: 'Recharged silently by wheel dynamos during line travel.'
          },
          {
            id: 'cd_listening_p32_q15', number: 15, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Gripping clamps undergo daily magnetic-particle __________ scanning.',
            correctAnswer: 'crack', explanation: 'Automated magnetic-particle crack scanning spots microscopic fatigue.'
          },
          {
            id: 'cd_listening_p32_q16', number: 16, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Backup diesel haulage restores movement within __________ minutes.',
            correctAnswer: 'four', explanation: 'Restarts haulage at reduced speed inside four minutes.'
          },
          {
            id: 'cd_listening_p32_q17', number: 17, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Passive __________ pipes keep permafrost bedrock firmly frozen.',
            correctAnswer: 'thermosyphon', explanation: 'Passive thermosyphon heat pipes preserve frozen bedrock.'
          },
          {
            id: 'cd_listening_p32_q18', number: 18, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Ceiling panels absorb high-frequency __________ resonance.',
            correctAnswer: 'pulley', explanation: 'Acoustic baffles absorb high-frequency pulley resonance.'
          },
          {
            id: 'cd_listening_p32_q19', number: 19, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Catwalk lanyards must clip onto the __________ safety cable.',
            correctAnswer: 'yellow', explanation: 'Clip onto yellow overhead cable, not blue rail.'
          },
          {
            id: 'cd_listening_p32_q20', number: 20, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Dropped lens caps trip optical __________ alarms on the loop.',
            correctAnswer: 'misalignment', explanation: 'Triggers optical misalignment alarms halting traffic forty minutes.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Tutorial on Urban Acoustic Zoning Ordinances',
        audioScenario: 'Two urban planning students (Samira and Leo) debate soundscape policy flaws with Professor Novak.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Urban Acoustic Zoning Tutorial]
Prof. Novak: Samira, Leo—your interim brief argues traditional municipal decibel caps fail mixed-use districts. Why so critical?
Samira: [[Q21]] Because A-weighted averages flatten completely different acoustic realities into one number. Seventy decibels of steady ventilation hum scores identically to intermittent bass thumps leaking from a basement club, even though residents report dramatically worse sleep disruption from low-frequency pulses.
Leo: [[Q22]] Right—C-weighted metrics capture heavy bass much better, yet only three of the twelve cities we surveyed actually enforce C-weighting after eleven at night.
Prof. Novak: [[Q23]] What happened in the Hafen district case study you cited?
Samira: Developers installed triple-glazed bedroom windows meeting statutory indoor targets, assuming residents would sleep comfortably. Trouble was, airtight façades forced occupants to crack windows open during muggy July nights—instantly erasing the entire twenty-eight-decibel rating!
Leo: [[Q24]] So acoustic policy can't ignore thermal ventilation. Silent heat-recovery air ducts should be paired legally with high-glazing mandates.
Prof. Novak: [[Q25]] Fair point. Did you measure courtyard geometry effects?
Leo: Yes—narrow six-story perimeter blocks amplify street sirens via multiple hard reflections known as canyon reverberation. Adding porous green-wall substrates cut mid-frequency echo modestly, though double-angled balconies scattered noise upward far more cheaply.
Prof. Novak: [[Q26]] What about the controversial "agent of change" rule?
Samira: I'm strongly behind it: whichever party arrives second shoulders acoustic retrofit costs. When luxury flats go up beside a century-old live-music venue, developers—not the historic club—should pay for double-skin lobby insulation.
Prof. Novak: [[Q27]] Any legal weakness in that principle?
Leo: Defining "material intensification." If the venue later doubles late-night capacity or moves speakers outdoors, disputes drag through tribunal appeals for years over who triggered the breach.
Prof. Novak: [[Q28]] Nice nuance. Which survey method avoided biasing public noise complaints?
Samira: Instead of relying strictly on municipal hotline calls—which over-represent retirees and articulate homeowners—we placed solar acoustic loggers randomly alongside two-week anonymous sleep diaries.
Prof. Novak: [[Q29]] Excellent design. Which chapter still needs strengthening before final marking?
Leo: Our section linking nocturnal transport hum to cardiovascular biomarkers needs tighter primary citations; currently we lean too heavily on secondary newspaper summaries.
Prof. Novak: [[Q30]] Swap those out for peer-reviewed cohort studies, and email your revised bibliography by Friday afternoon.`,
        questions: [
          {
            id: 'cd_listening_p32_q21', number: 21, type: 'multiple_choice',
            questionText: 'Why does Samira criticize A-weighted decibel averages?',
            options: ['A. They measure only daytime construction noise', 'B. They score steady hum identically to disruptive low-frequency bass pulses', 'C. They ignore residential complaints permanently', 'D. They require installing expensive triple glazing'],
            correctAnswer: 'B', explanation: '70 dB steady hum scores identically to intermittent bass thumps despite worse sleep disruption.'
          },
          {
            id: 'cd_listening_p32_q22', number: 22, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Only three surveyed cities enforce __________ metrics after eleven p.m.',
            correctAnswer: 'C-weighted', explanation: 'C-weighted metrics capture heavy bass better.'
          },
          {
            id: 'cd_listening_p32_q23', number: 23, type: 'multiple_choice',
            questionText: 'Why did triple-glazed Hafen flats fail during warm summer nights?',
            options: ['A. Windows vibrated loudly during wind storms', 'B. Residents cracked windows open for air, losing insulation', 'C. Glazing magnified sirens inside courtyards', 'D. Clubs relocated directly inside bedroom corridors'],
            correctAnswer: 'B', explanation: 'Airtight façades forced opening windows in muggy July, erasing 28-dB protection.'
          },
          {
            id: 'cd_listening_p32_q24', number: 24, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Leo suggests pairing glazing rules with silent __________ air ducts.',
            correctAnswer: 'heat-recovery', explanation: 'Silent heat-recovery air ducts solve ventilation without opening windows.'
          },
          {
            id: 'cd_listening_p32_q25', number: 25, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Hard courtyard reflections intensify street sirens via canyon __________.',
            correctAnswer: 'reverberation', explanation: 'Multiple reflections create canyon reverberation.'
          },
          {
            id: 'cd_listening_p32_q26', number: 26, type: 'multiple_choice',
            questionText: 'Under the "agent of change" principle, who pays for extra insulation beside an old venue?',
            options: ['A. Municipal taxpayers exclusively', 'B. The historic venue’s regular patrons', 'C. Newly arriving residential developers', 'D. Touring musicians before booking'],
            correctAnswer: 'C', explanation: 'Whichever party arrives second—here flat developers—funds acoustic retrofits.'
          },
          {
            id: 'cd_listening_p32_q27', number: 27, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Tribunal disputes often hinge on defining material __________.',
            correctAnswer: 'intensification', explanation: 'Disputes arise when venues alter capacity or speaker locations.'
          },
          {
            id: 'cd_listening_p32_q28', number: 28, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: To counter hotline bias, Samira used solar loggers and anonymous __________ diaries.',
            correctAnswer: 'sleep', explanation: 'Two-week anonymous sleep diaries balanced skewed hotline calls.'
          },
          {
            id: 'cd_listening_p32_q29', number: 29, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: The team must replace weak summaries linking hum to __________ biomarkers.',
            correctAnswer: 'cardiovascular', explanation: 'Needs tighter primary citations on cardiovascular biomarkers.'
          },
          {
            id: 'cd_listening_p32_q30', number: 30, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Revised bibliography deadline: __________ afternoon.',
            correctAnswer: 'Friday', explanation: 'Email revised bibliography by Friday afternoon.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Polychrome Pigments on Ancient Marble',
        audioScenario: 'An art historian lectures on scientific evidence overturning the myth of pure white classical Greek and Roman sculpture.',
        audioDurationSeconds: 500,
        transcript: `[Audio Track 4 - Section 4: Classical Polychromy Lecture]
Lecturer: Most museum visitors imagine ancient Athens and Rome gleaming in austere, unpainted white marble. Yet decades of micro-spectroscopy expose a far brighter—sometimes dazzlingly vivid—reality.
[[Q31]] That enduring monochrome myth originated largely during the Renaissance, when freshly excavated statues emerged stripped of weathered pigment; eighteenth-century theorists then mistook accidental bare stone for deliberate classical purity.
[[Q32]] Worse still, zealous nineteenth-century curators actively scrubbed surviving ochre flecks away using stiff wire brushes and acidic baths to match fashionable neoclassical gallery tastes.
[[Q33]] Modern non-invasive detection transformed the field completely. Take Egyptian blue—humanity’s oldest synthetic pigment, fused from silica sand, copper ores, and calcium lime inside kilned pots.
[[Q34]] When bathed in ordinary visible light, microscopic Egyptian blue remnants emit an unmistakable bright glow in near-infrared luminescence photographs, lighting up invisible faded tunic borders like glowing chalk lines.
[[Q35]] Raking ultraviolet light works similarly for organic lakes derived from crushed madder root, turning faint pink shadows visible decades after daylight erased them from naked view.
[[Q36]] Ancient painters rarely slapped flat primary coats straight across polished stone. Instead, cross-section microscopes reveal delicate layered glazing—blending vermilion mercury sulphide over warm yellow ochre to lend lifelike translucent depth to sculpted drapery and skin tones.
[[Q37]] Metallic accents heightened drama inside dim temple interiors: ultra-thin gold leaf adhered over reddish clay grounds dubbed Armenian bole shimmered vividly beneath flickering olive-oil lamps.
[[Q38]] Reconstructing exact hue saturation nonetheless demands epistemic humility. Colour binders such as beeswax or egg tempera darken unpredictably over millennia, while missing shadows alter how human eyes balance bright crimson against bare stone.
[[Q39]] Digital projection mapping now resolves museum ethics tensions cleanly: museums test vivid polychrome reconstructions directly atop original statues using calibrated light beams without touching historic stone with synthetic paint.
[[Q40]] Ultimately, restoring ancient colour strips away sterile museum nostalgia—reconnecting marble monuments back to vibrant civic rituals, festivals, and noisy urban marketplaces.`,
        questions: [
          { id: 'cd_listening_p32_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: The myth of pure white marble grew during the __________.', correctAnswer: 'Renaissance', explanation: 'Originated during the Renaissance when excavated statues lacked surviving paint.' },
          { id: 'cd_listening_p32_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Nineteenth-century curators scrubbed statues with wire brushes and __________ baths.', correctAnswer: 'acidic', explanation: 'Acidic baths stripped surviving pigment flecks.' },
          { id: 'cd_listening_p32_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Egyptian blue combines silica sand, copper ores, and __________ lime.', correctAnswer: 'calcium', explanation: 'Fused from silica sand, copper ores, and calcium lime.' },
          { id: 'cd_listening_p32_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Egyptian blue glows brightly in near-infrared __________ images.', correctAnswer: 'luminescence', explanation: 'Emits unmistakable glow in near-infrared luminescence photographs.' },
          { id: 'cd_listening_p32_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Ultraviolet light illuminates faded organic lakes from crushed __________ root.', correctAnswer: 'madder', explanation: 'Derived from crushed madder root.' },
          { id: 'cd_listening_p32_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Artists layered __________ sulphide over ochre for lifelike warmth.', correctAnswer: 'vermilion mercury', explanation: 'Vermilion mercury sulphide layered over warm yellow ochre.' },
          { id: 'cd_listening_p32_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Gold leaf adhered over reddish clay grounds called __________ bole.', correctAnswer: 'Armenian', explanation: 'Reddish clay grounds dubbed Armenian bole.' },
          { id: 'cd_listening_p32_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Ancient organic binders like __________ darken unpredictably with age.', correctAnswer: 'beeswax', explanation: 'Beeswax or egg tempera darken unpredictably.' },
          { id: 'cd_listening_p32_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Museums safely preview colours on stone using digital __________ mapping.', correctAnswer: 'projection', explanation: 'Digital projection mapping avoids physically painting originals.' },
          { id: 'cd_listening_p32_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: What urban settings does restored colour reconnect ancient marble monuments to?', correctAnswer: 'noisy urban marketplaces', explanation: 'Reconnects marble monuments back to vibrant civic rituals, festivals, and noisy urban marketplaces.' }
        ]
      }
    ]
  })
];
