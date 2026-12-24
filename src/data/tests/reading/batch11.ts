/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildAcademicReadingTest } from './helpers';

export const READING_BATCH_11: TestItem[] = [
  // =========================================================================
  // TEST 31 (ULTRA-HARD / BAND 8-9): cd_reading_p31
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p31',
    testNumber: 31,
    testType: 'practice',
    title: 'CD-IELTS Practice 31: Paleoclimatology & Milankovitch Orbital Forcing',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on Heinrich events, speleothem uranium-thorium dating, and Mid-Pleistocene orbital feedback asymmetry.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Heinrich Events and Subpolar Ice-Sheet Surges',
        subtitle: 'Deciphering layers of coarse detritus deposited across the abyssal North Atlantic floor',
        text: `Paragraph A: During the last glacial interval, sediment cores drilled across the mid-latitude North Atlantic repeatedly intercepted six startlingly anomalous horizons known as Heinrich layers. Spanning several centimetres to half a metre in thickness, these bands interrupt fine-grained, carbonate-rich marine oozes with abrupt surges of coarse, angular quartz grains, dolomite fragments, and dark basaltic pebbles that could not possibly have arrived by wind or ocean currents alone. Because the lithological fingerprint of the dolomite matches Palaeozoic bedrock exposed around Hudson Bay, paleoceanographers deduced that armadas of sediment-laden icebergs calved rapidly from the Laurentide Ice Sheet, drifted thousands of kilometres eastward, and shed their mineral ballast as they melted above the abyssal plains.

Paragraph B: Determining what triggered those sudden ice-sheet collapses ignited a vigorous debate between glaciologists favouring internal mechanical instability and climatologists invoking external atmospheric cooling. The classic binge-purge hypothesis argues that as the Laurentide dome thickened progressively under cold conditions, geothermal heat trapped beneath its insulating blanket eventually warmed basal till to the pressure-melting point. Once basal friction collapsed, ice streams lubricated by subglacial meltwater lurched seaward in a self-sustaining surge lasting only centuries, thinning the dome until refreezing halted discharge. Conversely, rival numerical models emphasize subsurface oceanic warming: when fresh meltwater halted deep-water sinking, warm subtropical currents crept northward underneath floating ice shelves, eroding their grounding lines from below.

Paragraph C: Crucially, the climatic repercussions of each Heinrich event rippled far beyond the subpolar gyre. Stratigraphic comparisons between Atlantic cores, Greenland ice records, and tropical lake sediments reveal synchronous shifts across hemispheres. By lowering sea-surface salinity across the deep-convection zones of the Labrador and Nordic Seas, massive iceberg armadas choked off the Atlantic Meridional Overturning Circulation, starving northern latitudes of equatorial heat. As northern Europe plunged into hyper-arid stadial chill, the Intertropical Convergence Zone migrated southward, depriving the Sahel and East Asian monsoon belts of seasonal rainfall while simultaneously warming parts of Antarctica through the bipolar seesaw mechanism.

Paragraph D: Radiocarbon dating of planktonic foraminifera immediately above and below Heinrich horizons initially produced frustrating chronological scatter, largely because marine reservoir ages fluctuated unpredictably whenever surface ventilation faltered. Only by pairing bulk carbonate profiles with high-resolution tephra markers—microscopic shards of volcanic glass blown instantaneously across ocean basins from Icelandic eruptions—did stratigraphers lock individual iceberg surges to precise intervals on Greenland's annual layer-counted ice cores. Even so, controversy persists over whether the iconic Heinrich Event 4 lasted closer to two hundred fifty years or nearly a full millennium.

Paragraph E: Geochemical proxies derived from benthic foraminiferal shells offer a nuanced corrective to earlier assumptions that ocean overturning ceased entirely during every purge episode. Measurements of protactinium-to-thorium ratios—isotopes separated dynamically by the velocity of bottom-water flow—suggest severe sluggishness rather than uniform stagnation. While the northern branch of deep circulation unquestionably weakened, subtle shoaling allowed Antarctic Bottom Water to penetrate further northward into the western Atlantic basin, maintaining weak abyssal oxygenation and preventing widespread euxinic dead zones.

Paragraph F: Contemporary polar researchers scrutinize Heinrich layers not out of antiquarian curiosity, but because analogous grounding-line dynamics govern fragile marine-based sectors of West Antarctica today. Although modern warming originates from anthropogenic greenhouse forcing rather than orbital insolation minima, the physics of basal lubrication, ice-shelf buttressing loss, and freshwater feedback operates according to shared conservation laws. Yet responsible scientists warn against naive extrapolation: Pleistocene ice sheets perched atop continental shelves thousands of metres thick responded on timescales and boundary geometries that differ substantially from twenty-first-century glacial basins.`,
        questions: [
          {
            id: 'cd_reading_p31_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Windborne dust storms from central Europe have been identified as the primary transport vector for coarse dolomite in Heinrich layers.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states the fragments could not possibly have arrived by wind or ocean currents alone and came from Hudson Bay bedrock carried by icebergs.'
          },
          {
            id: 'cd_reading_p31_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Under the binge-purge hypothesis, geothermal warming trapped under thick ice eventually reduces basal friction.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph B states geothermal heat trapped beneath the insulating dome warmed basal till to the pressure-melting point, collapsing basal friction.'
          },
          {
            id: 'cd_reading_p31_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'The subsurface oceanic warming hypothesis attributes ice-shelf collapse primarily to direct solar heating of the upper air.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph B says warm subtropical currents crept northward underneath floating ice shelves and eroded their grounding lines from below.'
          },
          {
            id: 'cd_reading_p31_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'During Heinrich events, southward displacement of the Intertropical Convergence Zone coincided with reduced rainfall across the Sahel.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph C explicitly links southward migration of the Intertropical Convergence Zone to depriving the Sahel and East Asian monsoon belts of seasonal rainfall.'
          },
          {
            id: 'cd_reading_p31_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Volcanic tephra shards from Antarctic eruptions resolved every chronological uncertainty surrounding Heinrich Event 4.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph D mentions Icelandic eruptions (not Antarctic) and notes controversy persists over whether Heinrich Event 4 lasted 250 years or nearly a millennium.'
          },
          {
            id: 'cd_reading_p31_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'All marine geochemists now agree that Atlantic deep-water circulation halted with absolute zero flow throughout every Heinrich layer.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph E explicitly states protactinium-to-thorium ratios suggest severe sluggishness rather than uniform stagnation.'
          },
          {
            id: 'cd_reading_p31_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 1: Paleoceanographers traced the dolomite fragments back to bedrock located near __________.',
            correctAnswer: 'Hudson Bay',
            explanation: 'Paragraph A: "Palaeozoic bedrock exposed around Hudson Bay".'
          },
          {
            id: 'cd_reading_p31_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 1: Icebergs slowed ocean overturning by reducing sea-surface __________ in northern convection zones.',
            correctAnswer: 'salinity',
            explanation: 'Paragraph C: "By lowering sea-surface salinity across the deep-convection zones".'
          },
          {
            id: 'cd_reading_p31_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 1: Warming of Antarctica during northern cold spells occurred via the __________ mechanism.',
            correctAnswer: 'bipolar seesaw',
            explanation: 'Paragraph C: "warming parts of Antarctica through the bipolar seesaw mechanism".'
          },
          {
            id: 'cd_reading_p31_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 1: Chronological alignment improved once researchers tracked microscopic volcanic glass called __________.',
            correctAnswer: 'tephra markers',
            explanation: 'Paragraph D: "high-resolution tephra markers—microscopic shards of volcanic glass".'
          },
          {
            id: 'cd_reading_p31_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why did early radiocarbon dating of foraminifera across Heinrich horizons yield scattered ages?',
            options: [
              'A. Oceanic currents destroyed all calcareous fossils during every surge.',
              'B. Marine reservoir ages varied unpredictably when surface ventilation weakened.',
              'C. Icelandic volcanic ash chemically dissolved dissolved atmospheric carbon.',
              'D. Bottom-water oxygenation accelerated radioactive decay rates.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph D attributes chronological scatter to marine reservoir ages fluctuating unpredictably whenever surface ventilation faltered.'
          },
          {
            id: 'cd_reading_p31_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'What does the intrusion of Antarctic Bottom Water during sluggish overturning explain?',
            options: [
              'A. The rapid formation of tropical dolomite around Hudson Bay.',
              'B. Complete regional extinction of benthic foraminifera.',
              'C. Persistent weak abyssal oxygenation avoiding widespread dead zones.',
              'D. Immediate refreezing of floating Laurentide ice shelves.'
            ],
            correctAnswer: 'C',
            explanation: 'Paragraph E notes Antarctic Bottom Water maintained weak abyssal oxygenation and prevented widespread euxinic dead zones.'
          },
          {
            id: 'cd_reading_p31_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: Which isotope ratio tracks the velocity of deep bottom-water flow?',
            correctAnswer: 'protactinium-to-thorium ratios',
            explanation: 'Paragraph E: "Measurements of protactinium-to-thorium ratios—isotopes separated dynamically by the velocity of bottom-water flow".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Speleothem Archives and Precision Monsoon Chronology',
        subtitle: 'Extracting sub-annual atmospheric histories from subterranean calcium carbonate formations',
        text: `Paragraph A: Deep inside limestone caverns insulated from seasonal wind erosion and bioturbation, stalagmites accumulate concentric laminae of calcite over tens of millennia as rainwater percolates slowly through overlying soil. Unlike marine cores blurred by burrowing organisms or lake beds prone to desiccation gaps, speleothems function as extraordinarily serene geological tape recorders. Their decisive methodological triumph lies in uranium-thorium disequilibrium dating: groundwater readily carries soluble uranium ions into newly precipitated calcite while rejecting insoluble thorium almost entirely. Because trapped uranium subsequently decays into thorium at an invariant radioactive rate, mass spectrometers measuring the daughter-to-parent ratio establish absolute calendar ages extending back six hundred thousand years with uncertainties frequently narrower than one per cent.

Paragraph B: Climate signals encoded inside those precisely dated mineral rings rely predominantly on oxygen isotope ratios, written δ¹⁸O. Standard textbook summaries often equate lighter cave δ¹⁸O values directly with heavier local rainfall via the so-called amount effect. Yet rigorous cave-monitoring campaigns conducted across monsoonal China, northern India, and Brazil have dismantled that simplistic one-to-one translation. Isotopic depletion reflects an integrated atmospheric journey—condensation temperature at cloud height, shifting moisture-source corridors across distant oceans, upstream rainout over continental interiors, and seasonal evaporation inside porous epikarst fractures before water even reaches the cavern ceiling.

Paragraph C: Interpreting speleothem chemistry demands disentangling climatic signals from subterranean noise introduced inside the cave itself. If ventilation fluctuates seasonally between warm summers and cold winters, falling carbon-dioxide partial pressure induces rapid kinetic degassing of water films hanging from stalactites. That disequilibrium fractionation artificially enriches heavy isotopes independently of any external monsoon weakening. Geochemists detect such distortions using the Hendy test—sampling a single synchronous growth lamina outward from its central drip axis—alongside dual trace-element indicators such as magnesium-to-calcium ratios, which spike during drier intervals when water lingers longer in dolomitic host rock.

Paragraph D: Armed with verified speleothem sequences from Hulu, Dongge, and Sanbao caves, paleoclimatologists uncovered razor-sharp millennial oscillations paralleling abrupt Greenland temperature swings to within a few decades. Intriguingly, East Asian monsoon intensity also tracked twenty-three-thousand-year precessional cycles in Northern Hemisphere summer insolation almost instantaneously, casting doubt on earlier assumptions that massive ice-sheet albedo adjustments alone dictated subtropical hydrology. During peaks in summer solar heating over continental Asia, deepened thermal low-pressure cells pulled moisture-laden winds further inland, amplifying cave isotope depletion across multiple glacial-interglacial transitions.

Paragraph E: Skeptics nonetheless emphasize an inherent chronological asymmetry when comparing continuous speleothem records with ice cores or archaeological sites. Because stalagmite precipitation ceases completely during severe droughts or permafrost formation above the cave, growth hiatuses can mimic abrupt climatic transitions unless corroborated across multiple neighbouring caverns using overlapping uranium-thorium transects. Furthermore, older speleothems exposed to late percolating fluids occasionally undergo diagenetic recrystallization—aragonite converting silently into calcite—which mobilizes trace uranium and systematically skews apparent ages toward artificially ancient values.

Paragraph F: Beyond reconstructing distant Pleistocene monsoons, ultra-high-resolution laser-ablation profiling now resolves individual dry-season dust plumes and multi-year megadroughts that destabilized early agrarian polities. Linking precisely dated drought signatures from Central American and Himalayan caverns to textual chronicles demonstrates that climatic shocks rarely toppled resilient societies in isolation; rather, prolonged hydrological stress magnified pre-existing fiscal fragility, interstate conflict, and inflexible irrigation dependency.`,
        questions: [
          {
            id: 'cd_reading_p31_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Unravelling false signals generated inside cave air',
              'ii. Limitations caused by growth pauses and mineral alteration',
              'iii. Why subterranean calcite enables absolute chronological precision',
              'iv. Aligning monsoon records with orbital solar cycles',
              'v. Beyond simple rainfall formulas in isotope interpretation',
              'vi. High-resolution clues to societal vulnerability',
              'vii. Volcanic calibration of stalagmite growth speed'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph A explains how protected stalagmites and uranium-thorium disequilibrium dating deliver absolute calendar ages back 600,000 years.'
          },
          {
            id: 'cd_reading_p31_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Unravelling false signals generated inside cave air',
              'ii. Limitations caused by growth pauses and mineral alteration',
              'iii. Why subterranean calcite enables absolute chronological precision',
              'iv. Aligning monsoon records with orbital solar cycles',
              'v. Beyond simple rainfall formulas in isotope interpretation',
              'vi. High-resolution clues to societal vulnerability',
              'vii. Volcanic calibration of stalagmite growth speed'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph B dismantles the simplistic amount-effect interpretation of oxygen isotopes and lists multiple upstream atmospheric factors.'
          },
          {
            id: 'cd_reading_p31_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Unravelling false signals generated inside cave air',
              'ii. Limitations caused by growth pauses and mineral alteration',
              'iii. Why subterranean calcite enables absolute chronological precision',
              'iv. Aligning monsoon records with orbital solar cycles',
              'v. Beyond simple rainfall formulas in isotope interpretation',
              'vi. High-resolution clues to societal vulnerability',
              'vii. Volcanic calibration of stalagmite growth speed'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph C details subterranean ventilation/degassing noise and diagnostic tools like the Hendy test.'
          },
          {
            id: 'cd_reading_p31_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Unravelling false signals generated inside cave air',
              'ii. Limitations caused by growth pauses and mineral alteration',
              'iii. Why subterranean calcite enables absolute chronological precision',
              'iv. Aligning monsoon records with orbital solar cycles',
              'v. Beyond simple rainfall formulas in isotope interpretation',
              'vi. High-resolution clues to societal vulnerability',
              'vii. Volcanic calibration of stalagmite growth speed'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph D connects Hulu, Dongge, and Sanbao cave series to 23,000-year precessional cycles and summer insolation.'
          },
          {
            id: 'cd_reading_p31_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Unravelling false signals generated inside cave air',
              'ii. Limitations caused by growth pauses and mineral alteration',
              'iii. Why subterranean calcite enables absolute chronological precision',
              'iv. Aligning monsoon records with orbital solar cycles',
              'v. Beyond simple rainfall formulas in isotope interpretation',
              'vi. High-resolution clues to societal vulnerability',
              'vii. Volcanic calibration of stalagmite growth speed'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph E discusses growth hiatuses during drought/permafrost and diagenetic recrystallization skewing ages.'
          },
          {
            id: 'cd_reading_p31_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Unravelling false signals generated inside cave air',
              'ii. Limitations caused by growth pauses and mineral alteration',
              'iii. Why subterranean calcite enables absolute chronological precision',
              'iv. Aligning monsoon records with orbital solar cycles',
              'v. Beyond simple rainfall formulas in isotope interpretation',
              'vi. High-resolution clues to societal vulnerability',
              'vii. Volcanic calibration of stalagmite growth speed'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph F highlights laser-ablation drought records showing how hydrological stress amplified pre-existing societal fragility.'
          },
          {
            id: 'cd_reading_p31_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Freshly precipitated stalagmite calcite initially absorbs soluble thorium in greater quantities than uranium.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states groundwater carries soluble uranium into calcite while rejecting insoluble thorium almost entirely.'
          },
          {
            id: 'cd_reading_p31_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Modern cave-monitoring evidence disproves the claim that oxygen isotope depletion mirrors solely local rainfall totals.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B states monitoring campaigns dismantled the simplistic one-to-one amount-effect translation.'
          },
          {
            id: 'cd_reading_p31_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Diagenetic conversion of aragonite into calcite makes stalagmites appear substantially younger than their true age.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E states recrystallization mobilizes uranium and skews apparent ages toward artificially ancient values, not younger.'
          },
          {
            id: 'cd_reading_p31_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Extreme megadroughts typically caused ancient agricultural empires to collapse even when fiscal governance was healthy.',
            correctAnswer: 'NO',
            explanation: 'Paragraph F explicitly says climatic shocks rarely toppled resilient societies in isolation.'
          },
          {
            id: 'cd_reading_p31_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Researchers diagnose kinetic fractionation caused by cave ventilation using the __________.',
            correctAnswer: 'Hendy test',
            explanation: 'Paragraph C: "Geochemists detect such distortions using the Hendy test".'
          },
          {
            id: 'cd_reading_p31_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Higher magnesium-to-calcium values occur during dry phases when percolating water stays longer in dolomitic __________.',
            correctAnswer: 'host rock',
            explanation: 'Paragraph C: "water lingers longer in dolomitic host rock".'
          },
          {
            id: 'cd_reading_p31_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Mineral formation stops altogether during severe droughts or overlying __________ development.',
            correctAnswer: 'permafrost',
            explanation: 'Paragraph E: "during severe droughts or permafrost formation above the cave".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: The Mid-Pleistocene Transition Puzzle',
        subtitle: 'Why Earth’s ice ages shifted from forty-one-thousand-year rhythms to asymmetric hundred-thousand-year cycles',
        text: `Paragraph A: Between roughly 1.25 million and 700,000 years ago, Earth’s climate system executed a profound dynamical reorganization without any measurable alteration in the celestial mechanics governing its orbit. Prior to this Mid-Pleistocene Transition, continental glaciers advanced and retreated symmetrically every forty-one thousand years, closely tracking variations in axial obliquity—the gentle tilt of Earth’s rotational axis. Afterward, however, ice sheets swelled far larger across prolonged cooling ramps lasting eighty to ninety thousand years before collapsing abruptly over scarcely ten thousand years in sawtooth terminations pacing roughly every hundred thousand years.

Paragraph B: This apparent mismatch defines one of paleoclimatology’s most stubborn theoretical paradoxes. According to Milankovitch theory, orbital eccentricity—the subtle stretching of Earth’s orbit from nearly circular to slightly elliptical—does cycle every hundred thousand years, yet the direct change in total annual sunlight generated by eccentricity is minuscule, barely a fraction of one watt per square metre. Linear climate models forced strictly by incoming solar radiation fail utterly to replicate amplified hundred-thousand-year glacial volumes unless nonlinear internal feedback loops dramatically amplify weak astronomical nudges.

Paragraph C: One leading explanation, the regolith hypothesis, invokes a slow geological cleansing of the Canadian Shield and Fennoscandian bedrock. During early Pleistocene glaciations, thick carpets of loose weathered soil—regolith—blanketed high-latitude continents, behaving like slippery grease beneath advancing ice lobes. Because slippery beds promoted thin, rapidly flowing sheets, glaciers melted readily whenever obliquity turned slightly warmer. Over repeated advance-retreat cycles, moving ice scoured away that unconsolidated mantle, exposing bare, high-friction crystalline granite. Anchored securely to rough bedrock, subsequent ice sheets grew toweringly thick, endured multiple weak summer insolation peaks without collapsing, and stored vast reserves of latent instability until extraordinary orbital alignments triggered catastrophic termination.

Paragraph D: Competing carbon-cycle hypotheses shift attention away from subglacial friction toward the Southern Ocean’s biological pump. Boron-isotope reconstructions embedded in ancient planktonic shells indicate that baseline glacial atmospheric carbon dioxide slid lower across the transition, slipping below a critical radiative threshold near 200 parts per million. Enhanced dust deposition fertilizing phytoplankton blooms, expanded sea-ice caps inhibiting air-sea gas exchange, and stratified deep waters sequestering respired carbon collectively trapped greenhouse gases for longer intervals—cooling the planet sufficiently to lock northern ice sheets together across bypassed forty-one-thousand-year warmth peaks.

Paragraph E: Yet neither regolith erosion nor atmospheric drawdown fully reconciles the abrupt asymmetry of deglaciation. Recent phase-locking simulations suggest that hundred-thousand-year pacing may actually emerge as a composite harmonic skipped across two or three obliquity beats—eighty-two or one hundred twenty-three thousand years—averaged visually to near a century of millennia in spectral power plots. Under this nonlinear threshold view, the climate system does not passively obey a single eccentricity clock; rather, growing ice sheets develop heightened sensitivity to sea-level loading, lithospheric depression, and basal meltwater only after surpassing critical mass thresholds.

Paragraph F: Crucially, the Mid-Pleistocene Transition exposes a sobering epistemic lesson for climate modeling. Identical astronomical inputs produced qualitatively divergent glacial architectures once slow boundary conditions—bedrock roughness, deep-ocean stratification, and mean atmospheric carbon—drifted across tipping points. Extrapolating future planetary stability solely from short instrumental baselines overlooks precisely those slow, hysteretic state changes that dominate Earth’s deeper geological memory.`,
        questions: [
          {
            id: 'cd_reading_p31_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'The Mid-Pleistocene Transition coincided with a sharp sudden shift in the geometry of Earth’s planetary orbit.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states Earth executed this reorganization "without any measurable alteration in the celestial mechanics governing its orbit".'
          },
          {
            id: 'cd_reading_p31_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Post-transition glacial cycles were marked by prolonged buildup phases followed by comparatively rapid deglaciations.',
            correctAnswer: 'YES',
            explanation: 'Paragraph A describes cooling ramps lasting 80–90 thousand years before collapsing abruptly over scarcely 10 thousand years.'
          },
          {
            id: 'cd_reading_p31_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Direct annual solar energy variations driven by orbital eccentricity are sufficient on their own to power hundred-thousand-year ice ages in linear models.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B notes direct eccentricity forcing is minuscule and linear models fail utterly without nonlinear internal feedbacks.'
          },
          {
            id: 'cd_reading_p31_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Under the regolith hypothesis, exposed crystalline granite allowed glaciers to anchor more securely and grow thicker.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C says bare high-friction crystalline granite anchored ice sheets securely so they grew toweringly thick.'
          },
          {
            id: 'cd_reading_p31_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Laboratory drilling has conclusively proven that the regolith hypothesis explains every detail of abrupt glacial termination.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E explicitly states neither regolith erosion nor atmospheric drawdown fully reconciles the abrupt asymmetry of deglaciation.'
          },
          {
            id: 'cd_reading_p31_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph mentions how boron isotopes reveal declining atmospheric greenhouse gas levels?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D cites boron-isotope reconstructions indicating glacial atmospheric carbon dioxide slid below 200 ppm.'
          },
          {
            id: 'cd_reading_p31_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph suggests the hundred-thousand-year appearance may arise from skipping obliquity cycles?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'E',
            explanation: 'Paragraph E discusses composite harmonics skipping across two or three obliquity beats (82 or 123 kyr).'
          },
          {
            id: 'cd_reading_p31_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph warns against relying purely on brief modern instrumental baselines to judge long-term stability?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F notes extrapolating stability solely from short instrumental baselines overlooks slow hysteretic state changes.'
          },
          {
            id: 'cd_reading_p31_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'In Paragraph C, why did early Pleistocene ice sheets melt easily during warmer obliquity intervals?',
            options: [
              'A. Geothermal vents beneath Hudson Bay melted basal granite rapidly.',
              'B. Loose weathered soil lowered friction, keeping ice sheets relatively thin.',
              'C. Dust from the Canadian Shield blackened glacier surfaces immediately.',
              'D. Southern Ocean phytoplankton depleted atmospheric oxygen.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C describes thick loose regolith acting like slippery grease, producing thin rapidly flowing sheets vulnerable to warming.'
          },
          {
            id: 'cd_reading_p31_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What critical role did expanded Southern Ocean sea ice play in carbon-cycle explanations?',
            options: [
              'A. It eroded loose bedrock beneath Fennoscandian domes.',
              'B. It increased solar absorption across equatorial latitudes.',
              'C. It impeded gas exchange between the ocean surface and atmosphere.',
              'D. It eliminated the need for continental phytoplankton blooms.'
            ],
            correctAnswer: 'C',
            explanation: 'Paragraph D states expanded sea-ice caps inhibited air-sea gas exchange, helping sequester respired carbon.'
          },
          {
            id: 'cd_reading_p31_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'Which phrase best describes the author’s overarching argument in Paragraph F?',
            options: [
              'A. Orbital forcing has become irrelevant in geological history.',
              'B. Slow background shifts can qualitatively alter how identical external triggers behave.',
              'C. Instrumental climate logs reliably capture planetary tipping points.',
              'D. Axial obliquity will reverse direction during the next millennium.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F argues identical astronomical inputs yielded divergent glacial architectures once slow boundary conditions crossed tipping points.'
          },
          {
            id: 'cd_reading_p31_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the sentence using NO MORE THAN TWO WORDS from Passage 3: Before the transition, glacial cycles closely mirrored shifts in axial __________.',
            correctAnswer: 'obliquity',
            explanation: 'Paragraph A: "closely tracking variations in axial obliquity".'
          },
          {
            id: 'cd_reading_p31_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the sentence using NO MORE THAN TWO WORDS from Passage 3: Enhanced atmospheric __________ helped fertilize Southern Ocean phytoplankton growth.',
            correctAnswer: 'dust deposition',
            explanation: 'Paragraph D: "Enhanced dust deposition fertilizing phytoplankton blooms".'
          },
          {
            id: 'cd_reading_p31_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: Below what approximate carbon dioxide concentration (in parts per million) did baseline glacial levels slip?',
            correctAnswer: '200',
            explanation: 'Paragraph D: "slipping below a critical radiative threshold near 200 parts per million".'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // TEST 32 (ULTRA-HARD / BAND 8-9): cd_reading_p32
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p32',
    testNumber: 32,
    testType: 'practice',
    title: 'CD-IELTS Practice 32: Submarine Fiber-Optic Infrastructure & Deep-Ocean Law',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on abyssal cable engineering, UNCLOS jurisdictional gaps, and distributed acoustic sensing.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Engineering Glass Arteries Across Abyssal Plains',
        subtitle: 'Why global cloud architecture relies overwhelmingly on hair-thin oceanic silica filaments',
        text: `Paragraph A: Popular metaphors framing digital traffic as weightless satellite clouds obscure a stubbornly material reality: upwards of ninety-seven per cent of intercontinental internet packets, financial clearing messages, and diplomatic cables traverse bundled silica fibers resting silently on the ocean floor. While low-Earth-orbit constellations promise niche latency gains for sparsely populated islands, physics dictates that geostationary orbital round trips remain unacceptably sluggish and bandwidth-constrained compared with dense wavelength-division multiplexing inside modern submarine trunks. A single transoceanic cable scarcely wider than a garden hose transmits hundreds of terabits per second by routing dozens of subtly shifted infrared laser frequencies simultaneously through identical glass cores.

Paragraph B: Mechanical survivability varies sharply with bathymetric depth. Within shallow continental shelves shallower than fifteen hundred metres, operators encase glass cores beneath concentric jackets of copper power conductors, polyethylene insulation, tarred hemp, and heavy galvanized steel armour wires designed to deflect trawling otter boards and dragging freighter anchors. Beyond the shelf break across quiet abyssal plains plunging five to eight kilometres deep, heavy steel armour becomes counterproductive: it adds crushing tensile mass during deployment and hinders recovery hauling. Deep-sea segments therefore strip back to lightweight protective sheathing scarcely seventeen millimetres in diameter, relying upon vast hydrostatic isolation rather than metallic girth.

Paragraph C: Keeping optical pulses crisp across six thousand kilometres without electrical wall sockets poses an equally formidable engineering hurdle. Inline erbium-doped fibre amplifiers—sealed inside pressure-tested beryllium-copper canisters spaced roughly every sixty to eighty kilometres—boost faint laser signals directly in the optical domain, eliminating the fragile optoelectronic conversion stages that constrained early telegraph lines. These repeaters draw continuous high-voltage direct current fed down the cable’s copper sleeve from coastal landing stations operating near ten kilovolts, returning current quietly through surrounding conductive seawater via buried marine earth electrodes.

Paragraph D: Route planning prior to vessel laydown resembles an interdisciplinary forensic survey. Swath bathymetry multibeam sonar maps submarine canyons, volcanic knolls, and steep turbidite gullies capable of launching catastrophic underwater landslides akin to the 1929 Grand Banks slump that snapped twelve transatlantic lines sequentially. Cable ships also scrutinize marine-licensing charts to dodge busy anchorage basins, protected hydrothermal vents, and dense benthic coral gardens. Once mapped, dynamic-positioning vessels spool thousands of kilometres from revolving deck carousels at tightly regulated tension while shallow-water ploughs bury fragile shelf segments roughly two metres beneath unconsolidated seabed silt.

Paragraph E: Despite formidable resilience, repairs across storm-swept ocean basins remain arduous surgical undertakings. When a fault breaks continuity, coastal operators fire optical time-domain reflectometers down intact glass strands to pinpoint the attenuation spike within metres. Specialized repair vessels then steam to site, drop forged flat-fluke grapnels onto soft sediment, retrieve the severed ends aboard deck, splice microscopic silica cores using arc-fusion microscopes inside climate-controlled clean rooms, and return the repaired bight gently downward with a slack loop so future crews need not re-cut nearby tensioned spans.

Paragraph F: Paradoxically, the economic concentration that makes transoceanic laying profitable simultaneously magnifies systemic fragility. Hyperscale technology consortia increasingly finance private point-to-point trunk systems bypassing legacy telecom alliances, concentrating colossal traffic densities along narrow geographic chokepoints such as the Bab el-Mandeb Strait, Luzon Strait, and Malacca corridor. Where shallow bathymetry restricts burying options and geopolitical friction hinders rapid repair-ship clearance, even accidental anchor drops expose global trade networks to compounding rerouting bottlenecks.`,
        questions: [
          {
            id: 'cd_reading_p32_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Low-Earth-orbit satellite constellations currently carry more than half of all intercontinental financial clearing traffic.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states upwards of ninety-seven per cent of intercontinental traffic traverses submarine silica fibers, with satellites only offering niche gains.'
          },
          {
            id: 'cd_reading_p32_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Dense wavelength-division multiplexing works by sending distinct infrared laser frequencies together through the same glass core.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph A explains it routes dozens of subtly shifted infrared laser frequencies simultaneously through identical glass cores.'
          },
          {
            id: 'cd_reading_p32_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Heavy galvanized steel armour is preferred on deep abyssal plains to resist high hydrostatic water pressure.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph B states heavy steel armour becomes counterproductive beyond the shelf break because it adds crushing tensile mass and hinders recovery.'
          },
          {
            id: 'cd_reading_p32_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Inline erbium-doped amplifiers convert incoming light into radio waves before boosting signal strength.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C states they boost faint laser signals directly in the optical domain, eliminating optoelectronic conversion stages.'
          },
          {
            id: 'cd_reading_p32_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'All seabed cables spanning the Grand Banks since 1929 have been buried at least ten metres beneath solid granite.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph D only mentions burying shallow-water shelf segments roughly two metres beneath unconsolidated silt, nothing about ten metres under granite.'
          },
          {
            id: 'cd_reading_p32_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'When repairing a broken cable, technicians intentionally add extra slack length before lowering the spliced section back down.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph E describes returning the repaired bight downward with a slack loop so future crews need not re-cut nearby spans.'
          },
          {
            id: 'cd_reading_p32_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Underwater amplifier canisters are constructed from pressure-tested __________.',
            correctAnswer: 'beryllium-copper',
            explanation: 'Paragraph C: "sealed inside pressure-tested beryllium-copper canisters".'
          },
          {
            id: 'cd_reading_p32_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: High-voltage current returns to shore stations through conductive seawater via buried __________.',
            correctAnswer: 'earth electrodes',
            explanation: 'Paragraph C: "buried marine earth electrodes".'
          },
          {
            id: 'cd_reading_p32_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: The 1929 event severed transatlantic lines via an underwater landslide resembling modern __________.',
            correctAnswer: 'turbidite gullies',
            explanation: 'Paragraph D: "steep turbidite gullies capable of launching catastrophic underwater landslides akin to the 1929 Grand Banks slump".'
          },
          {
            id: 'cd_reading_p32_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Repair vessels raise damaged cable ends off soft sediment using forged flat-fluke __________.',
            correctAnswer: 'grapnels',
            explanation: 'Paragraph E: "drop forged flat-fluke grapnels onto soft sediment".'
          },
          {
            id: 'cd_reading_p32_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why do operators reduce deep-sea cable outer diameter to roughly seventeen millimetres?',
            options: [
              'A. Thinner cables transmit infrared wavelengths substantially faster.',
              'B. Heavy armour complicates laying tension and deep-water repair retrieval.',
              'C. Galvanized steel dissolves rapidly in high-pressure abyssal water.',
              'D. Deep benthic corals rely on bare polyethylene for reef attachment.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph B states heavy steel adds crushing tensile mass during deployment and hinders recovery hauling.'
          },
          {
            id: 'cd_reading_p32_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'What concern does the author highlight about private hyperscale cable consortia in Paragraph F?',
            options: [
              'A. Their glass cores lack compatibility with erbium-doped repeaters.',
              'B. Their reliance on narrow geographic chokepoints heightens cascading outage risks.',
              'C. They deliberately abandon optical time-domain reflectometer diagnostics.',
              'D. They refuse to lay cables deeper than fifteen hundred metres.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F explains private systems concentrate colossal traffic densities in chokepoints like Bab el-Mandeb and Malacca.'
          },
          {
            id: 'cd_reading_p32_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: Which instrument locates cable breaks by pinpointing attenuation spikes?',
            correctAnswer: 'optical time-domain reflectometers',
            explanation: 'Paragraph E: "coastal operators fire optical time-domain reflectometers down intact glass strands".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: UNCLOS Jurisdiction and Ambiguous Subsea Sabotage',
        subtitle: 'Why nineteenth-century maritime treaties struggle to govern hybrid seabed vulnerabilities',
        text: `Paragraph A: International protection of submarine telecommunications rests upon a legal patchwork pieced together across more than a century, anchored initially by the 1884 Paris Convention and expanded inside the 1982 United Nations Convention on the Law of the Sea (UNCLOS). Crucially, UNCLOS sharply bifurcates maritime authority according to distance from baselines. Inside coastal states’ twelve-nautical-mile territorial seas, host governments possess near-total sovereignty to mandate cable-corridor zoning, criminalize negligence, and detain offending vessels. Once infrastructure crosses outward into the two-hundred-nautical-mile Exclusive Economic Zone (EEZ) or high seas beyond, however, coastal enforcement powers contract sharply in deference to freedom of navigation.

Paragraph B: That delicate jurisdictional compromise generates acute enforcement asymmetries. While Article 113 of UNCLOS obliges all signatory nations to enact domestic statutes penalizing wilful or culpable negligence causing cable breaks on the high seas, jurisdiction to prosecute falls predominantly upon the offending ship’s flag state—or the perpetrator’s state of nationality—rather than the coastal nation whose data economy suffered disruption. Where vessels sail under lax open registries offering minimal investigative oversight, maritime prosecutors routinely confront vanishing crew logs, shell-company ownership layers, and protracted diplomatic stonewalling that render punitive deterrence largely theoretical.

Paragraph C: Distinguishing accidental negligence from deliberate grey-zone coercion complicates legal attribution even further. Roughly seventy per cent of documented faults globally stem from mundane commercial fishing gear or poorly stowed ship anchors dragged across charted corridors in heavy weather. Yet when a vessel loiters inexplicably above dual redundant fibre trunks, executes repeated figure-eight manoeuvres with automatic identification transponders disabled, and drops its anchor across multiple parallel systems, proving hostile intent beyond criminal-court thresholds remains notoriously elusive. Without verifiable forensic evidence tying actions to state organs, victimized governments hesitate to invoke armed self-defence doctrines.

Paragraph D: Delays surrounding repair permits compound these vulnerabilities, particularly across contested maritime boundaries. Although UNCLOS affirms freedom to lay and maintain submarine cables beyond territorial waters, several coastal states assert broad environmental or security-review prerogatives requiring weeks of pre-approval documentation before foreign repair ships may enter an EEZ. For landlocked or archipelagic states reliant upon one or two aging trunks, bureaucratic permit friction transforms a routine seventy-two-hour splicing task into a multi-week macroeconomic slowdown affecting banking settlements, telemedicine, and port customs.

Paragraph E: Legal scholars debate competing reform pathways, though multilateral appetite for reopening UNCLOS text remains negligible given fears of unravelling delicately balanced Arctic and deep-seabed compromises. Incremental proposals therefore emphasize bilateral mutual-assistance accords, pre-cleared standby repair treaties granting diplomatic fast-tracking during declared outages, and mandatory port-state inspection rules linking insurance validity to functional transponder logs. Regional frameworks, notably joint seabed surveillance hubs across the Baltic and Indo-Pacific, aim to fuse acoustic arrays with satellite radar imagery so anomalous loitering triggers preventative coast-guard hails before steel hits glass.

Paragraph F: Skeptics nonetheless caution that surveillance technology alone cannot heal institutional fragmentation inside private-public governance. Telecom operators guard exact seabed coordinates as proprietary security secrets while naval commands classify seabed sensor feeds under strict intelligence umbrellas. Bridging that mutual distrust requires statutory safe-harbour clauses shielding commercial consortia from regulatory liability when sharing fault telemetry early—recognizing that undersea resilience constitutes a shared civic utility rather than purely private commercial property.`,
        questions: [
          {
            id: 'cd_reading_p32_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Why flag-state enforcement weakens high-seas accountability',
              'ii. Bureaucratic delays obstructing urgent cable repairs',
              'iii. Shifting legal control across distance-based maritime zones',
              'iv. Incremental remedies avoiding full treaty renegotiation',
              'v. Evidentiary hurdles separating accidents from deliberate sabotage',
              'vi. Overcoming secrecy barriers between firms and navies',
              'vii. Replacing oceanic fibers with diplomatic satellite relays'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph A outlines UNCLOS bifurcating sovereignty between 12-nm territorial seas and 200-nm EEZs/high seas.'
          },
          {
            id: 'cd_reading_p32_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Why flag-state enforcement weakens high-seas accountability',
              'ii. Bureaucratic delays obstructing urgent cable repairs',
              'iii. Shifting legal control across distance-based maritime zones',
              'iv. Incremental remedies avoiding full treaty renegotiation',
              'v. Evidentiary hurdles separating accidents from deliberate sabotage',
              'vi. Overcoming secrecy barriers between firms and navies',
              'vii. Replacing oceanic fibers with diplomatic satellite relays'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph B explains Article 113 reliance on flag states and lax open registries undermining prosecution.'
          },
          {
            id: 'cd_reading_p32_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Why flag-state enforcement weakens high-seas accountability',
              'ii. Bureaucratic delays obstructing urgent cable repairs',
              'iii. Shifting legal control across distance-based maritime zones',
              'iv. Incremental remedies avoiding full treaty renegotiation',
              'v. Evidentiary hurdles separating accidents from deliberate sabotage',
              'vi. Overcoming secrecy barriers between firms and navies',
              'vii. Replacing oceanic fibers with diplomatic satellite relays'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph C contrasts accidental anchor/fishing drags with grey-zone coercion and attribution thresholds.'
          },
          {
            id: 'cd_reading_p32_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Why flag-state enforcement weakens high-seas accountability',
              'ii. Bureaucratic delays obstructing urgent cable repairs',
              'iii. Shifting legal control across distance-based maritime zones',
              'iv. Incremental remedies avoiding full treaty renegotiation',
              'v. Evidentiary hurdles separating accidents from deliberate sabotage',
              'vi. Overcoming secrecy barriers between firms and navies',
              'vii. Replacing oceanic fibers with diplomatic satellite relays'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph D covers coastal permit friction turning 72-hour splices into multi-week outages.'
          },
          {
            id: 'cd_reading_p32_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Why flag-state enforcement weakens high-seas accountability',
              'ii. Bureaucratic delays obstructing urgent cable repairs',
              'iii. Shifting legal control across distance-based maritime zones',
              'iv. Incremental remedies avoiding full treaty renegotiation',
              'v. Evidentiary hurdles separating accidents from deliberate sabotage',
              'vi. Overcoming secrecy barriers between firms and navies',
              'vii. Replacing oceanic fibers with diplomatic satellite relays'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph E argues against reopening UNCLOS and details bilateral accords, standby repair treaties, and regional surveillance.'
          },
          {
            id: 'cd_reading_p32_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Why flag-state enforcement weakens high-seas accountability',
              'ii. Bureaucratic delays obstructing urgent cable repairs',
              'iii. Shifting legal control across distance-based maritime zones',
              'iv. Incremental remedies avoiding full treaty renegotiation',
              'v. Evidentiary hurdles separating accidents from deliberate sabotage',
              'vi. Overcoming secrecy barriers between firms and navies',
              'vii. Replacing oceanic fibers with diplomatic satellite relays'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph F discusses private telecom coordinate secrecy, classified naval feeds, and safe-harbour clauses.'
          },
          {
            id: 'cd_reading_p32_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Coastal states enjoy unrestricted sovereign authority to detain foreign vessels anywhere inside their two-hundred-nautical-mile Exclusive Economic Zone.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states enforcement powers contract sharply outside the 12-nm territorial sea in deference to freedom of navigation.'
          },
          {
            id: 'cd_reading_p32_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'The majority of documented submarine cable interruptions globally result from commercial fishing equipment and anchors.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C states roughly seventy per cent stem from commercial fishing gear or poorly stowed ship anchors.'
          },
          {
            id: 'cd_reading_p32_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Most signatory governments currently favour drafting a wholly new replacement treaty to supersede UNCLOS.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E states multilateral appetite for reopening UNCLOS text remains negligible.'
          },
          {
            id: 'cd_reading_p32_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Statutory safe-harbour protections already exist across every coastal member state of the United Nations.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph F proposes statutory safe-harbour clauses as a needed bridge; it does not state they already exist universally.'
          },
          {
            id: 'cd_reading_p32_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 2: Prosecution of high-seas cable damage typically rests with the offending vessel’s __________.',
            correctAnswer: 'flag state',
            explanation: 'Paragraph B: "falls predominantly upon the offending ship’s flag state".'
          },
          {
            id: 'cd_reading_p32_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 2: Regional seabed surveillance hubs pair acoustic arrays with __________ to catch anomalous loitering.',
            correctAnswer: 'satellite radar',
            explanation: 'Paragraph E: "fuse acoustic arrays with satellite radar imagery".'
          },
          {
            id: 'cd_reading_p32_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 2: To encourage early sharing of fault data, legal experts advocate __________ protecting operators from liability.',
            correctAnswer: 'safe-harbour clauses',
            explanation: 'Paragraph F: "statutory safe-harbour clauses shielding commercial consortia".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Turning Transoceanic Cables into Planetary Seismometers',
        subtitle: 'Harnessing subtle phase distortion inside live optical fibres to monitor earthquakes, whales, and abyssal currents',
        text: `Paragraph A: More than seventy per cent of Earth’s surface lies beneath deep ocean water, leaving conventional terrestrial seismometer networks glaringly blind to megathrust ruptures, submarine landslides, and tsunami genesis until shockwaves strike populated coastlines. Deploying dedicated cabled ocean-bottom observatories resolves that blind spot but carries prohibitive capital outlays exceeding hundreds of millions of dollars per basin. Over the past decade, geophysicists pioneered an ingenious dual-use alternative: repurposing existing dark—or even active commercial—submarine telecommunications fibres as continuous distributed acoustic sensors spanning thousands of kilometres.

Paragraph B: Distributed Acoustic Sensing (DAS) operates on Rayleigh backscattering, an intrinsic optical quirk arising from microscopic density fluctuations frozen inside silica glass during fibre manufacture. When an interrogator unit at a coastal landing station launches ultra-short coherent laser pulses down an unused strand, tiny fractions scatter continuously backward toward the transmitter. Whenever passing seismic shear waves, ocean swells, or propeller wakes flex the cable by fractions of a nanometre, local phase delays shift predictably between successive backscattered echoes. Computing differential phase shifts across virtual gauge lengths transforms one passive glass strand into tens of thousands of closely spaced hydrophones.

Paragraph C: Yet standard DAS interrogation confronts an unyielding attenuation ceiling near one hundred kilometres, confining coverage strictly to nearshore continental margins. To extend observation across entire abyssal basins without severing inline repeaters—which block backward-scattered light through unidirectional optical isolators—researchers developed State of Polarization (SOP) sensing. Rather than injecting experimental pulses into dark strands, SOP monitors minute rotations in the polarization angle of ordinary live carrier lasers carrying paying customer traffic. Although SOP integrates strain cumulatively across long repeater spans, losing fine kilometre-level localization, it detects magnitude-six earthquakes and distant microseisms instantaneously without disrupting commercial uptime or exposing raw packet payloads.

Paragraph D: Marine ecologists quickly recognized unforeseen dividends far beyond solid-earth tectonics. In Arctic fjords and mid-ocean trenches where low-frequency acoustic arrays are scarce, DAS captures distinctive fifteen-to-thirty-hertz vocalizations emitted by migrating fin and blue whales, tracking pod headings continuously across months of polar darkness without disturbing marine fauna. Physical oceanographers likewise harvest subtle thermal phase drift to chart internal tidal bores sloshing along underwater canyons and monitor deep-water warming trends along remote shelves lacking moored thermistor chains.

Paragraph E: Transforming opportunistic fibre telemetry into certified early-warning systems nevertheless encounters daunting signal-processing bottlenecks. A single hundred-kilometre cable sampled at one kilohertz generates terabytes of raw strain time-series weekly, overwhelming coastal station storage unless edge-computing algorithms discard ambient surf clatter and shipping rumble locally. Even trickier is mechanical coupling uncertainty: cables buried smoothly inside stiff estuarine mud faithfully record ground acceleration, whereas catenary segments suspended tautly over rocky seafloor crevasses vibrate like plucked guitar strings, exaggerating storm-current resonances while muting vertical fault displacements.

Paragraph F: The governance implications prove equally intricate. Because dual-use fibre sensing reveals subtle acoustic signatures of passing submarines alongside earthquake waves, coastal defense ministries occasionally restrict scientists from accessing continental-shelf interrogator feeds. Establishing internationally audited open-access seismic pipelines—stripping classified high-frequency acoustic bands automatically while publishing low-frequency geophysical spectra openly—may prove essential if humanity intends to convert its commercial glass arteries into genuinely global hazard-warning infrastructure.`,
        questions: [
          {
            id: 'cd_reading_p32_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Dedicated ocean-bottom cabled observatories are widely considered inexpensive enough to instrument every major ocean basin.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states dedicated cabled observatories carry prohibitive capital outlays exceeding hundreds of millions of dollars per basin.'
          },
          {
            id: 'cd_reading_p32_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Rayleigh backscattering relies on microscopic density irregularities created during silica fibre manufacturing.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B states it arises from microscopic density fluctuations frozen inside silica glass during fibre manufacture.'
          },
          {
            id: 'cd_reading_p32_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'State of Polarization sensing pinpoints earthquake epicentres more precisely along short distances than Distributed Acoustic Sensing.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C says SOP integrates strain cumulatively across long spans, "losing fine kilometre-level localization".'
          },
          {
            id: 'cd_reading_p32_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Using State of Polarization sensing requires shutting down live commercial internet traffic and inspecting user packets.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C says it detects signals instantaneously "without disrupting commercial uptime or exposing raw packet payloads".'
          },
          {
            id: 'cd_reading_p32_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Submarine cables suspended tightly above rocky seafloor crevasses accurately dampen storm-current interference.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E says suspended catenary segments vibrate like plucked guitar strings, "exaggerating storm-current resonances".'
          },
          {
            id: 'cd_reading_p32_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph explains why unidirectional components prevent standard DAS from crossing deep ocean basins?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'C',
            explanation: 'Paragraph C explains inline repeaters block backward-scattered light through unidirectional optical isolators.'
          },
          {
            id: 'cd_reading_p32_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph describes biological and physical-oceanography research enabled by fibre sensing?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D covers tracking fin/blue whales and charting internal tidal bores and thermal trends.'
          },
          {
            id: 'cd_reading_p32_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph proposes stripping high-frequency acoustic data to resolve national security objections?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F proposes stripping classified high-frequency bands automatically while publishing low-frequency spectra openly.'
          },
          {
            id: 'cd_reading_p32_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'What physical quantity does a DAS interrogator actually compute to emulate virtual hydrophones?',
            options: [
              'A. Fluctuations in high-voltage direct current from shore stations.',
              'B. Differential phase shifts between consecutive backscattered laser echoes.',
              'C. Radio-frequency emissions from nearby whale pods.',
              'D. Acoustic speed changes across steel armour outer jackets.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph B states computing differential phase shifts across virtual gauge lengths transforms one strand into virtual hydrophones.'
          },
          {
            id: 'cd_reading_p32_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'Why do edge-computing filters matter at coastal fibre-sensing landing stations?',
            options: [
              'A. They prevent inline beryllium-copper repeaters from overheating.',
              'B. They discard irrelevant background noise to manage huge weekly data volumes.',
              'C. They replace subsea ploughs during shallow continental-shelf burial.',
              'D. They block commercial packets from reaching international servers.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E notes terabytes of weekly data overwhelm storage unless edge-computing algorithms discard ambient surf clatter and shipping rumble.'
          },
          {
            id: 'cd_reading_p32_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'What primary tension does Paragraph F identify regarding continental-shelf interrogator feeds?',
            options: [
              'A. Environmental agencies ban passive optical monitoring near whale routes.',
              'B. Military sensitivities over submarine acoustics restrict scientific access.',
              'C. Commercial consortia demand exclusive rights to publish earthquake alerts.',
              'D. High-frequency signals damage fragile marine sediments.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F states defense ministries occasionally restrict scientists because dual-use sensing reveals submarine acoustic signatures.'
          },
          {
            id: 'cd_reading_p32_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Standard DAS interrogation hits a firm range limit near __________ kilometres.',
            correctAnswer: 'one hundred',
            explanation: 'Paragraph C: "unyielding attenuation ceiling near one hundred kilometres".'
          },
          {
            id: 'cd_reading_p32_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Marine ecologists monitor low-frequency whale calls during continuous months of __________.',
            correctAnswer: 'polar darkness',
            explanation: 'Paragraph D: "tracking pod headings continuously across months of polar darkness".'
          },
          {
            id: 'cd_reading_p32_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: Which devices block backward-scattered light inside inline cable repeaters?',
            correctAnswer: 'unidirectional optical isolators',
            explanation: 'Paragraph C: "which block backward-scattered light through unidirectional optical isolators".'
          }
        ]
      }
    ]
  })
];
