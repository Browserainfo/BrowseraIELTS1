/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildGtReadingTest } from './helpers';

export const GT_READING_BATCH_01: TestItem[] = [
  // =========================================================================
  // EASY TIER: Practice 3-5
  // =========================================================================
  buildGtReadingTest({
    id: 'cd_gt_reading_p3',
    testNumber: 3,
    testType: 'practice',
    title: 'CD-IELTS GT Reading Practice 3: Botanical Gardens, Retail Staff Rules & Honeybee Navigation',
    description: 'Easy-tier GT Reading test with 40 questions across everyday park/allotment notices, store uniform policies, and honeybee communication.',
    passages: [
      {
        passageNumber: 1,
        title: 'Section 1: Everyday Social Survival (Texts A & B)',
        subtitle: 'City Botanical Gardens Visitor Pass & Community Allotment Plot Rules',
        text: `Text A: Greendale Botanical Gardens – Visitor Information & Entry Passes
Greendale Botanical Gardens welcomes visitors daily throughout the year from 08:00 until 18:30 in summer and 17:00 in winter. General admission costs twelve pounds for adults and six pounds for children aged five to sixteen. Children under five enter free of charge.
Frequent guests may buy an Annual Garden Pass for forty-five pounds, which allows unlimited entry plus free access to the Tropical Palm Glasshouse. All visitors must stay on paved pathways inside the rare fern enclosure. Dogs are not permitted inside the gardens, except registered guide dogs wearing an identification harness.
Picnic blankets may be spread on the West Lawn near the duck pond. Portable barbecues and glass bottles are strictly forbidden anywhere on garden grounds to prevent grass fires and broken glass injuries.

Text B: Northfield Community Allotment Association – Plot Holder Charter
Northfield Allotment Gardens provides eighty small vegetable plots for local residents. Annual rent for a standard half-plot is thirty-two pounds, payable before 31st March each year.
Plot holders must cultivate at least seventy-five percent of their assigned ground during the spring and summer seasons. Water taps along the central lane are switched on from April until October; hosepipes attached directly to shared taps are banned, so gardeners must fill watering cans instead.
Sheds or wooden tool boxes may be erected only after submitting a simple sketch to the Site Secretary. Bonfires are allowed solely on Friday evenings after 18:00, provided neighbors are not disturbed by damp smoke.`,
        questions: [
          { id: 'gt_p3_q1', number: 1, type: 'fill_blank', questionText: 'During winter months, Greendale Botanical Gardens closes at ______.', correctAnswer: '17:00', explanation: 'Text A specifies 17:00 in winter.' },
          { id: 'gt_p3_q2', number: 2, type: 'fill_blank', questionText: 'An Annual Garden Pass costs ______ pounds per person.', correctAnswer: 'FORTY-FIVE', explanation: 'Text A states an Annual Garden Pass costs forty-five pounds.' },
          { id: 'gt_p3_q3', number: 3, type: 'true_false_not_given', questionText: 'All pet dogs on leashes are welcome on the West Lawn.', correctAnswer: 'FALSE', explanation: 'Text A states dogs are not permitted except registered guide dogs.' },
          { id: 'gt_p3_q4', number: 4, type: 'true_false_not_given', questionText: 'Visitors may bring glass drink bottles onto the West Lawn for picnics.', correctAnswer: 'FALSE', explanation: 'Text A strictly forbids glass bottles anywhere on garden grounds.' },
          { id: 'gt_p3_q5', number: 5, type: 'true_false_not_given', questionText: 'The Tropical Palm Glasshouse includes a small gift shop selling seed packets.', correctAnswer: 'NOT GIVEN', explanation: 'Text A mentions free glasshouse access for pass holders, not a gift shop.' },
          { id: 'gt_p3_q6', number: 6, type: 'fill_blank', questionText: 'Children younger than ______ years old enter Greendale Botanical Gardens free.', correctAnswer: 'FIVE', explanation: 'Text A states children under five enter free of charge.' },
          { id: 'gt_p3_q7', number: 7, type: 'true_false_not_given', questionText: 'Visitors must keep to paved pathways inside the rare fern enclosure.', correctAnswer: 'TRUE', explanation: 'Text A directs all visitors to stay on paved pathways inside that enclosure.' },
          { id: 'gt_p3_q8', number: 8, type: 'fill_blank', questionText: 'Annual rent for a standard half-plot at Northfield must be paid before ______ March.', correctAnswer: ['31ST', '31'], explanation: 'Text B specifies payable before 31st March.' },
          { id: 'gt_p3_q9', number: 9, type: 'fill_blank', questionText: 'Gardeners must cultivate at least ______ percent of their plot in spring and summer.', correctAnswer: 'SEVENTY-FIVE', explanation: 'Text B mandates at least seventy-five percent cultivation.' },
          { id: 'gt_p3_q10', number: 10, type: 'true_false_not_given', questionText: 'Allotment holders can connect long hosepipes directly to shared water taps.', correctAnswer: 'FALSE', explanation: 'Text B bans hosepipes on shared taps; gardeners must fill watering cans.' },
          { id: 'gt_p3_q11', number: 11, type: 'fill_blank', questionText: 'Before building a shed, plot holders must send a sketch to the ______.', correctAnswer: 'SITE SECRETARY', explanation: 'Text B requires submitting a sketch to the Site Secretary.' },
          { id: 'gt_p3_q12', number: 12, type: 'fill_blank', questionText: 'Garden bonfires are permitted exclusively on ______ evenings after 18:00.', correctAnswer: 'FRIDAY', explanation: 'Text B allows bonfires solely on Friday evenings after 18:00.' },
          { id: 'gt_p3_q13', number: 13, type: 'true_false_not_given', questionText: 'Shared water taps remain turned on all year round including January.', correctAnswer: 'FALSE', explanation: 'Text B states water taps are switched on only from April until October.' },
          { id: 'gt_p3_q14', number: 14, type: 'true_false_not_given', questionText: 'New applicants must wait an average of two years for a half-plot.', correctAnswer: 'NOT GIVEN', explanation: 'Text B mentions eighty plots and annual rent, not waiting list duration.' }
        ]
      },
      {
        passageNumber: 2,
        title: 'Section 2: Workplace Survival & Training (Texts C & D)',
        subtitle: 'GreenLeaf Retail Uniform Standards & Store Shift-Swap Guide',
        text: `Text C: GreenLeaf Supermarket – Staff Uniform & Personal Appearance Guide
All customer-facing employees at GreenLeaf Supermarket must wear the official company uniform cleanly pressed throughout their shift. Upon joining, each full-time member receives three green polo shirts, one fleece jacket, and a magnetic name badge free of charge.
For floor safety inside aisles and stockrooms, closed-toe black leather or canvas shoes with non-slip rubber soles are compulsory. Open sandals and high-heeled boots are banned. Long hair extending past shoulder height must be tied back neatly in fresh-food and bakery departments.
Uniform garments damaged accidentally while unloading pallets will be replaced promptly at zero cost by contacting the Branch Storekeeper before noon.

Text D: Store Shift Swapping, Meal Breaks & Absence Reporting
Employees scheduled for shifts longer than six hours receive one paid fifteen-minute morning tea break plus an unpaid forty-five-minute lunch interval. Staff must clock out and back in using the wall keypad near the breakroom door whenever leaving the sales floor for lunch.
Unexpected morning illness must be telephoned directly to the Duty Manager at least two hours prior to shift start; text messages or emails are not accepted for same-day sick calls.
Colleagues wishing to exchange scheduled weekend shifts must log a signed Shift Swap Form on the roster board by Wednesday 16:00 and obtain Duty Manager initials before switching.`,
        questions: [
          { id: 'gt_p3_q15', number: 15, type: 'fill_blank', questionText: 'Every new full-time employee is issued ______ green polo shirts at no charge.', correctAnswer: 'THREE', explanation: 'Text C states each full-time member receives three green polo shirts.' },
          { id: 'gt_p3_q16', number: 16, type: 'true_false_not_given', questionText: 'New employees must pay a deposit for their magnetic name badge.', correctAnswer: 'FALSE', explanation: 'Text C confirms shirts, fleece, and badge are provided free of charge.' },
          { id: 'gt_p3_q17', number: 17, type: 'fill_blank', questionText: 'Workplace footwear must be closed-toe black shoes fitted with ______ rubber soles.', correctAnswer: 'NON-SLIP', explanation: 'Text C requires non-slip rubber soles.' },
          { id: 'gt_p3_q18', number: 18, type: 'true_false_not_given', questionText: 'Staff unloading stock pallets have torn uniforms replaced free of charge.', correctAnswer: 'TRUE', explanation: 'Text C confirms accidentally damaged garments are replaced at zero cost.' },
          { id: 'gt_p3_q19', number: 19, type: 'fill_blank', questionText: 'Long hair must be tied neatly in the fresh-food and ______ sections.', correctAnswer: 'BAKERY', explanation: 'Text C specifies fresh-food and bakery departments.' },
          { id: 'gt_p3_q20', number: 20, type: 'true_false_not_given', questionText: 'The Branch Storekeeper works only on Mondays and Thursdays.', correctAnswer: 'NOT GIVEN', explanation: 'Text C asks staff to contact the Storekeeper before noon without listing days.' },
          { id: 'gt_p3_q21', number: 21, type: 'fill_blank', questionText: 'Shifts exceeding six hours include an unpaid lunch break of ______ minutes.', correctAnswer: 'FORTY-FIVE', explanation: 'Text D states a forty-five-minute unpaid lunch interval.' },
          { id: 'gt_p3_q22', number: 22, type: 'true_false_not_given', questionText: 'Employees do not get paid during their fifteen-minute morning tea break.', correctAnswer: 'FALSE', explanation: 'Text D specifies one paid fifteen-minute morning tea break.' },
          { id: 'gt_p3_q23', number: 23, type: 'fill_blank', questionText: 'To record lunch breaks, staff swipe the wall keypad beside the ______ door.', correctAnswer: 'BREAKROOM', explanation: 'Text D places the wall keypad near the breakroom door.' },
          { id: 'gt_p3_q24', number: 24, type: 'true_false_not_given', questionText: 'Sending an early morning text message is valid for calling in sick.', correctAnswer: 'FALSE', explanation: 'Text D states staff must telephone; text messages and emails are not accepted.' },
          { id: 'gt_p3_q25', number: 25, type: 'fill_blank', questionText: 'Same-day sick calls must reach the Duty Manager at least ______ hours before shift start.', correctAnswer: 'TWO', explanation: 'Text D requires phoning at least two hours prior.' },
          { id: 'gt_p3_q26', number: 26, type: 'fill_blank', questionText: 'Signed weekend Shift Swap Forms must be posted by ______ 16:00.', correctAnswer: 'WEDNESDAY', explanation: 'Text D specifies Wednesday 16:00.' },
          { id: 'gt_p3_q27', number: 27, type: 'multiple_choice', options: ['A: Email the head office payroll desk', 'B: Get the Duty Manager to initial the Shift Swap Form', 'C: Find a supervisor from the bakery counter', 'D: Telephone store security on Friday night'], questionText: 'Before trading weekend shifts, what final step must two colleagues complete?', correctAnswer: 'B', explanation: 'Text D states workers must obtain Duty Manager initials before switching.' }
        ]
      },
      {
        passageNumber: 3,
        title: 'Section 3: General Interest Article',
        subtitle: 'How Honeybees Navigate and Communicate Through Dance',
        text: `Paragraph A: For much of human history, naturalists assumed honeybees located flowering meadows purely through sharp eyesight and scent trails carried on summer breezes. That assumption changed dramatically in the 1940s through the patient glass-hive experiments of Austrian zoologist Karl von Frisch. By placing numbered spots of paint on foraging worker bees and setting dishes of sugar syrup at measured distances from a hive, Frisch discovered that scout bees actively instruct hive mates exactly where rich nectar sits miles away.

Paragraph B: Frisch identified two distinct dances performed inside the dark honeycomb by returning scouts. When rich blossoms lie within fifty meters of the colony, a scout performs a rapid "round dance," stepping in tight circles alternating left and right while passing drops of sampled nectar to curious onlookers. The round dance signals only nearby bounty and scent flavor, prompting recruits to search outward in widening loops around the hive entrance.

Paragraph C: Distant flower patches beyond roughly eighty meters trigger the famous "waggle dance." Walking along a straight line up or down the vertical comb while vibrating her abdomen briskly, the scout turns in a half-circle back to her starting point, alternating left and right loops like a figure eight. Frisch proved that the duration of the straight buzzing waggle run corresponds precisely to flight distance: roughly one second of steady buzzing equals one kilometer of open-air travel.

Paragraph D: Even more remarkably, bees translate solar direction into gravity angles inside pitch-dark hives. Dancing straight upward on the vertical comb instructs recruits to fly directly toward the sun's horizontal azimuth. Dancing thirty degrees to the left of straight up directs workers thirty degrees left of the sun. Because the sun creeps westward across the sky throughout the afternoon, long-dancing scouts slowly shift their angle smoothly so recruits remain aligned without stepping outside.

Paragraph E: Today, ecologists worry that artificial night glare and trace agricultural pesticides blur these delicate spatial dances. Protecting wildflower field margins ensures scouts find abundant pollen swiftly while preserving one of nature's sharpest communication languages.`,
        questions: [
          { id: 'gt_p3_q28', number: 28, type: 'fill_blank', questionText: 'Austrian scientist Karl von ______ revealed how scout honeybees share food locations.', correctAnswer: 'FRISCH', explanation: 'Paragraph A identifies Karl von Frisch.' },
          { id: 'gt_p3_q29', number: 29, type: 'true_false_not_given', questionText: 'Before the 1940s, observers already knew bees danced inside dark hives to map nectar.', correctAnswer: 'FALSE', explanation: 'Paragraph A says naturalists assumed bees used only eyesight and wind scents before Frisch.' },
          { id: 'gt_p3_q30', number: 30, type: 'fill_blank', questionText: 'Scout bees mark food within fifty meters by performing a rapid ______ dance.', correctAnswer: 'ROUND', explanation: 'Paragraph B names the round dance for food within fifty meters.' },
          { id: 'gt_p3_q31', number: 31, type: 'true_false_not_given', questionText: 'The round dance tells hive mates the exact compass direction toward nearby flowers.', correctAnswer: 'FALSE', explanation: 'Paragraph B notes the round dance signals only nearby bounty and scent, not direction.' },
          { id: 'gt_p3_q32', number: 32, type: 'fill_blank', questionText: 'One second of straight buzzing during a waggle dance indicates approximately one ______ of distance.', correctAnswer: 'KILOMETER', explanation: 'Paragraph C matches one second of buzzing to one kilometer of travel.' },
          { id: 'gt_p3_q33', number: 33, type: 'true_false_not_given', questionText: 'Dancing straight upward on the vertical comb directs workers straight toward the sun.', correctAnswer: 'TRUE', explanation: 'Paragraph D confirms straight upward equals flying directly toward the sun.' },
          { id: 'gt_p3_q34', number: 34, type: 'true_false_not_given', questionText: 'Honeybee scouts adjust their dance angles gradually as the afternoon sun moves across the sky.', correctAnswer: 'TRUE', explanation: 'Paragraph D states long-dancing scouts shift angles smoothly with solar movement.' },
          { id: 'gt_p3_q35', number: 35, type: 'true_false_not_given', questionText: 'Queen honeybees perform the fastest waggle dances after winter.', correctAnswer: 'NOT GIVEN', explanation: 'The passage discusses worker scouts, never mentioning queens dancing.' },
          { id: 'gt_p3_q36', number: 36, type: 'multiple_choice', options: ['A: Sweet sugar droplets', 'B: Drops of numbered blue ink', 'C: Small spots of numbered paint', 'D: Tiny reflective metal tags'], questionText: 'How did Karl von Frisch identify individual foraging bees during his experiments?', correctAnswer: 'C', explanation: 'Paragraph A says Frisch placed numbered spots of paint on workers.' },
          { id: 'gt_p3_q37', number: 37, type: 'multiple_choice', options: ['A: Within twenty meters', 'B: Beyond eighty meters', 'C: Strictly during rainy weather', 'D: Only after sunset'], questionText: 'When do returning honeybee scouts switch from a round dance to a figure-eight waggle dance?', correctAnswer: 'B', explanation: 'Paragraph C states patches beyond roughly eighty meters trigger the waggle dance.' },
          { id: 'gt_p3_q38', number: 38, type: 'multiple_choice', options: ['A: Loud wing beats outside the entrance', 'B: Passing flower nectar scent and vibrating along a figure-eight run', 'C: Dragging petals directly onto the comb', 'D: Flying twice backward before landing'], questionText: 'Which combination helps recruits locate distant nectar patches during a waggle dance?', correctAnswer: 'B', explanation: 'Paragraphs B and C describe figure-eight waggle orientation paired with sampled nectar scents.' },
          { id: 'gt_p3_q39', number: 39, type: 'fill_blank', questionText: 'Inside dark hives, bees convert solar angles into directions relative to vertical ______.', correctAnswer: 'GRAVITY', explanation: 'Paragraph D explains bees translate solar direction into gravity angles.' },
          { id: 'gt_p3_q40', number: 40, type: 'fill_blank', questionText: 'Modern researchers warn that bright night lights and trace agricultural ______ can disrupt bee dances.', correctAnswer: 'PESTICIDES', explanation: 'Paragraph E warns about artificial night glare and trace agricultural pesticides.' }
        ]
      }
    ]
  }),

  buildGtReadingTest({
    id: 'cd_gt_reading_p4',
    testNumber: 4,
    testType: 'practice',
    title: 'CD-IELTS GT Reading Practice 4: Bayside Ferry Pass, Hotel Kitchen Hygiene & Aluminum Recycling',
    description: 'Easy-tier GT Reading test with 40 questions covering ferry tickets, hostel policies, kitchen cold-storage rules, and aluminum manufacturing.',
    passages: [
      {
        passageNumber: 1,
        title: 'Section 1: Everyday Social Survival (Texts A & B)',
        subtitle: 'Bayside Ferry Commuter Passes & Harborview Youth Hostel Check-In Rules',
        text: `Text A: Bayside Harbour Ferry Service – Passenger Fares & Boarding Guide
Fast passenger catamarans run daily between Pier 2 Downtown and Pelican Cove from 06:15 until 22:45 at thirty-minute intervals. Single adult crossing tickets cost four pounds fifty pence, whereas a ten-trip Multi-Ride Card sells for thirty-six pounds at harbour ticket booths.
Boarding gates shut cleanly two minutes prior to scheduled departure so deckhands can retract gangways on time. Small dogs travel free inside zipped pet carriers; larger leashed dogs are welcome strictly on the open upper rear deck. Folded baby strollers may be stored beneath central cabin benches without extra charge.

Text B: Harborview Coastal Hostel – Guest Arrival & Dormitory Guidelines
Check-in opens daily from 14:00 until 21:30. Guests arriving after 21:30 must telephone reception earlier that afternoon to obtain a four-digit keypad door code. Full passport or national photo identification is scanned at arrival.
Every guest receives clean cotton bed sheets and one keycard operating both the front gate and personal bedside locker. Towels are not included in budget dorm beds, though fresh cotton towels can be hired from reception for three pounds per stay. Shared kitchen cookers switch off automatically at 23:00; all labeled fridge jars must be removed before 10:00 morning checkout.`,
        questions: [
          { id: 'gt_p4_q1', number: 1, type: 'fill_blank', questionText: 'Bayside catamarans depart every ______ minutes throughout the day.', correctAnswer: 'THIRTY', explanation: 'Text A runs at thirty-minute intervals.' },
          { id: 'gt_p4_q2', number: 2, type: 'fill_blank', questionText: 'A ten-trip Multi-Ride ferry card costs ______ pounds.', correctAnswer: 'THIRTY-SIX', explanation: 'Text A prices the ten-trip card at thirty-six pounds.' },
          { id: 'gt_p4_q3', number: 3, type: 'true_false_not_given', questionText: 'Ferry boarding gates stay open right up to the exact minute of departure.', correctAnswer: 'FALSE', explanation: 'Text A says gates shut cleanly two minutes prior to departure.' },
          { id: 'gt_p4_q4', number: 4, type: 'fill_blank', questionText: 'Large leashed dogs must ride strictly on the open upper ______ deck.', correctAnswer: 'REAR', explanation: 'Text A restricts larger dogs to the open upper rear deck.' },
          { id: 'gt_p4_q5', number: 5, type: 'true_false_not_given', questionText: 'Passengers pay a two-pound luggage fee to bring folded baby strollers aboard.', correctAnswer: 'FALSE', explanation: 'Text A confirms folded strollers store without extra charge.' },
          { id: 'gt_p4_q6', number: 6, type: 'true_false_not_given', questionText: 'Bayside catamarans serve hot breakfast rolls inside the lower saloon.', correctAnswer: 'NOT GIVEN', explanation: 'Text A covers timetables, pets, and strollers, not onboard food.' },
          { id: 'gt_p4_q7', number: 7, type: 'fill_blank', questionText: 'Regular Harborview Hostel desk check-in closes at ______.', correctAnswer: '21:30', explanation: 'Text B lists check-in from 14:00 until 21:30.' },
          { id: 'gt_p4_q8', number: 8, type: 'fill_blank', questionText: 'Late evening arrivals receive a four-digit ______ code by phoning reception earlier.', correctAnswer: 'KEYPAD', explanation: 'Text B refers to a four-digit keypad door code.' },
          { id: 'gt_p4_q9', number: 9, type: 'true_false_not_given', questionText: 'Guests staying in budget hostel beds receive free bath towels automatically.', correctAnswer: 'FALSE', explanation: 'Text B states towels are not included and hire for three pounds.' },
          { id: 'gt_p4_q10', number: 10, type: 'fill_blank', questionText: 'Hiring a fresh cotton towel for your stay costs ______ pounds.', correctAnswer: 'THREE', explanation: 'Text B charges three pounds per stay.' },
          { id: 'gt_p4_q11', number: 11, type: 'fill_blank', questionText: 'Hostel kitchen stoves switch off automatically at ______.', correctAnswer: '23:00', explanation: 'Text B states shared kitchen cookers switch off at 23:00.' },
          { id: 'gt_p4_q12', number: 12, type: 'true_false_not_given', questionText: 'All personal fridge items must be cleared prior to 10:00 checkout.', correctAnswer: 'TRUE', explanation: 'Text B requires removing labeled jars before 10:00 checkout.' },
          { id: 'gt_p4_q13', number: 13, type: 'true_false_not_given', questionText: 'Harborview Hostel includes free bicycle storage behind the laundry room.', correctAnswer: 'NOT GIVEN', explanation: 'Text B mentions dorm lockers and kitchens, not bicycle sheds.' },
          { id: 'gt_p4_q14', number: 14, type: 'true_false_not_given', questionText: 'One keycard opens both the exterior gate and personal locker.', correctAnswer: 'TRUE', explanation: 'Text B states one keycard operates both the front gate and personal locker.' }
        ]
      },
      {
        passageNumber: 2,
        title: 'Section 2: Workplace Survival (Texts C & D)',
        subtitle: 'Harbor Hotel Kitchen Hygiene & Commercial Cold-Storage Protocol',
        text: `Text C: Harbor Hotel Culinary Standards – Colour-Coded Cutting Boards
To prevent raw food cross-contamination, kitchen chefs and apprentices must use strictly colour-coded chopping boards across every preparation station:
• Red boards: Raw beef, lamb, and pork cuts exclusively.
• Blue boards: Raw fish and coastal shellfish.
• Yellow boards: Cooked roasted meats and poultry.
• Green boards: Fresh washed salad leaves and whole fruit.
• White boards: Sliced bread, cakes, and aged cheeses.
After every prep task, boards must go through the 82-degree-Celsius sanitizing dishwasher rack rather than quick sink rinsing. Cracked or deeply scarred boards must be discarded into the Head Chef's weekly replacement bin immediately.

Text D: Commercial Walk-In Cold Storage & Delivery Logging
Every chilled dairy and fresh seafood delivery arriving at the loading bay must be checked with a digital probe thermometer before signing courier receipts. Walk-in chillers must hold steady air temperatures between one degree and four degrees Celsius, whereas frozen chest units must remain at minus eighteen degrees Celsius or colder.
All opened sauces, chopped herbs, and cooked stock pots stored on stainless racks must bear waterproof day-dot stickers showing preparation date and staff initials. Cooked meats go strictly above raw meats—never below—to prevent raw meat drip contamination. Temperature dials are logged twice daily at 07:00 and 19:00 on the wall clipboard.`,
        questions: [
          { id: 'gt_p4_q15', number: 15, type: 'fill_blank', questionText: 'Chefs prepare raw fish and shellfish exclusively on ______ cutting boards.', correctAnswer: 'BLUE', explanation: 'Text C assigns blue boards to raw fish and coastal shellfish.' },
          { id: 'gt_p4_q16', number: 16, type: 'fill_blank', questionText: 'Fresh washed salad leaves must be sliced on ______ boards.', correctAnswer: 'GREEN', explanation: 'Text C assigns green boards to salad leaves and fruit.' },
          { id: 'gt_p4_q17', number: 17, type: 'true_false_not_given', questionText: 'Yellow boards are reserved strictly for slicing bread and cheese.', correctAnswer: 'FALSE', explanation: 'Text C assigns yellow boards to cooked meats and poultry; white boards handle bread and cheese.' },
          { id: 'gt_p4_q18', number: 18, type: 'fill_blank', questionText: 'Used boards must be washed in the dishwasher sanitizing cycle at ______ degrees Celsius.', correctAnswer: '82', explanation: 'Text C specifies the 82-degree-Celsius sanitizing dishwasher rack.' },
          { id: 'gt_p4_q19', number: 19, type: 'true_false_not_given', questionText: 'Deeply scratched cutting boards should be sanded smooth and reused.', correctAnswer: 'FALSE', explanation: 'Text C orders deeply scarred boards discarded immediately.' },
          { id: 'gt_p4_q20', number: 20, type: 'true_false_not_given', questionText: 'Apprentices supply their own colour-coded boards when starting work.', correctAnswer: 'NOT GIVEN', explanation: 'Text C details board colours and cleaning, not staff purchasing.' },
          { id: 'gt_p4_q21', number: 21, type: 'fill_blank', questionText: 'Chilled deliveries are tested upon arrival using a digital ______ thermometer.', correctAnswer: 'PROBE', explanation: 'Text D requires checking with a digital probe thermometer.' },
          { id: 'gt_p4_q22', number: 22, type: 'fill_blank', questionText: 'Frozen storage chests must stay at minus ______ degrees Celsius or lower.', correctAnswer: 'EIGHTEEN', explanation: 'Text D specifies minus eighteen degrees Celsius or colder.' },
          { id: 'gt_p4_q23', number: 23, type: 'true_false_not_given', questionText: 'Walk-in chiller temperatures are safe when sitting around eight degrees Celsius.', correctAnswer: 'FALSE', explanation: 'Text D requires holding between one and four degrees Celsius.' },
          { id: 'gt_p4_q24', number: 24, type: 'fill_blank', questionText: 'Opened jars and stock pots must show preparation dates on waterproof ______ stickers.', correctAnswer: 'DAY-DOT', explanation: 'Text D specifies waterproof day-dot stickers.' },
          { id: 'gt_p4_q25', number: 25, type: 'true_false_not_given', questionText: 'Raw meat trays should always be placed on the top shelf above cooked dishes.', correctAnswer: 'FALSE', explanation: 'Text D mandates storing cooked meats strictly above raw meats.' },
          { id: 'gt_p4_q26', number: 26, type: 'fill_blank', questionText: 'Chiller wall clipboard readings are recorded at 07:00 and ______ every day.', correctAnswer: '19:00', explanation: 'Text D logs readings twice daily at 07:00 and 19:00.' },
          { id: 'gt_p4_q27', number: 27, type: 'multiple_choice', options: ['A: Before signing the courier receipt', 'B: After unpacking onto bottom racks', 'C: During evening cleanup at 19:00', 'D: Only if milk cartons look damaged'], questionText: 'When must arriving chilled seafood be temperature-checked at the loading bay?', correctAnswer: 'A', explanation: 'Text D instructs checking deliveries before signing courier receipts.' }
        ]
      },
      {
        passageNumber: 3,
        title: 'Section 3: General Interest Article',
        subtitle: 'The Rise of Lightweight Aluminum in Everyday Packaging and Transport',
        text: `Paragraph A: Although aluminum ranks as the most abundant metallic element inside Earth's crust, nineteenth-century jewelers prized it more highly than silver or gold. Unlike copper or iron, aluminum binds fiercely to oxygen inside reddish bauxite ore, refusing to melt free inside ordinary charcoal blast furnaces. During the 1850s, French Emperor Napoleon III reserved aluminum cutlery strictly for honored state banquet guests, while ordinary visitors ate with simple gold spoons.

Paragraph B: Aluminum's transformation from royal curiosity into an everyday kitchen staple arrived suddenly in 1886. Working independently on opposite sides of the Atlantic, young American chemist Charles Martin Hall and French engineer Paul Héroult discovered that dissolving purified alumina inside molten cryolite salt allowed powerful electric currents to separate pure silvery liquid metal cleanly. Within two decades, hydroelectric dams near Niagara Falls and Alpine rivers slashed refining costs by ninety-five percent.

Paragraph C: Engineers quickly embraced aluminum for its unmatched strength-to-weight ratio—roughly one-third the weight of steel while resisting red rust naturally through a thin transparent oxide film. Early aircraft builders swapped heavy wooden ribs for riveted aluminum sheets, enabling commercial passenger flights across oceans. By the late 1950s, beverage bottlers adopted seamless two-piece aluminum cans that chilled swiftly inside refrigerators and weighed far less on delivery lorries than thick glass bottles.

Paragraph D: Equally remarkable is aluminum's capacity for endless closed-loop recycling. Melting crushed scrap beverage cans requires only five percent of the electricity needed to extract fresh metal from mined bauxite ore, without losing structural stiffness or luster across repeated cycles. Today, roughly seventy-five percent of all aluminum ever refined since 1886 remains in active circulation inside window frames, electric vehicles, and foil trays.`,
        questions: [
          { id: 'gt_p4_q28', number: 28, type: 'fill_blank', questionText: 'Aluminum naturally binds tightly to oxygen inside reddish ______ ore.', correctAnswer: 'BAUXITE', explanation: 'Paragraph A identifies reddish bauxite ore.' },
          { id: 'gt_p4_q29', number: 29, type: 'true_false_not_given', questionText: 'In the 1850s, gold cutlery was considered more exclusive than aluminum at Napoleon III banquets.', correctAnswer: 'FALSE', explanation: 'Paragraph A states honored guests used aluminum while ordinary visitors ate with gold.' },
          { id: 'gt_p4_q30', number: 30, type: 'fill_blank', questionText: 'Hall and Héroult dissolved alumina in molten ______ salt before applying electricity.', correctAnswer: 'CRYOLITE', explanation: 'Paragraph B mentions molten cryolite salt.' },
          { id: 'gt_p4_q31', number: 31, type: 'true_false_not_given', questionText: 'Charles Hall and Paul Héroult collaborated inside the same Paris laboratory in 1886.', correctAnswer: 'FALSE', explanation: 'Paragraph B states they worked independently on opposite sides of the Atlantic.' },
          { id: 'gt_p4_q32', number: 32, type: 'fill_blank', questionText: 'Hydroelectric plants helped cut aluminum refining costs by ______ percent within twenty years.', correctAnswer: 'NINETY-FIVE', explanation: 'Paragraph B states refining costs dropped ninety-five percent.' },
          { id: 'gt_p4_q33', number: 33, type: 'true_false_not_given', questionText: 'Aluminum weighs roughly one-third as much as steel.', correctAnswer: 'TRUE', explanation: 'Paragraph C confirms roughly one-third the weight of steel.' },
          { id: 'gt_p4_q34', number: 34, type: 'true_false_not_given', questionText: 'Two-piece aluminum beverage cans first appeared in European supermarkets in 1920.', correctAnswer: 'FALSE', explanation: 'Paragraph C places seamless beverage can adoption in the late 1950s.' },
          { id: 'gt_p4_q35', number: 35, type: 'true_false_not_given', questionText: 'Paul Héroult later patented steel bridge cables in Germany.', correctAnswer: 'NOT GIVEN', explanation: 'No mention is made of bridge cables or later patents.' },
          { id: 'gt_p4_q36', number: 36, type: 'multiple_choice', options: ['A: Coating cans with clear plastic resin outside', 'B: Forming a thin natural oxide layer on its surface', 'C: Mixing pure liquid mercury into bauxite', 'D: Heating cans twice inside charcoal furnaces'], questionText: 'What protects aluminum naturally against red rust corrosion?', correctAnswer: 'B', explanation: 'Paragraph C notes it resists red rust naturally through a thin transparent oxide film.' },
          { id: 'gt_p4_q37', number: 37, type: 'multiple_choice', options: ['A: Ninety-five percent', 'B: Fifty percent', 'C: Seventy-five percent', 'D: Five percent'], questionText: 'Compared with mining virgin bauxite ore, how much electricity does recycling scrap aluminum cans use?', correctAnswer: 'D', explanation: 'Paragraph D states melting scrap cans requires only five percent of primary electricity.' },
          { id: 'gt_p4_q38', number: 38, type: 'multiple_choice', options: ['A: Aluminum becomes brittle after three melt cycles', 'B: Recycled cans are used only for kitchen foil', 'C: Three-quarters of historic refined aluminum stays in active use today', 'D: Glass bottles chill faster inside shop fridges'], questionText: 'Which key fact does Paragraph D emphasize about recycled aluminum?', correctAnswer: 'C', explanation: 'Paragraph D reports roughly seventy-five percent of all aluminum ever refined remains in circulation.' },
          { id: 'gt_p4_q39', number: 39, type: 'fill_blank', questionText: 'Earlier aviation wings replaced timber frameworks with riveted ______ sheets.', correctAnswer: 'ALUMINUM', explanation: 'Paragraph C notes aircraft builders swapped wooden ribs for riveted aluminum sheets.' },
          { id: 'gt_p4_q40', number: 40, type: 'fill_blank', questionText: 'Aluminum can be recycled repeatedly without losing structural strength or ______.', correctAnswer: 'LUSTER', explanation: 'Paragraph D specifies without losing structural stiffness or luster.' }
        ]
      }
    ]
  }),

  buildGtReadingTest({
    id: 'cd_gt_reading_p5',
    testNumber: 5,
    testType: 'practice',
    title: 'CD-IELTS GT Reading Practice 5: Farmers Market Stalls, Warehouse Safety & Lighthouse Lenses',
    description: 'Easy-tier GT Reading test with 40 questions on weekend market trader rules, warehouse lifting safety, and Fresnel lighthouse optics.',
    passages: [
      {
        passageNumber: 1,
        title: 'Section 1: Everyday Social Survival (Texts A & B)',
        subtitle: 'Lakeside Aquatics Pool Lanes & Weekend Farmers Market Stall Guide',
        text: `Text A: Lakeside Aquatics Center – Lap Pool Rules & Sauna Access
Our indoor twenty-five-meter pool opens weekdays from 06:00 to 21:00 and weekends from 07:30 to 19:00. All six swimming lanes display overhead pace boards: Fast, Medium, and Gentle Leisure. Swimmers overtaking slower lane users must tap the front swimmer's foot lightly before passing on the right near the wall.
Children under eight years old must remain within arm's reach of an adult guardian at all times. Diving off starting blocks is restricted strictly to coached club sessions after 18:30. The pine steam sauna beside Lane 6 is reserved solely for visitors aged sixteen and older.

Text B: Willow Market Square – Weekend Farmers Market Trader Application
Our Saturday open-air Farmers Market operates from 08:00 until 13:30 regardless of rain. Pitch fees for a standard three-meter gazebo stall cost twenty-eight pounds per Saturday, paid online by Thursday noon.
Vans may enter Market Square between 06:30 and 07:30 solely to unload crates; every vehicle must clear the pedestrian square by 07:45 sharp. Traders selling homemade jams, cheeses, or baked pies must display a valid Food Hygiene Level 2 certificate inside their tent window and anchor gazebo legs with minimum fifteen-kilogram iron weights.`,
        questions: [
          { id: 'gt_p5_q1', number: 1, type: 'fill_blank', questionText: 'On Saturdays and Sundays, Lakeside Aquatics Center opens at ______.', correctAnswer: '07:30', explanation: 'Text A gives weekend hours starting at 07:30.' },
          { id: 'gt_p5_q2', number: 2, type: 'fill_blank', questionText: 'The indoor swimming pool measures ______ meters in length.', correctAnswer: 'TWENTY-FIVE', explanation: 'Text A specifies an indoor twenty-five-meter pool.' },
          { id: 'gt_p5_q3', number: 3, type: 'true_false_not_given', questionText: 'Public swimmers may dive off starting blocks freely throughout Sunday afternoons.', correctAnswer: 'FALSE', explanation: 'Text A limits diving to coached club sessions after 18:30.' },
          { id: 'gt_p5_q4', number: 4, type: 'fill_blank', questionText: 'Minimum age required to use the pine steam sauna is ______ years.', correctAnswer: 'SIXTEEN', explanation: 'Text A restricts the sauna to visitors aged sixteen and older.' },
          { id: 'gt_p5_q5', number: 5, type: 'true_false_not_given', questionText: 'Parents must stay within arm reach of children under eight.', correctAnswer: 'TRUE', explanation: 'Text A mandates children under eight stay within arm reach of an adult.' },
          { id: 'gt_p5_q6', number: 6, type: 'true_false_not_given', questionText: 'Lakeside Aquatics Center offers free group swimming lessons for senior residents.', correctAnswer: 'NOT GIVEN', explanation: 'Text A makes no mention of senior swimming classes.' },
          { id: 'gt_p5_q7', number: 7, type: 'true_false_not_given', questionText: 'Weekend Farmers Market stalls cancel automatically whenever it rains.', correctAnswer: 'FALSE', explanation: 'Text B states it operates regardless of rain.' },
          { id: 'gt_p5_q8', number: 8, type: 'fill_blank', questionText: 'Renting one standard three-meter gazebo stall costs ______ pounds each Saturday.', correctAnswer: 'TWENTY-EIGHT', explanation: 'Text B lists twenty-eight pounds per Saturday.' },
          { id: 'gt_p5_q9', number: 9, type: 'fill_blank', questionText: 'Stall pitch fees must be paid online before ______ noon.', correctAnswer: 'THURSDAY', explanation: 'Text B requires online payment by Thursday noon.' },
          { id: 'gt_p5_q10', number: 10, type: 'fill_blank', questionText: 'Delivery vans must exit the pedestrian Market Square completely by ______.', correctAnswer: '07:45', explanation: 'Text B mandates clearing the square by 07:45 sharp.' },
          { id: 'gt_p5_q11', number: 11, type: 'fill_blank', questionText: 'Bakers and cheese sellers must display a Food Hygiene Level ______ certificate.', correctAnswer: ['2', 'TWO'], explanation: 'Text B requires a valid Food Hygiene Level 2 certificate.' },
          { id: 'gt_p5_q12', number: 12, type: 'fill_blank', questionText: 'Every gazebo leg must be secured using weights of at least ______ kilograms.', correctAnswer: 'FIFTEEN', explanation: 'Text B specifies minimum fifteen-kilogram iron weights.' },
          { id: 'gt_p5_q13', number: 13, type: 'true_false_not_given', questionText: 'Traders may keep vans parked beside their market gazebos all morning.', correctAnswer: 'FALSE', explanation: 'Text B states vehicles enter only between 06:30 and 07:30 and must exit by 07:45.' },
          { id: 'gt_p5_q14', number: 14, type: 'true_false_not_given', questionText: 'Willow Market Square provides free power extension cables to flower sellers.', correctAnswer: 'NOT GIVEN', explanation: 'Text B mentions fees, unloading times, and weights, not power cables.' }
        ]
      },
      {
        passageNumber: 2,
        title: 'Section 2: Workplace Survival (Texts C & D)',
        subtitle: 'Timberline Warehouse Safe Lifting & Forklift Traffic Rules',
        text: `Text C: Timberline Distribution Depot – Manual Box Lifting Rules
Back strains represent the single most common warehouse injury and are almost always preventable through proper lifting technique. Whenever lifting cartons heavier than five kilograms off floor pallets, workers must position feet shoulder-width apart, bend knees deeply while keeping spines straight, and hold boxes tight against their waist. Never twist your upper torso sideways while carrying heavy boxes; turn cleanly using your feet instead.
Boxes stamped above twenty kilograms carry bright orange "Two-Person Lift" tape and must never be hoisted solo. Steel-toe safety boots and high-visibility yellow vests remain compulsory past the painted yellow loading-dock line.

Text D: Forklift Pedestrian Crossings & Battery Charging Bay Protocol
Inside Aisles A through H, electric counterbalance forklifts hold legal right of way because loaded pallets restrict driver visibility. Warehouse staff walking on foot must remain inside green painted pedestrian corridors and stop cleanly at convex corner mirrors before stepping across yellow zebra stripes.
Noise-cancelling earbuds and personal music headphones are strictly banned across active loading bays so workers hear reversing beepers clearly. At shift end, forklift operators must park machines inside Charging Bay 4, engage mechanical handbrakes, drop forks flat onto rubber mats, and plug charging leads in before leaving.`,
        questions: [
          { id: 'gt_p5_q15', number: 15, type: 'fill_blank', questionText: 'The most frequent warehouse workplace injury involves ______ strains.', correctAnswer: 'BACK', explanation: 'Text C opens noting back strains are the most common warehouse injury.' },
          { id: 'gt_p5_q16', number: 16, type: 'true_false_not_given', questionText: 'Workers lifting heavy cartons should keep backs straight and bend at the knees.', correctAnswer: 'TRUE', explanation: 'Text C instructs bending knees deeply while keeping spines straight.' },
          { id: 'gt_p5_q17', number: 17, type: 'fill_blank', questionText: 'Cartons exceeding ______ kilograms carry bright orange "Two-Person Lift" tape.', correctAnswer: 'TWENTY', explanation: 'Text C marks boxes above twenty kilograms.' },
          { id: 'gt_p5_q18', number: 18, type: 'true_false_not_given', questionText: 'When turning with a heavy load, workers should twist smoothly at the waist.', correctAnswer: 'FALSE', explanation: 'Text C warns never to twist upper torsos; turn using your feet.' },
          { id: 'gt_p5_q19', number: 19, type: 'fill_blank', questionText: 'Past the yellow loading-dock line, staff must wear steel-toe boots and high-visibility ______ vests.', correctAnswer: 'YELLOW', explanation: 'Text C specifies high-visibility yellow vests.' },
          { id: 'gt_p5_q20', number: 20, type: 'true_false_not_given', questionText: 'Timberline depot pays fifty pounds annually toward new winter jackets.', correctAnswer: 'NOT GIVEN', explanation: 'Text C covers safety boots and vests, not winter jacket allowances.' },
          { id: 'gt_p5_q21', number: 21, type: 'true_false_not_given', questionText: 'Pedestrians always hold priority right of way over loaded forklifts in Aisles A–H.', correctAnswer: 'FALSE', explanation: 'Text D states electric forklifts hold right of way because pallets block driver sight.' },
          { id: 'gt_p5_q22', number: 22, type: 'fill_blank', questionText: 'Walking staff must stay inside ______ painted pedestrian walkways.', correctAnswer: 'GREEN', explanation: 'Text D designates green painted pedestrian corridors.' },
          { id: 'gt_p5_q23', number: 23, type: 'true_false_not_given', questionText: 'Workers may wear one music earbud inside active loading bays if volume stays low.', correctAnswer: 'FALSE', explanation: 'Text D strictly bans music headphones and earbuds across loading bays.' },
          { id: 'gt_p5_q24', number: 24, type: 'fill_blank', questionText: 'At shift end, forklifts must be parked neatly inside Charging Bay ______.', correctAnswer: ['4', 'FOUR'], explanation: 'Text D specifies Charging Bay 4.' },
          { id: 'gt_p5_q25', number: 25, type: 'fill_blank', questionText: 'Before unplugging or leaving, drivers must lower forklift blades flat onto ______ mats.', correctAnswer: 'RUBBER', explanation: 'Text D requires dropping forks flat onto rubber mats.' },
          { id: 'gt_p5_q26', number: 26, type: 'multiple_choice', options: ['A: So warehouse managers can play radio announcements', 'B: So workers remain able to hear reversing warning beepers', 'C: To prevent headphone batteries sparking near boxes', 'D: Because Wi-Fi reception drops near dock doors'], questionText: 'Why are personal music earbuds strictly forbidden in Timberline loading bays?', correctAnswer: 'B', explanation: 'Text D explains workers must hear reversing beepers clearly.' },
          { id: 'gt_p5_q27', number: 27, type: 'fill_blank', questionText: 'Walkers check ______ corner mirrors prior to stepping across yellow aisle crossings.', correctAnswer: 'CONVEX', explanation: 'Text D mentions stopping cleanly at convex corner mirrors.' }
        ]
      },
      {
        passageNumber: 3,
        title: 'Section 3: General Interest Article',
        subtitle: 'Stepped Glass Lenses and the Evolution of Coastal Lighthouses',
        text: `Paragraph A: Before nineteenth-century optics transformed coastal beacons, lighthouses functioned like fragile candles blowing on seaside cliffs. Early coastal towers burned open coal fires inside iron braziers or grouped dozens of tallow candles behind flat glass panes. Because open flames scattered weak light equally upward into empty clouds and downward onto rocks, sailors caught in thick Atlantic mist often failed to spot warning beacons until ships were barely half a mile off dangerous reefs.

Paragraph B: Polished brass parabolic mirrors improved brightness slightly during the 1780s, yet heavy metal reflectors corroded rapidly in salty sea spray and still wasted over eighty percent of lamp light. Maritime trade demanded a compact glass lens capable of capturing scattered lamp rays from every angle and bending them into one razor-sharp horizontal beam sweeping across distant waves.

Paragraph C: In 1822, French physicist Augustin-Jean Fresnel solved that engineering puzzle brilliantly. Instead of casting one giant solid curved glass dome—which would weigh several tonnes and absorb most light inside thick central glass—Fresnel carved concentric stepped rings of polished prisms around a small central bull's-eye magnifying glass. Built like a shimmering crystal beehive, Fresnel's stepped lens captured nearly eighty-five percent of oil lamp illumination while remaining light enough to rotate steadily atop a brass clockwork pedestal.

Paragraph D: Clockwork rotation gave each coastline a unique signature flash. By blocking or aiming prism panels at distinct angles, mariners counting seconds between flashes could immediately distinguish Cape Wrath from Eddystone Rocks on paper nautical charts even during pitch-black winter storms. First lit at Cordouan Lighthouse along France's Atlantic estuary in 1823, Fresnel stepped optics cut coastal shipwreck casualties dramatically worldwide and remain revered inside modern solar LED marine beacons today.`,
        questions: [
          { id: 'gt_p5_q28', number: 28, type: 'fill_blank', questionText: 'Early coastal towers burned open ______ fires inside iron baskets.', correctAnswer: 'COAL', explanation: 'Paragraph A mentions burning open coal fires inside iron braziers.' },
          { id: 'gt_p5_q29', number: 29, type: 'true_false_not_given', questionText: 'Early open-fire lighthouses directed all of their light cleanly toward approaching ships.', correctAnswer: 'FALSE', explanation: 'Paragraph A explains flames scattered weak light equally upward into clouds and onto rocks.' },
          { id: 'gt_p5_q30', number: 30, type: 'fill_blank', questionText: 'Brass mirrors built in the 1780s still lost more than ______ percent of lamp light.', correctAnswer: 'EIGHTY', explanation: 'Paragraph B states brass reflectors wasted over eighty percent of light.' },
          { id: 'gt_p5_q31', number: 31, type: 'fill_blank', questionText: 'French physicist Augustin-Jean ______ designed the stepped lighthouse prism lens in 1822.', correctAnswer: 'FRESNEL', explanation: 'Paragraph C credits Augustin-Jean Fresnel.' },
          { id: 'gt_p5_q32', number: 32, type: 'true_false_not_given', questionText: 'Casting a giant solid curved glass lens would have weighed several tonnes and trapped light inside.', correctAnswer: 'TRUE', explanation: 'Paragraph C confirms a solid dome would weigh tonnes and absorb light.' },
          { id: 'gt_p5_q33', number: 33, type: 'fill_blank', questionText: 'Fresnel lenses captured almost ______ percent of the illumination from oil lamps.', correctAnswer: 'EIGHTY-FIVE', explanation: 'Paragraph C states nearly eighty-five percent captured.' },
          { id: 'gt_p5_q34', number: 34, type: 'true_false_not_given', questionText: 'Fresnel lenses rotated smoothly atop electric motors starting in 1822.', correctAnswer: 'FALSE', explanation: 'Paragraph C notes they rotated atop a brass clockwork pedestal.' },
          { id: 'gt_p5_q35', number: 35, type: 'true_false_not_given', questionText: 'Augustin-Jean Fresnel spent six years sailing aboard cargo ships as a young officer.', correctAnswer: 'NOT GIVEN', explanation: 'The text covers his physics invention, not any maritime career.' },
          { id: 'gt_p5_q36', number: 36, type: 'multiple_choice', options: ['A: Sinking wooden warning buoys in deep water', 'B: Timed beam flashes produced by rotating prism panels', 'C: Painting each lighthouse tower bright orange', 'D: Firing colored warning flares hourly'], questionText: 'How could sailors distinguish different lighthouses during dark winter nights?', correctAnswer: 'B', explanation: 'Paragraph D explains clockwork rotation gave each coastline a unique flash count.' },
          { id: 'gt_p5_q37', number: 37, type: 'fill_blank', questionText: 'The world’s first stepped Fresnel lighthouse beacon opened at ______ Lighthouse in 1823.', correctAnswer: 'CORDOUAN', explanation: 'Paragraph D identifies Cordouan Lighthouse.' },
          { id: 'gt_p5_q38', number: 38, type: 'multiple_choice', options: ['A: Polished silver coatings peeled inside warm chimneys', 'B: Salty sea air corroded heavy brass mirrors quickly', 'C: Coal smoke melted brass brackets monthly', 'D: Parabolic mirrors cracked in winter frost'], questionText: 'What maintenance problem plagued 1780s brass lighthouse mirrors?', correctAnswer: 'B', explanation: 'Paragraph B notes brass reflectors corroded rapidly in salty sea spray.' },
          { id: 'gt_p5_q39', number: 39, type: 'fill_blank', questionText: 'Fresnel arranged concentric stepped rings of polished ______ around a central glass bull-eye.', correctAnswer: 'PRISMS', explanation: 'Paragraph C describes stepped rings of polished prisms.' },
          { id: 'gt_p5_q40', number: 40, type: 'true_false_not_given', questionText: 'Modern solar-powered marine lights still rely on Fresnel optical principles.', correctAnswer: 'TRUE', explanation: 'Paragraph D confirms Fresnel optics remain used inside modern solar LED marine beacons.' }
        ]
      }
    ]
  })
];
