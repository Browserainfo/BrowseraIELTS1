/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildAcademicReadingTest } from './helpers';

export const READING_BATCH_12: TestItem[] = [
  // =========================================================================
  // TEST 33 (ULTRA-HARD / BAND 8-9): cd_reading_p33
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p33',
    testNumber: 33,
    testType: 'practice',
    title: 'CD-IELTS Practice 33: Archaeometallurgy & Bronze Age Tin Networks',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on arsenical copper metallurgy, Uluburun isotopic provenancing, and early Anatolian crucible thermodynamics.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Arsenical Copper Before the Advent of Tin Bronze',
        subtitle: 'Reassessing whether early Chalcolithic alloys reflected deliberate chemistry or fortuitous ore geology',
        text: `Paragraph A: Textbook narratives of technological progress routinely frame the transition from hammered native copper to tin bronze as a swift, linear leap in human ingenuity. Archaeological metallurgy, however, reveals a far messier intermediate chapter lasting over a millennium across Anatolia, the Caucasus, and the Iranian Plateau: the widespread manufacture of arsenical copper. Containing anywhere between one and seven per cent arsenic by weight, these silvery alloys achieved markedly greater tensile hardness after cold hammering, lowered molten viscosity for intricate lost-wax castings, and resisted brittle blowholes far better than unalloyed copper ingots.

Paragraph B: Whether Chalcolithic smiths consciously blended arsenic-bearing minerals to obtain superior blades—or inadvertently exploited polymetallic deposits containing mixed copper and arsenic sulphides—remains fiercely debated. Advocates of accidental production stress the stark absence of isolated metallic arsenic lumps in workshop hoards and the notorious volatility of arsenic trioxide vapour during open-hearth roasting. Once temperatures exceed six hundred degrees Celsius, arsenic compounds sublimate aggressively into toxic white plumes, explaining why concentrations vary wildly even inside artefacts cast from contiguous crucible pours.

Paragraph C: Counter-evidence pointing toward empirical craft mastery emerges from compositional sorting inside elite funerary assemblages. Excavators at Arslantepe in eastern Anatolia and Nahal Mishmar in the Judean Desert documented striking functional differentiation: ceremonial sceptres, maceheads, and prestige halberds consistently retain elevated arsenic-plus-antimony signatures imparting a gleaming pale sheen, whereas mundane flat axes forged in adjacent strata exhibit far leaner impurities. Because replicating that silvery hue across distinct workshops presupposes careful selection of grey-tinted fahlore veins over bright green malachite, many archaeometallurgists now describe the process as intentional mineral-level selection rather than modern stoichiometric alloying.

Paragraph D: Equally compelling is the occupational hazard borne by ancient founders. Forensic bioarchaeology across Early Bronze Age cemeteries occasionally detects elevated arsenic burdens inside hair shafts and cortical bone alongside telltale periosteal lesions indicative of chronic heavy-metal toxicity. The gradual abandonment of arsenical alloys in favour of tin bronze around the late third millennium BCE may therefore owe less to pure mechanical superiority—properly work-hardened arsenical copper rivals ten-per-cent tin bronze in edge durability—than to two pragmatic pressures: predictable metallurgical repeatability and reduced acute poisoning inside enclosed casting halls.

Paragraph E: Nevertheless, caution restrains sweeping economic generalizations. In regions such as the central Andes and parts of Iberia, smiths retained arsenical copper for centuries even after trade contacts introduced alternative metals, underscoring that resource availability and cultural aesthetics—not strictly mechanical optimization—governed adoption curves. A shimmering blade signifying lineage prestige routinely outranked marginal gains in fracture toughness.

Paragraph F: Modern synchrotron micro-X-ray fluorescence mapping now settles lingering ambiguities surrounding surface enrichment. Early assays accidentally mistook arsenic-rich outer skins—naturally formed when eutectic phases sweat outward during solidification, a quirk termed inverse segregation—for deliberate silver plating. Scanning intact cross-sections non-destructively lets specialists distinguish authentic bulk alloy choices from thermal cooling artefacts.`,
        questions: [
          {
            id: 'cd_reading_p33_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Arsenical copper lowered casting viscosity compared with pure copper.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph A states arsenical alloys lowered molten viscosity for intricate lost-wax castings and resisted blowholes.'
          },
          {
            id: 'cd_reading_p33_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Excavators frequently uncover pure solid lumps of refined metallic arsenic stored beside Chalcolithic furnaces.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph B highlights the stark absence of isolated metallic arsenic lumps in workshop hoards.'
          },
          {
            id: 'cd_reading_p33_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'At Arslantepe, ceremonial weapons showed higher arsenic-plus-antimony ratios than ordinary utility axes.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph C notes prestige items retain elevated arsenic-plus-antimony signatures while mundane flat axes show leaner impurities.'
          },
          {
            id: 'cd_reading_p33_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Work-hardened arsenical copper always snapped far more easily than ten-per-cent tin bronze.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph D states properly work-hardened arsenical copper rivals ten-per-cent tin bronze in edge durability.'
          },
          {
            id: 'cd_reading_p33_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Central Andean founders abandoned arsenical copper immediately upon first hearing about tin bronze.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph E says smiths in the central Andes and Iberia retained arsenical copper for centuries after trade contacts introduced alternatives.'
          },
          {
            id: 'cd_reading_p33_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'Inverse segregation creates an arsenic-depleted outer rim when cooling proceeds slowly.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph F defines inverse segregation as arsenic-rich outer skins sweating outward during solidification.'
          },
          {
            id: 'cd_reading_p33_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Smiths seeking silvery blades selected grey-tinted __________ instead of bright green malachite.',
            correctAnswer: 'fahlore veins',
            explanation: 'Paragraph C: "careful selection of grey-tinted fahlore veins over bright green malachite".'
          },
          {
            id: 'cd_reading_p33_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Above six hundred degrees Celsius, volatile arsenic escapes as toxic __________.',
            correctAnswer: 'white plumes',
            explanation: 'Paragraph B: "sublimate aggressively into toxic white plumes".'
          },
          {
            id: 'cd_reading_p33_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Elevated arsenic in skeletons appears alongside bone damage termed __________.',
            correctAnswer: 'periosteal lesions',
            explanation: 'Paragraph D: "telltale periosteal lesions indicative of chronic heavy-metal toxicity".'
          },
          {
            id: 'cd_reading_p33_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Early chemical assays mistook inverse segregation skins for intentional __________.',
            correctAnswer: 'silver plating',
            explanation: 'Paragraph F: "mistook arsenic-rich outer skins... for deliberate silver plating".'
          },
          {
            id: 'cd_reading_p33_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why do specialists now favour describing Chalcolithic alloy production as "mineral-level selection"?',
            options: [
              'A. Smiths weighed pure metallic elements on standardized brass scales.',
              'B. Smiths intentionally chose distinct coloured ores without isolating pure arsenic.',
              'C. Miners never encountered mixed sulphide veins anywhere in Anatolia.',
              'D. Tin bronze always preceded arsenical copper in regional stratigraphy.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C describes careful selection of grey-tinted fahlore veins over green malachite rather than modern stoichiometric alloying.'
          },
          {
            id: 'cd_reading_p33_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'According to Paragraph D, what pragmatic factors favoured switching to tin bronze?',
            options: [
              'A. Lower melting points and abundant local arsenic veins.',
              'B. Greater metallurgical consistency and reduced acute workshop poisoning.',
              'C. Elimination of cold hammering during blade finishing.',
              'D. Dramatic increases in prestige silvery surface lustre.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph D cites predictable metallurgical repeatability and reduced acute poisoning inside enclosed casting halls.'
          },
          {
            id: 'cd_reading_p33_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: Which modern imaging technique maps intact cross-sections non-destructively?',
            correctAnswer: 'micro-X-ray fluorescence',
            explanation: 'Paragraph F: "synchrotron micro-X-ray fluorescence mapping... Scanning intact cross-sections non-destructively".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Provenancing the Uluburun Cargo via Lead Isotopes',
        subtitle: 'Mapping Bronze Age long-distance supply lines from a fourteenth-century-BCE shipwreck',
        text: `Paragraph A: Resting fifty metres beneath clear Mediterranean waters off southern Turkey, the Late Bronze Age shipwreck at Uluburun yielded an astonishing snapshot of palatial diplomacy around 1300 BCE. Alongside carved hippopotamus ivory, Baltic amber beads, and cobalt-blue glass ingots, marine archaeologists recovered ten metric tons of raw copper stacked in distinctive oxhide shapes paired with one full ton of pure metallic tin—precisely the ten-to-one stoichiometric ratio required to manufacture eleven tons of high-grade bronze, sufficient to equip an entire regional army.

Paragraph B: Tracing where those raw metals originated relied initially on lead-isotope analysis (LIA), exploiting a geological clock frozen when ore veins crystallized millions of years ago. Because heavy isotopes of lead—²⁰⁴Pb, ²⁰⁶Pb, ²⁰⁷Pb, and ²⁰⁸Pb—do not fractionate detectably during smelting or remelting, ratios measured inside trace lead impurities of ancient copper ingots act as geochemical fingerprints linking finished cargoes directly to distant ore bodies. By comparing Uluburun oxhide slabs against Mediterranean reference databases, geochemists conclusively matched the overwhelming majority of copper ingots to mines clustered around the Troodos Mountains in Cyprus.

Paragraph C: Pinpointing the accompanying tin ingots proved vastly more vexing—a conundrum known across archaeology as the "tin problem." Cassiterite, the primary tin oxide ore, occurs exceedingly rarely across the eastern Mediterranean and Levant, implying Bronze Age palaces sustained vast overland caravans hauling ingots thousands of kilometres. Yet cassiterite inherently contains negligible lead impurities, frequently causing lead-isotope signatures to overlap ambiguously across distant districts from Cornwall to the Taurus Mountains and Central Asia.

Paragraph D: Breakthrough clarity arrived only after analysts shifted to measuring tin’s own stable isotope ratios (δ¹²⁴Sn) alongside trace-element suites of indium, tungsten, and niobium. Surprisingly, tin ingots recovered from Uluburun clustered tightly into two divergent geological sources. Roughly two-thirds matched hydrothermal cassiterite veins in the Mushiston district of Uzbekistan—situated deep along high-altitude trails later woven into the Silk Road—while the remaining third aligned with deposits mined along the Taurus highlands of south-central Anatolia.

Paragraph E: Skeptical archaeologists caution against equating raw cargo signatures with simplistic centralized state monopolies. Remelting scrap bronze across palatial workshops blends distinct geological fingerprints, blurring isotopic boundaries whenever recycling intensifies during economic turmoil. Moreover, the extraordinary cultural heterogeneity of the Uluburun galley—bearing Cypriot pottery, Mycenaean seals, Levantine weights, and northern Balkan weapons—hints that private entrepreneurial merchants collaborated alongside royal emissaries rather than operating exclusively inside rigid palace-run shipping fleets.

Paragraph F: Beyond resolving long-standing supply puzzles, the Uluburun assemblage reframes Bronze Age geopolitics around fragility. Sustaining bronze weaponry and agricultural ploughs demanded uninterrupted peace across overlapping geopolitical spheres stretching from Central Asian mountains to Aegean shipyards. When cascading droughts, migrations, and trade embargoes severed tin routes around 1200 BCE, the resulting Late Bronze Age collapse accelerated societies’ pragmatic pivot toward locally abundant iron ores requiring no fragile transcontinental tin caravans.`,
        questions: [
          {
            id: 'cd_reading_p33_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Unravelling the eastern Mediterranean tin enigma',
              'ii. Isotopic fingerprints confirming Cypriot copper origins',
              'iii. Geopolitical fragility exposed by distant supply chains',
              'iv. Caution against overlooking metal recycling and private trade',
              'v. A calibrated royal bronze cargo preserved off Turkey',
              'vi. Dual tin provenances traced to Central Asia and Anatolia',
              'vii. Radiocarbon calibration of sunken timber planks'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph A describes the Uluburun wreck holding 10 tons copper and 1 ton tin in the exact 10:1 bronze ratio.'
          },
          {
            id: 'cd_reading_p33_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Unravelling the eastern Mediterranean tin enigma',
              'ii. Isotopic fingerprints confirming Cypriot copper origins',
              'iii. Geopolitical fragility exposed by distant supply chains',
              'iv. Caution against overlooking metal recycling and private trade',
              'v. A calibrated royal bronze cargo preserved off Turkey',
              'vi. Dual tin provenances traced to Central Asia and Anatolia',
              'vii. Radiocarbon calibration of sunken timber planks'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph B explains lead-isotope analysis tracing Uluburun copper ingots to the Troodos Mountains in Cyprus.'
          },
          {
            id: 'cd_reading_p33_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Unravelling the eastern Mediterranean tin enigma',
              'ii. Isotopic fingerprints confirming Cypriot copper origins',
              'iii. Geopolitical fragility exposed by distant supply chains',
              'iv. Caution against overlooking metal recycling and private trade',
              'v. A calibrated royal bronze cargo preserved off Turkey',
              'vi. Dual tin provenances traced to Central Asia and Anatolia',
              'vii. Radiocarbon calibration of sunken timber planks'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph C defines the "tin problem" and why cassiterite undermines lead-isotope provenancing.'
          },
          {
            id: 'cd_reading_p33_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Unravelling the eastern Mediterranean tin enigma',
              'ii. Isotopic fingerprints confirming Cypriot copper origins',
              'iii. Geopolitical fragility exposed by distant supply chains',
              'iv. Caution against overlooking metal recycling and private trade',
              'v. A calibrated royal bronze cargo preserved off Turkey',
              'vi. Dual tin provenances traced to Central Asia and Anatolia',
              'vii. Radiocarbon calibration of sunken timber planks'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph D traces two-thirds of tin ingots to Mushiston in Uzbekistan and one-third to the Taurus highlands.'
          },
          {
            id: 'cd_reading_p33_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Unravelling the eastern Mediterranean tin enigma',
              'ii. Isotopic fingerprints confirming Cypriot copper origins',
              'iii. Geopolitical fragility exposed by distant supply chains',
              'iv. Caution against overlooking metal recycling and private trade',
              'v. A calibrated royal bronze cargo preserved off Turkey',
              'vi. Dual tin provenances traced to Central Asia and Anatolia',
              'vii. Radiocarbon calibration of sunken timber planks'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph E warns that bronze recycling blurs isotope boundaries and diverse objects point to private merchants.'
          },
          {
            id: 'cd_reading_p33_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Unravelling the eastern Mediterranean tin enigma',
              'ii. Isotopic fingerprints confirming Cypriot copper origins',
              'iii. Geopolitical fragility exposed by distant supply chains',
              'iv. Caution against overlooking metal recycling and private trade',
              'v. A calibrated royal bronze cargo preserved off Turkey',
              'vi. Dual tin provenances traced to Central Asia and Anatolia',
              'vii. Radiocarbon calibration of sunken timber planks'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph F links severed transcontinental tin routes around 1200 BCE to the pivot toward local iron.'
          },
          {
            id: 'cd_reading_p33_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Lead isotope ratios shift dramatically when copper ore undergoes high-temperature smelting.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B explicitly states lead isotopes do not fractionate detectably during smelting or remelting.'
          },
          {
            id: 'cd_reading_p33_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Geological cassiterite ore typically carries high concentrations of trace lead impurities.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C states cassiterite inherently contains negligible lead impurities.'
          },
          {
            id: 'cd_reading_p33_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'All tin ingots salvaged from Uluburun originated from a single mine inside southwestern Britain.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D assigns roughly two-thirds to Uzbekistan and one-third to Anatolia.'
          },
          {
            id: 'cd_reading_p33_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Switching toward iron after 1200 BCE eliminated dependence on fragile long-distance tin supply networks.',
            correctAnswer: 'YES',
            explanation: 'Paragraph F notes societies pivoted toward locally abundant iron ores requiring no fragile transcontinental tin caravans.'
          },
          {
            id: 'cd_reading_p33_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Ten tons of copper travelled in distinctive __________ shapes aboard Uluburun.',
            correctAnswer: 'oxhide',
            explanation: 'Paragraph A: "raw copper stacked in distinctive oxhide shapes".'
          },
          {
            id: 'cd_reading_p33_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Specialists bypassed lead-isotope overlap by measuring tin’s stable isotopes alongside indium, tungsten, and __________.',
            correctAnswer: 'niobium',
            explanation: 'Paragraph D: "trace-element suites of indium, tungsten, and niobium".'
          },
          {
            id: 'cd_reading_p33_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Frequent __________ blurs isotopic signatures across reused Bronze Age metals.',
            correctAnswer: 'recycling',
            explanation: 'Paragraph E: "blurring isotopic boundaries whenever recycling intensifies during economic turmoil".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Thermodynamics of Early Anatolian Crucible Smelting',
        subtitle: 'Experimental reconstructions overturn assumptions that monumental shaft furnaces came first',
        text: `Paragraph A: Classical archaeological models envisioned early copper smelting progressing briskly inside tall, permanent masonry shaft furnaces fed by bellows and lined with sacrificial slag pits. Yet excavations across fourth-millennium-BCE sites in central and eastern Anatolia repeatedly fail to uncover monumental chimneys—turning up instead shallow clay bowls scarcely wider than soup plates alongside thick-walled ceramic crucibles vitrified exclusively along their inner rims. For decades, puzzled fieldworkers interpreted those humble vessels merely as remelting pots used to refine already-smelted ingots shipped from elsewhere.

Paragraph B: Petrographic thin-section microscopy combined with replication experiments demolished that minimalist view. Examined under polarized light, glassy slag crusts clinging inside crucible interiors reveal trapped prills of unreduced sulphide matte, partially reacted cuprite crystals, and dendritic fayalite needles—diagnostic byproducts of active primary ore reduction rather than secondary remelting. Crucially, the exterior bases of those vessels remain surprisingly under-fired and oxidised, proving heat was directed downward into the open mouth via hand-held ceramic blowpipes rather than roaring up beneath the pot.

Paragraph C: That internally heated geometry offered formidable thermodynamic advantages to small-scale household metallurgists. Because copper-oxide reduction demands simultaneously sustaining temperatures near eleven hundred degrees Celsius and oxygen-poor reducing atmospheres, firing directly from above through glowing charcoal blankets minimized conductive heat loss to surrounding earthen floors. Blowpipe operators could visually monitor colour shifts inside the flame plume, moderating airflow effortlessly to prevent accidental re-oxidation that would lock metallic droplets permanently inside viscous glassy slag.

Paragraph D: Scaling up forced decisive trade-offs. Open crucibles excel at extracting modest batches of pure copper from rich, low-iron malachite ores because minimal iron silicate slag forms to trap metallic prills. Once easily accessible surface carbonate veins thinned out, miners dug deeper into complex iron-sulphide chalcopyrite lodes. Processing leaner sulphide ores generated copious sticky slag requiring higher fluidity, longer residence times, and systematic roasting stages to burn off excess sulphur—demands exceeding the thermal budget of tiny blowpipe bowls and eventually ushering in taller slag-tapping shaft furnaces.

Paragraph E: Intriguingly, microscopic inclusions inside Anatolian crucible slag expose unexpected labour organization. Replicating sustained eleven-hundred-degree blowpipe blasts requires rotating teams of three to four lungs puffing rhythmically for hours—an exhausting physiological exertion yielding scarcely a few hundred grams of usable metal per charge. Early smelting therefore resembled collaborative seasonal theatre embedded inside agrarian village rhythms, rather than solitary full-time smiths sequestered inside specialized industrial quarters.

Paragraph F: The broader epistemological lesson reverberates far beyond archaeometallurgy. Field archaeologists frequently equate technological sophistication strictly with monumental architectural permanence. Yet crucible smelting demonstrates that modest, ephemeral ceramic kits could master remarkably tight redox chemistry through embodied sensory expertise—leaving almost invisible archaeological footprints that misled generations of scholars expecting smokestacks.`,
        questions: [
          {
            id: 'cd_reading_p33_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Fourth-millennium-BCE Anatolian sites typically contain towering stone shaft-furnace chimneys.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states excavations repeatedly fail to uncover monumental chimneys, finding shallow clay bowls and ceramic crucibles instead.'
          },
          {
            id: 'cd_reading_p33_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Under-fired oxidised outer bases prove that ancient crucible workers lit fires exclusively beneath the ceramic pots.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B states under-fired exterior bases prove heat was directed downward into the open mouth via blowpipes.'
          },
          {
            id: 'cd_reading_p33_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Glowing charcoal blankets helped maintain oxygen-poor conditions inside internally heated crucibles.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C notes firing downward through glowing charcoal blankets sustained oxygen-poor reducing atmospheres and cut floor heat loss.'
          },
          {
            id: 'cd_reading_p33_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Deeper chalcopyrite sulphide ores produced far less viscous slag than rich surface malachite veins.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D says sulphide ores generated copious sticky slag requiring higher fluidity and systematic roasting.'
          },
          {
            id: 'cd_reading_p33_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Blowpipe smelting experiments yield tens of kilograms of finished copper inside a single afternoon.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E says exhausting team exertion yields scarcely a few hundred grams of usable metal per charge.'
          },
          {
            id: 'cd_reading_p33_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph mentions microscopic minerals proving primary ore smelting happened inside crucibles?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'B',
            explanation: 'Paragraph B cites trapped sulphide matte prills, cuprite crystals, and dendritic fayalite needles.'
          },
          {
            id: 'cd_reading_p33_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph highlights why rotating human teams were needed for sustained airflow?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'E',
            explanation: 'Paragraph E explains rotating teams of three to four people were physiologically required to sustain blowpipe blasts.'
          },
          {
            id: 'cd_reading_p33_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph critiques scholars for tying technological skill strictly to monumental ruins?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F notes fieldworkers often equate sophistication strictly with monumental architectural permanence.'
          },
          {
            id: 'cd_reading_p33_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'Why did archaeologists initially misclassify Anatolian vitrified crucibles?',
            options: [
              'A. They assumed primary reduction required massive permanent shaft furnaces.',
              'B. They lacked access to sites inside central and eastern Anatolia.',
              'C. They found written tablets explicitly identifying the bowls as cooking pots.',
              'D. The ceramic rims contained zero microscopic traces of copper.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraphs A–B explain models expected tall shaft furnaces, so small crucibles were mistaken for secondary remelting pots.'
          },
          {
            id: 'cd_reading_p33_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'How did blowpipe operators visually avoid accidental re-oxidation?',
            options: [
              'A. By burying crucibles under damp clay slabs.',
              'B. By tracking subtle colour changes inside the flame plume and moderating airflow.',
              'C. By dropping pure tin lumps directly into cooling water.',
              'D. By extinguishing all charcoal embers every ten minutes.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C states operators monitored colour shifts inside the flame plume and moderated airflow.'
          },
          {
            id: 'cd_reading_p33_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'What geological depletion eventually drove the shift toward taller shaft furnaces?',
            options: [
              'A. Exhaustion of easily accessible low-iron surface malachite veins.',
              'B. Total disappearance of clay suitable for ceramic crucibles.',
              'C. Prohibition of household hearths by Bronze Age kings.',
              'D. Sudden scarcity of charcoal fuel throughout Anatolia.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph D states once rich surface carbonate veins thinned, deeper iron-sulphide chalcopyrite required roasting and taller slag-tapping furnaces.'
          },
          {
            id: 'cd_reading_p33_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Slag crusts examined under polarized light contained needles of dendritic __________.',
            correctAnswer: 'fayalite',
            explanation: 'Paragraph B: "dendritic fayalite needles".'
          },
          {
            id: 'cd_reading_p33_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Deeper chalcopyrite smelting demanded prior roasting stages to expel excess __________.',
            correctAnswer: 'sulphur',
            explanation: 'Paragraph D: "systematic roasting stages to burn off excess sulphur".'
          },
          {
            id: 'cd_reading_p33_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: Roughly how hot (in degrees Celsius) must copper-oxide reduction stay?',
            correctAnswer: 'eleven hundred degrees',
            explanation: 'Paragraph C: "temperatures near eleven hundred degrees Celsius".'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // TEST 34 (ULTRA-HARD / BAND 8-9): cd_reading_p34
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p34',
    testNumber: 34,
    testType: 'practice',
    title: 'CD-IELTS Practice 34: Quantum Optics & Gravitational-Wave Interferometry',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on Michelson thermal mirror noise, squeezed vacuum states, and Newtonian gravity-gradient isolation.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Measuring Spacetime Ripples Smaller Than a Proton',
        subtitle: 'Why thermal Brownian trembling inside fused-silica optics limits interferometric discovery',
        text: `Paragraph A: When colliding black holes distort spacetime a billion light-years away, the resulting gravitational wave stretches and compresses four-kilometre interferometer arms by barely one ten-thousandth the diameter of a single atomic nucleus. Achieving such breathtaking sensitivity requires orchestrating laser light inside ultra-high-vacuum stainless tubes so quietly that passing freight trains, crashing ocean surf, and even minute microscopic vibrations inside the glass mirrors themselves fail to swamp authentic astrophysical chirps.

Paragraph B: Inside laser interferometers modeled on Albert Michelson’s classic split-beam geometry, a coherent infrared beam divides equally down two perpendicular paths, bounces dozens of times inside resonant Fabry-Perot optical cavities, and recombines destructively at a photodiode port. Under undisturbed quiescence, returning waves cancel cleanly into near darkness; any minuscule arm-length differential caused by a passing spacetime strain leaks a measurable pulse of photons onto the output detector.

Paragraph C: Counterintuitively, the most formidable mid-frequency noise ceiling between forty and three hundred hertz originates not from external earthquakes, but from microscopic atomic agitation inside each forty-kilogram fused-silica mirror and its reflective dielectric coating. At room temperature, thermal energy induces relentless Brownian motion across alternating thin-film layers of silica and tantala deposited to achieve 99.9995-per-cent reflectivity. Because optical coatings exhibit dramatically higher mechanical internal friction than underlying bulk glass substrates, microscopic jitters across those hair-thin films dominate overall detector blur.

Paragraph D: Materials physicists confront an agonizing optical trade-off when engineering quieter replacements. Crystalline coatings—such as epitaxially grown gallium arsenide sandwiched with aluminium gallium arsenide—cut mechanical loss nearly tenfold compared with amorphous tantala films, drastically calming room-temperature thermal chatter. Yet scaling wafer-grown crystals up to forty-centimetre diameter substrates without warping surface flatness or introducing stray optical scattering remains enormously taxing, while sapphire substrates proposed for cryogenic detectors require entirely new laser wavelengths that invalidate decades of silica-based infrastructure.

Paragraph E: Beam geometry offers a partial workaround independent of coating chemistry. Widening laser spot radii across mirror faces averages out uncorrelated microscopic jitter across a broader surface patch, suppressing effective Brownian readout variance inversely with beam width. Yet wider spots heighten diffraction clipping losses at mirror rims unless test masses themselves grow dramatically heavier—exacerbating suspension complexity and polishing costs inside already cramped vacuum chambers.

Paragraph F: Beyond technical heroics, next-generation observatories illustrate how frontier physics migrates steadily from pure theoretical elegance toward exquisite materials craftsmanship. Expanding gravitational-wave detection radii merely twofold—tripling cosmic event rates across eightfold greater spatial volume—depends ultimately upon suppressing picometre-scale friction inside glassy layers scarcely thicker than a wavelength of visible light.`,
        questions: [
          {
            id: 'cd_reading_p34_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'A passing gravitational wave alters four-kilometre interferometer arms by less than the width of an atomic nucleus.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph A states waves alter arms by barely one ten-thousandth the diameter of a single atomic nucleus.'
          },
          {
            id: 'cd_reading_p34_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'In an undisturbed interferometer, returning laser waves reinforce constructively to produce maximum detector brightness.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph B states they recombine destructively and cancel cleanly into near darkness.'
          },
          {
            id: 'cd_reading_p34_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Bulk fused-silica glass substrates exhibit higher mechanical internal friction than their thin dielectric coatings.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C states optical coatings exhibit dramatically higher mechanical internal friction than bulk glass substrates.'
          },
          {
            id: 'cd_reading_p34_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Crystalline gallium arsenide coatings lower mechanical loss roughly tenfold relative to amorphous tantala films.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D explicitly reports crystalline coatings cut mechanical loss nearly tenfold compared with amorphous tantala.'
          },
          {
            id: 'cd_reading_p34_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Current crystal-growing factories can routinely produce flawless two-metre gallium arsenide mirrors.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph D notes scaling wafer-grown crystals even up to forty centimetres without warping remains enormously taxing.'
          },
          {
            id: 'cd_reading_p34_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'Doubling gravitational-wave detection radius increases observable spatial volume roughly eightfold.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph F notes expanding radii twofold reaches eightfold greater spatial volume.'
          },
          {
            id: 'cd_reading_p34_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Laser beams bounce multiple times inside resonant __________ optical cavities.',
            correctAnswer: 'Fabry-Perot',
            explanation: 'Paragraph B: "resonant Fabry-Perot optical cavities".'
          },
          {
            id: 'cd_reading_p34_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: High-reflectivity films combine silica with alternating layers of __________.',
            correctAnswer: 'tantala',
            explanation: 'Paragraph C: "thin-film layers of silica and tantala".'
          },
          {
            id: 'cd_reading_p34_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Proposed cryogenic detectors would substitute glass mirrors with __________ substrates.',
            correctAnswer: 'sapphire',
            explanation: 'Paragraph D: "sapphire substrates proposed for cryogenic detectors".'
          },
          {
            id: 'cd_reading_p34_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Widening laser beam radii inadvertently raises __________ losses at mirror rims.',
            correctAnswer: 'diffraction clipping',
            explanation: 'Paragraph E: "heighten diffraction clipping losses at mirror rims".'
          },
          {
            id: 'cd_reading_p34_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'What limits interferometer sensitivity most severely between forty and three hundred hertz?',
            options: [
              'A. Distant highway traffic rattling coastal vacuum tubes.',
              'B. Microscopic thermal Brownian agitation inside dielectric mirror coatings.',
              'C. Gradual dimming of infrared laser power plants.',
              'D. Gravitational attraction from orbiting communications satellites.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C states mid-frequency noise originates from Brownian motion across dielectric coating layers.'
          },
          {
            id: 'cd_reading_p34_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'Why do wider laser beams help reduce coating thermal noise?',
            options: [
              'A. They cool mirror surfaces rapidly toward cryogenic temperatures.',
              'B. They average uncorrelated microscopic jitter over a larger mirror area.',
              'C. They eliminate destructive interference at the output port.',
              'D. They lower total mass inside suspended mirror rigs.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E states widening laser spot radii averages out uncorrelated microscopic jitter across a broader surface patch.'
          },
          {
            id: 'cd_reading_p34_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: How do cosmic event rates change if detection radius doubles?',
            correctAnswer: 'tripling',
            explanation: 'Paragraph F: "Expanding gravitational-wave detection radii merely twofold—tripling cosmic event rates across eightfold greater spatial volume".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Squeezed Vacuum States Beyond the Shot-Noise Limit',
        subtitle: 'Manipulating Heisenberg uncertainty ellipses to silence quantum photon chatter',
        text: `Paragraph A: Even inside an imaginary chamber cooled to absolute zero with motionless mirrors, laser interferometers encounter an irreducible quantum barrier dictated by the granular nature of light. Photons strike the output photodiode like independent raindrops drumming a tin roof; random statistical fluctuations in arrival cadence generate high-frequency "shot noise" that masks faint neutron-star mergers. Simply cranking laser power ever higher suppresses fractional shot noise—since signal grows linearly with power while random counts scale merely with its square root—yet intense optical beams introduce an unwelcome penalty.

Paragraph B: That countervailing penalty is quantum radiation-pressure noise. Each rebounding photon transfers microscopic momentum recoil against suspended test masses. Raising circulating optical power into hundreds of kilowatts amplifies photon kicks inside the low-frequency band below fifty hertz, shaking mirrors unpredictably just where massive binary black holes emit their earliest orbital signals. Balancing shot noise against radiation-pressure kickback traps conventional coherent lasers along a theoretical floor known as the Standard Quantum Limit.

Paragraph C: Quantum optics circumvents that stalemate without violating Heisenberg’s uncertainty principle by redistributing noise asymmetrically rather than deleting it outright. Think of quantum uncertainty in phase-amplitude space as a circle representing irreducible area: physicists can squash phase variance along one axis solely by allowing amplitude uncertainty to bulge perpendicularly, preserving constant area. Injecting this engineered "squeezed vacuum" state into the interferometer’s normally dark output port aligns quiet phase fluctuations precisely with gravitational-wave readout channels while dumping noisy amplitude fluctuations into directions the detector ignores.

Paragraph D: Early demonstrations achieved dramatic high-frequency improvements above one hundred hertz, yet degraded sensitivity at lower frequencies where ballooning amplitude noise rattled the suspended mirrors even harder. Overcoming that broadband dilemma demanded frequency-dependent squeezing: rotating the orientation of the squeezing ellipse continuously as frequency falls. Operators achieve this delicate optical spin by bouncing squeezed light off a dedicated three-hundred-metre filter cavity tuned slightly off resonance before entering the main interferometer arms.

Paragraph E: Maintaining squeezed-state purity proves astonishingly fragile against optical loss. Every single percent of light absorbed by dusty mirrors, slightly misaligned lenses, or imperfect photodiodes lets ordinary unsqueezed vacuum leak back inside, erasing delicate quantum correlations irreversibly. Achieving six decibels of broadband squeezing across four-kilometre instruments therefore entails driving aggregate optical losses below single digits—an extraordinary feat of automated alignment robotics.

Paragraph F: Beyond astrophysics, frequency-dependent squeezing demonstrates how once-abstract textbook paradoxes mature into routine engineering utilities. Running quietly round the clock inside modern observatories, squeezed light quietly expands humanity’s cosmic horizon without burning a single extra watt of main laser power—proving clever manipulation of empty space itself rivals pouring billions into ever-longer vacuum pipes.`,
        questions: [
          {
            id: 'cd_reading_p34_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Why extreme precision demands near-zero optical loss',
              'ii. Rearranging uncertainty without breaking quantum rules',
              'iii. Random photon arrival creating high-frequency shot noise',
              'iv. Broadening cosmic reach by sculpting empty space',
              'v. Momentum recoil generating the Standard Quantum Limit',
              'vi. Rotating uncertainty ellipses with filter cavities',
              'vii. Replacing laser interferometers with particle accelerators'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph A introduces high-frequency shot noise caused by random photon arrival counts.'
          },
          {
            id: 'cd_reading_p34_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Why extreme precision demands near-zero optical loss',
              'ii. Rearranging uncertainty without breaking quantum rules',
              'iii. Random photon arrival creating high-frequency shot noise',
              'iv. Broadening cosmic reach by sculpting empty space',
              'v. Momentum recoil generating the Standard Quantum Limit',
              'vi. Rotating uncertainty ellipses with filter cavities',
              'vii. Replacing laser interferometers with particle accelerators'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph B explains radiation-pressure photon recoil balancing shot noise along the Standard Quantum Limit.'
          },
          {
            id: 'cd_reading_p34_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Why extreme precision demands near-zero optical loss',
              'ii. Rearranging uncertainty without breaking quantum rules',
              'iii. Random photon arrival creating high-frequency shot noise',
              'iv. Broadening cosmic reach by sculpting empty space',
              'v. Momentum recoil generating the Standard Quantum Limit',
              'vi. Rotating uncertainty ellipses with filter cavities',
              'vii. Replacing laser interferometers with particle accelerators'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph C describes squeezed vacuum reshaping phase-amplitude uncertainty area without violating Heisenberg’s principle.'
          },
          {
            id: 'cd_reading_p34_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Why extreme precision demands near-zero optical loss',
              'ii. Rearranging uncertainty without breaking quantum rules',
              'iii. Random photon arrival creating high-frequency shot noise',
              'iv. Broadening cosmic reach by sculpting empty space',
              'v. Momentum recoil generating the Standard Quantum Limit',
              'vi. Rotating uncertainty ellipses with filter cavities',
              'vii. Replacing laser interferometers with particle accelerators'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph D introduces frequency-dependent squeezing using a 300-metre filter cavity.'
          },
          {
            id: 'cd_reading_p34_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Why extreme precision demands near-zero optical loss',
              'ii. Rearranging uncertainty without breaking quantum rules',
              'iii. Random photon arrival creating high-frequency shot noise',
              'iv. Broadening cosmic reach by sculpting empty space',
              'v. Momentum recoil generating the Standard Quantum Limit',
              'vi. Rotating uncertainty ellipses with filter cavities',
              'vii. Replacing laser interferometers with particle accelerators'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph E explains how even minor optical loss injects unsqueezed vacuum, demanding single-digit total loss.'
          },
          {
            id: 'cd_reading_p34_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Why extreme precision demands near-zero optical loss',
              'ii. Rearranging uncertainty without breaking quantum rules',
              'iii. Random photon arrival creating high-frequency shot noise',
              'iv. Broadening cosmic reach by sculpting empty space',
              'v. Momentum recoil generating the Standard Quantum Limit',
              'vi. Rotating uncertainty ellipses with filter cavities',
              'vii. Replacing laser interferometers with particle accelerators'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph F summarizes squeezed light expanding reach without adding extra main laser watts.'
          },
          {
            id: 'cd_reading_p34_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Increasing main laser power lowers high-frequency shot noise while simultaneously worsening low-frequency radiation-pressure noise.',
            correctAnswer: 'YES',
            explanation: 'Paragraphs A–B explain higher laser power cuts fractional shot noise while amplifying photon recoil below 50 hertz.'
          },
          {
            id: 'cd_reading_p34_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Squeezed vacuum states eliminate total Heisenberg uncertainty area completely inside the readout beam.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C states it preserves constant uncertainty area by redistributing noise asymmetrically.'
          },
          {
            id: 'cd_reading_p34_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Early frequency-independent squeezing improved sensitivity uniformly across every low-frequency seismic band.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D states early tests degraded sensitivity at lower frequencies where amplitude noise rattled mirrors.'
          },
          {
            id: 'cd_reading_p34_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Automated alignment robotics help limit aggregate optical loss in modern squeezed-light detectors.',
            correctAnswer: 'YES',
            explanation: 'Paragraph E credits automated alignment robotics for keeping aggregate losses below single digits.'
          },
          {
            id: 'cd_reading_p34_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 2: Squeezed vacuum is injected directly into the interferometer’s normally dark __________.',
            correctAnswer: 'output port',
            explanation: 'Paragraph C: "into the interferometer’s normally dark output port".'
          },
          {
            id: 'cd_reading_p34_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 2: Spinning the squeezing ellipse relies on a three-hundred-metre __________ tuned slightly off resonance.',
            correctAnswer: 'filter cavity',
            explanation: 'Paragraph D: "dedicated three-hundred-metre filter cavity tuned slightly off resonance".'
          },
          {
            id: 'cd_reading_p34_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 2: Light absorbed by dusty optics allows ordinary __________ to leak back in and erase correlations.',
            correctAnswer: 'unsqueezed vacuum',
            explanation: 'Paragraph E: "lets ordinary unsqueezed vacuum leak back inside".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Seismic Isolation and Newtonian Gravity-Gradient Noise',
        subtitle: 'Why even unbreakable springs cannot shield terrestrial detectors from shifting subterranean mass',
        text: `Paragraph A: Early gravitational-wave pioneers realized that ground tremors shaking laboratory floors exceed target cosmic signals by nearly twelve orders of magnitude around ten hertz. To filter away relentless microseisms, engineers suspend every forty-kilogram mirror beneath quadruple-stage silica pendulums hung from active hydraulically damped platforms. Because coupled pendulums suppress motion above their resonant frequency proportional to frequency squared per stage, four cascaded stages extinguish mechanical vibration by roughly a hundred millionfold before it ever tugs at reflective glass.

Paragraph B: Yet once mechanical pathways fall virtually silent below ten hertz, detectors collide with an utterly unshieldable physical adversary: Newtonian gravity-gradient noise. Whenever low-frequency Rayleigh waves ripple across adjacent soil, compressing earth slightly tighter here while rarefying rock there, local mass density shifts transiently mere metres from suspended mirrors. Those fluctuating subterranean clumps tug directly upon test masses via instantaneous Newtonian gravity—bypassing steel springs, vacuum walls, and active hydraulic isolation entirely because no physical material blocks gravitational attraction.

Paragraph C: Atmospheric turbulence adds an airborne twin to subterranean density fluctuations. Gusting pressure cells sweeping past observatory rooftops, colliding cumulus updrafts, and wind-driven infrasound pockets shift local air density unpredictably around concrete corner stations. While individually tenuous, the sheer volume of churning air directly overhead generates persistent low-frequency gravitational tugs competing closely with intermediate-mass black hole mergers sweeping quietly between two and ten hertz.

Paragraph D: Rather than attempting impossible physical shielding, physicists pursue subterranean siting paired with real-time noise cancellation. Deep underground tunnels carved hundreds of metres beneath solid crystalline bedrock—the architecture selected for Japan’s KAGRA and Europe’s proposed Einstein Telescope—attenuate surface Rayleigh wave amplitudes exponentially with depth while buffering air-pressure gusts cleanly away from optics. Simultaneously, dense rings of borehole seismometers and barometric sensors monitor local density shifts continuously, feeding predictive Wiener filters that subtract estimated Newtonian pulls mathematically out of detector strain streams.

Paragraph E: Nevertheless, empirical subtraction carries daunting spatial complexity. Homogeneous flat terrain permits accurate density modeling from a few dozen perimeter sensors, whereas heterogeneous fractured rock, fluctuating water tables, and underground karst cavities scatter seismic waves chaotically, requiring hundreds of precisely positioned subterranean probes. Under budget ceilings, misestimating subterranean soil elasticity by even modest margins leaves stubborn residual Newtonian hum masking astrophysical backgrounds.

Paragraph F: Ultimately, Newtonian gravity-gradient noise marks the hard boundary motivating space-based observatories such as the Laser Interferometer Space Antenna (LISA). Freed entirely from shifting rock strata and billowing weather millions of kilometres from Earth’s surface, trailing spacecraft formations open the millihertz cosmic window—listening cleanly to supermassive black hole inspirals forever inaccessible beneath terrestrial skies.`,
        questions: [
          {
            id: 'cd_reading_p34_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Quadruple-stage pendulums amplify mechanical ground motion roughly a hundred millionfold.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states four cascaded stages extinguish mechanical vibration by roughly a hundred millionfold.'
          },
          {
            id: 'cd_reading_p34_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Advanced vacuum steel walls successfully block Newtonian gravitational pulls from compressing soil.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B explicitly states no physical material blocks gravitational attraction.'
          },
          {
            id: 'cd_reading_p34_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Atmospheric infrasound fluctuations create low-frequency noise competing with intermediate-mass black hole signals.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C notes shifting air pockets generate gravitational tugs competing closely with intermediate-mass black hole mergers.'
          },
          {
            id: 'cd_reading_p34_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Fractured bedrock and groundwater cavities simplify predictive density modeling using fewer sensors.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E contrasts simple flat terrain with heterogeneous fractured rock/karst requiring hundreds of probes.'
          },
          {
            id: 'cd_reading_p34_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Space-based observatories like LISA are intended to detect millihertz waves from supermassive black hole inspirals.',
            correctAnswer: 'YES',
            explanation: 'Paragraph F states LISA opens the millihertz cosmic window to supermassive black hole inspirals.'
          },
          {
            id: 'cd_reading_p34_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph explains how moving air masses mimic subterranean gravitational noise?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'C',
            explanation: 'Paragraph C describes pressure cells, cumulus updrafts, and wind-driven infrasound tugging directly via air density shifts.'
          },
          {
            id: 'cd_reading_p34_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph introduces real-time mathematical subtraction using borehole sensors?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D details borehole seismometers and barometers feeding Wiener filters to subtract Newtonian pulls.'
          },
          {
            id: 'cd_reading_p34_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph explains why deep underground siting motivates leaving Earth altogether for millihertz waves?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F identifies Newtonian noise as the hard boundary motivating LISA in space.'
          },
          {
            id: 'cd_reading_p34_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'How does deep bedrock excavation help observatories like KAGRA and the Einstein Telescope?',
            options: [
              'A. Bedrock blocks Newtonian gravity completely via high iron density.',
              'B. Surface Rayleigh wave amplitudes decay rapidly with depth and air gusts are buffered.',
              'C. Deep rock eliminates the need for Fabry-Perot optical cavities.',
              'D. Subterranean chambers boost laser wavelength automatically.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph D notes deep tunnels attenuate surface Rayleigh waves exponentially with depth while buffering air-pressure gusts.'
          },
          {
            id: 'cd_reading_p34_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What limits the accuracy of Wiener-filter Newtonian noise cancellation under heterogeneous terrain?',
            options: [
              'A. Complete absence of low-frequency wind currents near mountains.',
              'B. Chaotic seismic scattering across fractured rock and underground cavities.',
              'C. Excessive reflectivity inside dielectric tantala coatings.',
              'D. Failure of suspended mirrors to respond to Newtonian gravity.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E explains fractured rock, water tables, and karst cavities scatter seismic waves chaotically.'
          },
          {
            id: 'cd_reading_p34_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'Why do terrestrial detectors remain unable to shield against Newtonian noise directly?',
            options: [
              'A. No known physical barrier prevents local gravitational attraction.',
              'B. Silica suspension wires vibrate naturally at millihertz rates.',
              'C. Atmospheric pressure shifts cannot be detected by barometers.',
              'D. Passing freight trains travel faster than seismic shear waves.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph B states no physical material blocks gravitational attraction.'
          },
          {
            id: 'cd_reading_p34_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Each mirror hangs from quadruple-stage __________ pendulums mounted on damped platforms.',
            correctAnswer: 'silica',
            explanation: 'Paragraph A: "quadruple-stage silica pendulums".'
          },
          {
            id: 'cd_reading_p34_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Sensors feed predictive __________ that subtract estimated gravitational pulls from strain streams.',
            correctAnswer: 'Wiener filters',
            explanation: 'Paragraph D: "feeding predictive Wiener filters".'
          },
          {
            id: 'cd_reading_p34_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: Which low-frequency seismic waves shift soil density beside mirrors?',
            correctAnswer: 'Rayleigh waves',
            explanation: 'Paragraph B: "low-frequency Rayleigh waves ripple across adjacent soil".'
          }
        ]
      }
    ]
  })
];
