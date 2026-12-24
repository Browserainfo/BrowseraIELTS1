/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildListeningTest } from './helpers';

export const LISTENING_BATCH_12: TestItem[] = [
  // =========================================================================
  // PRACTICE 33 (ULTRA-HARD / BAND 8-9): cd_listening_p33
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p33',
    testNumber: 33,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 33: Rare Manuscripts Desk & Thermohaline Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: manuscript conservation desk, tidal-energy visitor induction, micro-credit attrition meeting, and thermohaline circulation lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Rare Manuscripts Conservation Consultation',
        audioScenario: 'A university archivist calls a private paper conservator to evaluate water-damaged eighteenth-century estate maps.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: Paper Conservation Studio]
Conservator: Meadowbrook Conservation Studio, Owen speaking.
Archivist: Hello Owen. We uncovered fourteen folded eighteenth-century parish maps with damp foxing along their linen backing after a pipe burst last Thursday.
Conservator: [[Q1]] Sorry to hear that. First—did anyone attempt drying them near radiators?
Archivist: No, luckily we laid them flat inside a cool corridor. My colleague proposed placing heavy bricks atop them, though I stopped her and interleaved blotter sheets instead.
Conservator: [[Q2]] Wise move—pressure without breathable blotters fuses rag pulp permanently. How many maps show active ink feathering?
Archivist: Initially we feared nine, yet closer lamp checks confirm only four show feathering, mainly along iron-gall boundary captions.
Conservator: [[Q3]] Iron-gall ink is sensitive to aqueous washes. We'll conduct a calcium phytate bath beforehand—never plain tap water—to stabilize free iron ions.
Archivist: What about the torn spine folds?
Conservator: [[Q4]] We bridge splits invisibly using thin mulberry kozo paper anchored with reversible wheat-starch paste so future conservators can lift repairs safely.
Archivist: How long will full stabilization take?
Conservator: [[Q5]] Assessment takes five working days, and full deacidification plus humid flattening runs roughly seven weeks—not three weeks as our summer queue sometimes allows.
Archivist: That fits before our autumn exhibition. Where is your receiving bay?
Conservator: [[Q6]] Use the rear service ramp on Millwright Lane, rather than the front gallery doors. Ring buzzer 3B for climate-locked entry.
Archivist: Got buzzer 3B. Should we wrap each map inside plastic bubble wrap?
Conservator: [[Q7]] Avoid sealed plastic entirely during transit—trapped vapour breeds fresh mildew. Sandwich flat maps inside acid-free glassine sleeves braced between corrugated boards.
Archivist: Excellent advice. What fee applies for the formal diagnostic condition report?
Conservator: [[Q8]] Our standard studio inspection runs three hundred sixty pounds, waived entirely if you commission the full treatment contract above two thousand pounds.
Archivist: Good to know. Do you require a named contact on the insurance rider?
Conservator: [[Q9]] Yes—address transit cover to our senior registrar, Ingrid Halvorsen.
Archivist: Could you spell that surname?
Conservator: H-A-L-V-O-R-S-E-N. [[Q10]] And cite intake reference MC-619 on the crate exterior.`,
        questions: [
          { id: 'cd_listening_p33_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Archivist interleaved sheets of __________ to absorb dampness.', correctAnswer: 'blotter', explanation: 'Interleaved blotter sheets rather than stacking bricks.' },
          { id: 'cd_listening_p33_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Number of maps showing active ink feathering: __________.', correctAnswer: 'four', explanation: 'Initially feared nine; closer checks confirmed four.' },
          { id: 'cd_listening_p33_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Iron-gall ink stabilization uses a calcium __________ bath.', correctAnswer: 'phytate', explanation: 'Calcium phytate bath stabilizes free iron ions.' },
          { id: 'cd_listening_p33_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Repairs use mulberry paper adhered with wheat-starch __________.', correctAnswer: 'paste', explanation: 'Reversible wheat-starch paste.' },
          { id: 'cd_listening_p33_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Estimated full treatment duration: __________ weeks.', correctAnswer: 'seven', explanation: 'Roughly seven weeks, not three.' },
          { id: 'cd_listening_p33_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Rear delivery street: __________ Lane.', correctAnswer: 'Millwright', explanation: 'Service ramp off Millwright Lane, buzzer 3B.' },
          { id: 'cd_listening_p33_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Maps must travel inside acid-free __________ sleeves.', correctAnswer: 'glassine', explanation: 'Avoid plastic wrap; use acid-free glassine sleeves.' },
          { id: 'cd_listening_p33_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Diagnostic inspection fee if cancelled: three hundred __________ pounds.', correctAnswer: 'sixty', explanation: 'Three hundred sixty pounds unless commissioning full treatment.' },
          { id: 'cd_listening_p33_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Senior registrar surname: __________.', correctAnswer: 'Halvorsen', explanation: 'Spelled H-A-L-V-O-R-S-E-N.' },
          { id: 'cd_listening_p33_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Crate intake reference code: __________.', correctAnswer: 'MC-619', explanation: 'Cite intake reference MC-619.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Coastal Tidal-Turbine Test Centre Induction',
        audioScenario: 'A marine operations manager inducts visiting engineers touring an offshore tidal energy demonstration pier.',
        audioDurationSeconds: 470,
        transcript: `[Audio Track 2 - Section 2: Offshore Tidal Test Centre]
Manager: Good morning. Before boarding the crew catamaran toward Berth Two, let's clarify how our unimpounded tidal turbines operate out in the sound.
[[Q11]] Unlike concrete estuary barrages holding water behind gates, our submerged rotors sit directly inside natural open currents—preserving vessel navigation above and letting salmon swim unobstructed around the perimeter.
[[Q12]] Rotor blades turn remarkably slowly—roughly twelve revolutions per minute even during peak flood surge—precisely to cut cavitation bubbles and allow marine mammals wide clearance.
[[Q13]] Notice the heavy concrete gravity base on the quayside. Engineers rejected piled steel monopiles here because loud underwater hammer driving would violate seasonal harbour porpoise protection zones.
[[Q14]] Power flows ashore at eleven kilovolts along armoured seabed conduits pinned beneath cast-iron articulated shells preventing winter kelp-tangle abrasion.
[[Q15]] Every turbine nacelle stays pressurized slightly above ambient sea pressure using filtered dry nitrogen; if a moisture seal ever weeps, outward gas bubbles signal trouble before salty water ruins stator windings.
[[Q16]] For maintenance windows, dive teams avoid peak spring ranges completely and mobilize solely inside brief twenty-eight-minute slack-water pauses between flood and ebb reversals.
[[Q17]] On deck, expect chilly spray even in calm sun: fasten the crotch straps on your issued inflatable lifejacket—unbuckled jackets ride dangerously upward past ears upon hitting cold water.
[[Q18]] Anyone feeling inner-ear motion discomfort should stand near the stern centreline staring toward the distant lighthouse headland rather than reading clipboard tables downstairs.
[[Q19]] Radio silence applies across Channel 16 outside real emergencies; site chatter stays exclusively on working Channel 72.
[[Q20]] Back ashore, swap muddy coveralls at the blue decon rack before entering the canteen—grease residue damages cafeteria vinyl flooring and violates ISO safety audit checks.
Once everyone has signed the deck manifest, our skipper will run a five-minute flare demonstration beside the stern rail before we cast off past the outer buoy toward Berth Two. If weather squalls shorten the window unexpectedly, we will complete telemetry diagnostics indoors inside the control annex and reschedule your sea transfer for tomorrow's morning slack tide.`,
        questions: [
          {
            id: 'cd_listening_p33_q11', number: 11, type: 'multiple_choice',
            questionText: 'What ecological advantage do open-stream rotors hold over estuary barrages?',
            options: ['A. They generate power during slack tide', 'B. They preserve open navigation and unobstructed fish passage', 'C. They eliminate all underwater noise completely', 'D. They require zero seabed power cabling'],
            correctAnswer: 'B', explanation: 'Submerged rotors preserve navigation above and perimeter salmon passage.'
          },
          {
            id: 'cd_listening_p33_q12', number: 12, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Slow twelve-rpm rotation helps suppress harmful __________ bubbles.',
            correctAnswer: 'cavitation', explanation: 'Cuts cavitation bubbles and improves mammal clearance.'
          },
          {
            id: 'cd_listening_p33_q13', number: 13, type: 'multiple_choice',
            questionText: 'Why were concrete gravity bases chosen instead of hammered steel monopiles?',
            options: ['A. Steel dissolves instantly in local salinity', 'B. Loud pile-driving violated harbour porpoise protection rules', 'C. Gravity bases weigh less for barge cranes', 'D. Monopiles cannot sit in shallow water'],
            correctAnswer: 'B', explanation: 'Hammer driving noise violated seasonal harbour porpoise protection zones.'
          },
          {
            id: 'cd_listening_p33_q14', number: 14, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Articulated cast-iron shells shield cables against __________ abrasion.',
            correctAnswer: 'kelp-tangle', explanation: 'Prevents winter kelp-tangle abrasion.'
          },
          {
            id: 'cd_listening_p33_q15', number: 15, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Nacelles remain pressurized with dry __________ gas.',
            correctAnswer: 'nitrogen', explanation: 'Filtered dry nitrogen warns if seals weep before seawater enters.'
          },
          {
            id: 'cd_listening_p33_q16', number: 16, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Maintenance dives occur inside __________-minute slack-water pauses.',
            correctAnswer: 'twenty-eight', explanation: 'Solely inside brief twenty-eight-minute slack-water pauses.'
          },
          {
            id: 'cd_listening_p33_q17', number: 17, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Unfastened lifejackets slip upward without buckled __________ straps.',
            correctAnswer: 'crotch', explanation: 'Fasten crotch straps on issued inflatable lifejackets.'
          },
          {
            id: 'cd_listening_p33_q18', number: 18, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Prevent seasickness by viewing the distant __________ headland.',
            correctAnswer: 'lighthouse', explanation: 'Stand near stern centreline staring toward the lighthouse headland.'
          },
          {
            id: 'cd_listening_p33_q19', number: 19, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Non-emergency radio communication uses Channel __________.',
            correctAnswer: '72', explanation: 'Keep Channel 16 clear; use working Channel 72.'
          },
          {
            id: 'cd_listening_p33_q20', number: 20, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Remove muddy coveralls at the blue __________ rack.',
            correctAnswer: 'decon', explanation: 'Swap coveralls at the blue decon rack before entering canteen.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Research Group on Micro-Credit Repayment Attrition',
        audioScenario: 'Development economics students (Nadia and Ben) review unexpected survey attrition with Dr. Okafor.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Development Economics Meeting]
Dr. Okafor: Nadia, Ben—your rural panel dataset shows nineteen per cent attrition between Wave 2 and Wave 3. Is that jeopardizing causal inference?
Nadia: [[Q21]] Potentially, yes. Initially we feared defaulting borrowers simply dodged enumerators out of shame. When we cross-checked mobile top-up timestamps, though, nearly half of missing households actually moved seasonally for textile factory contracts.
Ben: [[Q22]] Even more interesting: repayment dips spiked sharpest inside joint-liability village groups right after two members suffered harvest blight—not because people abandoned honesty, but because surviving peers resented absorbing neighbour arrears simultaneously.
Dr. Okafor: [[Q23]] So flexible grace periods outperformed rigid weekly meetings?
Nadia: Dramatically in our pilot comparison. Switching from inflexible weekly repayments to a harvest-linked ninety-day grace window lowered panic asset sales—such as selling dairy goats below market value—without raising eventual default rates.
Dr. Okafor: [[Q24]] Hold on—what happened to loan-officer commissions under flexible schedules?
Ben: Good question. Officers initially disliked grace periods because delayed instalments lowered monthly performance bonuses. Only after the bank recalibrated bonuses toward two-year client retention did compliance jump.
Dr. Okafor: [[Q25]] Classic principal-agent misalignment! What statistical test checks whether attrition biases your treatment estimate?
Nadia: We ran Lee trimming bounds alongside inverse probability weighting—narrowing worst-case confidence bands so the income-smoothing effect stays statistically positive.
Dr. Okafor: [[Q26]] What policy takeaway should go cautiously into your executive brief?
Ben: That micro-credit works poorly as a magic poverty-eradication switch; it performs best as a liquidity buffer alongside public agricultural insurance and reliable rural roads.
Dr. Okafor: [[Q27]] Strong framing. Wait—did your survey distinguish nominal interest rates from compounding fee deductions?
Nadia: Yes, we noticed several borrowers misunderstood upfront "processing levies" deducted directly from loan principal, inflating true effective APR nearly eleven percentage points above headline posters.
Dr. Okafor: [[Q28]] Transparent APR disclosure belongs right inside Recommendation 2. Are your interview transcripts fully anonymized?
Ben: Names and village coordinates are stripped into encrypted lookup tables held solely on the department’s offline air-gapped drive.
Dr. Okafor: [[Q29]] Excellent safeguard. One quick polish before submission: check Table 4 units—half the rows list thousands of shillings and two rows accidentally switched to US dollars.
Nadia: [[Q30]] Good spot—I'll standardize Table 4 strictly to inflation-adjusted real shillings tonight before uploading the draft.`,
        questions: [
          {
            id: 'cd_listening_p33_q21', number: 21, type: 'multiple_choice',
            questionText: 'What explained nearly half of missing households in Wave 3?',
            options: ['A. Deliberate evasion after defaulting', 'B. Seasonal migration for textile factory work', 'C. Enumerator software crashes', 'D. Sudden closure of rural clinics'],
            correctAnswer: 'B', explanation: 'Mobile timestamps showed nearly half moved seasonally for textile factory contracts.'
          },
          {
            id: 'cd_listening_p33_q22', number: 22, type: 'multiple_choice',
            questionText: 'Why did repayment drop inside joint-liability groups after harvest blight?',
            options: ['A. Local banks tripled weekly fines', 'B. Remaining peers resented paying stricken neighbours’ arrears', 'C. Crop insurance cancelled all contracts', 'D. Textile factories stopped paying wages'],
            correctAnswer: 'B', explanation: 'Surviving peers resented absorbing neighbour arrears simultaneously.'
          },
          {
            id: 'cd_listening_p33_q23', number: 23, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Harvest-linked grace windows curbed panic sales of dairy __________.',
            correctAnswer: 'goats', explanation: 'Prevented selling dairy goats below market value.'
          },
          {
            id: 'cd_listening_p33_q24', number: 24, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Officer bonuses were redirected toward two-year client __________.',
            correctAnswer: 'retention', explanation: 'Recalibrated bonuses toward two-year client retention.'
          },
          {
            id: 'cd_listening_p33_q25', number: 25, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Nadia paired inverse probability weighting with __________ trimming bounds.',
            correctAnswer: 'Lee', explanation: 'Lee trimming bounds tested worst-case attrition bias.'
          },
          {
            id: 'cd_listening_p33_q26', number: 26, type: 'multiple_choice',
            questionText: 'How does Ben characterize the strongest realistic role of micro-credit?',
            options: ['A. A standalone poverty-eradication miracle', 'B. A liquidity buffer complementing insurance and infrastructure', 'C. A replacement for state education budgets', 'D. A substitute for export manufacturing'],
            correctAnswer: 'B', explanation: 'Works best as a liquidity buffer alongside agricultural insurance and rural roads.'
          },
          {
            id: 'cd_listening_p33_q27', number: 27, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Upfront processing levies raised effective __________ by eleven points.',
            correctAnswer: 'APR', explanation: 'Inflated true effective APR nearly eleven percentage points.'
          },
          {
            id: 'cd_listening_p33_q28', number: 28, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Encrypted ID lookup tables stay on an __________ drive.',
            correctAnswer: 'air-gapped', explanation: 'Held solely on the department’s offline air-gapped drive.'
          },
          {
            id: 'cd_listening_p33_q29', number: 29, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Formatting error discovered in Table __________ currency units.',
            correctAnswer: '4', explanation: 'Table 4 mixed thousands of shillings with US dollars.'
          },
          {
            id: 'cd_listening_p33_q30', number: 30, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: All Table 4 entries will shift to inflation-adjusted __________ shillings.',
            correctAnswer: 'real', explanation: 'Standardize strictly to inflation-adjusted real shillings.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Global Thermohaline Overturning Circulation',
        audioScenario: 'A physical oceanographer explains density-driven Atlantic overturning, Stommel bistability, and observational mooring arrays.',
        audioDurationSeconds: 510,
        transcript: `[Audio Track 4 - Section 4: Physical Oceanography Lecture]
Lecturer: Popular documentaries often describe the Gulf Stream acting like a giant central-heating conveyor belt. While memorable, modern oceanography paints a much sharper picture governed by wind, eddies, and seawater density.
[[Q31]] Across the subpolar North Atlantic, warm saline subtropical surface waters surrender enormous heat into frigid winter air, growing dense enough to sink down into abyssal basins—a process driving deep convection.
[[Q32]] Crucially, saltiness matters just as sharply as temperature: excess freshwater from melting Greenland glaciers or heavy Arctic river runoff caps lighter water atop the surface, inhibiting vertical overturning.
[[Q33]] Back in 1961, oceanographer Henry Stommel demonstrated mathematically that salinity feedbacks generate bistability—meaning two stable circulation states, "vigorous on" and "sluggish off," can exist under identical atmospheric temperatures.
[[Q34]] Approaching the threshold between those states produces a tipping point where slight additional freshwater input triggers abrupt, nonlinear collapse rather than gentle linear slowing.
[[Q35]] Measuring real-time Atlantic overturning requires immense logistics. Since 2004, the trans-basin RAPID mooring array stretches steel cables across twenty-six degrees north—combining Bahamas Florida-current voltage records with deep-density tallies stretching toward Morocco.
[[Q36]] Yet disentangling multi-decadal natural swings—such as the Atlantic Multidecadal Oscillation—from anthropogenic greenhouse slowing remains stubbornly tricky across scarcely two decades of direct continuous mooring logs.
[[Q37]] Paleo-climate archives help widen that window using indirect proxies: subtle grain-size sorting of deep muds reflects bottom-current speed, dubbed sortable silt mean size.
[[Q38]] Should overturning weaken markedly later this century, northern Europe wouldn't necessarily freeze into an instant Ice Age while greenhouse gases keep warming globally; rather, regional heat gains would lag sharply behind global averages while coastal sea levels surge along the US east coast.
[[Q39]] Why eastern US sea-level rise? Because strong geostrophic flow normally tilts water higher seaward away from the coast; slowing the current lets pooled water slosh back shoreward.
[[Q40]] Simultaneously, tropical rainfall belts migrate southward, threatening agricultural reliability across the West African monsoon corridor and Amazon southern fringe.`,
        questions: [
          { id: 'cd_listening_p33_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Surface water cooling sharply drives sinking termed deep __________.', correctAnswer: 'convection', explanation: 'Cooling makes dense saline water sink, driving deep convection.' },
          { id: 'cd_listening_p33_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Excess glacial __________ caps lighter water atop dense subpolar layers.', correctAnswer: 'freshwater', explanation: 'Freshwater from Greenland glaciers or rivers inhibits overturning.' },
          { id: 'cd_listening_p33_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Henry Stommel showed salinity feedbacks create dynamical __________.', correctAnswer: 'bistability', explanation: 'Two stable states ("on" and "off") under identical temperatures.' },
          { id: 'cd_listening_p33_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Crossing the threshold triggers an abrupt __________ collapse.', correctAnswer: 'nonlinear', explanation: 'Abrupt nonlinear collapse rather than gentle slowing.' },
          { id: 'cd_listening_p33_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: The RAPID mooring line spans twenty-six degrees __________.', correctAnswer: 'north', explanation: 'Stretches across 26° north between Florida/Bahamas and Morocco.' },
          { id: 'cd_listening_p33_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Short mooring logs struggle to isolate greenhouse trends from natural __________ swings.', correctAnswer: 'multi-decadal', explanation: 'Disentangling multi-decadal natural swings remains tricky.' },
          { id: 'cd_listening_p33_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Deep sediment flow speed is tracked via sortable __________ mean size.', correctAnswer: 'silt', explanation: 'Grain-size sorting proxy dubbed sortable silt mean size.' },
          { id: 'cd_listening_p33_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Weakened overturning could raise coastal __________ along the eastern US.', correctAnswer: 'sea levels', explanation: 'Coastal sea levels surge along the US east coast.' },
          { id: 'cd_listening_p33_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Normally, strong __________ flow holds ocean height tilted seaward.', correctAnswer: 'geostrophic', explanation: 'Geostrophic flow tilts water higher seaward away from coast.' },
          { id: 'cd_listening_p33_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which rainfall system faces disruption from southward rain-belt shifts?', correctAnswer: 'West African monsoon', explanation: 'Threatening reliability across the West African monsoon corridor.' }
        ]
      }
    ]
  }),

  // =========================================================================
  // PRACTICE 34 (ULTRA-HARD / BAND 8-9): cd_listening_p34
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p34',
    testNumber: 34,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 34: Microfilm Archive & Avian Vocal Learning Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: municipal microfilm booking, seed-vault quarantine briefing, carbon-leakage economics tutorial, and avian vocal learning lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Municipal Microfilm Archive Appointment',
        audioScenario: 'A legal historian books high-resolution microfilm viewing reels covering nineteenth-century harbour zoning statutes.',
        audioDurationSeconds: 450,
        transcript: `[Audio Track 1 - Section 1: Municipal Archive Desk]
Clerk: Civic Records Microfilm Room, Martin speaking.
Historian: Hello Martin. I'd like to reserve three morning reels of the 1891 Harbour Commissioner minutes.
Clerk: [[Q1]] Certainly. Could I take your full family name?
Historian: Devereux—D-E-V-E-R-E-U-X. Wait, don't confuse it with our department head, Dearing.
Clerk: [[Q2]] Devereux noted. Which reading station do you need—plain lens viewer or USB-export digital reader?
Historian: Definitely the digital export reader; I need sharp PDF clippings of harbour tariff tables.
Clerk: [[Q3]] Only stations six and seven export natively to flash drives, and please bring a blank FAT32 stick—we cannot mount encrypted drives on air-gapped booths.
Historian: Good catch; I'll format a clean stick tonight. Which date suits best?
Clerk: [[Q4]] Monday closes for electrical testing and Wednesday is booked by genealogy classes. Could you manage Thursday morning at nine-fifteen?
Historian: Nine-fifteen works cleanly. What reel reference covers the September dockland leases?
Clerk: [[Q5]] People often pull reel HC-201, which stops in July. You actually want reel HC-204—it covers August through December.
Historian: HC-204—excellent. Is there a charge for saving digital frame exports?
Clerk: [[Q6]] First twenty frames are complimentary; additional frames cost forty pence each—no, sorry, municipal fees rose in April to fifty pence per export.
Historian: Still very reasonable. Where should I obtain a temporary photo badge?
Clerk: [[Q7]] Not at the basement print shop—head straight to the mezzanine security desk facing the fountain.
Historian: Will I need two proofs of address?
Clerk: [[Q8]] Just one photo passport or driving licence plus your current university staff card.
Historian: Great. Can I bring bottled coffee into the booth?
Clerk: [[Q9]] Zero liquids inside microfilm bays—plastic trays stand beside the reading-room threshold where cups stay safely parked.
Historian: Fair enough. Will an archivist help calibrate contrast on the older faded maritime maps?
Clerk: Of course—our duty technician checks lamp focus during your first ten minutes, and printed reference guides sit beneath every viewing keyboard showing step-by-step TIFF export settings.
Historian: Thank you, Martin—that saves a great deal of guesswork.
Clerk: [[Q10]] Let me confirm your booking code: ignore MR-115; your live reservation is MR-829. Bring your identification badge ten minutes early so security completes check-in before your viewing session begins.`,
        questions: [
          { id: 'cd_listening_p34_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Historian surname: __________.', correctAnswer: 'Devereux', explanation: 'Spelled D-E-V-E-R-E-U-X (not Dearing).' },
          { id: 'cd_listening_p34_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Requested machine: digital __________ reader.', correctAnswer: 'export', explanation: 'Digital export reader for sharp PDF clippings.' },
          { id: 'cd_listening_p34_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Required USB filesystem format: __________.', correctAnswer: 'FAT32', explanation: 'Blank FAT32 stick; encrypted drives cannot mount.' },
          { id: 'cd_listening_p34_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Confirmed appointment day: __________ morning.', correctAnswer: 'Thursday', explanation: 'Thursday at nine-fifteen (Monday closed, Wednesday full).' },
          { id: 'cd_listening_p34_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Reel containing September leases: __________.', correctAnswer: 'HC-204', explanation: 'HC-201 ends in July; HC-204 spans Aug–Dec.' },
          { id: 'cd_listening_p34_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Current fee per extra frame: __________ pence.', correctAnswer: 'fifty', explanation: 'Updated in April from 40p to 50p per export.' },
          { id: 'cd_listening_p34_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Photo badge desk location: __________ security desk.', correctAnswer: 'mezzanine', explanation: 'Mezzanine security desk facing the fountain.' },
          { id: 'cd_listening_p34_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Required companion ID: university __________ card.', correctAnswer: 'staff', explanation: 'Passport/licence plus current university staff card.' },
          { id: 'cd_listening_p34_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Drinks wait outside on __________ trays.', correctAnswer: 'plastic', explanation: 'Plastic trays stand beside the threshold.' },
          { id: 'cd_listening_p34_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Confirmed booking code: __________.', correctAnswer: 'MR-829', explanation: 'Ignore MR-115; live booking code is MR-829.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Botanical Seed-Vault Quarantine Briefing',
        audioScenario: 'A seed-bank manager explains viability testing, drying rooms, and customs quarantine to new agricultural fellows.',
        audioDurationSeconds: 465,
        transcript: `[Audio Track 2 - Section 2: Regional Seed Vault Induction]
Manager: Welcome to the Highland Crop Seed Vault. Every accession entering this building goes through a strict four-week quarantine before seeing our deep-freeze shelves.
[[Q11]] First misconception to clear up: people assume freezing wet freshly picked wheat seeds preserves them longest. In reality, residual moisture bursts cellular membranes into mush upon freezing—so we desiccate every batch inside fifteen-per-cent relative humidity drying rooms first.
[[Q12]] Once seed moisture slides near five per cent, technicians seal lots inside tri-laminate aluminium foil pouches flushed briefly with dry air before dropping them into minus twenty degrees Celsius cold storage.
[[Q13]] Notice that not every species tolerates drying or freezing! Tropical "recalcitrant" crops like mango, avocado, and cacao die outright once dehydrated—forcing us to preserve those as living orchard trees or cryopreserved shoot tips inside liquid nitrogen.
[[Q14]] Before any imported pouch leaves Quarantine Bay One, pathology teams inspect seed coats using X-ray cabinets to detect hidden weevil larvae chewing silently inside intact husks.
[[Q15]] Every five to ten years, staff pull a tiny sub-sample to run germination trials on damp agar plates. Whenever viability dips below eighty-five per cent, field teams sow fresh plots outside to regenerate vigorous new stock.
[[Q16]] Why duplicate boxes inside Norway’s Arctic mountain vault as well as here? Redundancy hedges against localized power blackouts, floods, or political instability—no single site ever bears sole planetary responsibility.
[[Q17]] On clothing rules, slip on static-free blue lab coats before touching barcode scales; fine electrostatic fuzz clings dry millet seeds tightly to wool jumpers, causing accidental cross-lot contamination.
[[Q18]] Check airlock indicators outside Cold Chamber B: never hold steel doors propped open beyond twenty seconds—warm hallway air frosts evaporator coils immediately and forces expensive defrost shutdowns.
[[Q19]] Emergency panic horns emit a continuous oscillating tone if oxygen sensors dip near nitrogen tanks; exit calmly via the green illuminated stairwell—never wait for the cargo lift.
[[Q20]] Please log your morning moisture-meter serial number inside the ledger binder mounted right beside the autoclave trolley before starting benchwork.`,
        questions: [
          {
            id: 'cd_listening_p34_q11', number: 11, type: 'multiple_choice',
            questionText: 'Why must wheat seeds be dried before entering minus-twenty storage?',
            options: ['A. Moist seeds sprout inside sealed darkness', 'B. Residual water bursts cell membranes when frozen', 'C. Dry seeds attract fewer barcode errors', 'D. Dampness stops foil seals melting'],
            correctAnswer: 'B', explanation: 'Residual moisture bursts cellular membranes upon freezing.'
          },
          {
            id: 'cd_listening_p34_q12', number: 12, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Dried seeds are sealed inside tri-laminate __________ pouches.',
            correctAnswer: 'aluminium foil', explanation: 'Sealed inside tri-laminate aluminium foil pouches.'
          },
          {
            id: 'cd_listening_p34_q13', number: 13, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Freeze-intolerant tropical species such as mango are called __________ crops.',
            correctAnswer: 'recalcitrant', explanation: 'Tropical recalcitrant crops die if dehydrated.'
          },
          {
            id: 'cd_listening_p34_q14', number: 14, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: X-ray cabinets locate hidden __________ larvae inside husks.',
            correctAnswer: 'weevil', explanation: 'Detects hidden weevil larvae chewing silently.'
          },
          {
            id: 'cd_listening_p34_q15', number: 15, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Regeneration begins whenever germination viability falls below __________ per cent.',
            correctAnswer: 'eighty-five', explanation: 'Below 85% triggers fresh regeneration field plots.'
          },
          {
            id: 'cd_listening_p34_q16', number: 16, type: 'multiple_choice',
            questionText: 'Why are duplicate seed boxes stored inside an Arctic mountain vault?',
            options: ['A. Norway requires import tariffs in seeds', 'B. Backup safeguards protect stock against local blackouts or disasters', 'C. Arctic air accelerates germination testing', 'D. Highland vaults cannot store foil pouches'],
            correctAnswer: 'B', explanation: 'Redundancy hedges against localized blackouts, floods, or instability.'
          },
          {
            id: 'cd_listening_p34_q17', number: 17, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Wool jumpers cause cross-lot mixing via __________ cling.',
            correctAnswer: 'electrostatic', explanation: 'Electrostatic fuzz clings dry millet seeds to wool.'
          },
          {
            id: 'cd_listening_p34_q18', number: 18, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Propping Cold Chamber B open beyond twenty seconds frosts __________ coils.',
            correctAnswer: 'evaporator', explanation: 'Warm air frosts evaporator coils immediately.'
          },
          {
            id: 'cd_listening_p34_q19', number: 19, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: During oxygen alarms, exit via the green illuminated __________.',
            correctAnswer: 'stairwell', explanation: 'Exit via green illuminated stairwell, never the cargo lift.'
          },
          {
            id: 'cd_listening_p34_q20', number: 20, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Morning meter serial logs sit beside the __________ trolley.',
            correctAnswer: 'autoclave', explanation: 'Binder mounted beside the autoclave trolley.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Economics Tutorial on Carbon Border Adjustments',
        audioScenario: 'Postgraduate students (Tariq and Clare) discuss industrial carbon leakage and WTO compliance with Prof. Lindholm.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Trade & Climate Economics Tutorial]
Prof. Lindholm: Tariq, Clare—your seminar paper asks whether carbon border adjustments actually curb global emissions or merely erect disguised tariffs. Walk me through steel first.
Tariq: [[Q21]] Standard blast-furnace steel produces nearly two tonnes of CO₂ per tonne of metal. If Europe prices domestic carbon steeply without adjusting imports, local mills shut down while production shifts to unpriced coal-fired kilns overseas—classic carbon leakage.
Clare: [[Q22]] In principle, taxing embedded import emissions equalizes competition. Trouble is calculating exact factory intensity when exporters lack audited emissions registries!
Prof. Lindholm: [[Q23]] How does the EU draft handle missing supplier data?
Tariq: It assigns punitive default values drawn from the worst-performing domestic percentile—giving clean foreign producers using electric-arc furnaces strong financial incentive to open their verified books instead.
Prof. Lindholm: [[Q24]] Wait—did you examine indirect electricity emissions?
Clare: We did. Aluminium smelting consumes colossal grid electricity, so omitting Scope 2 indirect emissions misses half the footprint—yet verifying exact coal-versus-hydro electrons routed through interconnected national grids invites fierce accounting disputes.
Prof. Lindholm: [[Q25]] What about World Trade Organization legal challenges?
Tariq: Legal scholars hinge survival on ending free domestic emission allowances simultaneously. Keeping free allowances for domestic plants while charging border levies on importers clearly violates non-discrimination rules under GATT Article III.
Prof. Lindholm: [[Q26]] Sharp legal point. How are developing economies reacting?
Clare: Many blast border tariffs as shifting climate adjustment costs onto poorer exporters lacking cheap green hydrogen finance. Recycling border revenues straight back into clean steel technology transfers overseas would soften diplomatic backlash considerably.
Prof. Lindholm: [[Q27]] Interesting idea—any political hurdle?
Tariq: Plenty! Domestic treasuries hate earmarking tariff receipts for foreign factories when local voters demand energy-bill rebates at home.
Prof. Lindholm: [[Q28]] True enough. Which empirical sector surprised you most inside your trade matrix?
Clare: Cement! Because bulk clinker is cheap per tonne and heavy to haul by sea, shipping costs shield regional quarries from distant leakage far better than high-value aluminium billets.
Prof. Lindholm: [[Q29]] Nice insight. Where does your conclusion still sound overly sweeping?
Tariq: We assumed all foreign producers respond instantly to carbon signals; realistically, capital lock-in keeps forty-year blast furnaces running until major relining cycles hit.
Prof. Lindholm: [[Q30]] Incorporate that relining cycle delay and circulate slides before Tuesday’s colloquium.`,
        questions: [
          {
            id: 'cd_listening_p34_q21', number: 21, type: 'multiple_choice',
            questionText: 'What causes "carbon leakage" in steel manufacturing?',
            options: ['A. Pipeline leaks inside hydrogen plants', 'B. Production shifting from carbon-priced zones to unpriced kilns abroad', 'C. Banning steel recycling across Europe', 'D. Lower domestic demand for railway bridges'],
            correctAnswer: 'B', explanation: 'Local mills close while output shifts to unpriced overseas coal-fired kilns.'
          },
          {
            id: 'cd_listening_p34_q22', number: 22, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Missing supplier data complicates taxing __________ import emissions.',
            correctAnswer: 'embedded', explanation: 'Calculating exact embedded import emissions without audited registries.'
          },
          {
            id: 'cd_listening_p34_q23', number: 23, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Clean exporters using __________ furnaces gain incentives to verify books.',
            correctAnswer: 'electric-arc', explanation: 'Electric-arc furnace producers beat punitive worst-percentile defaults.'
          },
          {
            id: 'cd_listening_p34_q24', number: 24, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Omitting Scope 2 omits indirect __________ emissions in aluminium.',
            correctAnswer: 'electricity', explanation: 'Aluminium smelting relies heavily on grid electricity emissions.'
          },
          {
            id: 'cd_listening_p34_q25', number: 25, type: 'multiple_choice',
            questionText: 'What threatens WTO legality of border carbon levies?',
            options: ['A. Removing all import tariffs completely', 'B. Granting free allowances domestically while taxing foreign imports', 'C. Pricing hydrogen above coal', 'D. Publishing verified supplier data'],
            correctAnswer: 'B', explanation: 'Keeping free domestic allowances while levying imports violates GATT non-discrimination rules.'
          },
          {
            id: 'cd_listening_p34_q26', number: 26, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Returning border revenue into clean technology __________ may ease diplomatic tension.',
            correctAnswer: 'transfers', explanation: 'Clean steel technology transfers overseas soften backlash.'
          },
          {
            id: 'cd_listening_p34_q27', number: 27, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Local voters often prefer using revenue for energy-bill __________.',
            correctAnswer: 'rebates', explanation: 'Treasuries face pressure for domestic energy-bill rebates.'
          },
          {
            id: 'cd_listening_p34_q28', number: 28, type: 'multiple_choice',
            questionText: 'Why did cement experience less trade leakage than aluminium?',
            options: ['A. Cement emits zero carbon during manufacture', 'B. Low value-to-weight makes long-distance shipping uneconomic', 'C. WTO bans cement imports completely', 'D. All kilns already use green hydrogen'],
            correctAnswer: 'B', explanation: 'Bulk clinker is heavy and cheap per tonne, so shipping costs shield local quarries.'
          },
          {
            id: 'cd_listening_p34_q29', number: 29, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Forty-year furnaces stay locked until major __________ cycles occur.',
            correctAnswer: 'relining', explanation: 'Capital lock-in persists until furnace relining cycles hit.'
          },
          {
            id: 'cd_listening_p34_q30', number: 30, type: 'fill_blank',
            questionText: 'Write NO MORE THAN TWO WORDS: Slides circulate before __________’s colloquium.',
            correctAnswer: 'Tuesday', explanation: 'Circulate slides before Tuesday’s colloquium.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Avian Vocal Learning & Basal Ganglia Circuits',
        audioScenario: 'A neuroethology lecturer explores why songbirds mirror human speech acquisition via homologous cortico-striatal loops.',
        audioDurationSeconds: 505,
        transcript: `[Audio Track 4 - Section 4: Neuroethology Lecture]
Lecturer: Among non-human animals, vocal imitation—learning complex sequences from tutors rather than hatching with rigid innate calls—evolved independently in remarkably few clades: cetaceans, bats, elephants, hummingbirds, parrots, and songbirds.
[[Q31]] Juvenile zebra finches provide neurobiology’s premier model because males imitate an adult tutor’s melody inside two distinct developmental phases: a sensory listening window followed by sensorimotor babbling practice.
[[Q32]] If young finches grow up isolated acoustically without hearing a tutor, they still sing—yet produce simplified, erratic "isolate songs" missing intricate syllable syntax.
[[Q33]] Brain anatomy reveals two cooperating song-control routes strikingly parallel to human language loops. First, the posterior motor pathway generates crisp muscular commands driving the vocal organ called the syrinx.
[[Q34]] Second, the anterior forebrain pathway loops through basal ganglia structures—including a nucleus named Area X—injecting deliberate trial-and-error acoustic variability during juvenile practice.
[[Q35]] Remarkably, temporarily silencing Area X doesn't mute young birds; instead, it removes vocal experimentation abruptly, locking juvenile notes into rigid premature repetition.
[[Q36]] Reinforcement signals driving improvement arrive via midbrain dopamine bursts: whenever an accidental syllable matches the memorized tutor template slightly closer, dopamine rewards that neural trajectory.
[[Q37]] Molecular biologists discovered a striking genetic convergence bridging avian song and human speech: the transcription factor FOXP2 spikes dynamically inside Area X precisely during rapid vocal learning.
[[Q38]] Humans carrying a mutated FOXP2 allele experience severe verbal dyspraxia—difficulty orchestrating rapid sequential lip and tongue movements—just as silencing avian FOXP2 garbles finch song precision.
[[Q39]] Yet vocal learning differs sharply across avian species: zebra finches are "closed-ended" learners freezing one song permanently at adulthood, whereas canaries and starlings remain "open-ended," reorganizing fresh repertoires seasonally.
[[Q40]] Ultimately, convergent evolution proves nature repeatedly repurposed ancient motor-sequence basal ganglia circuits whenever complex social vocalization conferred mating or territorial advantages.`,
        questions: [
          { id: 'cd_listening_p34_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Young finches progress from sensory listening to __________ babbling.', correctAnswer: 'sensorimotor', explanation: 'Sensory window followed by sensorimotor babbling practice.' },
          { id: 'cd_listening_p34_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Birds raised without tutors produce erratic __________ songs.', correctAnswer: 'isolate', explanation: 'Simplified, erratic isolate songs lacking syntax.' },
          { id: 'cd_listening_p34_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Motor commands activate the avian vocal organ known as the __________.', correctAnswer: 'syrinx', explanation: 'Commands drive the syrinx.' },
          { id: 'cd_listening_p34_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Basal ganglia nucleus __________ injects trial-and-error variability.', correctAnswer: 'Area X', explanation: 'Nucleus named Area X injects deliberate variability.' },
          { id: 'cd_listening_p34_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Silencing Area X locks practice into rigid premature __________.', correctAnswer: 'repetition', explanation: 'Removes experimentation, causing rigid premature repetition.' },
          { id: 'cd_listening_p34_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Midbrain __________ bursts reward syllables matching tutor memory.', correctAnswer: 'dopamine', explanation: 'Dopamine bursts reinforce matching neural trajectories.' },
          { id: 'cd_listening_p34_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Convergence links human speech and song via transcription factor __________.', correctAnswer: 'FOXP2', explanation: 'FOXP2 spikes inside Area X during vocal learning.' },
          { id: 'cd_listening_p34_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Mutated human FOXP2 causes severe verbal __________.', correctAnswer: 'dyspraxia', explanation: 'Impaired rapid sequential lip/tongue control.' },
          { id: 'cd_listening_p34_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Unlike zebra finches, canaries remain __________ learners into adulthood.', correctAnswer: 'open-ended', explanation: 'Canaries and starlings reorganize fresh repertoires seasonally.' },
          { id: 'cd_listening_p34_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which deep brain circuits were repeatedly repurposed for vocal sequences?', correctAnswer: 'basal ganglia circuits', explanation: 'Ancient motor-sequence basal ganglia circuits.' }
        ]
      }
    ]
  })
];
