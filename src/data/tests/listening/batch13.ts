/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildListeningTest } from './helpers';

export const LISTENING_BATCH_13: TestItem[] = [
  // =========================================================================
  // PRACTICE 35 (ULTRA-HARD / BAND 8-9): cd_listening_p35
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p35',
    testNumber: 35,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 35: Hydrographic Survey Charter & Supercritical Extraction',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: survey vessel charter inquiry, historic dockyard retrofit tour, click-language linguistics seminar, and supercritical fluid extraction lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Hydrographic Survey Vessel Charter',
        audioScenario: 'A marine geologist calls a coastal fleet operator to charter a multibeam sonar research boat.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: Coastal Survey Fleet Office]
Operator: Northsea Survey Charters, Graham speaking.
Geologist: Hello Graham. We need a shallow-draft catamaran fitted with multibeam bathymetry sonar for five days inside the Firth next month.
Operator: [[Q1]] Happy to quote. May I note the lead scientist’s surname?
Geologist: It is MacAllister—M-A-C-A-L-L-I-S-T-E-R. Please don't shorten it to Lister on the invoice.
Operator: [[Q2]] MacAllister recorded. Which sonar frequency do your benthic mud maps require?
Geologist: We initially considered two hundred kilohertz, though for crisp boulder detail in shallow water we actually want four hundred kilohertz.
Operator: [[Q3]] We have two vessels carrying that mount. The *Kestrel* is dry-docked for rudder repairs until the twelfth, so I'll assign the *Petrel* instead.
Geologist: Fine—does the *Petrel* carry a winched seabed grab sampler?
Operator: [[Q4]] Yes, an electric A-frame handling up to three hundred fifty kilograms—not the hydraulic five-hundred-kilogram crane on our offshore ship.
Geologist: That covers our box-corer comfortably. What daily charter rate applies including skipper and deckhand?
Operator: [[Q5]] Base rate is two thousand four hundred pounds daily, wait—since university bookings fall under our academic tariff, that trims down to two thousand one hundred pounds excluding fuel.
Geologist: Excellent. Where does the *Petrel* berth for loading gear?
Operator: [[Q6]] Pontoon Seven at the east tidal basin—ignore our brochure listing Pontoon Three, which belongs to wind-farm tenders now.
Geologist: Good to know. Is overnight crew accommodation included aboard?
Operator: [[Q7]] Only three compact bunks sit forward; your four-person team should book shore lodgings—most groups stay at the Harbourmaster guesthouse beside the lighthouse.
Geologist: We'll reserve shore rooms. What marine safety paperwork must we send seven days ahead?
Operator: [[Q8]] Signed risk assessments plus offshore sea-survival certificates for anyone working on the open stern deck.
Geologist: Understood. What weather threshold cancels sailing automatically?
Operator: [[Q9]] Sustained winds above twenty-eight knots or significant wave heights exceeding one point eight metres inside the estuary mouth.
Geologist: Clear enough. What quote reference should finance cite on the purchase order?
Operator: [[Q10]] Disregard draft QS-204; your live charter quote number is QS-681.`,
        questions: [
          { id: 'cd_listening_p35_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Lead scientist surname: __________.', correctAnswer: 'MacAllister', explanation: 'Spelled M-A-C-A-L-L-I-S-T-E-R.' },
          { id: 'cd_listening_p35_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Selected sonar frequency: __________ hundred kilohertz.', correctAnswer: 'four', explanation: 'Switched from 200 kHz to 400 kHz for crisp detail.' },
          { id: 'cd_listening_p35_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Assigned charter vessel: the __________.', correctAnswer: 'Petrel', explanation: 'Kestrel is dry-docked; Petrel assigned.' },
          { id: 'cd_listening_p35_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Electric A-frame capacity: three hundred __________ kilograms.', correctAnswer: 'fifty', explanation: 'Handles up to 350 kg (not offshore 500 kg).' },
          { id: 'cd_listening_p35_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Academic daily charter rate: two thousand one __________ pounds.', correctAnswer: 'hundred', explanation: 'Discounted from £2,400 to £2,100 excluding fuel.' },
          { id: 'cd_listening_p35_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Correct loading berth: Pontoon __________.', correctAnswer: 'Seven', explanation: 'Pontoon Seven (not Pontoon Three).' },
          { id: 'cd_listening_p35_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Recommended shore lodging: __________ guesthouse.', correctAnswer: 'Harbourmaster', explanation: 'Harbourmaster guesthouse beside the lighthouse.' },
          { id: 'cd_listening_p35_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Open-deck staff need offshore __________ certificates.', correctAnswer: 'sea-survival', explanation: 'Offshore sea-survival certificates required seven days ahead.' },
          { id: 'cd_listening_p35_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Sailing cancels above __________-eight knots sustained wind.', correctAnswer: 'twenty', explanation: 'Threshold is 28 knots or 1.8 m waves.' },
          { id: 'cd_listening_p35_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Live purchase-order quote code: __________.', correctAnswer: 'QS-681', explanation: 'Disregard QS-204; live quote is QS-681.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Historic Dockyard Warehouse Retrofit Tour',
        audioScenario: 'A heritage architect guides municipal councillors through a nineteenth-century brick warehouse converted into a low-carbon studio hub.',
        audioDurationSeconds: 470,
        transcript: `[Audio Track 2 - Section 2: Heritage Dockyard Retrofit]
Architect: Welcome inside Grade-II Shed Four. Converting damp Victorian masonry into modern studios without erasing its maritime soul forced us to rethink textbook insulation recipes.
[[Q11]] Many builders reflexively seal old brick inside thick foil-backed foam boards. Doing that here would trap capillary harbour moisture inside lime mortar, rotting ancient Douglas fir beam ends within five years.
[[Q12]] Instead, we applied sixty millimetres of breathable hemp-lime plaster directly onto cleaned inner bricks—absorbing humid swings gently and venting vapour naturally outward.
[[Q13]] Notice the tall cast-iron columns running down both aisles. Fire regulators required sixty-minute intumescent protection, yet wrapping them in plasterboard hid original maker stamps; we coated iron shafts with thin clear-matte fireproofing paint instead.
[[Q14]] Underfoot, suspended Baltic pine floorboards sit atop acoustic rubber cradles decoupling footstep thuds from lower ceramics workshops without concealing historic iron floor plates.
[[Q15]] Heating presented our steepest carbon challenge until hydrogeologists mapped old brick seawater tunnels right beneath Quay B. Open-loop heat pumps now harvest steady ten-degree harbour water—delivering four kilowatts of heat per kilowatt of electricity consumed.
[[Q16]] For natural summer cooling, automated louvres atop the central lantern ridge purge warm air passively via stack ventilation, slashing air-conditioning load by sixty per cent.
[[Q17]] Look carefully at the west steel windows: heritage officers barred aluminium replacements, so glaziers rebuilt slender steel frames fitted with ultra-thin vacuum-insulated double glass barely eight millimetres thick.
[[Q18]] Rainwater draining from copper gutters feeds a forty-thousand-litre underground cistern flushing all studio toilets and watering courtyard birch planters.
[[Q19]] One unexpected bonus during excavation was uncovering intact 1848 slate tally tiles beneath the boiler hearth—now mounted publicly beside the west coffee hatch.
[[Q20]] Remember to sign the visitor log beside the brass capstan before stepping onto the active loading apron where electric fork-trucks operate silently. Please stay inside the painted yellow pedestrian corridor at all times, and wait by the arched courtyard gate if you would like a printed architectural conservation dossier summarizing our carbon-audit figures.`,
        questions: [
          {
            id: 'cd_listening_p35_q11', number: 11, type: 'multiple_choice',
            questionText: 'Why did architects avoid foil-backed foam insulation on Victorian brick?',
            options: ['A. Foam exceeds structural roof limits', 'B. Trapped moisture would rot ancient timber beam ends', 'C. Foam fails modern fire paints', 'D. Brick absorbs solar heat faster than foam'],
            correctAnswer: 'B', explanation: 'Foil-backed foam traps capillary moisture, rotting Douglas fir beam ends.'
          },
          {
            id: 'cd_listening_p35_q12', number: 12, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Breathable inner lining used sixty millimetres of __________ plaster.', correctAnswer: 'hemp-lime', explanation: 'Hemp-lime plaster breathes and buffers humidity.' },
          { id: 'cd_listening_p35_q13', number: 13, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Cast-iron columns carry thin fireproofing __________ instead of plasterboard.', correctAnswer: 'paint', explanation: 'Clear-matte fireproofing paint preserved original maker stamps.' },
          { id: 'cd_listening_p35_q14', number: 14, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Acoustic rubber __________ isolate upper floor footsteps.', correctAnswer: 'cradles', explanation: 'Rubber cradles decouple footstep thuds.' },
          { id: 'cd_listening_p35_q15', number: 15, type: 'multiple_choice',
            questionText: 'How does the warehouse heat studios efficiently year-round?',
            options: ['A. Biomass pellets shipped via barge', 'B. Open-loop heat pumps drawing ten-degree harbour water', 'C. Coal boilers hidden inside Quay B', 'D. Rooftop solar water collectors solely'],
            correctAnswer: 'B', explanation: 'Open-loop heat pumps tap steady 10°C seawater beneath Quay B.'
          },
          { id: 'cd_listening_p35_q16', number: 16, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Automated ridge louvres cool studios passively via __________ ventilation.', correctAnswer: 'stack', explanation: 'Stack ventilation cuts air-conditioning load by 60%.' },
          { id: 'cd_listening_p35_q17', number: 17, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Slender steel frames hold vacuum-insulated double __________.', correctAnswer: 'glass', explanation: 'Eight-millimetre vacuum-insulated double glass.' },
          { id: 'cd_listening_p35_q18', number: 18, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Underground cistern captures roof rainwater from __________ gutters.', correctAnswer: 'copper', explanation: 'Copper gutters feed 40,000-litre cistern.' },
          { id: 'cd_listening_p35_q19', number: 19, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Historic 1848 slate __________ tiles sit near the coffee hatch.', correctAnswer: 'tally', explanation: '1848 slate tally tiles uncovered under boiler hearth.' },
          { id: 'cd_listening_p35_q20', number: 20, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Sign the log beside the brass __________ before exiting.', correctAnswer: 'capstan', explanation: 'Visitor log beside brass capstan warns of electric fork-trucks.' }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Linguistics Seminar on Southern African Click Languages',
        audioScenario: 'Two field linguists (Zoe and Musa) discuss acoustic fieldwork challenges with Dr. Botha.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Phonetics & Field Linguistics Seminar]
Dr. Botha: Zoe, Musa—tell us what overturned your initial acoustic assumptions during your Khoisan click-consonant recordings.
Zoe: [[Q21]] Standard textbooks treat clicks as exotic single popping bursts. Watching ultra-high-speed ultrasound videos of tongue movement revealed something far richer: speakers execute two simultaneous oral closures—front dental or palatal release paired tightly with a dorsal velaric suction seal.
Musa: [[Q22]] And acoustic energy travels astonishingly crisply across windy plains—in fact, hunters historically favoured click-laden whisper registers during stealth tracking precisely because sharp broadband transients carry over dry scrub without booming vocal-cord vibration.
Dr. Botha: [[Q23]] Did background wind wreck your outdoor spectrogram recordings?
Zoe: Wind tore up our omnidirectional clip mics completely! Switching to close-talking cardioid headset capsules sheltered behind wind-jammer fur rescued clean burst spectra up to fourteen kilohertz.
Dr. Botha: [[Q24]] Smart hardware switch. What ethical dilemma cropped up regarding archiving community recordings?
Musa: Several elder consultants wanted younger villagers accessing stories freely, yet resisted letting commercial voice-AI startups scrape raw phonemic corpora without consent or licensing return.
Dr. Botha: [[Q25]] Crucial sovereignty issue—how did you handle data governance?
Zoe: We split deposits into two tiers: an open summary phonology guide alongside restricted WAV master files requiring community council sign-off under indigenous data-care protocols.
Dr. Botha: [[Q26]] Well judged. What grammatical misconception still slows student transcribers?
Musa: Assuming clicks act merely as decorative interjections! In fact, languages like Taa distinguish over eighty click phonemes carrying core dictionary meanings—swapping one click influx flips "river" into "bone" just like swapping p and b in English.
Dr. Botha: [[Q27]] Speaking of transcription, which software streamlined alignment without losing rapid micro-bursts?
Zoe: Praat handled millisecond spectral boundaries cleanly once we lowered window lengths down to five milliseconds, whereas default speech-recognition models dropped clicks completely as background lip-smacks!
Dr. Botha: [[Q28]] Classic algorithmic bias against low-resource phonologies! Did younger bilingual speakers merge any rare lateral click contrasts?
Musa: Slightly—teenagers living near urban radio hubs tended to simplify nasalized lateral series when switching rapidly between vernacular and national schooling languages.
Dr. Botha: [[Q29]] Important contact-induced change. Double-check your International Phonetic Alphabet symbols inside Appendix C—two alveolar clicks accidentally use postalveolar glyphs.
Zoe: [[Q30]] Thank you—I'll audit Appendix C carefully before binding the seminar dossier on Monday.`,
        questions: [
          {
            id: 'cd_listening_p35_q21', number: 21, type: 'multiple_choice',
            questionText: 'What did ultrasound videos reveal about click-consonant articulation?',
            options: ['A. Clicks require zero tongue movement', 'B. Speakers form two simultaneous oral closures with suction', 'C. Only vocal-cord vibration produces bursts', 'D. Clicks disappear inside dry climates'],
            correctAnswer: 'B', explanation: 'Ultrasound showed front release paired with dorsal velaric suction seal.'
          },
          {
            id: 'cd_listening_p35_q22', number: 22, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Hunters used clicks in quiet __________ registers for stealth.', correctAnswer: 'whisper', explanation: 'Sharp transients travel across scrub without booming vocal-cord vibration.' },
          { id: 'cd_listening_p35_q23', number: 23, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Zoe replaced clip mics with cardioid __________ capsules.', correctAnswer: 'headset', explanation: 'Close-talking cardioid headset capsules behind fur rescued clean spectra.' },
          {
            id: 'cd_listening_p35_q24', number: 24, type: 'multiple_choice',
            questionText: 'Why did elders object to open unrestricted audio archiving?',
            options: ['A. Villagers lacked headphones', 'B. Fear of unconsented scraping by commercial voice-AI firms', 'C. Recordings violated copyright on English dictionaries', 'D. Microphone files exceeded university servers'],
            correctAnswer: 'B', explanation: 'Elders resisted commercial voice-AI startups scraping corpora without consent.'
          },
          {
            id: 'cd_listening_p35_q25', number: 25, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Restricted master files follow community council __________ protocols.', correctAnswer: 'data-care', explanation: 'Requires sign-off under indigenous data-care protocols.' },
          { id: 'cd_listening_p35_q26', number: 26, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Taa distinguishes over __________ click phonemes bearing lexical meaning.', correctAnswer: 'eighty', explanation: 'Over eighty click phonemes act as core dictionary contrasts.' },
          { id: 'cd_listening_p35_q27', number: 27, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Zoe set Praat window lengths down to __________ milliseconds.', correctAnswer: 'five', explanation: 'Lowered windows to 5 ms to preserve micro-bursts.' },
          { id: 'cd_listening_p35_q28', number: 28, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Urban teenagers occasionally simplified __________ lateral click series.', correctAnswer: 'nasalized', explanation: 'Simplified nasalized lateral series under language contact.' },
          { id: 'cd_listening_p35_q29', number: 29, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Glyph swap error appeared inside Appendix __________.', correctAnswer: 'C', explanation: 'Two alveolar clicks used postalveolar glyphs in Appendix C.' },
          { id: 'cd_listening_p35_q30', number: 30, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Dossier binding deadline: __________.', correctAnswer: 'Monday', explanation: 'Audit Appendix C before binding dossier on Monday.' }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Supercritical Fluid Extraction',
        audioScenario: 'A chemical engineering professor explains how pressurized CO₂ replaces toxic petrochemical solvents in pharmaceuticals and decaffeination.',
        audioDurationSeconds: 500,
        transcript: `[Audio Track 4 - Section 4: Green Chemical Engineering Lecture]
Lecturer: Conventional industrial extraction washes plant botanicals inside volatile petroleum solvents such as hexane—leaving chemical residue risks and explosive factory vapours. Supercritical fluid extraction offers a remarkably elegant green substitute.
[[Q31]] Push ordinary carbon dioxide past its critical point—thirty-one degrees Celsius and seventy-four bar pressure—and the sharp boundary dividing liquid from gas vanishes entirely.
[[Q32]] Above that critical threshold, supercritical CO₂ acquires a hybrid physical personality: liquid-like density enabling strong solvation power paired with gas-like low viscosity penetrating microscopic plant pores effortlessly.
[[Q33]] Its greatest operational elegance surfaces during separation. Simply release downstream tank pressure back toward atmospheric norms, and CO₂ evaporates cleanly away as pure gas—depositing solvent-free essential oil or caffeine powder with zero thermal baking.
[[Q34]] Furthermore, industrial plants capture and recompress that released gas in closed loops, recycling well over ninety per cent of CO₂ continuously without venting extra emissions.
[[Q35]] Crucially, pure carbon dioxide is strongly nonpolar—excelling at extracting fatty lipids, volatile terpenes, and roasted coffee oils, yet struggling stubbornly to dissolve polar polyphenols or hydrophilic sugars.
[[Q36]] Process chemists circumvent that polarity blind spot by injecting trace quantities—often two to five per cent—of a food-grade co-solvent such as ethanol to fine-tune extraction selectivity.
[[Q37]] Temperature-sensitive pharmaceuticals benefit enormously because thirty-one degrees sits gently near human body warmth, shielding fragile antioxidant vitamins from heat degradation suffered inside boiling steam stills.
[[Q38]] Why hasn't every small spice factory abandoned hexane overnight? Capital cost! Thick-walled stainless-steel pressure vessels engineered to survive three hundred bar cycles cost vastly more upfront than unpressurized sheet-metal vats.
[[Q39]] Equally important is mechanical drying beforehand: damp leafy feedstock can carry excessive free water that forms acidic carbonic pockets clogging precision expansion valves with sudden ice plugs.
[[Q40]] Still, rising consumer bans on chlorinated solvents and tighter purity rules in herbal medicine continue tilting lifecycle economics firmly toward supercritical platforms.`,
        questions: [
          { id: 'cd_listening_p35_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Carbon dioxide becomes supercritical above thirty-one degrees and __________ bar.', correctAnswer: 'seventy-four', explanation: 'Critical point is 31°C and 74 bar.' },
          { id: 'cd_listening_p35_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Gas-like low __________ lets supercritical CO₂ penetrate tiny plant pores.', correctAnswer: 'viscosity', explanation: 'Liquid density plus gas-like low viscosity.' },
          { id: 'cd_listening_p35_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Dropping tank pressure leaves pure solvent-free oil without __________ baking.', correctAnswer: 'thermal', explanation: 'Depressurizing evaporates CO₂ with zero thermal baking.' },
          { id: 'cd_listening_p35_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Closed loops recycle over __________ per cent of CO₂ gas.', correctAnswer: 'ninety', explanation: 'Recycles well over ninety per cent continuously.' },
          { id: 'cd_listening_p35_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Pure nonpolar CO₂ struggles to dissolve polar __________.', correctAnswer: 'polyphenols', explanation: 'Struggles with polar polyphenols or hydrophilic sugars.' },
          { id: 'cd_listening_p35_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Adding trace __________ acts as a food-grade co-solvent.', correctAnswer: 'ethanol', explanation: '2–5% ethanol fine-tunes extraction selectivity.' },
          { id: 'cd_listening_p35_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Mild temperatures prevent heat degradation of fragile antioxidant __________.', correctAnswer: 'vitamins', explanation: 'Shields fragile antioxidant vitamins from steam heat.' },
          { id: 'cd_listening_p35_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Upfront barriers stem from costly thick-walled __________ vessels.', correctAnswer: 'stainless-steel', explanation: 'Pressure vessels surviving 300 bar drive capital cost.' },
          { id: 'cd_listening_p35_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Free water in damp leaves blocks expansion valves with __________ plugs.', correctAnswer: 'ice', explanation: 'Forms carbonic pockets clogging valves with ice plugs.' },
          { id: 'cd_listening_p35_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which traditional flammable petrochemical solvent does CO₂ replace?', correctAnswer: 'hexane', explanation: 'Replaces volatile petrochemical solvents such as hexane.' }
        ]
      }
    ]
  }),

  // =========================================================================
  // PRACTICE 36 (ULTRA-HARD / BAND 8-9): cd_listening_p36
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_p36',
    testNumber: 36,
    testType: 'practice',
    title: 'CD-IELTS Listening Practice 36: Observatory Dome Booking & Etruscan Epigraphy',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Listening practice test with 40 questions across 4 sections: observatory dome reservation, peatland monitoring induction, algorithmic triage policy tutorial, and Etruscan funerary epigraphy lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: University Observatory Research Dome Booking',
        audioScenario: 'An astrophysics master’s student calls the hillside observatory technician to reserve spectral imaging nights.',
        audioDurationSeconds: 455,
        transcript: `[Audio Track 1 - Section 1: Observatory Operations Office]
Tech: Moorland Observatory Scheduling, Fiona speaking.
Student: Hello Fiona. I'm booking three consecutive nights on the forty-centimetre reflector to capture variable-star spectra.
Tech: [[Q1]] Glad to arrange it. What is your surname for the sky log?
Student: Pellegrini—P-E-L-L-E-G-R-I-N-I.
Tech: [[Q2]] Pellegrini. Which camera filter wheel does your supervisor want mounted?
Student: Not the broadband luminance tray—we need the narrowband hydrogen-alpha ring installed beforehand.
Tech: [[Q3]] Noted—I'll bolt that on Wednesday afternoon. Wait, check our moon-phase table: Friday’s eighty-per-cent gibbous moon washes out faint targets, so switching your run to Tuesday through Thursday gives dark skies.
Student: Tuesday through Thursday sounds far wiser. What time should I open the slit to equalize dome air?
Tech: [[Q4]] Two hours prior to sunset, normally around five-thirty, allowing mirror glass to shed daytime heat so thermal plumes don't blur star disks.
Student: Five-thirty sharp. Are spare flat-field calibration lamps inside the control hut?
Tech: [[Q5]] Yes, mounted on the west rack—avoid the older tungsten lamp on Shelf B, whose flickering filament skews blue continuum ratios; plug in the regulated LED panel instead.
Student: Good warning. Do students stay overnight in the stone cottage?
Tech: [[Q6]] Only the bunk wing is heated this week; bring a rated sub-zero sleeping bag because overnight ridge frost dips near minus four degrees.
Student: Will do. Where should I pick up the brass keypad fob for the outer gate?
Tech: [[Q7]] Not from the physics library porter—collect it straight from the night custodian at the north porter’s lodge after four o’clock.
Student: Got it. What backup phone reaches on-call engineers if the dome shutter jams?
Tech: [[Q8]] Our old landline stopped forwarding; dial mobile 07700-942-318 directly.
Student: 07700-942-318. Does uploading raw FITS files require an ethernet cable?
Tech: [[Q9]] Wi-Fi drops heavily inside steel walls, so bring a short patch lead linking your laptop straight into socket port 4 beside the warm-room desk.
Student: Thanks, Fiona. And my telescope allocation code?
Tech: [[Q10]] Disregard proposal draft OB-192; your cleared observing ID is OB-547. Please email your completed target coordinates list twenty-four hours prior to sunset so our engineers pre-check dome tracking limits and confirm clear sky forecasts across all three scheduled nights.`,
        questions: [
          { id: 'cd_listening_p36_q1', number: 1, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Student surname: __________.', correctAnswer: 'Pellegrini', explanation: 'Spelled P-E-L-L-E-G-R-I-N-I.' },
          { id: 'cd_listening_p36_q2', number: 2, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Required narrowband filter wheel: __________-alpha.', correctAnswer: 'hydrogen', explanation: 'Narrowband hydrogen-alpha ring required.' },
          { id: 'cd_listening_p36_q3', number: 3, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Rebooked observing start day: __________.', correctAnswer: 'Tuesday', explanation: 'Shifted to Tuesday–Thursday for dark skies.' },
          { id: 'cd_listening_p36_q4', number: 4, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Slit opening equalizes mirror heat to stop __________ plumes.', correctAnswer: 'thermal', explanation: 'Prevents thermal plumes blurring star disks.' },
          { id: 'cd_listening_p36_q5', number: 5, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Reliable calibration panel uses regulated __________ light.', correctAnswer: 'LED', explanation: 'Avoid flickering tungsten; use regulated LED panel.' },
          { id: 'cd_listening_p36_q6', number: 6, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Bring a sub-zero __________ bag for minus-four nights.', correctAnswer: 'sleeping', explanation: 'Bring a rated sub-zero sleeping bag.' },
          { id: 'cd_listening_p36_q7', number: 7, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Collect gate fob from the __________ porter’s lodge.', correctAnswer: 'north', explanation: 'North porter’s lodge after four o’clock.' },
          { id: 'cd_listening_p36_q8', number: 8, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: On-call emergency mobile: __________.', correctAnswer: '07700-942-318', explanation: 'Dial 07700-942-318 if dome shutter jams.' },
          { id: 'cd_listening_p36_q9', number: 9, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Connect laptop via ethernet to warm-room socket port __________.', correctAnswer: '4', explanation: 'Socket port 4 beside warm-room desk.' },
          { id: 'cd_listening_p36_q10', number: 10, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Cleared observing allocation code: __________.', correctAnswer: 'OB-547', explanation: 'Disregard OB-192; active ID is OB-547.' }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Regional Blanket Peatland Monitoring Induction',
        audioScenario: 'A hydrologist briefs student interns installing water-table dipwells and methane chambers across upland blanket bog.',
        audioDurationSeconds: 465,
        transcript: `[Audio Track 2 - Section 2: Upland Peatland Station]
Hydrologist: Morning team. Today we begin re-measuring peat recovery across twenty restored moorland gullies.
[[Q11]] Outsiders often think digging straight drainage ditches improves moorland grazing. In reality, draining oxygenates ancient acidic peat—triggering microbial decay that releases millennia of stored carbon straight into the air while darkening drinking-water streams with humic colour.
[[Q12]] Our restoration crews blocked those nineteenth-century drains using stacked heather bales and compact wooden piling dams, raising summer water tables back within ten centimetres of the moss surface.
[[Q13]] When walking between dipwell pegs, never tread consecutively in the exact same boot path; repetitive single-file trampling carves bare erosion channels that funnel winter rain rapidly downhill.
[[Q14]] Notice our translucent chamber collars sunk around sphagnum hummocks. Wait precisely two minutes after seating the lid before reading infra-red gas analysers—earlier readings catch ambient wind puffs rather than steady bog flux.
[[Q15]] We monitor methane carefully alongside carbon dioxide: rewetting raises modest short-term methane release, yet halts massive chronic CO₂ oxidation so net lifetime warming balance turns favourable within decades.
[[Q16]] Avoid dropping bright brass bolts or steel nails near moss plots; rusting trace ions alter fragile acidic pH around sundew colonies.
[[Q17]] Fog rolls over the ridge inside ten minutes up here, so pair your smartphone GPS with the laminated OS compass card inside your outer chest pocket—batteries sag sharply in damp chill.
[[Q18]] Drinking water from amber bog pools is forbidden even when bubbling briskly; agricultural sheep paths upslope introduce waterborne Cryptosporidium parasites.
[[Q19]] Lunch peelings and tea bags go straight back down inside zip-lock waste sacks—even organic banana skins take years to break down inside cold oxygen-poor bog water.
[[Q20]] Return muddy plastic auger tubes to the green wash bay behind the weather mast so tomorrow’s ecology team leaves with spotless gear. After lunch, everyone will regroup beside the timber equipment shed to verify GPS waypoints, check radio batteries, and upload afternoon flux spreadsheets before mist closes over the eastern ridge.`,
        questions: [
          {
            id: 'cd_listening_p36_q11', number: 11, type: 'multiple_choice',
            questionText: 'What damage do straight drainage ditches inflict on blanket peatlands?',
            options: ['A. They attract excessive rare waterfowl', 'B. Oxygen entering peat accelerates decay, releasing CO₂ and discolouring water', 'C. They permanently halt winter snowmelt', 'D. They prevent sphagnum from catching sunlight'],
            correctAnswer: 'B', explanation: 'Oxygenating drained peat releases ancient carbon and darkens water with humic colour.'
          },
          { id: 'cd_listening_p36_q12', number: 12, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Crews blocked old drains using heather bales and wooden __________ dams.', correctAnswer: 'piling', explanation: 'Stacked heather bales and wooden piling dams.' },
          { id: 'cd_listening_p36_q13', number: 13, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Single-file trampling carves bare __________ channels.', correctAnswer: 'erosion', explanation: 'Avoid walking consecutively in identical boot tracks.' },
          { id: 'cd_listening_p36_q14', number: 14, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Wait __________ minutes after seating chamber lids before logging gas.', correctAnswer: 'two', explanation: 'Precisely two minutes avoids ambient wind puffs.' },
          { id: 'cd_listening_p36_q15', number: 15, type: 'multiple_choice',
            questionText: 'How does rewetting affect overall greenhouse gas balance over decades?',
            options: ['A. Eliminates all methane immediately', 'B. Slight methane rises are offset by halting massive chronic CO₂ release', 'C. Increases long-term warming permanently', 'D. Stops carbon storage inside sphagnum moss'],
            correctAnswer: 'B', explanation: 'Modest methane rise is outweighed by halting chronic CO₂ oxidation.'
          },
          { id: 'cd_listening_p36_q16', number: 16, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Dropped iron bolts alter fragile acidic pH around __________ colonies.', correctAnswer: 'sundew', explanation: 'Rusting trace ions harm acidic sundew colonies.' },
          { id: 'cd_listening_p36_q17', number: 17, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Keep a laminated OS __________ card against rapid fog.', correctAnswer: 'compass', explanation: 'Batteries sag in chill; pair GPS with compass card.' },
          { id: 'cd_listening_p36_q18', number: 18, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Bog pools carry waterborne __________ parasites from upslope sheep.', correctAnswer: 'Cryptosporidium', explanation: 'Agricultural sheep paths contaminate pools.' },
          { id: 'cd_listening_p36_q19', number: 19, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Cold oxygen-poor water slows decay of even __________ skins.', correctAnswer: 'banana', explanation: 'Pack out organic banana skins inside zip-lock sacks.' },
          { id: 'cd_listening_p36_q20', number: 20, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Wash auger tubes behind the __________ mast.', correctAnswer: 'weather', explanation: 'Green wash bay behind the weather mast.' }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Public Policy Tutorial on Algorithmic Hospital Triage',
        audioScenario: 'Health-policy graduates (Ravi and Sophie) dissect proxy bias in hospital risk-scoring algorithms with Dr. Alvarez.',
        audioDurationSeconds: 485,
        transcript: `[Audio Track 3 - Section 3: Public Policy Ethics Tutorial]
Dr. Alvarez: Ravi, Sophie—your case audit found severe hidden bias inside a widely sold triage algorithm even though designers removed patient race explicitly. How did that happen?
Ravi: [[Q21]] Proxy leakage! Instead of predicting biological illness severity directly, the software trained on historical annual healthcare expenditure. Because under-insured minorities spent far less on specialist visits despite identical chronic pain, the model falsely inferred they were healthier!
Sophie: [[Q22]] Simply retraining the target label from raw cost to objective clinical biomarkers—like blood-pressure control and emergency admissions—eliminated nearly eighty per cent of that priority gap immediately.
Dr. Alvarez: [[Q23]] Excellent finding. Why didn't independent hospital buyers catch it beforehand?
Ravi: Procurement teams signed proprietary vendor non-disclosure clauses forbidding external validation audits inside local demographics before deployment.
Dr. Alvarez: [[Q24]] Classic black-box governance failure. What about clinician behaviour once risk scores popped up on tablets?
Sophie: Oddly, two opposing failures emerged: overworked junior doctors exhibited automation bias—accepting flagged rankings passively—while veteran consultants rejected unfamiliar alerts entirely even when statistical warnings beat intuition.
Dr. Alvarez: [[Q25]] So UI design matters hugely! Did your interviewees favour displaying plain confidence intervals?
Ravi: Yes—showing "sixty-two per cent risk, wide uncertainty" prompted far more careful chart reviews than bare red-amber-green traffic dots.
Dr. Alvarez: [[Q26]] What regulatory lever did you recommend for public health ministries?
Sophie: Mandatory algorithmic impact assessments audited externally every eighteen months, backed by public incident registries flagging unexpected subgroup drift.
Dr. Alvarez: [[Q27]] Any concern about smaller rural clinics affording continuous audits?
Ravi: Huge concern! Unless national ministries operate shared open-source validation toolkits free for small trusts, heavy compliance fees could concentrate digital medicine solely inside wealthy flagship hospitals.
Dr. Alvarez: [[Q28]] Smart equity critique. Wait—did your survey test whether patient consent forms explained automated sorting clearly?
Sophie: Barely twelve per cent of audited forms even mentioned algorithmic risk ranking; most buried it beneath boilerplate privacy links.
Dr. Alvarez: [[Q29]] Definitely tighten Recommendation 4 around plain-language opt-out notices. Which regression plot still needs redrawing?
Ravi: Figure 3—its dual y-axes distort relative hospital readmission slopes visually; switching to side-by-side panels makes differences honest.
Dr. Alvarez: [[Q30]] Fix Figure 3 and upload the final brief before Friday at four.`,
        questions: [
          {
            id: 'cd_listening_p36_q21', number: 21, type: 'multiple_choice',
            questionText: 'Why did the race-blind triage algorithm still exhibit demographic bias?',
            options: ['A. Nurses edited scores manually', 'B. It used past healthcare spending as a flawed proxy for illness severity', 'C. Tablets stopped recording rural addresses', 'D. Chronic pain lowers blood pressure'],
            correctAnswer: 'B', explanation: 'Training on historical spending falsely rated under-insured patients healthier.'
          },
          { id: 'cd_listening_p36_q22', number: 22, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Switching targets to clinical __________ cut priority gaps sharply.', correctAnswer: 'biomarkers', explanation: 'Blood-pressure control and emergency admissions replaced spending.' },
          { id: 'cd_listening_p36_q23', number: 23, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Vendor __________ clauses blocked external demographic validation.', correctAnswer: 'non-disclosure', explanation: 'Proprietary NDA clauses barred local audits.' },
          {
            id: 'cd_listening_p36_q24', number: 24, type: 'multiple_choice',
            questionText: 'How did junior doctors respond differently from veteran consultants?',
            options: ['A. Juniors rejected all computer scores while veterans obeyed blindly', 'B. Juniors accepted alerts passively while veterans dismissed accurate warnings', 'C. Both refused tablet computers', 'D. Veterans retrained the algorithm nightly'],
            correctAnswer: 'B', explanation: 'Juniors showed automation bias; veterans ignored valid warnings.'
          },
          { id: 'cd_listening_p36_q25', number: 25, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Showing plain __________ intervals encouraged careful chart checks.', correctAnswer: 'confidence', explanation: 'Explicit uncertainty outperformed bare traffic-light dots.' },
          { id: 'cd_listening_p36_q26', number: 26, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: External impact audits should run every __________ months.', correctAnswer: 'eighteen', explanation: 'Every 18 months alongside public incident registries.' },
          { id: 'cd_listening_p36_q27', number: 27, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Shared __________ validation toolkits protect smaller rural clinics.', correctAnswer: 'open-source', explanation: 'Free shared open-source toolkits prevent compliance inequality.' },
          { id: 'cd_listening_p36_q28', number: 28, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Only __________ per cent of audited consent forms mentioned algorithms.', correctAnswer: 'twelve', explanation: 'Barely 12% disclosed algorithmic sorting clearly.' },
          { id: 'cd_listening_p36_q29', number: 29, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Dual y-axes distorted slopes visually in Figure __________.', correctAnswer: '3', explanation: 'Redraw Figure 3 as side-by-side panels.' },
          { id: 'cd_listening_p36_q30', number: 30, type: 'fill_blank', questionText: 'Write NO MORE THAN TWO WORDS: Final brief upload deadline: Friday at __________.', correctAnswer: 'four', explanation: 'Upload final brief before Friday at four.' }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Lecture on Etruscan Funerary Epigraphy',
        audioScenario: 'A classical epigrapher lectures on decoding Etruscan tomb inscriptions despite the language’s isolated non-Indo-European roots.',
        audioDurationSeconds: 500,
        transcript: `[Audio Track 4 - Section 4: Classical Epigraphy Lecture]
Lecturer: Visitors peering inside painted tombs at Tarquinia often ask why historians still debate Etruscan sentences even though every single alphabet letter looks almost instantly readable.
[[Q31]] That deceptive clarity arises because Etruscans adapted a western Greek alphabet smoothly around 700 BCE—so pronouncing carved syllables aloud poses minimal difficulty.
[[Q32]] Comprehension stalls sharply instead at vocabulary and grammar: unlike Latin or Greek, Etruscan is a language isolate bearing zero verified living relatives among major Indo-European families.
[[Q33]] Fortunately, over ten thousand surviving inscriptions supply crucial structural clues—though roughly eighty per cent are terse funerary epitaphs recording names, parentage, civic titles, and ages at death.
[[Q34]] Remarkably, unlike patriarchal Roman tomb formulas highlighting solely fathers, Etruscan epitaphs routinely cite both paternal lineage and the mother’s family name—underscoring unusually prominent female social standing.
[[Q35]] Deciphering rarer non-funerary terms relied heavily on the combinatorial method: tracking identical words across dozens of ritual contexts to infer syntactic function without guessing foreign roots.
[[Q36]] The 1964 discovery of the Pyrgi gold tablets offered epigraphers a prized mini-Rosetta prize—matching parallel Phoenician and Etruscan dedications honouring a sanctuary goddess.
[[Q37]] Even longer documents survive unexpectedly far outside Italy: the Zagreb mummy wrapping contains a recycled linen ritual calendar torn into strips—providing our lengthiest continuous Etruscan text.
[[Q38]] Beware sensationalist claims promising secret lost philosophies hidden inside unread lines! Modern consensus indicates ritual calendars mainly list auspicious sacrifice dates, offerings of wine, and priestly civic duties.
[[Q39]] Digitally, multispectral photography now lifts faded black soot epitaphs invisible beneath centuries of damp travertine crust, rescuing crumbling tomb biographies prior to permanent spalling.
[[Q40]] Ultimately, Etruscan epigraphy teaches sober historical patience: reading ancient sounds guarantees zero shortcut to understanding alien grammars unless grounded inside patient comparative context.`,
        questions: [
          { id: 'cd_listening_p36_q31', number: 31, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Etruscan letters derive from a western __________ alphabet.', correctAnswer: 'Greek', explanation: 'Adapted a western Greek alphabet around 700 BCE.' },
          { id: 'cd_listening_p36_q32', number: 32, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Etruscan resists translation as an isolated language lacking __________ relatives.', correctAnswer: 'Indo-European', explanation: 'Zero verified living relatives inside Indo-European families.' },
          { id: 'cd_listening_p36_q33', number: 33, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Roughly eighty per cent of texts are terse funerary __________.', correctAnswer: 'epitaphs', explanation: 'Recording names, parentage, titles, and ages.' },
          { id: 'cd_listening_p36_q34', number: 34, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Unlike Roman stones, Etruscan graves routinely list the __________’s family name.', correctAnswer: 'mother', explanation: 'Cite both paternal lineage and mother’s family name.' },
          { id: 'cd_listening_p36_q35', number: 35, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Scholars deduce function via context using the __________ method.', correctAnswer: 'combinatorial', explanation: 'Combinatorial method compares words across contexts.' },
          { id: 'cd_listening_p36_q36', number: 36, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Parallel Pyrgi gold tablets pair Etruscan with __________ text.', correctAnswer: 'Phoenician', explanation: 'Parallel Phoenician and Etruscan dedications.' },
          { id: 'cd_listening_p36_q37', number: 37, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: The longest continuous text survived as a __________ calendar on mummy linen.', correctAnswer: 'ritual', explanation: 'Recycled linen ritual calendar wrapped around a mummy.' },
          { id: 'cd_listening_p36_q38', number: 38, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Ritual calendars mainly outline auspicious __________ dates and offerings.', correctAnswer: 'sacrifice', explanation: 'Auspicious sacrifice dates, wine, and civic duties.' },
          { id: 'cd_listening_p36_q39', number: 39, type: 'summary_completion', questionText: 'Write NO MORE THAN TWO WORDS: Faded inscriptions under travertine crust emerge under __________ photography.', correctAnswer: 'multispectral', explanation: 'Multispectral photography rescues faded soot epitaphs.' },
          { id: 'cd_listening_p36_q40', number: 40, type: 'short_answer', questionText: 'Answer using NO MORE THAN THREE WORDS: Which ancient stone crust conceals faded tomb epitaphs?', correctAnswer: 'damp travertine crust', explanation: 'Invisible beneath centuries of damp travertine crust.' }
        ]
      }
    ]
  })
];
