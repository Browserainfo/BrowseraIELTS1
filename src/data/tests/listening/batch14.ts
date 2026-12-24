/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildListeningTest } from './helpers';

export const LISTENING_BATCH_14: TestItem[] = [
  // =========================================================================
  // PRACTICE 37 (ULTRA-HARD / BAND 8-9): cd_listening_p37
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p37',
    testNumber: 37,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 37: Foundry Archive Access & Optogenetics Lecture',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: industrial foundry study access, flood-defence pumping station tour, eyewitness confidence seminar, and optogenetics lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Industrial Heritage Foundry Study Pass',
        audioScenario: 'An architectural historian arranges laser-scanning access inside a preserved nineteenth-century ironworks foundry.',
        audioDurationSeconds: 450,
        transcript: `[Audio Track 1 - Section 1: Heritage Foundry Office]
Curator: Ironbridge Foundry Heritage Office, Kenneth speaking.
Historian: Hello Kenneth. I'd like permission to tripod-scan the brick cupola furnace hall next Wednesday morning.
Curator: [[Q1]] Certainly. May I note your surname first?
Historian: Kirkpatrick—K-I-R-K-P-A-T-R-I-C-K. Don't confuse it with Kilpatrick on last year’s form.
Curator: [[Q2]] Kirkpatrick recorded. Are you bringing an acoustic drone or ground-mounted LiDAR tripod?
Historian: Ground LiDAR tripod only; no aerial flights inside fragile roof trusses.
Curator: Good—drones are barred anyway. [[Q3]] Wednesday morning sees school visits until eleven, so scanning opens cleanly from eleven-thirty until two-fifteen—not ten o'clock.
Historian: Eleven-thirty works nicely. Which entry gate accepts heavy rolling tripod cases?
Curator: [[Q4]] Skip the cobbled tourist turnstile; roll through the flat loading arch off Furnace Row beside the canal towpath.
Historian: Furnace Row arch—noted. Do I need steel-toe safety boots?
Curator: [[Q5]] Mandatory throughout the casting floor, plus a hi-vis vest in amber or yellow—avoid green, since maintenance staff wear green vests exclusively.
Historian: I'll pack amber. Is there an electrical outlet near the furnace pit?
Curator: [[Q6]] Only ungrounded Victorian 110-volt museum sockets sit inside the pit; bring battery packs instead, or recharge spare cells at the tea-room wall strip.
Historian: Battery packs it is. Does commercial publication of point-cloud meshes incur a licensing fee?
Curator: [[Q7]] Educational open-access models pay zero royalties; commercial architectural films incur four hundred eighty pounds—actually lowered last quarter to four hundred twenty pounds.
Historian: Ours is purely open-access academic. Who holds the signed site-indemnity clearance?
Curator: [[Q8]] Our compliance officer, Tessa Bramwell—email PDF liability cover directly ahead of arrival.
Historian: Where is free staff-equivalent parking available?
Curator: [[Q9]] Behind the old coke shed past the weighbridge—ignore the paid gravel lot beside the café.
Historian: That sounds straightforward. Should I check in with reception before unloading the tripod cases?
Curator: Yes, stop briefly at the heritage desk so our duty steward signs off your visitor lanyard and opens the bollards along the canal lane. Please remember scanning stops promptly at two-fifteen when afternoon school groups arrive for the steam-boiler demonstration.
Curator: [[Q10]] Your cleared entry permit code is IF-463 (ignore draft IF-118).`,
        questions: [
          { id: 'cd_listening_p37_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Foundry pass applicant surname: __________.', correctAnswer: 'Kirkpatrick', explanation: 'Spelled K-I-R-K-P-A-T-R-I-C-K (not Kilpatrick).' },
          { id: 'cd_listening_p37_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Permitted scanning rig: ground-mounted __________ tripod.', correctAnswer: 'LiDAR', explanation: 'No drones; ground LiDAR tripod permitted.' },
          { id: 'cd_listening_p37_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Earliest Wednesday scanning time: __________.', correctAnswer: 'eleven-thirty', explanation: 'School visits run until 11; scanning starts 11:30.' },
          { id: 'cd_listening_p37_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Flat loading arch road name: __________ Row.', correctAnswer: 'Furnace', explanation: 'Loading arch off Furnace Row beside towpath.' },
          { id: 'cd_listening_p37_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Wear amber or yellow vest (never __________).', correctAnswer: 'green', explanation: 'Green vests are reserved exclusively for maintenance staff.' },
          { id: 'cd_listening_p37_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Recharge spare scanner cells in the __________.', correctAnswer: 'tea-room', explanation: 'Use battery packs or recharge in tea-room wall strip.' },
          { id: 'cd_listening_p37_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Revised commercial mesh licensing fee: four hundred __________ pounds.', correctAnswer: 'twenty', explanation: 'Reduced from £480 to £420 last quarter.' },
          { id: 'cd_listening_p37_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Compliance officer surname: __________.', correctAnswer: 'Bramwell', explanation: 'Compliance officer Tessa Bramwell.' },
          { id: 'cd_listening_p37_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Free parking sits behind the old coke __________.', correctAnswer: 'shed', explanation: 'Behind the coke shed past the weighbridge.' },
          { id: 'cd_listening_p37_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Active foundry entry code: __________.', correctAnswer: 'IF-463', explanation: 'Ignore draft IF-118; active code is IF-463.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Fenland Flood-Defence Pumping Station Tour',
        audioScenario: 'A civil hydraulics engineer guides town planners around a modern Archimedes-screw flood pumping station draining low-lying peat farmland.',
        audioDurationSeconds: 470,
        transcript: `[Audio Track 2 - Section 2: Fenland Pumping Station]
Engineer: Welcome to Marshgate Pumping Station. Almost everything around us sits nearly two metres below mean high sea level—so pumps run continuously through wet winters.
[[Q11]] Older stations relied on spinning high-speed centrifugal blades that pulverized descending silver eels migrating seaward. We installed three giant tilted Archimedes screws instead—moving water smoothly inside wide open troughs so fish survive passage unharmed.
[[Q12]] Upstream of the intake grille, automated rake tines clear thick autumn reed mats onto elevated conveyor belts before matted weeds choke hydraulic suction.
[[Q13]] Notice the deep concrete forebay walls lined with angled acoustic baffles—reducing booming cavitation rumble so cottages scarcely ninety metres away stay quiet overnight.
[[Q14]] Energy costs drive huge operating pressure. Whenever electricity prices spike during early-evening dinner peaks, automated controls let ditch levels creep safely fifteen centimetres higher—waiting until cheap midnight off-peak wind tariffs kick in.
[[Q15]] Still, during red-alert storm surges, cost yields completely to flood margin: backup dual-fuel generators switch automatically online within ninety seconds if overhead grid pylons snap in gales.
[[Q16]] Visitors often ask why soil here keeps sinking slowly every decade. Because drained fen peat dries out and oxidizes slowly under oxygen exposure—lowering farmland elevation further below neighbouring tidal rivers.
[[Q17]] Our telemetry dashboard cross-links ultrasonic ditch probes with live radar rain cells approaching thirty kilometres west, giving operators two extra hours to pre-draw holding reservoirs cleanly.
[[Q18]] Walk carefully over the perforated steel walkway; morning mist leaves mossy frost along outer edge gratings even above freezing.
[[Q19]] Keep hard hats clipped tightly beneath chins while descending into the dry sump vault—low concrete soffits cross head-height unexpectedly beside Valve Three.
[[Q20]] Before departing, note any maintenance snag cards inside the blue clipboard rack just beside the telemetry window. Once every visitor exits the gallery, we will reconvene outdoors near the fish-pass lookout terrace where senior engineers can answer questions about winter drainage budgets, telemetry maintenance schedules, and upcoming embankment reinforcement projects.`,
        questions: [
          {
            id: 'cd_listening_p37_q11', number: 11, type: 'multiple_choice',
            questionText: 'Why did engineers install Archimedes screws instead of high-speed centrifugal pumps?',
            options: ['A. Screws run without electricity', 'B. Wide open troughs allow migrating eels to pass safely', 'C. Centrifugal blades cannot lift winter rain', 'D. Screws weigh far less than steel pipes'],
            correctAnswer: 'B', explanation: 'High-speed blades pulverized eels; open Archimedes troughs let fish survive.'
          },
          { id: 'cd_listening_p37_q12', number: 12, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Automated rakes clear tangled __________ mats from grilles.', correctAnswer: 'reed', explanation: 'Automated rake tines clear autumn reed mats.' },
          { id: 'cd_listening_p37_q13', number: 13, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Angled acoustic __________ mute cavitation noise near cottages.', correctAnswer: 'baffles', explanation: 'Acoustic baffles reduce booming cavitation rumble.' },
          {
            id: 'cd_listening_p37_q14', number: 14, type: 'multiple_choice',
            questionText: 'How does the station reduce routine winter electricity bills?',
            options: ['A. Shutting down permanently during storms', 'B. Holding safe extra water until cheaper off-peak night tariffs start', 'C. Pumping seawater backwards uphill', 'D. Disconnecting automated ultrasonic probes'],
            correctAnswer: 'B', explanation: 'Lets ditches rise 15 cm during peak rates, pumping at off-peak midnight tariffs.'
          },
          { id: 'cd_listening_p37_q15', number: 15, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Emergency generators activate within __________ seconds of grid failure.', correctAnswer: 'ninety', explanation: 'Switch automatically online within ninety seconds.' },
          { id: 'cd_listening_p37_q16', number: 16, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Drained fenland peat sinks as it dries and __________ slowly.', correctAnswer: 'oxidizes', explanation: 'Drained peat dries and oxidizes under oxygen exposure.' },
          { id: 'cd_listening_p37_q17', number: 17, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Telemetry pairs ditch probes with live __________ rain cells.', correctAnswer: 'radar', explanation: 'Live radar rain cells 30 km west grant 2 extra hours.' },
          { id: 'cd_listening_p37_q18', number: 18, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Edge gratings grow slippery with mossy __________ in morning mist.', correctAnswer: 'frost', explanation: 'Morning mist leaves mossy frost along gratings.' },
          { id: 'cd_listening_p37_q19', number: 19, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Low concrete __________ hang near Valve Three inside the vault.', correctAnswer: 'soffits', explanation: 'Keep hard hats strapped due to low soffits.' },
          { id: 'cd_listening_p37_q20', number: 20, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Blue snag-card clipboard rack stands beside the __________ window.', correctAnswer: 'telemetry', explanation: 'Beside the telemetry window.' }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Psychology Seminar on Eyewitness Confidence Inflation',
        audioScenario: 'Cognitive psychology students (Elena and Malik) review mock-lineup distortion data with Prof. Gallagher.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Forensic Psychology Seminar]
Prof. Gallagher: Elena, Malik—walk us through why juror persuasion diverged so sharply between immediate and courtroom witness statements in your experiment.
Elena: [[Q21]] Our crucial takeaway confirms malleability: confidence predicted accuracy fairly strongly at the very first blind lineup—yet decayed rapidly afterward whenever officers delivered tiny confirming feedback like "Good, you spotted our suspect."
Malik: [[Q22]] Just hearing that casual remark inflated witness certainty retrospectively—making people swear they had "always seen the jawline crystal clearly" despite hesitating twenty seconds during original testing!
Prof. Gallagher: [[Q23]] Did sequential lineups outperform traditional simultaneous six-packs?
Elena: Slightly lower false alarms overall, yes—presenting faces one at a time curbs relative judgment, where witnesses merely pick whoever looks *closest* to memory even when the culprit is absent.
Prof. Gallagher: [[Q24]] Hold on—what happened when you added a filler distractor wearing a bright scarf?
Malik: Classic lineup bias! Any distinctive clothing cue instantly collapsed functional lineup size from six faces down to effectively one—invalidating diagnostic value completely.
Prof. Gallagher: [[Q25]] Crucial design rule. How did double-blind administration reshape officers’ own notes?
Elena: Officers unaware which photo belonged to the suspect wrote dramatically cleaner verbatim quotes—stopping accidental leading nods or encouraging smiles during awkward pauses.
Prof. Gallagher: [[Q26]] What surprised you inside the stress-arousal manipulation?
Malik: Contrary to popular belief that terror sharpens photographic recall, witnesses exposed to the weapon-focus condition recalled fewer facial details because attention locked narrowly onto the threatening object.
Prof. Gallagher: [[Q27]] Classic tunnel-vision effect. Which statistical index quantified lineup diagnosticity cleanly?
Elena: Receiver Operating Characteristic curves—ROC analysis tracks true-positive trade-offs across confidence bins far better than single naive accuracy ratios.
Prof. Gallagher: [[Q28]] Good methodological rigour. One gap to tighten: your student sample skewed heavily under age twenty-two; add a cautionary paragraph on cross-age recognition limits for older jurors.
Malik: [[Q29]] Agreed—and we noticed our debrief script mistakenly thanked participants for "solving the mock robbery," which we'll rewrite neutrally before ethics renewal.
Prof. Gallagher: [[Q30]] Clean revision. Submit updated charts ahead of Thursday’s lab colloquium.`,
        questions: [
          {
            id: 'cd_listening_p37_q21', number: 21, type: 'multiple_choice',
            questionText: 'When did eyewitness confidence most reliably predict accuracy?',
            options: ['A. Inside courtroom cross-examination months later', 'B. During the very first blind lineup prior to feedback', 'C. Immediately after confirming police remarks', 'D. When witnesses watched classmates choose first'],
            correctAnswer: 'B', explanation: 'Confidence predicted accuracy strongly at the first blind lineup before feedback.'
          },
          { id: 'cd_listening_p37_q22', number: 22, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Confirming remarks inflated witness certainty __________.', correctAnswer: 'retrospectively', explanation: 'Casual praise inflated certainty retrospectively.' },
          {
            id: 'cd_listening_p37_q23', number: 23, type: 'multiple_choice',
            questionText: 'Why can sequential lineups lower false identifications?',
            options: ['A. Witnesses view suspect names aloud', 'B. Viewing one face at a time reduces relative comparison guessing', 'C. Officers select two culprits together', 'D. Sequential viewing doubles photo brightness'],
            correctAnswer: 'B', explanation: 'Curbs relative judgment where witnesses pick whoever looks closest.'
          },
          { id: 'cd_listening_p37_q24', number: 24, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: A distinctive bright __________ shrunk functional lineup size down to one.', correctAnswer: 'scarf', explanation: 'Distinctive scarf collapsed diagnostic value.' },
          { id: 'cd_listening_p37_q25', number: 25, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Unaware officers inside __________ lineups avoided leading nods.', correctAnswer: 'double-blind', explanation: 'Double-blind administration yielded cleaner verbatim quotes.' },
          { id: 'cd_listening_p37_q26', number: 26, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Narrow attention under threat illustrates the __________-focus effect.', correctAnswer: 'weapon', explanation: 'Weapon-focus narrowed attention away from facial details.' },
          { id: 'cd_listening_p37_q27', number: 27, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Elena graphed true-positive trade-offs using __________ curves.', correctAnswer: 'ROC', explanation: 'Receiver Operating Characteristic (ROC) curves.' },
          { id: 'cd_listening_p37_q28', number: 28, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Sample limits require noting __________-age recognition boundaries.', correctAnswer: 'cross', explanation: 'Cross-age recognition caution added for older jurors.' },
          { id: 'cd_listening_p37_q29', number: 29, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Neutral rewrite required for the post-test __________ script.', correctAnswer: 'debrief', explanation: 'Rewrite debrief script before ethics renewal.' },
          { id: 'cd_listening_p37_q30', number: 30, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Updated charts deadline: __________’s colloquium.', correctAnswer: 'Thursday', explanation: 'Submit updated charts ahead of Thursday’s colloquium.' }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Optogenetics in Neural Circuit Mapping',
        audioScenario: 'A systems neuroscientist lectures on light-gated microbial opsins enabling millisecond control over identified neuron types.',
        audioDurationSeconds: 505,
        transcript: `[Audio Track 4 - Section 4: Systems Neuroscience Lecture]
Lecturer: For over a century, stimulating brain circuits meant poking tissue with blunt metal electrodes—zapping every nearby axon indiscriminately regardless of cell type. Optogenetics shattered that blunt ceiling.
[[Q31]] The breakthrough borrowed light-sensitive ion channels called channelrhodopsins originally evolved inside single-celled green algae to steer swimming cells toward sunlight.
[[Q32]] Molecular biologists packaged opsin genes inside harmless engineered viral vectors driven by cell-specific promoters—making solely targeted dopamine or GABA interneurons sprout light-gated switches across outer membranes.
[[Q33]] Shining brief pulses of blue laser light down hair-thin implanted optic fibres pops those channels open instantly, flooding positively charged sodium ions inside to trigger crisp action potentials at millisecond precision.
[[Q34]] Crucially, inhibitory control works equally cleanly: chloride-pumping halorhodopsins react to amber yellow light, silencing hyperactive neurons rapidly to test whether a circuit is *necessary*—not merely sufficient—for behaviour.
[[Q35]] Earlier behavioural pharmacology drugs lingered fuzzily inside synapses for hours, muddling rapid decision timing; optogenetics flips neurons on and off cleanly inside single vocal syllables or step cycles.
[[Q36]] Yet technical caveats restrain naive over-interpretation. Overdriving neurons synchronously with bright laser trains pushes artificial hypersynchronous firing rarely observed naturally inside noisy biological brains.
[[Q37]] Thermal artefacts pose a second trap: sustained continuous light warms surrounding cortex slightly, subtly opening heat-sensitive endogenous ion channels even inside control animals carrying zero opsin genes!
[[Q38]] Consequently, rigorous laboratories always inject matched "opsins-free" fluorescent controls undergoing identical laser wattages and pulse patterns.
[[Q39]] Translating optogenetics from rodent mazes into human neurology confronts steep hurdles—primarily safe long-term viral gene expression and delivering light cleanly beneath thick opaque skull bone.
[[Q40]] Even so, pioneer retina trials restoring partial light perception inside degenerated human photoreceptors showcase how algal proteins quietly opened therapeutic frontiers unimaginable twenty years ago.`,
        questions: [
          { id: 'cd_listening_p37_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Channelrhodopsins originated naturally inside single-celled green __________.', correctAnswer: 'algae', explanation: 'Originally evolved inside single-celled green algae.' },
          { id: 'cd_listening_p37_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Targeted opsin delivery relies on harmless engineered viral __________.', correctAnswer: 'vectors', explanation: 'Packaged inside engineered viral vectors.' },
          { id: 'cd_listening_p37_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Blue laser pulses admit positively charged __________ ions.', correctAnswer: 'sodium', explanation: 'Sodium ions trigger crisp action potentials.' },
          { id: 'cd_listening_p37_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Silencing neurons with amber light uses chloride-pumping __________.', correctAnswer: 'halorhodopsins', explanation: 'Halorhodopsins react to amber yellow light.' },
          { id: 'cd_listening_p37_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Earlier drugs lingered inside __________ for hours, blurring timing.', correctAnswer: 'synapses', explanation: 'Pharmacology drugs lingered fuzzily inside synapses for hours.' },
          { id: 'cd_listening_p37_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Overdriving lasers triggers artificial __________ firing.', correctAnswer: 'hypersynchronous', explanation: 'Rarely seen naturally in noisy biological brains.' },
          { id: 'cd_listening_p37_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Sustained light creates subtle local warming called __________ artefacts.', correctAnswer: 'thermal', explanation: 'Thermal artefacts open heat-sensitive channels.' },
          { id: 'cd_listening_p37_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Rigorous labs match laser power using __________ controls.', correctAnswer: 'fluorescent', explanation: 'Matched opsin-free fluorescent controls.' },
          { id: 'cd_listening_p37_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Human brain delivery struggles beneath thick opaque __________ bone.', correctAnswer: 'skull', explanation: 'Delivering light beneath thick opaque skull bone.' },
          { id: 'cd_listening_p37_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which human eye cells saw early optogenetic trials?', correctAnswer: 'degenerated human photoreceptors', explanation: 'Pioneer retina trials targeting degenerated human photoreceptors.' }
        ]
      }
    ]
  }),

  // =========================================================================
  // PRACTICE 38 (ULTRA-HARD / BAND 8-9): cd_listening_p38
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p38',
    testNumber: 38,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 38: Polar Depot Logistics & Phoenician Amphorae',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: polar equipment depot checkout, theatre acoustic refurbishment tour, perennial grain breeding tutorial, and Phoenician maritime amphorae lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Polar Logistics Depot Equipment Checkout',
        audioScenario: 'A glaciology field assistant checks cold-weather survival gear out from a polar research warehouse.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: Polar Logistics Depot]
Quartermaster: Antarctic Logistics Depot, Ross speaking.
Assistant: Hi Ross. I'm picking up field crates for our six-week ice-core drilling camp starting next Tuesday.
Quartermaster: [[Q1]] Great—let me pull your manifest. Your surname?
Assistant: Henderson—H-E-N-D-E-R-S-O-N. Wait, team leader is Dr. Halvorsen, though I'm signing for the cargo personally.
Quartermaster: [[Q2]] Henderson noted. Are your satellite beacons registered for iridium voice or data-only?
Assistant: Data-only initially, though headquarters upgraded both units yesterday to two-way text plus voice emergency tracking.
Quartermaster: [[Q3]] Perfect. On stove fuel, ignore older guidelines listing five drums—strict air-freight limits cap camp reserves at three sealed kerosene drums per sled.
Assistant: Three drums—checked. Do tent pole spares include fibreglass rods?
Quartermaster: [[Q4]] Never bring fibreglass below minus thirty; brittle shafts snap cleanly inside gale gusts. Every storm tent ships with anodized aluminium poles instead.
Assistant: Good warning. Where do we return damaged boot crampons for sharpening?
Quartermaster: [[Q5]] Leave worn steel spikes inside the red maintenance bin beside Loading Bay C—not the front reception cupboard.
Quartermaster: [[Q6]] Check battery ratings too: alkaline AA cells freeze dead quickly out on the plateau, so pack our issued lithium-iron primary cells exclusively.
Assistant: How many weeks prior must cargo pallets clear customs sealing?
Quartermaster: [[Q7]] Normally three weeks ahead, though lithium hazards extend customs inspection to four weeks for air manifests.
Assistant: Understood. What weight allowance applies per personal kit bag?
Quartermaster: [[Q8]] Standard expedition limit is twenty-five kilograms—not thirty—covering parka, sleeping system, and personal medical kit.
Assistant: Fine. Who signs off hazardous flare packing lists?
Quartermaster: [[Q9]] Safety Officer Gareth Owen inside the north office block.
Assistant: Great—I'll stop by his office before lunch with our serialized flare log. Could you also verify whether spare snow-shovel handles fit inside the main insulated crate?
Quartermaster: They slide neatly along the reinforced side rails once the tent bags are compressed. Remember to inspect every rubber crate gasket for grit before fastening the steel tension latches, because drifting plateau powder penetrates even tiny unsealed seams during air-drop transits and ruins delicate electronics quickly.
Assistant: Appreciate the tip, Ross. I'll double-check all gaskets before dispatch.
Quartermaster: [[Q10]] Quote depot manifest PL-739 on every crate stencil (discard PL-312).`,
        questions: [
          { id: 'cd_listening_p38_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Signing assistant surname: __________.', correctAnswer: 'Henderson', explanation: 'Spelled H-E-N-D-E-R-S-O-N (not Halvorsen).' },
          { id: 'cd_listening_p38_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Upgraded satellite beacons include two-way text plus __________.', correctAnswer: 'voice', explanation: 'Upgraded to two-way text plus voice emergency tracking.' },
          { id: 'cd_listening_p38_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Air-freight cap per sled: __________ kerosene drums.', correctAnswer: 'three', explanation: 'Capped at three sealed kerosene drums (not five).' },
          { id: 'cd_listening_p38_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Storm tents replace brittle fibreglass with anodized __________ poles.', correctAnswer: 'aluminium', explanation: 'Anodized aluminium survives below -30°C.' },
          { id: 'cd_listening_p38_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Damaged crampons go in the red bin by Loading Bay __________.', correctAnswer: 'C', explanation: 'Red bin beside Loading Bay C.' },
          { id: 'cd_listening_p38_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Cold plateau packs use __________-iron primary batteries.', correctAnswer: 'lithium', explanation: 'Alkaline freezes; issued lithium-iron cells work.' },
          { id: 'cd_listening_p38_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Lithium hazards extend customs clearance to __________ weeks.', correctAnswer: 'four', explanation: 'Extended from three to four weeks.' },
          { id: 'cd_listening_p38_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Personal kit bag weight limit: __________-five kilograms.', correctAnswer: 'twenty', explanation: '25 kg limit (not 30 kg).' },
          { id: 'cd_listening_p38_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Safety Officer signing flare lists: Gareth __________.', correctAnswer: 'Owen', explanation: 'Safety Officer Gareth Owen.' },
          { id: 'cd_listening_p38_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Live depot crate manifest code: __________.', correctAnswer: 'PL-739', explanation: 'Discard PL-312; quote PL-739.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Civic Theatre Acoustic Refurbishment Tour',
        audioScenario: 'An acoustic consultant walks arts donors through structural modifications inside a restored Edwardian concert auditorium.',
        audioDurationSeconds: 470,
        transcript: `[Audio Track 2 - Section 2: Edwardian Concert Hall]
Consultant: Welcome inside the Grand Lyceum. Restoring an ornate 1908 hall meant balancing clear spoken drama against lush symphonic warmth.
[[Q11]] Many donors assumed covering every wall with plush velvet drapes would fix muddiness. Actually, heavy drapery deadens sparkling high violin overtones while leaving booming bass rumble completely untouched.
[[Q12]] Instead, our variable-acoustics system deploys motorized timber reflector canopies above the orchestra pit—lowering angles for chamber quartets while raising height for full brass symphonies.
[[Q13]] Look closely beneath the velvet auditorium seats: perforated beechwood underside panels absorb sound identically whether seats hold listeners or sit empty during morning rehearsals.
[[Q14]] To keep subway trains vibrating below Victoria Square completely inaudible, contractors floated the entire concrete auditorium floor atop four hundred elastomeric rubber bearings—a literal "box-within-a-box."
[[Q15]] Even the silent air-conditioning had to be engineered from scratch. Wide low-velocity floor plenums beneath rows push cool air upwards slower than gentle breathing—eliminating overhead duct hiss entirely.
[[Q16]] Notice those curved scalloped plaster ribs lining upper side balconies. Rather than flat walls producing harsh slap-back echoes, convex geometry diffuses mid-frequency waves gently across every seat.
[[Q17]] For speech-clarity nights featuring poetry or lectures, retractable felt banners unroll discretely inside concealed side slots, trimming reverberation time down from two point one seconds to one point three.
[[Q18]] Stage lighting switched completely to fanless passive-heatsink LED rigs so zero cooling fans hum above quiet cello solos.
[[Q19]] Please refrain from leaning elbows over the gilt plaster balustrade during tour photos—delicate lime moulding dates back over a century.
[[Q20]] Programme brochures detailing decibel floor maps sit ready beside the oak cloakroom desk at the exit. Before you head back into the main foyer, we invite questions from the front row regarding our structural isolation joints, maintenance budgets, or how visiting ensembles adjust the overhead timber reflector heights during soundchecks. Keep mobile devices silenced while walking across the parquet aisles, as the string quartet begins afternoon rehearsal inside ten minutes.`,
        questions: [
          {
            id: 'cd_listening_p38_q11', number: 11, type: 'multiple_choice',
            questionText: 'Why did consultants reject hanging heavy velvet drapes across every wall?',
            options: ['A. Velvet fades rapidly under LED lighting', 'B. Drapes kill high-frequency sparkle while leaving bass rumble intact', 'C. Drapes violate municipal fire sprinklers', 'D. Orchestras cannot hear brass sections'],
            correctAnswer: 'B', explanation: 'Heavy drapes deaden high overtones without solving bass rumble.'
          },
          { id: 'cd_listening_p38_q12', number: 12, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Motorized timber __________ adjust height for different ensembles.', correctAnswer: 'canopies', explanation: 'Motorized timber reflector canopies above the pit.' },
          { id: 'cd_listening_p38_q13', number: 13, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Perforated __________ undersides balance empty and full rehearsals.', correctAnswer: 'beechwood', explanation: 'Perforated beechwood panels keep absorption steady.' },
          { id: 'cd_listening_p38_q14', number: 14, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Auditorium floors float atop four hundred __________ bearings.', correctAnswer: 'elastomeric', explanation: 'Elastomeric rubber bearings block subway vibration.' },
          { id: 'cd_listening_p38_q15', number: 15, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Low-velocity floor __________ eliminate noisy duct hiss.', correctAnswer: 'plenums', explanation: 'Under-row floor plenums supply air quietly.' },
          {
            id: 'cd_listening_p38_q16', number: 16, type: 'multiple_choice',
            questionText: 'How do curved balcony plaster ribs improve listening quality?',
            options: ['A. They amplify stage whisper toward backstage corridors', 'B. They diffuse mid-frequency waves instead of creating harsh slap-back echoes', 'C. They seal fresh air leaks from Victoria Square', 'D. They support steel lighting rigs'],
            correctAnswer: 'B', explanation: 'Convex geometry diffuses waves evenly across seats.'
          },
          { id: 'cd_listening_p38_q17', number: 17, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Retractable felt __________ lower reverberation for lectures.', correctAnswer: 'banners', explanation: 'Unroll to trim reverberation from 2.1s to 1.3s.' },
          { id: 'cd_listening_p38_q18', number: 18, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Quiet stage lights use fanless passive-heatsink __________ rigs.', correctAnswer: 'LED', explanation: 'Eliminates cooling-fan hum over soft solos.' },
          { id: 'cd_listening_p38_q19', number: 19, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Avoid leaning on fragile gilt __________ balustrades.', correctAnswer: 'plaster', explanation: 'Century-old lime plaster moulding.' },
          { id: 'cd_listening_p38_q20', number: 20, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Acoustic brochures await beside the oak __________ desk.', correctAnswer: 'cloakroom', explanation: 'Oak cloakroom desk at the exit.' }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Agronomy Tutorial on Perennial Grain Breeding',
        audioScenario: 'Plant-genetics students (Hannah and Vikram) evaluate deep-rooted Kernza perennial wheat trials with Dr. Kowalski.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Sustainable Agronomy Tutorial]
Dr. Kowalski: Hannah, Vikram—your comparative plot trials contrast annual winter wheat against perennial intermediate wheatgrass. Why did seed yield lag sharply?
Hannah: [[Q21]] Biological trade-off! Annual crops pour almost all solar energy straight into plump harvestable grain during one frantic summer. Perennials must budget scarce carbohydrates downward into massive three-metre root crowns to survive winter dormancy.
Vikram: [[Q22]] In Year 1 our perennial grain averaged scarcely a quarter of conventional wheat tonnage—yet look at nitrate runoff underneath lysimeter tubes: perennial plots slashed leaching by nearly ninety per cent!
Dr. Kowalski: [[Q23]] Dramatic soil protection! Any surprising yield drop after Year 3?
Hannah: Severe stand crowding! Old dense root mats choked out fresh reproductive tillers, reducing seed heads rapidly unless crews executed narrow autumn strip-thinning.
Dr. Kowalski: [[Q24]] Smart agronomic management. How did flour-baking tests turn out?
Vikram: Surprisingly nutty aroma—and higher soluble fibre—though weaker gluten elasticity meant loaves collapsed dense unless blended roughly thirty per cent with standard bread wheat.
Dr. Kowalski: [[Q25]] Practical culinary hurdle. What about mechanical harvesting headaches?
Hannah: Uneven ripening and seed shattering! Half the spikes dropped ripe kernels before combine drums entered wet fields, whereas annual domesticates underwent millennia of selection retaining tight non-shattering ears.
Dr. Kowalski: [[Q26]] Classic domestication bottleneck! Which genomic tool accelerates breeding beyond slow ten-year field crosses?
Vikram: Genomic selection using thousands of single-nucleotide marker chips—predicting elite root-plus-seed hybrids right inside seedling greenhouses without waiting three winters.
Dr. Kowalski: [[Q27]] Huge time saver. Are farmers adopting it purely for grain sales today?
Hannah: Rarely grain alone—early adopters recover economics via dual-use grazing: harvesting mild autumn foliage for cattle while collecting modest specialty grain from artisan bakeries.
Dr. Kowalski: [[Q28]] Clever bridge market. Check your soil-carbon core depth inside Chapter 4: measuring only the top fifteen centimetres misses deep carbon banking past one metre.
Vikram: [[Q29]] We'll add a disclaimer noting our augers stopped at sixty centimetres due to underlying limestone gravel.
Dr. Kowalski: [[Q30]] Fair transparency. Email your revised plot appendix by Monday noon.`,
        questions: [
          {
            id: 'cd_listening_p38_q21', number: 21, type: 'multiple_choice',
            questionText: 'Why does perennial wheat yield less grain than annual wheat?',
            options: ['A. Perennial stems lack chlorophyll in summer', 'B. Plants divert energy into deep surviving root systems', 'C. Winter snow kills all perennial crowns annually', 'D. Farmers cut seed spikes intentionally in May'],
            correctAnswer: 'B', explanation: 'Must budget carbohydrates into deep three-metre root crowns for dormancy.'
          },
          { id: 'cd_listening_p38_q22', number: 22, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Deep perennial roots cut underground __________ leaching by ninety per cent.', correctAnswer: 'nitrate', explanation: 'Slashed nitrate runoff underneath lysimeter tubes.' },
          { id: 'cd_listening_p38_q23', number: 23, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Year-3 yield decline from root crowding required autumn strip-__________.', correctAnswer: 'thinning', explanation: 'Narrow autumn strip-thinning revived reproductive tillers.' },
          {
            id: 'cd_listening_p38_q24', number: 24, type: 'multiple_choice',
            questionText: 'Why did bakers blend perennial flour with standard bread wheat?',
            options: ['A. Perennial flour tastes overly bitter', 'B. Weaker gluten elasticity made unblended loaves collapse dense', 'C. Standard wheat lowers soluble fibre', 'D. Perennial grain lacks nutty aroma'],
            correctAnswer: 'B', explanation: 'Blended ~30% with standard bread wheat to lift loaf structure.'
          },
          { id: 'cd_listening_p38_q25', number: 25, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Uneven ripening worsened kernel loss through seed __________.', correctAnswer: 'shattering', explanation: 'Spikes dropped kernels prior to combine harvesting.' },
          { id: 'cd_listening_p38_q26', number: 26, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Faster breeding uses single-nucleotide __________ chips.', correctAnswer: 'marker', explanation: 'Genomic selection with marker chips in seedling greenhouses.' },
          { id: 'cd_listening_p38_q27', number: 27, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Early farms improve profit through dual-use autumn __________.', correctAnswer: 'grazing', explanation: 'Harvesting autumn foliage for cattle alongside specialty grain.' },
          { id: 'cd_listening_p38_q28', number: 28, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Deep soil-carbon review needed inside Chapter __________.', correctAnswer: '4', explanation: 'Chapter 4 missed deep carbon past one metre.' },
          { id: 'cd_listening_p38_q29', number: 29, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Soil augers halted at sixty centimetres on __________ gravel.', correctAnswer: 'limestone', explanation: 'Underlying limestone gravel stopped augers at 60 cm.' },
          { id: 'cd_listening_p38_q30', number: 30, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Appendix submission deadline: __________ noon.', correctAnswer: 'Monday', explanation: 'Email revised plot appendix by Monday noon.' }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Phoenician Maritime Transport Amphorae',
        audioScenario: 'A maritime archaeologist examines how standardized ceramic jars powered Iron Age Mediterranean commerce.',
        audioDurationSeconds: 500,
        transcript: `[Audio Track 4 - Section 4: Mediterranean Archaeology Lecture]
Lecturer: Before wooden oak barrels conquered northern Europe, Mediterranean trade moved overwhelmingly inside pointed terracotta jars called amphorae.
[[Q31]] Far from clumsy heavy pots, pointed bases served brilliant engineering logic: wedged tightly inside sandy keel ballast across rounded galley hulls, jars stacked upright without tipping during violent swells.
[[Q32]] Better still, sturdy basal toes functioned like built-in third handles when brawny dockworkers hoisted twenty-kilogram wine loads onto their shoulders up narrow timber gangplanks.
[[Q33]] Phoenician kilns across Tyre and Sidon pioneered remarkable mass standardization—producing identical narrow-shouldered torpedo silhouettes optimizing dead cargo space aboard merchant ships.
[[Q34]] To waterproof porous earthenware against seeping wine or olive oil, potters brushed hot interior walls thoroughly with melted pine resin pitch.
[[Q35]] Crucially, amphorae were essentially ancient disposable shipping crates! Once emptied at distant Iberian or Sardinian ports, broken sherds rarely returned home—forming towering refuse mounds like Rome’s later Monte Testaccio.
[[Q36]] Archaeologists trace trade origins beyond macroscopic clay colour using ceramic petrography—slicing rock-hard sherds paper-thin to identify distinctive volcanic minerals or fossil shells native strictly to specific river valleys.
[[Q37]] Organic residue analysis unlocks vanished cargoes long after cork stoppers rotted away: gas chromatography detects ancient tartaric acid proving wine, or degraded sterols signalling salted fish sauce.
[[Q38]] Astonishingly, shipwreck excavations off Israel uncovered jars retaining stamped ink labels noting exact vintage year, vineyard estate, and regional magistrate—prefiguring modern customs barcodes by twenty-seven centuries!
[[Q39]] Yet relying purely on ceramic wrecks creates silent visibility bias: perishable luxury exports—cedar timber, dyed linen textiles, and fragrant cedar oils carried inside leather skins—vanished almost cleanly beneath seafloors.
[[Q40]] Recognizing those invisible cargoes keeps economic historians grounded against underestimating ancient Phoenician trade diversity. In next week's seminar, we will compare coastal wreck distributions with inland taxation tablets to evaluate how overland caravans complemented Mediterranean maritime shipping networks.`,
        questions: [
          { id: 'cd_listening_p38_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Pointed bases wedged securely inside sandy keel __________.', correctAnswer: 'ballast', explanation: 'Wedged inside sandy keel ballast to stop tipping.' },
          { id: 'cd_listening_p38_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Basal toes served workers as an extra __________ during unloading.', correctAnswer: 'handles', explanation: 'Functioned like built-in third handles.' },
          { id: 'cd_listening_p38_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Phoenician kilns engineered narrow-shouldered __________ silhouettes.', correctAnswer: 'torpedo', explanation: 'Standardized torpedo silhouettes optimized cargo packing.' },
          { id: 'cd_listening_p38_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Porous walls were waterproofed inside with melted pine __________.', correctAnswer: 'resin pitch', explanation: 'Brushed inside with melted pine resin pitch.' },
          { id: 'cd_listening_p38_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Empty disposable jars piled up into vast __________ mounds.', correctAnswer: 'refuse', explanation: 'Forming towering refuse mounds like Monte Testaccio.' },
          { id: 'cd_listening_p38_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Thin-section ceramic __________ traces minerals back to home river valleys.', correctAnswer: 'petrography', explanation: 'Ceramic petrography spots volcanic minerals or shells.' },
          { id: 'cd_listening_p38_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Gas chromatography identifies vanished wine via __________ acid.', correctAnswer: 'tartaric', explanation: 'Detects ancient tartaric acid proving wine.' },
          { id: 'cd_listening_p38_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Ink labels recorded vintage year, vineyard, and regional __________.', correctAnswer: 'magistrate', explanation: 'Noted vintage year, estate, and magistrate.' },
          { id: 'cd_listening_p38_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Perishable goods such as textiles vanish, creating silent __________ bias.', correctAnswer: 'visibility', explanation: 'Ceramic-only wrecks produce silent visibility bias.' },
          { id: 'cd_listening_p38_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which aromatic tree wood vanished from seafloors as a perishable export?', correctAnswer: 'cedar timber', explanation: 'Perishable exports included cedar timber, dyed linen, and cedar oils.' }
        ]
      }
    ]
  })
];
