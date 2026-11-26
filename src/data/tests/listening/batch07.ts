/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildListeningTest } from './helpers';

export const LISTENING_BATCH_07: TestItem[] = [
  // =========================================================================
  // MOCK 1: City Community Center & Wildlife Habitat Talk
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_m1',
    testNumber: 1,
    testType: 'mock',
    title: 'CD-IELTS Listening Mock 1: City Community Center & Wildlife Habitat Talk',
    description:
      'Complete CD-IELTS Academic Listening test featuring 40 authentic questions across Sections 1, 2, 3, and 4 on City Community Center & Wildlife Habitat Talk.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Booking a Room at the City Community Center',
        audioScenario:
          'A neighborhood association secretary phones Elmwood City Community Center to book an evening lecture room for a local wildlife talk.',
        audioDurationSeconds: 319,
        transcript: `[Audio Track 1 - Section 1: City Community Center Bookings]
Clerk: Good morning, Elmwood City Community Center, Samira speaking. How can I help?
Caller: Thank you very much. I read the brief notice board post about a Room at the City Community Center earlier this morning, and I wanted to make sure I followed every step properly before the busy week begins.
Clerk: Happy to go slowly through the whole list with you. Many people ask the exact same questions at the start of the month, so feel free to pause me whenever you need a clearer note.
Caller: This is my first time sorting this out here, so having a clear checklist will really help me stay organised over the next few weeks.
Caller: Hi Samira, I am arranging an evening talk on urban hedgehogs and need a room for fifty guests.
Clerk: [[Q1]] Gladly! Let me note your surname first—could you spell it? Yes, it is Penrose, spelled P-E-N-R-O-S-E.
Clerk: [[Q2]] Thank you. Our Oakleaf Seminar Room seats sixty people and costs sixty-eight pounds on Thursday evenings.
Clerk: Just let me double-check that entry on the desk screen. Yes, that sits nicely in the right box. It always pays to confirm spelling and numbers aloud so our records stay neat.
Caller: Good idea—I have seen small typos cause needless delays when letters go out in the post.
Caller: [[Q3]] Does that fee cover the ceiling projector and microphones? Built-in projectors and hand mics are free, while an HDMI clicker and technician setup costs twelve pounds.
Caller: [[Q4]] Please add the clicker setup. Can we serve tea inside Oakleaf Seminar Room? Hot tea urns must stay in the lobby pantry corridor, though cold drinks and dry snacks are fine inside.
Caller: That sounds very straightforward. People often worry that forms like this take ages, but talking it through step by step makes it feel much easier.
Clerk: That is certainly what we aim for. Our team updates the local welcome guide every few months so every caller hears the most helpful tips.
Clerk: [[Q5]] Where can wheelchair guests park near a flat entrance? Tell drivers to use Maple Gate Rear Lane, right beside the automatic glass doors.
Caller: That all makes sense so far. Let me read back my notes on a Room at the City Community Center for a moment to make sure I have not missed a single word or number.
Clerk: Go right ahead. Checking those early lines now saves a lot of back-and-forth later on. Once you feel ready, we can look at the rest of the practical arrangements and local rules.
Caller: Great, I have those first points clearly marked down on my sheet. What else should I know before we wrap up the form today?
Caller: [[Q6]] Can our club put a printed poster in your street notice window? Drop two posters at Reception Desk One before Monday noon.
Caller: [[Q7]] Where do we put folding chairs when we finish? Please stack chairs inside the mirrored alcove behind Stage Curtain Left.
Caller: Good to know. Keeping everything tidy and clear for everyone else using the building makes sense to me.
Clerk: It really helps the whole community run smoothly day to day. We appreciate callers who take a minute to ask ahead like you have done today.
Clerk: [[Q8]] Please remember our neighborhood noise rule: evening talks must end audio by 21:30 because apartment households live directly upstairs.
Caller: [[Q9]] Understood. What is the cancellation notice period for a full deposit refund? Cancellations sent at least seven calendar days early earn a full deposit refund.
Clerk: [[Q10]] Your Thursday booking is confirmed under Code CC-104.
Caller: Lovely, I have written every single point into my notebook, and the arrangements for a Room at the City Community Center look completely clear now.
Clerk: Wonderful. Keep your confirmation note handy just in case a member of staff asks to check it at the front entrance later this week.
Caller: I certainly will keep it in my bag. Thank you again for being so patient and helpful on the phone today.
Clerk: You are very welcome. Enjoy the rest of your day, and feel free to call back anytime if anything else comes up. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m1_lq1',
            number: 1,
            type: 'fill_blank',
            questionText: 'Event organizer surname: ______',
            correctAnswer: 'PENROSE',
            explanation: 'Spelled P-E-N-R-O-S-E.'
          },
          {
            id: 'cd_listening_m1_lq2',
            number: 2,
            type: 'fill_blank',
            questionText: 'Thursday evening rental charge for the Oakleaf Seminar Room: £ ______',
            correctAnswer: 'SIXTY-EIGHT',
            explanation: 'Rents for sixty-eight pounds per evening.'
          },
          {
            id: 'cd_listening_m1_lq3',
            number: 3,
            type: 'fill_blank',
            questionText: 'Optional extra fee covering clicker hardware and technician setup: £ ______',
            correctAnswer: 'TWELVE',
            explanation: 'Technician setup and clicker add twelve pounds.'
          },
          {
            id: 'cd_listening_m1_lq4',
            number: 4,
            type: 'short_answer',
            questionText: 'Where must hot tea urns remain instead of entering Oakleaf Seminar Room?',
            correctAnswer: 'LOBBY PANTRY CORRIDOR',
            explanation: 'Hot urns remain inside the lobby pantry corridor.'
          },
          {
            id: 'cd_listening_m1_lq5',
            number: 5,
            type: 'fill_blank',
            questionText: 'Rear vehicle entrance providing blue-badge bays three metres from automatic doors: ______ Gate',
            correctAnswer: 'MAPLE',
            explanation: 'Enter via Maple Gate Rear Lane.'
          },
          {
            id: 'cd_listening_m1_lq6',
            number: 6,
            type: 'fill_blank',
            questionText: 'Day and deadline hour to hand posters into Reception for glass street displays: ______ noon',
            correctAnswer: 'MONDAY',
            explanation: 'Drop posters before Monday noon.'
          },
          {
            id: 'cd_listening_m1_lq7',
            number: 7,
            type: 'short_answer',
            questionText: 'Where should stacked folding chairs be placed after the meeting finishes?',
            correctAnswer: 'MIRRORED ALCOVE',
            explanation: 'Tuck stacked racks into the mirrored alcove behind Stage Curtain Left.'
          },
          {
            id: 'cd_listening_m1_lq8',
            number: 8,
            type: 'multiple_choice',
            questionText: 'Why must all amplified audio end precisely at 21:30?',
            options: [
              'A. Caretaker security locks main gate doors at ten',
              'B. Local streetlamp power timers switch off car-park lamps',
              'C. Night cleaning crews begin vacuuming hallways at 21:35',
              'D. Apartment households live directly overhead on upper floors'
            ],
            correctAnswer: 'D',
            explanation: 'Residents live directly upstairs above the community hall.'
          },
          {
            id: 'cd_listening_m1_lq9',
            number: 9,
            type: 'multiple_choice',
            questionText: 'What condition refunds the £20 deposit in full if the wildlife talk cancels?',
            options: [
              'A. Notifying the center at least seven calendar days early',
              'B. Rebooking within the same calendar month',
              'C. Presenting a printed medical doctor letter',
              'D. Switching the room fee to gift shop vouchers'
            ],
            correctAnswer: 'A',
            explanation: 'Cancellations seven calendar days ahead restore full deposits.'
          },
          {
            id: 'cd_listening_m1_lq10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Confirmed Thursday room hire booking code: ______',
            correctAnswer: 'CC-104',
            explanation: 'Locked under Civic Booking Code CC-104.'
          }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Welcoming Citizens to the Urban Meadow Reserve',
        audioScenario:
          'A community ranger introduces local visitors to a newly restored inner-city canal wildlife corridor and pond sanctuary.',
        audioDurationSeconds: 270,
        transcript: `[Audio Track 2 - Section 2: Urban Wildlife Reserve Orientation]
Ranger: Good morning! Welcome to Kingfisher Canal Meadow, built on old railway land.
Ranger: Before we walk across the main area, let me share a few friendly words about what you will see along the route and how our daily staff look after the site.
Ranger: Over the past few years, local teams have worked closely with visitors and residents to make the Urban Meadow Reserve clean, welcoming, and simple to follow for newcomers of all ages.
Ranger: Feel free to stay close to the front so you can hear clearly, and please hold onto your map leaflet as we move from station to station.
Ranger: [[Q11]] Notice the pale gravel paths: crushed limestone keeps winter boots clean and helps chalk wildflowers grow.
Ranger: [[Q12]] Look at our shallow pond edge: we leave dry marsh reeds standing until March so hibernating lacewings can shelter inside the hollow stalks.
Ranger: Look around you here for a second—notice how clearly the directional boards are painted so first-time guests never feel lost between halls.
Ranger: Our weekend volunteers spent hours polishing these signposts last month, and feedback from visiting families has been warmly positive.
Ranger: [[Q13]] Beside Willow Corner stands our Brick Hibernaculum—a sunlit stone pile packed with logs and tiles for slow-worms and frogs.
Ranger: [[Q14]] Please follow our pet rule along wooden boardwalks: dogs must stay on short fixed leads away from shallow reed zones.
Ranger: Many newcomers ask whether they need special permits or extra bookings for these everyday zones, and the reassuring answer is that clear signage guides you every step of the way.
Ranger: If any member of your group needs a quick seat or directions, just catch the eye of a uniformed steward wearing a bright lanyard.
Ranger: [[Q15]] When feeding ducks, avoid throwing soggy bread crusts; please bring crushed oats or thawed frozen peas.
Ranger: Let us pause right here on the paved terrace for a quick breather so you can check your notes from the first part of our walk around the Urban Meadow Reserve.
Ranger: In a moment, we will step forward into the second half of the grounds, where I will point out our specialist rooms, safety habits, and take-home guides.
Ranger: [[Q16]] Overhead under the canal bridge arches, narrow wooden crevices shelter summer roosts for urban pipistrelle bats.
Ranger: [[Q17]] On alternate Saturday mornings, volunteer families join quiet scything parties to cut tall grass gently by hand.
Ranger: Keep those practical timing habits in mind whenever you return later in the season, especially during sunny weekends when larger crowds gather near the main paths.
Ranger: Taking care of shared spaces like this keeps everything pleasant for the next group arriving right behind us.
Ranger: [[Q18]] Please stay behind timber railings near wet ditches because toxic purple hemlock grows along the muddy ditch margins.
Ranger: [[Q19]] You can record bird or otter sightings inside the waterproof chalk tally notebook under the Bird Hide window.
Ranger: [[Q20]] Pick up a wildflower spotter wheel from the green postbox beside Gate Three before you leave.
Ranger: That brings us neatly toward the end of our walk through the Urban Meadow Reserve today.
Ranger: Thank you all for listening attentively and keeping our shared footpaths clear throughout the morning briefing.
Ranger: I will remain beside the main notice board for another fifteen minutes if anyone wants personal tips, bus times, or extra printed maps before heading home. Enjoy the rest of your visit!`,
        questions: [
          {
            id: 'cd_listening_m1_lq11',
            number: 11,
            type: 'fill_blank',
            questionText: 'Recycled path stone creating clean drainage and alkaline flower soil: crushed ______',
            correctAnswer: 'LIMESTONE',
            explanation: 'Crushed recycled building limestone suits chalk wildflowers.'
          },
          {
            id: 'cd_listening_m1_lq12',
            number: 12,
            type: 'short_answer',
            questionText: 'Which garden insects shelter safely inside unmown hollow marsh stems until March?',
            correctAnswer: 'LACEWINGS',
            explanation: 'Tiny hibernating lacewings winter inside hollow stems.'
          },
          {
            id: 'cd_listening_m1_lq13',
            number: 13,
            type: 'fill_blank',
            questionText: 'Reptiles sheltered alongside frogs inside the rotting-log Brick Hibernaculum: ______',
            correctAnswer: 'SLOW-WORMS',
            explanation: 'Welcomes sleepy slow-worms and frogs.'
          },
          {
            id: 'cd_listening_m1_lq14',
            number: 14,
            type: 'multiple_choice',
            questionText: 'What pet control rule protects shallow canal tadpole zones?',
            options: [
              'A. Dogs may swim strictly east of the wooden bridge',
              'B. Dogs must stay clipped on short fixed leads away from reed shallows',
              'C. Dogs are barred completely during spring breeding months',
              'D. Owners must attach small warning collar bells'
            ],
            correctAnswer: 'B',
            explanation: 'Keep dogs on short fixed leads off shallow boardwalk reed zones.'
          },
          {
            id: 'cd_listening_m1_lq15',
            number: 15,
            type: 'summary_completion',
            questionText: 'Instead of stale bread crusts, visitors should feed ducks crushed oats or thawed frozen ______.',
            correctAnswer: 'PEAS',
            explanation: 'Bring thawed frozen peas or crushed oats.'
          },
          {
            id: 'cd_listening_m1_lq16',
            number: 16,
            type: 'fill_blank',
            questionText: 'Flying nocturnal mammals occupying twenty narrow crevices under bridge arches: ______ bats',
            correctAnswer: 'PIPISTRELLE',
            explanation: 'Houses summer maternity roosts for pipistrelle bats.'
          },
          {
            id: 'cd_listening_m1_lq17',
            number: 17,
            type: 'short_answer',
            questionText: 'Traditional quiet hand cutting tool volunteers use instead of petrol strimmers:',
            correctAnswer: 'SCYTHING',
            explanation: 'Families join quiet scything parties.'
          },
          {
            id: 'cd_listening_m1_lq18',
            number: 18,
            type: 'multiple_choice',
            questionText: 'Why must visitors stay behind wooden fences near muddy canal ditches?',
            options: [
              'A. Deep peat sinks boots swiftly underwater',
              'B. Nesting swans charge visitors near water bends',
              'C. Wild poisonous hemlock grows inside the wet ditch margins',
              'D. Underground electricity conduits remain uninsulated'
            ],
            correctAnswer: 'C',
            explanation: 'Lethal toxic hemlock grows near muddy ditch bottoms.'
          },
          {
            id: 'cd_listening_m1_lq19',
            number: 19,
            type: 'fill_blank',
            questionText: 'Observation book tucked under the Bird Hide window: waterproof ______ tally notebook',
            correctAnswer: 'CHALK',
            explanation: 'Waterproof chalk tally notebook sits under the Bird Hide window.'
          },
          {
            id: 'cd_listening_m1_lq20',
            number: 20,
            type: 'fill_blank',
            questionText: 'Gate number beside the green postbox holding wildflower spotter wheels: Gate ______',
            correctAnswer: 'THREE',
            explanation: 'Located beside Gate Three.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Designing Backyard Hedgehog Highway Citizen Surveys',
        audioScenario:
          'Ecology undergraduates Nina and Carl review urban mammal tunnel data collected by 120 neighborhood families with Dr. Reid.',
        audioDurationSeconds: 284,
        transcript: `[Audio Track 3 - Section 3: Citizen Ecology Research Seminar]
Dr. Reid: Welcome Nina and Carl. Did cutting fence gaps across 120 suburban yards increase hedgehog visits?
Nina: Thanks for seeing us today. We spent several mornings working together on designing Backyard Hedgehog Highway Citizen Surveys, and overall the early data feels much clearer than it did last Monday.
Carl: Yes, sorting through our shared spreadsheet together helped us spot clear patterns right away, and we brought a fresh printout to walk through with you.
Dr. Reid: Good to hear. Let us go step by step through what worked smoothly, what slowed you down, and how to shape your final talk.
Nina: [[Q21]] Yes! Within ten rainy summer weeks, gardens linked by four fence tunnels recorded triple the paw-prints of walled yards.
Carl: [[Q22]] One minor issue was that twenty percent of volunteers pointed motion cameras over glass water bowls, causing false triggers from water ripples.
Dr. Reid: That sounds like a very sensible practical choice early in a student project. Checking tools safely before gathering main data saves plenty of frustration.
Carl: Definitely—testing the setup on a small sample first gave us much steadier confidence before the full run.
Dr. Reid: How did you help volunteers fix their camera setup remotely?
Nina: [[Q23]] Carl recorded a ninety-second phone clip showing how to aim cameras down shaded hedge lines.
Dr. Reid: [[Q24]] Nice solution. Did pet cats chase hedgehogs away from feeding bowls? Rarely—clips showed cats stepping calmly aside while hedgehogs ate mealworms.
Nina: Working side by side also taught us to keep clear dated notes inside our shared folder so neither of us overwrote the other's measurements.
Dr. Reid: Good team habits like that show up clearly in final project marks, especially when external examiners inspect your logbooks.
Carl: [[Q25]] Another problem in garden logs was blue slug pellets, which poisoned local earthworm diets along vegetable beds.
Dr. Reid: Let us pause for a second right here to summarize your progress on designing Backyard Hedgehog Highway Citizen Surveys before we move on to the second stage of your review.
Carl: Sure—so far we have settled our early setup choices and measurement checks, and now we want your advice on verification, storage, and our class slides.
Dr. Reid: Perfect, let us dive straight into those planning questions.
Dr. Reid: [[Q26]] Record gardens using slug pellets as a separate covariate in Chapter Four so those effects stay clear.
Nina: [[Q27]] We also saw that plastic fake lawns got zero insect visits compared to messy natural grass borders.
Nina: That makes complete sense for a student presentation—keeping slides focused on clear takeaways helps classmates stay engaged from the back row.
Dr. Reid: Exactly right. Clarity always beats crowding twenty dense tables onto a single screen.
Dr. Reid: [[Q28]] Include those earthworm figures in your municipal planning summary.
Carl: [[Q29]] For Tuesday’s Civic Ecology Festival talk, should we display video loops or street maps?
Dr. Reid: [[Q30]] Show twenty seconds of a hedgehog walking through a fence arch—live footage persuades local neighbors much faster than charts.
Dr. Reid: Well done both of you—your work on designing Backyard Hedgehog Highway Citizen Surveys is moving forward nicely and feels well balanced between hands-on testing and tidy documentation.
Nina: Thank you! Having clear feedback today takes away a lot of guesswork before next week's deadline.
Carl: I will update our shared checklist tonight and send you a clean draft summary on Friday morning.
Dr. Reid: Sounds like a solid plan. See you both at next week's seminar!`,
        questions: [
          {
            id: 'cd_listening_m1_lq21',
            number: 21,
            type: 'fill_blank',
            questionText: 'Duration over which four linked fenced gardens tripled hedgehog pawprints: ______ weeks',
            correctAnswer: 'TEN',
            explanation: 'Observed within ten rainy summer weeks.'
          },
          {
            id: 'cd_listening_m1_lq22',
            number: 22,
            type: 'multiple_choice',
            questionText: 'What triggered false midnight motion camera captures in 20% of volunteers’ yards?',
            options: [
              'A. Swaying tall ornamental bamboos in winds',
              'B. Neighborhood streetlamps flickering on timers',
              'C. Shimmering water ripples in shallow glass bowls',
              'D. Passing suburban delivery vans'
            ],
            correctAnswer: 'C',
            explanation: 'Cameras aimed near glass bowls fired on fluttering water ripples.'
          },
          {
            id: 'cd_listening_m1_lq23',
            number: 23,
            type: 'short_answer',
            questionText: 'What brief visual aid corrected volunteer camera angling remotely?',
            correctAnswer: 'PHONE CLIP',
            explanation: 'Carl filmed a ninety-second phone clip demonstrating proper angles.'
          },
          {
            id: 'cd_listening_m1_lq24',
            number: 24,
            type: 'fill_blank',
            questionText: 'High-protein dried snack chewed calmly by hedgehogs alongside domestic neighborhood cats: ______',
            correctAnswer: 'MEALWORMS',
            explanation: 'Hedgehogs chewed mealworms calmly while cats stepped back.'
          },
          {
            id: 'cd_listening_m1_lq25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Blue chemical garden ______ pellets poisoned natural earthworm food webs along vegetable beds.',
            correctAnswer: 'SLUG',
            explanation: 'Scattering blue slug pellets poisoned earthworm diets.'
          },
          {
            id: 'cd_listening_m1_lq26',
            number: 26,
            type: 'fill_blank',
            questionText: 'Analytical factor category flagging slug-pellet gardens separately inside Chapter Four: ______',
            correctAnswer: 'COVARIATE',
            explanation: 'Flag as a distinct statistical covariate.'
          },
          {
            id: 'cd_listening_m1_lq27',
            number: 27,
            type: 'short_answer',
            questionText: 'Which modern yard landscaping trend yielded zero nocturnal insect foraging visits?',
            correctAnswer: 'FAKE LAWNS',
            explanation: 'Artificial plastic roll-out fake lawns drove zero insect visits.'
          },
          {
            id: 'cd_listening_m1_lq28',
            number: 28,
            type: 'fill_blank',
            questionText: 'Targeted public readers awaiting artificial turf earthworm figures: ______ planners',
            correctAnswer: 'MUNICIPAL',
            explanation: 'Summarize cleanly inside the municipal planning report.'
          },
          {
            id: 'cd_listening_m1_lq29',
            number: 29,
            type: 'fill_blank',
            questionText: 'Day scheduled for presenting at the Civic Ecology Festival: ______',
            correctAnswer: 'TUESDAY',
            explanation: 'Festival talk runs Tuesday.'
          },
          {
            id: 'cd_listening_m1_lq30',
            number: 30,
            type: 'multiple_choice',
            questionText: 'Why does Dr. Reid advise opening the public festival talk with 20 seconds of tunnel video?',
            options: [
              'A. Endearing live footage recruits neighborhood cooperation far faster than charts',
              'B. Videos verify camera trap night-vision lens clarity',
              'C. Festival organizers limit PowerPoint slide text ratios',
              'D. Video noise masks quiet microphone hall hum'
            ],
            correctAnswer: 'A',
            explanation: 'Heartwarming tunnel video rallies skeptical neighbors twice faster.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Acoustic Adaptation of Urban Songbirds',
        audioScenario:
          'An evolutionary behavioral ecologist lectures on how urban sparrows and blackbirds shift vocal pitch, song speed, and dawn timing to outshout city traffic.',
        audioDurationSeconds: 281,
        transcript: `[Audio Track 4 - Section 4: Urban Bioacoustics Lecture]
Lecturer: Pedestrians often enjoy listening to urban songbirds at city intersections without realizing how traffic changes bird songs.
Lecturer: Over the next several minutes, we will trace how practical ideas, everyday materials, and human habits shaped acoustic Adaptation of Urban Songbirds across changing generations.
Lecturer: You do not need specialist background training to follow along today—we will move cleanly from early historical examples to modern real-world practice.
Lecturer: Keep your handout notes beside you and listen closely for clear causes, concrete turning points, and practical lessons we can apply today.
Lecturer: [[Q31]] In forests, low bird calls carry easily, while city traffic floods skies below two kilohertz with engine noise.
Lecturer: [[Q32]] Around 2003, Dutch researcher Hans Slabbekoorn found that city great tits sang noticeably higher minimum notes than nearby forest birds.
Lecturer: Think for a moment about how dramatically daily routines changed once planners solved that early structural hurdle. Simple engineering breakthroughs often reshape whole towns quietly.
Lecturer: People living through those shifts rarely noticed a sudden revolution; change arrived step by step through practical improvements.
Lecturer: [[Q33]] Singing at higher pitches lifts courtship songs clearly above low lorry engine rumble so distant mates can hear.
Lecturer: [[Q34]] Nestling swap experiments proved young birds do not just inherit genes; they actively imitate clearer high phrases they hear around them.
Lecturer: Whenever engineers solve one bottleneck, a brand-new practical challenge almost always appears right behind it, pushing designers back to the drawing board.
Lecturer: Observing that cycle of invention and problem-solving helps explain why modern spaces look and sound the way they do.
Lecturer: [[Q35]] Bright city streetlights also prompted European robins to shift their singing into quiet midnight hours to escape daytime rush-hour noise.
Lecturer: Let us pause briefly at this halfway mark in our talk on acoustic Adaptation of Urban Songbirds so you can glance over your notes from the historical section.
Lecturer: In the second part of today's lecture, we turn toward modern shifts, human behaviour, and how future designs balance technology with real community needs.
Lecturer: [[Q36]] Singing constantly at high pitch carries a cost: it tires vocal muscles and makes males sound like smaller rivals to competitors.
Lecturer: [[Q37]] During quiet pandemic traffic lockdowns in 2020, sparrows in San Francisco quickly lowered their pitch back to rich 1970s tones.
Lecturer: Stories like this remind us that technology alone rarely decides how people actually use a building or public system.
Lecturer: Everyday comfort, quiet company, and thoughtful layout continue to guide smart modern planning.
Lecturer: [[Q38]] Not all birds adapt smoothly: specialized forest wrens with fixed genetic songs often vanish when highways cross quiet valleys.
Lecturer: [[Q39]] Simple city upgrades like evergreen hedges and resurfacing noisy streets with porous quiet asphalt help restore bird song range.
Lecturer: [[Q40]] Listening at dawn shows how urban songbirds act as living acoustic barometers of healthy city soundscapes.
Lecturer: To bring our lecture on acoustic Adaptation of Urban Songbirds to a close today, remember how closely physical design and human behaviour remain linked.
Lecturer: Looking closely at everyday environments reveals centuries of quiet problem-solving hidden in plain sight.
Lecturer: Thank you all for your warm attention this afternoon, and please check the reading list on the course portal before next week's seminar. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m1_lq31',
            number: 31,
            type: 'fill_blank',
            questionText: 'Frequency ceiling below which urban heavy lorry traffic floods air with acoustic noise: ______ kilohertz',
            correctAnswer: 'TWO',
            explanation: 'Engine noise swamps airwaves below two kilohertz.'
          },
          {
            id: 'cd_listening_m1_lq32',
            number: 32,
            type: 'fill_blank',
            questionText: 'Year Hans Slabbekoorn published findings on pitch-shifting urban great tits: ______',
            correctAnswer: '2003',
            explanation: 'Discovered around 2003.'
          },
          {
            id: 'cd_listening_m1_lq33',
            number: 33,
            type: 'multiple_choice',
            questionText: 'What survival advantage drives highway songbirds to sing at higher pitches?',
            options: [
              'A. Higher notes bounce cleanly off glass tower façades',
              'B. Higher notes use less breath inside dry smog air',
              'C. Predatory hawks hear higher whistles poorly',
              'D. Higher pitches sit audibly above low-frequency lorry engine rumble'
            ],
            correctAnswer: 'D',
            explanation: 'Lifts courtship songs cleanly above low truck rumble.'
          },
          {
            id: 'cd_listening_m1_lq34',
            number: 34,
            type: 'fill_blank',
            questionText: 'Action nestlings perform to adopt unobstructed treble phrases heard overhead: ______',
            correctAnswer: 'IMITATE',
            explanation: 'Nestlings actively imitate clearer treble phrases.'
          },
          {
            id: 'cd_listening_m1_lq35',
            number: 35,
            type: 'summary_completion',
            questionText: 'Bright nighttime shopping-street lights prompted urban ______ to sing cleanly during quiet midnight hours.',
            correctAnswer: 'ROBINS',
            explanation: 'European robins shifted singing to quiet midnight alleys.'
          },
          {
            id: 'cd_listening_m1_lq36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What hidden social disadvantage do males face when singing high above truck rumble?',
            options: [
              'A. Winter cold cracks delicate syrinx membranes faster',
              'B. Rivals mistake shrill singers for smaller, weaker competitors',
              'C. Higher pitches attract nocturnal urban owls',
              'D. Females migrate away toward quieter suburban orchards'
            ],
            correctAnswer: 'B',
            explanation: 'Unnaturally high voices unintentionally signal smaller body size to rivals.'
          },
          {
            id: 'cd_listening_m1_lq37',
            number: 37,
            type: 'fill_blank',
            questionText: 'City where 2020 quiet lockdown streets let sparrows recover rich 1970s low tones immediately: ______',
            correctAnswer: 'SAN FRANCISCO',
            explanation: 'Recorded across quieted San Francisco bays.'
          },
          {
            id: 'cd_listening_m1_lq38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Rigid forest bird species disappearing quickly when roads enter quiet valleys: ______',
            correctAnswer: 'WRENS',
            explanation: 'Specialized forest wrens carry fixed genetic song scripts.'
          },
          {
            id: 'cd_listening_m1_lq39',
            number: 39,
            type: 'short_answer',
            questionText: 'Besides planting thick hedges, which quiet paving material restores bird song reach?',
            correctAnswer: 'POROUS QUIET ASPHALT',
            explanation: 'Evergreen buffers and porous quiet asphalt restore hearing radius.'
          },
          {
            id: 'cd_listening_m1_lq40',
            number: 40,
            type: 'multiple_choice',
            questionText: 'What broader civic role do urban songbird choruses play in the lecturer’s closing message?',
            options: [
              'A. Acting as living acoustic barometers of healthy city soundscapes',
              'B. Controlling street mosquito swarms organically',
              'C. Guiding seasonal municipal park watering schedules',
              'D. Proving trees survive downtown exhaust plumes'
            ],
            correctAnswer: 'A',
            explanation: 'Sparrows serve as sensitive living acoustic barometers of sonic livability.'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // MOCK 2: University Housing Office & Ocean Acoustics Lecture
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_m2',
    testNumber: 2,
    testType: 'mock',
    title: 'CD-IELTS Listening Mock 2: University Housing Office & Ocean Acoustics Lecture',
    description:
      'Complete CD-IELTS Academic Listening test featuring 40 authentic questions across Sections 1, 2, 3, and 4 on University Housing Office & Ocean Acoustics Lecture.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Postgraduate Family Apartment Application',
        audioScenario:
          'A visiting doctoral researcher telephones the University Family Housing Office to apply for a two-bedroom terrace flat near campus.',
        audioDurationSeconds: 297,
        transcript: `[Audio Track 1 - Section 1: University Housing Allocation Desk]
Officer: Good afternoon, University Family Housing Office, Clara speaking. How can I help?
Applicant: Cheers for taking my call right away. I have a few practical questions about postgraduate Family Apartment Application and wanted to confirm the main dates, fees, and local rules with you.
Officer: Of course, take your time. We like to walk newcomers through each small detail calmly so nothing feels rushed once the term gets going. Have you used our centre services before, or is this your very first visit with us?
Applicant: This is my first time sorting this out here, so having a clear checklist will really help me stay organised over the next few weeks.
Applicant: Hi Clara, I start a marine physics fellowship next month with my spouse and toddler and need a quiet flat near campus.
Officer: [[Q1]] Welcome! May I take your surname first? Yes, it is Lindquist, spelled L-I-N-D-Q-U-I-S-T.
Officer: [[Q2]] Thank you. We have a ground-floor two-bedroom flat on Cedar Courtyard for 890 pounds monthly, including heating and council tax.
Officer: Just let me double-check that entry on the desk screen. Yes, that sits nicely in the right box. It always pays to confirm spelling and numbers aloud so our records stay neat.
Applicant: Good idea—I have seen small typos cause needless delays when letters go out in the post.
Applicant: [[Q3]] Great! Where can we store bikes and scooters? Bicycles go inside keyed wooden sheds, while motorized scooters stay outside along Perimeter Fence Six.
Applicant: [[Q4]] Understood. How big is the deposit and when does it return? We take a one-month retainer of 890 pounds, refunded within ten days of key return.
Officer: That is certainly what we aim for. Our team updates the local welcome guide every few months so every caller hears the most helpful tips.
Officer: [[Q5]] Which appliances are already fitted? A cooker and fridge-freezer come included; please bring your own bed duvets, kettle, and dishes.
Applicant: That all makes sense so far. Let me read back my notes on postgraduate Family Apartment Application for a moment to make sure I have not missed a single word or number.
Officer: Go right ahead. Checking those early lines now saves a lot of back-and-forth later on. Once you feel ready, we can look at the rest of the practical arrangements and local rules.
Applicant: Great, I have those first points clearly marked down on my sheet. What else should I know before we wrap up the form today?
Applicant: [[Q6]] How far is Cedar Courtyard from Campus Preschool? It is a calm five minutes walking along car-free pedestrian paths.
Officer: [[Q7]] What if overseas fieldwork starts early next August? Giving sixty days written notice plus a supervisor department letter waives early exit penalties.
Applicant: Good to know. Keeping everything tidy and clear for everyone else using the building makes sense to me.
Officer: It really helps the whole community run smoothly day to day. We appreciate callers who take a minute to ask ahead like you have done today.
Applicant: [[Q8]] Do bedroom windows have child safety catches? Yes, brass restrictor latches lock windows safely at a ten-centimetre opening gap.
Officer: [[Q9]] Where can move-in cars park on Saturday? Pick up a free pink drop-off permit at Porter Desk B valid for ninety minutes.
Applicant: [[Q10]] Thanks Clara! Please quote Allocation Tag UH-420 on your visa housing form tonight.
Officer: Wonderful. Keep your confirmation note handy just in case a member of staff asks to check it at the front entrance later this week.
Applicant: I certainly will keep it in my bag. Thank you again for being so patient and helpful on the phone today.
Officer: You are very welcome. Enjoy the rest of your day, and feel free to call back anytime if anything else comes up. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m2_lq1',
            number: 1,
            type: 'fill_blank',
            questionText: 'Researcher surname: ______',
            correctAnswer: 'LINDQUIST',
            explanation: 'Spelled L-I-N-D-Q-U-I-S-T.'
          },
          {
            id: 'cd_listening_m2_lq2',
            number: 2,
            type: 'fill_blank',
            questionText: 'Monthly bundled rent for Cedar Courtyard two-bedroom flat: £ ______',
            correctAnswer: '890',
            explanation: 'Rent is 890 pounds monthly including heating and council tax.'
          },
          {
            id: 'cd_listening_m2_lq3',
            number: 3,
            type: 'short_answer',
            questionText: 'Which type of vehicle must stay outdoors along Perimeter Fence Six?',
            correctAnswer: 'MOTORIZED SCOOTERS',
            explanation: 'Motorized scooters remain outside along Perimeter Fence Six.'
          },
          {
            id: 'cd_listening_m2_lq4',
            number: 4,
            type: 'fill_blank',
            questionText: 'Working days to refund the £890 security retainer after spotless key return: ______ days',
            correctAnswer: 'TEN',
            explanation: 'Refunded within ten days of key handover.'
          },
          {
            id: 'cd_listening_m2_lq5',
            number: 5,
            type: 'fill_blank',
            questionText: 'Bedding item incoming tenants must supply themselves: ______',
            correctAnswer: 'DUVETS',
            explanation: 'Bring personal bed duvets, kettle, and crockery.'
          },
          {
            id: 'cd_listening_m2_lq6',
            number: 6,
            type: 'short_answer',
            questionText: 'Walking time separating Cedar Courtyard from the Campus Preschool:',
            correctAnswer: 'FIVE MINUTES',
            explanation: 'Five walking minutes via car-free paths.'
          },
          {
            id: 'cd_listening_m2_lq7',
            number: 7,
            type: 'multiple_choice',
            questionText: 'What avoids early lease exit charges if overseas research intervenes next August?',
            options: [
              'A. Subletting the flat to a departmental PhD student',
              'B. Requesting an automated transfer inside the housing portal',
              'C. Forfeiting half of the refundable monthly retainer',
              'D. Giving sixty days written notice plus a supervisor department letter'
            ],
            correctAnswer: 'D',
            explanation: 'Sixty-day notice plus department head travel letter waives penalties.'
          },
          {
            id: 'cd_listening_m2_lq8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Safety opening gap locked onto bedroom sashes by brass latches: ______-centimetre',
            correctAnswer: 'TEN',
            explanation: 'Pre-locked safely to ten-centimetre vents.'
          },
          {
            id: 'cd_listening_m2_lq9',
            number: 9,
            type: 'multiple_choice',
            questionText: 'How long may move-in cars stay with free pink permits from Porter Desk B?',
            options: [
              'A. Forty-five minutes',
              'B. Sixty minutes',
              'C. Ninety minutes',
              'D. Two hours'
            ],
            correctAnswer: 'C',
            explanation: 'Permits allow ninety minutes free drop-off.'
          },
          {
            id: 'cd_listening_m2_lq10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Housing allocation code uploaded onto visa portal tonight: ______',
            correctAnswer: 'UH-420',
            explanation: 'Use Allocation Tag UH-420.'
          }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Moving Into Postgraduate Campus Residences',
        audioScenario:
          'A university accommodation officer welcomes newly arrived international families to Cedar Village amenities and heating guides.',
        audioDurationSeconds: 258,
        transcript: `[Audio Track 2 - Section 2: Cedar Village Orientation]
Officer: Welcome families to Cedar Village! Let us walk past essential courtyard facilities for your stay.
Officer: Before we walk across the main area, let me share a few friendly words about what you will see along the route and how our daily staff look after the site.
Officer: Feel free to stay close to the front so you can hear clearly, and please hold onto your map leaflet as we move from station to station.
Officer: [[Q11]] First, look at our Utility Valve Wall: you can bleed air from bedroom radiators using brass keys hanging in every kitchen pantry.
Officer: [[Q12]] Please never place damp wool sweaters onto electric corridor heaters—blocking vents triggers household overheating alarms.
Officer: Look around you here for a second—notice how clearly the directional boards are painted so first-time guests never feel lost between halls.
Officer: Our weekend volunteers spent hours polishing these signposts last month, and feedback from visiting families has been warmly positive.
Officer: [[Q13]] Near Stone Archway West sits our Buggy Locker Shed where families can leave muddy strollers downstairs.
Officer: [[Q14]] Inside Cedar Laundrette by Stair Four, tumble dryers run daily—please clean out the damp lint traps after every load.
Officer: Many newcomers ask whether they need special permits or extra bookings for these everyday zones, and the reassuring answer is that clear signage guides you every step of the way.
Officer: If any member of your group needs a quick seat or directions, just catch the eye of a uniformed steward wearing a bright lanyard.
Officer: [[Q15]] For young children on rainy days, our Toy Lending Library lends wooden train tracks and books free for fortnightly checkouts.
Officer: Let us pause right here on the paved terrace for a quick breather so you can check your notes from the first part of our walk around moving Into Postgraduate Campus Residences.
Officer: In a moment, we will step forward into the second half of the grounds, where I will point out our specialist rooms, safety habits, and take-home guides.
Officer: [[Q16]] When using underground bin chutes, flatten large cardboard boxes thinly first so jammed flaps do not block hatches.
Officer: [[Q17]] On alternate Tuesday evenings, English-practice Tea Circles meet in Cedar Sunroom for accompanying partners.
Officer: Keep those practical timing habits in mind whenever you return later in the season, especially during sunny weekends when larger crowds gather near the main paths.
Officer: Taking care of shared spaces like this keeps everything pleasant for the next group arriving right behind us.
Officer: [[Q18]] Check our green Compost Exchange Box outdoors: trade kitchen fruit peels for fresh mint or thyme twigs.
Officer: [[Q19]] If delivery drivers miss your flat, scan your code at Smart-Parcel Wall Lockers beside Main Gate Arch.
Officer: [[Q20]] Pick up illustrated radiator pocket guides stacked beside Porter Mail Slot Two.
Officer: That brings us neatly toward the end of our walk through moving Into Postgraduate Campus Residences today.
Officer: Thank you all for listening attentively and keeping our shared footpaths clear throughout the morning briefing.
Officer: I will remain beside the main notice board for another fifteen minutes if anyone wants personal tips, bus times, or extra printed maps before heading home. Enjoy the rest of your visit!`,
        questions: [
          {
            id: 'cd_listening_m2_lq11',
            number: 11,
            type: 'fill_blank',
            questionText: 'Small brass tool hanging in kitchen pantries to fix cold radiator air pockets: radiator ______',
            correctAnswer: 'KEYS',
            explanation: 'Brass radiator keys hang beside pantry pegs.'
          },
          {
            id: 'cd_listening_m2_lq12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'Why must residents avoid drying wet sweaters directly on electric hallway heaters?',
            options: [
              'A. Damp dye transfers permanently onto cream wall paint',
              'B. Blocking ventilation louvres risks overnight overheating alarms',
              'C. Corridors fail municipal narrow fire-width checks',
              'D. Clothes dry unevenly near stairwell draughts'
            ],
            correctAnswer: 'B',
            explanation: 'Blocking air louvres risks overheating alarms.'
          },
          {
            id: 'cd_listening_m2_lq13',
            number: 13,
            type: 'short_answer',
            questionText: 'Where should families park wet strollers instead of carrying them upstairs?',
            correctAnswer: 'LOCKER SHED',
            explanation: 'Leave muddy strollers inside the heated Locker Shed.'
          },
          {
            id: 'cd_listening_m2_lq14',
            number: 14,
            type: 'summary_completion',
            questionText: 'Users finishing quiet 24-hour dryers must always clear damp ______ screens cleanly.',
            correctAnswer: 'LINT',
            explanation: 'Scoop out dense damp lint traps cleanly.'
          },
          {
            id: 'cd_listening_m2_lq15',
            number: 15,
            type: 'fill_blank',
            questionText: 'Checkout duration for free wooden toys and picture books: ______ checkouts',
            correctAnswer: 'FORTNIGHTLY',
            explanation: 'Lent free for fortnightly checkouts.'
          },
          {
            id: 'cd_listening_m2_lq16',
            number: 16,
            type: 'multiple_choice',
            questionText: 'What happens if tenants shove unflattened wide cardboard boxes down bin chutes?',
            options: [
              'A. Recycling collectors dump the whole chute load to landfill',
              'B. Basement sorting bins lock until Monday mornings',
              'C. Automatic alarms alert building fire marshals',
              'D. Jammed chute flaps incur emergency callout fees split across lobbies'
            ],
            correctAnswer: 'D',
            explanation: 'Jammed chutes trigger Sunday maintenance fees split across flats.'
          },
          {
            id: 'cd_listening_m2_lq17',
            number: 17,
            type: 'fill_blank',
            questionText: 'Evening social sessions connecting accompanying partners over tea: ______ Circles',
            correctAnswer: 'TEA',
            explanation: 'English-practice Tea Circles meet Tuesday evenings.'
          },
          {
            id: 'cd_listening_m2_lq18',
            number: 18,
            type: 'short_answer',
            questionText: 'Which fresh cooking herbs can families snip free beside the Compost Box?',
            correctAnswer: 'MINT OR THYME',
            explanation: 'Cut sweet fresh mint or thyme twigs.'
          },
          {
            id: 'cd_listening_m2_lq19',
            number: 19,
            type: 'fill_blank',
            questionText: 'Missed delivery storage wall beside Main Gate Arch: Smart-______ Lockers',
            correctAnswer: 'PARCEL',
            explanation: 'Scan codes onto heated Smart-Parcel Wall Lockers.'
          },
          {
            id: 'cd_listening_m2_lq20',
            number: 20,
            type: 'fill_blank',
            questionText: 'Porter slot holding illustrated heating guides before walking upstairs: Mail Slot ______',
            correctAnswer: 'TWO',
            explanation: 'Beside Porter Mail Slot Two.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Measuring Acoustic Comfort in Timber Student Housing',
        audioScenario:
          'Building engineering postgraduates Maya and Isaac discuss floor-impact noise damping across cross-laminated timber halls with Dr. Singh.',
        audioDurationSeconds: 297,
        transcript: `[Audio Track 3 - Section 3: Timber Acoustics Seminar]
Dr. Singh: Come in Maya and Isaac. Did living in the new timber dormitory show acoustic differences from brick halls?
Maya: Thanks for seeing us today. We spent several mornings working together on measuring Acoustic Comfort in Timber Student Housing, and overall the early data feels much clearer than it did last Monday.
Isaac: Yes, sorting through our shared spreadsheet together helped us spot clear patterns right away, and we brought a fresh printout to walk through with you.
Dr. Singh: Good to hear. Let us go step by step through what worked smoothly, what slowed you down, and how to shape your final talk.
Maya: [[Q21]] Yes. Exposed pine beams looked warm and stored carbon, yet rigid timber ceilings carried footsteps downward like booming drumheads.
Isaac: [[Q22]] Standard tapping tests caught sharp heel clicks, yet missed low eighty-hertz bass thumps from barefoot residents walking at night.
Dr. Singh: That sounds like a very sensible practical choice early in a student project. Checking tools safely before gathering main data saves plenty of frustration.
Isaac: Definitely—testing the setup on a small sample first gave us much steadier confidence before the full run.
Dr. Singh: Did pouring three-centimetre dry silica sand over mats reduce the floor noise?
Maya: [[Q23]] Definitely—the dry sand layer dropped fifty-hertz boom by eleven decibels while staying easy to remove later.
Dr. Singh: [[Q24]] How did you filter out loud courtyard laughter from your floor microphone logs? We matched indoor floor sensors against outdoor mics and trimmed crowd noise automatically in MATLAB.
Maya: Working side by side also taught us to keep clear dated notes inside our shared folder so neither of us overwrote the other's measurements.
Dr. Singh: Good team habits like that show up clearly in final project marks, especially when external examiners inspect your logbooks.
Isaac: [[Q25]] Occupant diaries also revealed a surprise: students tolerated soft footsteps well, yet hated steady vibrating noise from kitchen fridge motors.
Dr. Singh: Let us pause for a second right here to summarize your progress on measuring Acoustic Comfort in Timber Student Housing before we move on to the second stage of your review.
Isaac: Sure—so far we have settled our early setup choices and measurement checks, and now we want your advice on verification, storage, and our class slides.
Dr. Singh: Perfect, let us dive straight into those planning questions.
Dr. Singh: [[Q26]] Good finding—recommend rubber appliance isolation pads in Chapter Five.
Maya: [[Q27]] Plastic PVC bathroom drain pipes also hissed loudly during showers until plumbers wrapped them in heavy mass-loaded vinyl sleeves.
Maya: That makes complete sense for a student presentation—keeping slides focused on clear takeaways helps classmates stay engaged from the back row.
Dr. Singh: Exactly right. Clarity always beats crowding twenty dense tables onto a single screen.
Dr. Singh: [[Q28]] List the vinyl sleeve thickness in Table Three so estate surveyors can price Phase Two upgrades accurately.
Isaac: [[Q29]] For Thursday’s Structural Timber Colloquium, should we show blueprints or play sound samples?
Dr. Singh: [[Q30]] Play low-frequency headphone recordings comparing bare timber and sand-damped floors—people notice that bass contrast immediately.
Dr. Singh: Well done both of you—your work on measuring Acoustic Comfort in Timber Student Housing is moving forward nicely and feels well balanced between hands-on testing and tidy documentation.
Maya: Thank you! Having clear feedback today takes away a lot of guesswork before next week's deadline.
Isaac: I will update our shared checklist tonight and send you a clean draft summary on Friday morning.
Dr. Singh: Sounds like a solid plan. See you both at next week's seminar!`,
        questions: [
          {
            id: 'cd_listening_m2_lq21',
            number: 21,
            type: 'fill_blank',
            questionText: 'Musical analogy describing how rigid lightweight pine ceilings transmitted footsteps downward: booming ______',
            correctAnswer: 'DRUMHEADS',
            explanation: 'Pine slabs transmitted steps like booming drumheads.'
          },
          {
            id: 'cd_listening_m2_lq22',
            number: 22,
            type: 'fill_blank',
            questionText: 'Footwear condition causing annoying 80-Hz bass thumps missed by standard tapping rigs: ______ padding',
            correctAnswer: 'BAREFOOT',
            explanation: 'Barefoot residents padding softly caused 80-Hz bass thumps.'
          },
          {
            id: 'cd_listening_m2_lq23',
            number: 23,
            type: 'fill_blank',
            questionText: 'Inexpensive dry heavy floor filler dropping 50-Hz boom by 11 decibels: silica ______',
            correctAnswer: 'SAND',
            explanation: 'Three-centimetre dry silica sand screed damped resonances.'
          },
          {
            id: 'cd_listening_m2_lq24',
            number: 24,
            type: 'fill_blank',
            questionText: 'Software platform used by Isaac and Maya to filter outdoor courtyard voices automatically: ______',
            correctAnswer: 'MATLAB',
            explanation: 'Trimmed courtyard noise automatically in MATLAB.'
          },
          {
            id: 'cd_listening_m2_lq25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Residents felt far less annoyed by gentle footsteps than continuous tonal rattles from kitchen ______.',
            correctAnswer: 'FRIDGE',
            explanation: 'Sharp erratic fridge motor rattles drove complaints.'
          },
          {
            id: 'cd_listening_m2_lq26',
            number: 26,
            type: 'short_answer',
            questionText: 'Cheap Chapter Five hardware addition silencing noisy vibrating appliances:',
            correctAnswer: 'ISOLATION PADS',
            explanation: 'Recommend appliance isolation pads in Chapter Five.'
          },
          {
            id: 'cd_listening_m2_lq27',
            number: 27,
            type: 'fill_blank',
            questionText: 'Wrap material quietening noisy PVC midnight bathroom drainage pipes: mass-loaded ______',
            correctAnswer: 'VINYL',
            explanation: 'Wrapped PVC drains inside mass-loaded vinyl sleeves.'
          },
          {
            id: 'cd_listening_m2_lq28',
            number: 28,
            type: 'multiple_choice',
            questionText: 'Why must exact vinyl retrofit thicknesses appear inside Table Three?',
            options: [
              'A. University estate surveyors need precise figures to price Phase Two buildings',
              'B. Fire marshals approve only dual-layer sleeves',
              'C. Pipe diameters vary widely between bathrooms',
              'D. Timber contractors supply free leftover vinyl rolls'
            ],
            correctAnswer: 'A',
            explanation: 'Helps estate surveyors budget upgrades accurately for Phase Two.'
          },
          {
            id: 'cd_listening_m2_lq29',
            number: 29,
            type: 'fill_blank',
            questionText: 'Day scheduled for presenting at the Structural Timber Colloquium: ______',
            correctAnswer: 'THURSDAY',
            explanation: 'Colloquium presentation runs Thursday.'
          },
          {
            id: 'cd_listening_m2_lq30',
            number: 30,
            type: 'multiple_choice',
            questionText: 'How will listeners experience the acoustic contrast during Thursday’s talk?',
            options: [
              'A. Walking across two physical mock floorboards in the foyer',
              'B. Listening on headphones to bare timber versus sand-damped bass thumps',
              'C. Inspecting vibration graphs projected on dual screens',
              'D. Watching slow-motion footage of steel hammer rigs'
            ],
            correctAnswer: 'B',
            explanation: 'Play low-frequency headphone recordings comparing both floors.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: The Science of Ocean Acoustics & Undersea Sound Channels',
        audioScenario:
          'A physical oceanographer delivers a formal lecture explaining why deep seawater carries whale calls and acoustic telemetry cleanly across entire ocean basins.',
        audioDurationSeconds: 297,
        transcript: `[Audio Track 4 - Section 4: Ocean Acoustics Lecture]
Lecturer: Beneath ocean waves, sunlight fades away within two hundred metres, making sound waves the main highway for underwater communication.
Lecturer: Over the next several minutes, we will trace how practical ideas, everyday materials, and human habits shaped the Science of Ocean Acoustics & Undersea Sound Channels across changing generations.
Lecturer: You do not need specialist background training to follow along today—we will move cleanly from early historical examples to modern real-world practice.
Lecturer: Keep your handout notes beside you and listen closely for clear causes, concrete turning points, and practical lessons we can apply today.
Lecturer: [[Q31]] Unlike sunlight absorbed quickly by plankton, sound waves move five times faster in ocean water—traveling at fifteen hundred metres per second.
Lecturer: [[Q32]] Underwater sound speed shifts along two levers: warm surface water bends rays downward, while deep water pressure pushes sound upward again.
Lecturer: Think for a moment about how dramatically daily routines changed once planners solved that early structural hurdle. Simple engineering breakthroughs often reshape whole towns quietly.
Lecturer: People living through those shifts rarely noticed a sudden revolution; change arrived step by step through practical improvements.
Lecturer: [[Q33]] Between warm surface layers and cold deep water lies a natural minimum-speed channel around one thousand metres deep called the SOFAR channel.
Lecturer: [[Q34]] Inside the SOFAR channel, sound rays bend continuously inward, acting like glass fibre cables carrying faint signals twenty thousand kilometres across oceans.
Lecturer: Whenever engineers solve one bottleneck, a brand-new practical challenge almost always appears right behind it, pushing designers back to the drawing board.
Lecturer: Observing that cycle of invention and problem-solving helps explain why modern spaces look and sound the way they do.
Lecturer: [[Q35]] Fin and blue whales used this physics long before submarines—sending twenty-hertz bass calls across whole hemispheres.
Lecturer: Let us pause briefly at this halfway mark in our talk on the Science of Ocean Acoustics & Undersea Sound Channels so you can glance over your notes from the historical section.
Lecturer: In the second part of today's lecture, we turn toward modern shifts, human behaviour, and how future designs balance technology with real community needs.
Lecturer: [[Q36]] Sadly, giant cargo ship propellers fill those same low frequencies, shrinking whale calling territory by eighty percent since 1950.
Lecturer: [[Q37]] Oceanographers also measure deep climate warming with sound: because warmer water speeds signals up, acoustic timing tracks deep temperature rise cleanly.
Lecturer: Stories like this remind us that technology alone rarely decides how people actually use a building or public system.
Lecturer: Everyday comfort, quiet company, and thoughtful layout continue to guide smart modern planning.
Lecturer: [[Q38]] Even hydrophone arrays originally built for submarine tracking now detect undersea volcanic eruptions and illegal dynamite blasts automatically.
Lecturer: [[Q39]] New five-blade ship propellers lower engine noise by reducing vacuum cavitation bubbles while cutting bunker diesel use by twelve percent.
Lecturer: [[Q40]] Protecting quiet seas therefore guards essential marine migration highways alongside stopping ocean plastic and warming.
Lecturer: To bring our lecture on the Science of Ocean Acoustics & Undersea Sound Channels to a close today, remember how closely physical design and human behaviour remain linked.
Lecturer: Looking closely at everyday environments reveals centuries of quiet problem-solving hidden in plain sight.
Lecturer: Thank you all for your warm attention this afternoon, and please check the reading list on the course portal before next week's seminar. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m2_lq31',
            number: 31,
            type: 'fill_blank',
            questionText: 'Approximate acoustic wave velocity through liquid ocean water: ______ metres per second',
            correctAnswer: 'FIFTEEN HUNDRED',
            explanation: 'Sound races through ocean at fifteen hundred metres per second.'
          },
          {
            id: 'cd_listening_m2_lq32',
            number: 32,
            type: 'short_answer',
            questionText: 'Which deep abyssal force speeds acoustic rays sharply upward near ocean trenches?',
            correctAnswer: 'WATER PRESSURE',
            explanation: 'Crushing deep water pressure increases acoustic speed below.'
          },
          {
            id: 'cd_listening_m2_lq33',
            number: 33,
            type: 'fill_blank',
            questionText: 'Depth near 1944’s discovered SOFAR minimum-speed sound duct: one ______ metres',
            correctAnswer: 'THOUSAND',
            explanation: 'Corridor sits around one thousand metres deep.'
          },
          {
            id: 'cd_listening_m2_lq34',
            number: 34,
            type: 'multiple_choice',
            questionText: 'Why do signals inside the SOFAR duct travel 20,000 km with barely any loss?',
            options: [
              'A. Deep cold water freezes surface ripples flat',
              'B. Dissolved seabed salt amplifies low-pitch harmonics',
              'C. Refracted rays curve gently back inside the layer, skipping rough seabeds',
              'D. Whale pods echo signals between neighboring canyons'
            ],
            correctAnswer: 'C',
            explanation: 'Rays bend continuously inward like optical fibre without striking floor or surface.'
          },
          {
            id: 'cd_listening_m2_lq35',
            number: 35,
            type: 'fill_blank',
            questionText: 'Low acoustic frequency used by blue and fin whales across ocean basins: ______ hertz',
            correctAnswer: 'TWENTY',
            explanation: 'Whales broadcast booming twenty-hertz bass pulses.'
          },
          {
            id: 'cd_listening_m2_lq36',
            number: 36,
            type: 'summary_completion',
            questionText: 'Global commercial shipping propellers have shrunk baleen whale communication range by ______ percent since 1950.',
            correctAnswer: 'EIGHTY',
            explanation: 'Ambient freighter noise cut calling territory by eighty percent.'
          },
          {
            id: 'cd_listening_m2_lq37',
            number: 37,
            type: 'short_answer',
            questionText: 'What climate metric do scientists measure directly by timing fast long-distance Pacific acoustic pings?',
            correctAnswer: 'TEMPERATURE RISE',
            explanation: 'Acoustic tomography tracks deep-sea temperature rise effortlessly.'
          },
          {
            id: 'cd_listening_m2_lq38',
            number: 38,
            type: 'multiple_choice',
            questionText: 'How have retired military subsea hydrophone arrays been repurposed safely today?',
            options: [
              'A. Guiding autonomous mining vehicles near trenches',
              'B. Steering oil tanker hulls past seasonal icebergs',
              'C. Monitoring submarine volcanic eruptions and illegal blast fishing',
              'D. Mapping surface wind gusts for meteorologists'
            ],
            correctAnswer: 'C',
            explanation: 'Networks detect undersea volcanoes and illegal dynamite blasting.'
          },
          {
            id: 'cd_listening_m2_lq39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Noisy propeller bubble phenomenon curbed cleanly by five-blade tips: ______',
            correctAnswer: 'CAVITATION',
            explanation: 'Streamlined tips stop vacuum cavitation bubble bursts.'
          },
          {
            id: 'cd_listening_m2_lq40',
            number: 40,
            type: 'multiple_choice',
            questionText: 'What overarching message concludes the ocean acoustics lecture?',
            options: [
              'A. Protecting quiet acoustic sea corridors matches preventing plastics and warming in urgency',
              'B. Submarine sonar holds greater value than optical satellites',
              'C. Deep Pacific whales adapt quickly by raising vocal frequencies',
              'D. Electric cargo ships remain impossible at oceanic scales'
            ],
            correctAnswer: 'A',
            explanation: 'Preserving acoustic stillness is as urgent as stopping plastic pollution and warming.'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // MOCK 3: Public Transport Inquiries & Geothermal Plant Tour
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_m3',
    testNumber: 3,
    testType: 'mock',
    title: 'CD-IELTS Listening Mock 3: Public Transport Inquiries & Geothermal Plant Tour',
    description:
      'Complete CD-IELTS Academic Listening test featuring 40 authentic questions across Sections 1, 2, 3, and 4 on Public Transport Inquiries & Geothermal Plant Tour.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Planning a Cross-Region Bus & Ferry Excursion',
        audioScenario:
          'A visitor calls the Regional Public Transport Travel Desk to plan a Sunday rail-ferry loop ticket and bike booking.',
        audioDurationSeconds: 321,
        transcript: `[Audio Track 1 - Section 1: Regional Transport Travel Inquiries]
Clerk: Good morning, Coast & Valley Transport Enquiries, Dylan speaking. How can I help?
Traveler: Thanks for fitting me in today. A friend told me your desk handles all the paperwork for planning a Cross-Region Bus & Ferry Excursion, so I brought my notebook to write everything down cleanly.
Clerk: Happy to go slowly through the whole list with you. Many people ask the exact same questions at the start of the month, so feel free to pause me whenever you need a clearer note.
Traveler: This is my first time sorting this out here, so having a clear checklist will really help me stay organised over the next few weeks.
Traveler: Hello Dylan, I am planning a Sunday day loop to Harbour Island by train, bus, and ferry.
Clerk: [[Q1]] Happy to help! May I take your surname first? Yes, it is Holloway, spelled H-O-L-L-O-W-A-Y.
Clerk: [[Q2]] Thank you. Our Sunday "Sea-Link Explorer" pass covers trains, valley buses, and passenger ferries all day for nineteen pounds fifty.
Clerk: Just let me double-check that entry on the desk screen. Yes, that sits nicely in the right box. It always pays to confirm spelling and numbers aloud so our records stay neat.
Traveler: Good idea—I have seen small typos cause needless delays when letters go out in the post.
Traveler: [[Q3]] Does it cover the foot-passenger ferry over Sandy Sound? Yes, and bringing an un-folded bicycle onto the ferry adds a three-pound deck token.
Traveler: [[Q4]] What time does Sunday’s first bus leave Platform Six at Westgate Terminus? Usually weekdays run at 08:20, though Sunday Route 71 starts at 09:10.
Traveler: That sounds very straightforward. People often worry that forms like this take ages, but talking it through step by step makes it feel much easier.
Clerk: That is certainly what we aim for. Our team updates the local welcome guide every few months so every caller hears the most helpful tips.
Traveler: [[Q5]] Where can we wait if rain delays the afternoon ferry? Wait inside the Oak Pier shelter beside Lighthouse Cafe, where screens post live updates.
Traveler: That all makes sense so far. Let me read back my notes on planning a Cross-Region Bus & Ferry Excursion for a moment to make sure I have not missed a single word or number.
Clerk: Go right ahead. Checking those early lines now saves a lot of back-and-forth later on. Once you feel ready, we can look at the rest of the practical arrangements and local rules.
Traveler: Great, I have those first points clearly marked down on my sheet. What else should I know before we wrap up the form today?
Clerk: [[Q6]] Are shopping trolleys and guide dogs allowed on Route 71 buses? Both ride free, while rigid surfboards and petrol containers are banned.
Traveler: [[Q7]] Can mobile QR passes scan without mobile signal? Please download passes offline beforehand because coastal cliffs past Sandy Sound drop phone signal.
Traveler: Good to know. Keeping everything tidy and clear for everyone else using the building makes sense to me.
Clerk: It really helps the whole community run smoothly day to day. We appreciate callers who take a minute to ask ahead like you have done today.
Clerk: [[Q8]] Does the Explorer pass stay valid on late evening trains? Yes, it covers every regional train until the final 23:15 coast express.
Traveler: [[Q9]] Does my fifteen-year-old niece get a youth discount? Yes, Youth Explorer passes cover ages five through seventeen for nine pounds seventy-five.
Clerk: [[Q10]] Let me hold two Sunday passes at Westgate Kiosk Three under Travel Ref PT-519.
Traveler: Lovely, I have written every single point into my notebook, and the arrangements for planning a Cross-Region Bus & Ferry Excursion look completely clear now.
Clerk: Wonderful. Keep your confirmation note handy just in case a member of staff asks to check it at the front entrance later this week.
Traveler: I certainly will keep it in my bag. Thank you again for being so patient and helpful on the phone today.
Clerk: You are very welcome. Enjoy the rest of your day, and feel free to call back anytime if anything else comes up. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m3_lq1',
            number: 1,
            type: 'fill_blank',
            questionText: 'Traveler surname: ______',
            correctAnswer: 'HOLLOWAY',
            explanation: 'Spelled H-O-L-L-O-W-A-Y.'
          },
          {
            id: 'cd_listening_m3_lq2',
            number: 2,
            type: 'short_answer',
            questionText: 'Adult fare for the Sunday Sea-Link Explorer combined rover ticket:',
            correctAnswer: 'NINETEEN POUNDS FIFTY',
            explanation: 'Combined day pass costs nineteen pounds fifty.'
          },
          {
            id: 'cd_listening_m3_lq3',
            number: 3,
            type: 'fill_blank',
            questionText: 'Pier turnstile bike supplement charged for an un-folded bicycle on ferries: £ ______',
            correctAnswer: 'THREE',
            explanation: 'Carrying an un-folded bike adds a three-pound token.'
          },
          {
            id: 'cd_listening_m3_lq4',
            number: 4,
            type: 'short_answer',
            questionText: 'First Sunday morning departure time for connecting Bus Route 71:',
            correctAnswer: '09:10',
            explanation: 'Sunday winter service pushes first departure to 09:10.'
          },
          {
            id: 'cd_listening_m3_lq5',
            number: 5,
            type: 'fill_blank',
            questionText: 'Landmark directly next to the glazed Oak Pier shelter displaying fog notices: ______ Cafe',
            correctAnswer: 'LIGHTHOUSE',
            explanation: 'Waiting shelter sits right beside Lighthouse Cafe.'
          },
          {
            id: 'cd_listening_m3_lq6',
            number: 6,
            type: 'multiple_choice',
            questionText: 'Which bulky personal items are barred from narrow Route 71 rural minibuses?',
            options: [
              'A. Folding shopping trolleys',
              'B. Certified assistance animals',
              'C. Small canvas camping packs',
              'D. Rigid surfboards and petrol containers'
            ],
            correctAnswer: 'D',
            explanation: 'Narrow aisles prohibit rigid surfboards and petrol cans.'
          },
          {
            id: 'cd_listening_m3_lq7',
            number: 7,
            type: 'multiple_choice',
            questionText: 'Why should travelers download mobile QR passes before leaving Westgate?',
            options: [
              'A. Ferry booths do not issue printed receipts',
              'B. Coastal cliffs north of Sandy Sound lose phone signal',
              'C. Discount fares expire ten minutes after purchase',
              'D. Bus ticket scanners read only offline blue screens'
            ],
            correctAnswer: 'B',
            explanation: 'Coastal cliffs drop cellular coverage past Sandy Sound.'
          },
          {
            id: 'cd_listening_m3_lq8',
            number: 8,
            type: 'short_answer',
            questionText: 'Latest evening regional train covered by the Sea-Link Explorer ticket:',
            correctAnswer: '23:15',
            explanation: 'Valid up to the final 23:15 express.'
          },
          {
            id: 'cd_listening_m3_lq9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Maximum age eligible for half-price Youth Explorer passes: ______',
            correctAnswer: 'SEVENTEEN',
            explanation: 'Covers riders aged five through seventeen.'
          },
          {
            id: 'cd_listening_m3_lq10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Westgate Kiosk pickup booking reference: ______',
            correctAnswer: 'PT-519',
            explanation: 'Quote Travel Ref PT-519.'
          }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Safety Briefing at the Deep Geothermal Energy Station',
        audioScenario:
          'A power plant guide introduces engineering tourists around hot-brine wellheads, turbine halls, and district heating heat-exchangers.',
        audioDurationSeconds: 285,
        transcript: `[Audio Track 2 - Section 2: Geothermal Plant Public Tour]
Guide: Welcome to Redstone Geothermal Power Station! Please put on yellow safety helmets before entering our turbine yard.
Guide: Before we walk across the main area, let me share a few friendly words about what you will see along the route and how our daily staff look after the site.
Guide: Over the past few years, local teams have worked closely with visitors and residents to make safety Briefing at the Deep Geothermal Energy Station clean, welcoming, and simple to follow for newcomers of all ages.
Guide: Feel free to stay close to the front so you can hear clearly, and please hold onto your map leaflet as we move from station to station.
Guide: [[Q11]] Below us, two deep boreholes reach four point five kilometres into fractured Triassic granite to supply steady heat year-round.
Guide: [[Q12]] Walk inside the green floor lines along Pipe Loop A, where underground brine rises past two hundred degrees under high pressure.
Guide: Look around you here for a second—notice how clearly the directional boards are painted so first-time guests never feel lost between halls.
Guide: Our weekend volunteers spent hours polishing these signposts last month, and feedback from visiting families has been warmly positive.
Guide: [[Q13]] Because deep rock water carries harsh dissolved salts, hot volcanic brine never touches the brass turbine fins directly.
Guide: [[Q14]] Titanium heat-exchangers pass that thermal warmth into clean sealed organic vapor inside a closed secondary turbine cycle.
Guide: Many newcomers ask whether they need special permits or extra bookings for these everyday zones, and the reassuring answer is that clear signage guides you every step of the way.
Guide: If any member of your group needs a quick seat or directions, just catch the eye of a uniformed steward wearing a bright lanyard.
Guide: [[Q15]] Out through north windows, sixty-degree exhaust water pipes under roads to warm fourteen hundred local homes and greenhouse tomatoes.
Guide: Let us pause right here on the paved terrace for a quick breather so you can check your notes from the first part of our walk around safety Briefing at the Deep Geothermal Energy Station.
Guide: In a moment, we will step forward into the second half of the grounds, where I will point out our specialist rooms, safety habits, and take-home guides.
Guide: [[Q16]] Notice our yard roof releases no tall steam clouds: cooled brine injects smoothly straight back underground via Borehole Two.
Guide: [[Q17]] Returning cool water three kilometres away keeps underground pressure steady and protects local salmon rivers.
Guide: Keep those practical timing habits in mind whenever you return later in the season, especially during sunny weekends when larger crowds gather near the main paths.
Guide: Taking care of shared spaces like this keeps everything pleasant for the next group arriving right behind us.
Guide: [[Q18]] Check ear protection beside the Turbine Bay Doors: indoor gear whine reaches eighty-eight decibels, so wear foam plugs inside.
Guide: [[Q19]] Remember metal-detector checks before Control Room C where strong magnetic generator coils spin rapidly.
Guide: [[Q20]] Leave yellow helmets on Rack Four before collecting free hot coffee at the Visitors’ Porch.
Guide: That brings us neatly toward the end of our walk through safety Briefing at the Deep Geothermal Energy Station today.
Guide: Thank you all for listening attentively and keeping our shared footpaths clear throughout the morning briefing.
Guide: I will remain beside the main notice board for another fifteen minutes if anyone wants personal tips, bus times, or extra printed maps before heading home. Enjoy the rest of your visit!`,
        questions: [
          {
            id: 'cd_listening_m3_lq11',
            number: 11,
            type: 'fill_blank',
            questionText: 'Deep rock formation tapped 4.5 km down by precision directional boreholes: ______ granite',
            correctAnswer: 'TRIASSIC',
            explanation: 'Boreholes plunge down into fractured Triassic granite.'
          },
          {
            id: 'cd_listening_m3_lq12',
            number: 12,
            type: 'fill_blank',
            questionText: 'Minimum temperature Celsius of pressurized brine climbing Pipe Loop A: two ______ degrees',
            correctAnswer: 'HUNDRED',
            explanation: 'Superheated brine exceeds two hundred degrees Celsius.'
          },
          {
            id: 'cd_listening_m3_lq13',
            number: 13,
            type: 'multiple_choice',
            questionText: 'Why is deep geothermal groundwater kept separate from main turbine blades?',
            options: [
              'A. Heavy dissolved salts and sulfur fumes corrode turbine parts fast',
              'B. Muddy clay grains wear edges unevenly',
              'C. Brine temperature freezes during winter maintenance pauses',
              'D. Government water laws forbid boiling natural spring steam'
            ],
            correctAnswer: 'A',
            explanation: 'Corrosive salts and sulfur fumes keep dirty brine off turbine blades.'
          },
          {
            id: 'cd_listening_m3_lq14',
            number: 14,
            type: 'short_answer',
            questionText: 'Which corrosion-resistant metal builds heat-exchangers passing heat to closed pentane loops?',
            correctAnswer: 'TITANIUM',
            explanation: 'Gleaming titanium plate heat-exchangers transfer heat safely.'
          },
          {
            id: 'cd_listening_m3_lq15',
            number: 15,
            type: 'summary_completion',
            questionText: 'Warm 60°C discharge water heats 1,400 local homes alongside glasshouse ______.',
            correctAnswer: 'TOMATOES',
            explanation: 'Heats municipal council flats and greenhouse tomatoes.'
          },
          {
            id: 'cd_listening_m3_lq16',
            number: 16,
            type: 'fill_blank',
            questionText: 'Destination of cooled spent geothermal brine via Borehole Two: back ______',
            correctAnswer: 'UNDERGROUND',
            explanation: 'Reinjected cleanly back underground.'
          },
          {
            id: 'cd_listening_m3_lq17',
            number: 17,
            type: 'multiple_choice',
            questionText: 'What two benefits stem from returning cooled brine three kilometres underground?',
            options: [
              'A. Saves pump costs and avoids limestone scale',
              'B. Eliminates backup diesel power towers',
              'C. Heats municipal drinking reservoirs and feeds town fountains',
              'D. Sustains rock pressure and keeps salty waste out of salmon rivers'
            ],
            correctAnswer: 'D',
            explanation: 'Maintains rock pressure and shields nearby salmon streams from salt.'
          },
          {
            id: 'cd_listening_m3_lq18',
            number: 18,
            type: 'short_answer',
            questionText: 'Peak noise level inside Turbine Balcony Two requiring foam earplugs:',
            correctAnswer: 'EIGHTY-EIGHT DECIBELS',
            explanation: 'Gear whine peaks past eighty-eight decibels.'
          },
          {
            id: 'cd_listening_m3_lq19',
            number: 19,
            type: 'fill_blank',
            questionText: 'Hazard inside Control Room C near rapidly spinning generator coils: ______ coils',
            correctAnswer: 'MAGNETIC',
            explanation: 'Strong magnetic generator coils demand pacemaker checks.'
          },
          {
            id: 'cd_listening_m3_lq20',
            number: 20,
            type: 'fill_blank',
            questionText: 'Numbered rack where guests return helmets before coffee: Rack ______',
            correctAnswer: 'FOUR',
            explanation: 'Return helmets onto Rack Four.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Auditing Rural Heat-Network Adoption Among Homeowners',
        audioScenario:
          'Energy policy students Ava and Leo review survey reactions toward geothermal district heating pipes with supervisor Prof. Nair.',
        audioDurationSeconds: 294,
        transcript: `[Audio Track 3 - Section 3: District Heating Adoption Seminar]
Prof. Nair: Come in Ava and Leo. Why did only forty percent of village cottages connect to municipal geothermal heating during Phase One?
Ava: Thanks for seeing us today. We spent several mornings working together on auditing Rural Heat-Network Adoption Among Homeowners, and overall the early data feels much clearer than it did last Monday.
Leo: Yes, sorting through our shared spreadsheet together helped us spot clear patterns right away, and we brought a fresh printout to walk through with you.
Prof. Nair: Good to hear. Let us go step by step through what worked smoothly, what slowed you down, and how to shape your final talk.
Ava: [[Q21]] Upfront disruption! Even with boiler grants covering half the cost, older homeowners hated digging up tidy front rosebeds for pipe trenches.
Leo: [[Q22]] Also, misleading press stories made residents worry that mild district heat would give them chilly baths compared to gas boilers.
Prof. Nair: That sounds like a very sensible practical choice early in a student project. Checking tools safely before gathering main data saves plenty of frustration.
Leo: Definitely—testing the setup on a small sample first gave us much steadier confidence before the full run.
Prof. Nair: How did neighboring demonstration homes change skeptical local opinions?
Ava: [[Q23]] Opening three warm retrofitted cottage kitchens on December Open-House Saturdays tripled household sign-ups right away.
Prof. Nair: [[Q24]] Did compact wall heat-exchangers fit under stairs without crowding halls? Yes—small boxes replaced bulky attic hot-water tanks cleanly.
Ava: Working side by side also taught us to keep clear dated notes inside our shared folder so neither of us overwrote the other's measurements.
Prof. Nair: Good team habits like that show up clearly in final project marks, especially when external examiners inspect your logbooks.
Leo: [[Q25]] One fair pricing complaint came up everywhere: fixed annual standing-charge fees stayed high even when families turned heat down in spring.
Prof. Nair: Let us pause for a second right here to summarize your progress on auditing Rural Heat-Network Adoption Among Homeowners before we move on to the second stage of your review.
Leo: Sure—so far we have settled our early setup choices and measurement checks, and now we want your advice on verification, storage, and our class slides.
Prof. Nair: Perfect, let us dive straight into those planning questions.
Prof. Nair: [[Q26]] Recommend revising standing fees in Policy Section Four so tariffs match actual metered energy use.
Ava: [[Q27]] Another snag showed up in old uninsulated rooms: running mild fifty-five-degree water meant undersized single-panel radiators could not warm drafty bedrooms.
Ava: That makes complete sense for a student presentation—keeping slides focused on clear takeaways helps classmates stay engaged from the back row.
Prof. Nair: [[Q28]] Note the need for free home radiator audits before connecting pre-1920 solid brick cottages.
Leo: For Friday’s symposium poster, should we chart savings or street survey quotes?
Prof. Nair: [[Q29]] Chart the lifetime twenty-year bill drop clearly on the main graph.
Leo: [[Q30]] Great—plus one small box explaining dustless street micro-trenching that leaves front gardens untouched.
Prof. Nair: Well done both of you—your work on auditing Rural Heat-Network Adoption Among Homeowners is moving forward nicely and feels well balanced between hands-on testing and tidy documentation.
Ava: Thank you! Having clear feedback today takes away a lot of guesswork before next week's deadline.
Leo: I will update our shared checklist tonight and send you a clean draft summary on Friday morning.
Prof. Nair: Sounds like a solid plan. See you both at next week's seminar!`,
        questions: [
          {
            id: 'cd_listening_m3_lq21',
            number: 21,
            type: 'fill_blank',
            questionText: 'Household garden feature villagers hated digging up for geothermal street trenches: ______',
            correctAnswer: 'ROSEBEDS',
            explanation: 'Elderly residents balked at tearing open front rosebeds.'
          },
          {
            id: 'cd_listening_m3_lq22',
            number: 22,
            type: 'short_answer',
            questionText: 'What mistaken domestic comfort fear slowed villagers connecting to district heat?',
            correctAnswer: 'CHILLY BATHS',
            explanation: 'Rumors falsely claimed lukewarm pipes meant chilly baths.'
          },
          {
            id: 'cd_listening_m3_lq23',
            number: 23,
            type: 'multiple_choice',
            questionText: 'What community action tripled neighborhood pipe connection sign-ups?',
            options: [
              'A. Doubling municipal street trench subsidies',
              'B. Mailing bilingual engineering booklets door to door',
              'C. Hosting snowy Saturday Open-House tours inside warm converted cottages',
              'D. Offering free radiator valves to early landlords'
            ],
            correctAnswer: 'C',
            explanation: 'Feeling warm radiators inside Open-House kitchens tripled sign-ups.'
          },
          {
            id: 'cd_listening_m3_lq24',
            number: 24,
            type: 'fill_blank',
            questionText: 'Bulky plumbing hardware removed from homes when installing compact wall heat units: ______ tanks',
            correctAnswer: 'WATER',
            explanation: 'Replaced chunky attic copper hot-water tanks.'
          },
          {
            id: 'cd_listening_m3_lq25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Frugal families objected to steep fixed annual ______ fees unchanged when thermostats stayed low.',
            correctAnswer: 'STANDING-CHARGE',
            explanation: 'Fixed standing-charge service fees frustrated frugal users.'
          },
          {
            id: 'cd_listening_m3_lq26',
            number: 26,
            type: 'fill_blank',
            questionText: 'Chapter targeting volumetric utility tariff reform recommendations: Section ______',
            correctAnswer: 'FOUR',
            explanation: 'Flag tariff reform inside Policy Section Four.'
          },
          {
            id: 'cd_listening_m3_lq27',
            number: 27,
            type: 'multiple_choice',
            questionText: 'What comfort snag appeared in uninsulated pre-1920 brick homes switched to 55°C heat mains?',
            options: [
              'A. Old iron pipes leaked slowly under cellar floors',
              'B. Undersized single-panel bedroom radiators heated poorly in drafts',
              'C. Lime wall plaster cracked unevenly from dry air',
              'D. Hot taps took ninety seconds reaching upstairs showers'
            ],
            correctAnswer: 'B',
            explanation: 'Mild 55°C water exposed undersized single-panel radiators in drafty rooms.'
          },
          {
            id: 'cd_listening_m3_lq28',
            number: 28,
            type: 'fill_blank',
            questionText: 'Free assessment advised before linking pre-1920 terraces to district mains: heat-loss ______ audits',
            correctAnswer: 'RADIATOR',
            explanation: 'Pair free home heat-loss radiator audits prior to linking.'
          },
          {
            id: 'cd_listening_m3_lq29',
            number: 29,
            type: 'fill_blank',
            questionText: 'Projection horizon shown on Friday’s Energy Economics lifetime savings chart: ______ years',
            correctAnswer: 'TWENTY',
            explanation: 'Contrast the twenty-year lifetime bill drop.'
          },
          {
            id: 'cd_listening_m3_lq30',
            number: 30,
            type: 'fill_blank',
            questionText: 'Low-impact engineering method preserving rose gardens during street pipe installation: ______',
            correctAnswer: 'MICRO-TRENCHING',
            explanation: 'Box detailing dustless directional street micro-trenching.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Closed-Loop Geothermal Engineering Beyond Volcanic Belts',
        audioScenario:
          'A geophysics professor lectures on how Enhanced Geothermal Systems unlock earth heat beneath ordinary continental cities far outside Iceland.',
        audioDurationSeconds: 302,
        transcript: `[Audio Track 4 - Section 4: Geophysics & Deep Geothermal Engineering]
Lecturer: Many people associate geothermal energy solely with volcanic geysers or bubbling springs where molten rock rises near the ground.
Lecturer: Over the next several minutes, we will trace how practical ideas, everyday materials, and human habits shaped closed-Loop Geothermal Engineering Beyond Volcanic Belts across changing generations.
Lecturer: You do not need specialist background training to follow along today—we will move cleanly from early historical examples to modern real-world practice.
Lecturer: Keep your handout notes beside you and listen closely for clear causes, concrete turning points, and practical lessons we can apply today.
Lecturer: [[Q31]] Yet even under flat cities like Paris or Melbourne, deep rock temperatures still climb steadily by twenty-five to thirty degrees per downward kilometre.
Lecturer: [[Q32]] Why didn’t old industrial cities tap that heat everywhere? Ordinary deep continental granite stays solid and dry, lacking porous underground aquifers to carry heat upward.
Lecturer: Think for a moment about how dramatically daily routines changed once planners solved that early structural hurdle. Simple engineering breakthroughs often reshape whole towns quietly.
Lecturer: People living through those shifts rarely noticed a sudden revolution; change arrived step by step through practical improvements.
Lecturer: [[Q33]] Consider Paris first: since 1969, city engineers have pumped seventy-degree Dogger limestone water from eighteen hundred metres deep to warm half a million homes.
Lecturer: [[Q34]] To bring steady geothermal power to dry rock cities elsewhere, engineers use Enhanced Geothermal Systems—pumping cold water down to reopen tiny cracks in hot rock.
Lecturer: Whenever engineers solve one bottleneck, a brand-new practical challenge almost always appears right behind it, pushing designers back to the drawing board.
Lecturer: Observing that cycle of invention and problem-solving helps explain why modern spaces look and sound the way they do.
Lecturer: [[Q35]] An early Swiss EGS project in Basel during 2006 caused minor magnitude three-point-four earthquakes, prompting local shutdowns.
Lecturer: Let us pause briefly at this halfway mark in our talk on closed-Loop Geothermal Engineering Beyond Volcanic Belts so you can glance over your notes from the historical section.
Lecturer: In the second part of today's lecture, we turn toward modern shifts, human behaviour, and how future designs balance technology with real community needs.
Lecturer: [[Q36]] Modern geophysical monitoring prevents quakes by tracking micro-cracks live and cutting pumping pressure milliseconds before tremors grow.
Lecturer: [[Q37]] Newer closed-loop systems sink U-shaped steel pipes deep into hot stone, collecting pure heat like a buried radiator without splitting rock faults.
Lecturer: Stories like this remind us that technology alone rarely decides how people actually use a building or public system.
Lecturer: Everyday comfort, quiet company, and thoughtful layout continue to guide smart modern planning.
Lecturer: [[Q38]] Oil and gas drillers contribute ready steerable diamond drill bits, speeding up deep geothermal drilling smoothly.
Lecturer: [[Q39]] Unlike solar or wind power on calm frozen nights, deep earth heat supplies reliable baseload megawatts twenty-four hours daily.
Lecturer: [[Q40]] Tapping deep planetary warmth lets crowded cities generate compact clean power beneath small urban sites rather than covering wide farmlands.
Lecturer: To bring our lecture on closed-Loop Geothermal Engineering Beyond Volcanic Belts to a close today, remember how closely physical design and human behaviour remain linked.
Lecturer: Looking closely at everyday environments reveals centuries of quiet problem-solving hidden in plain sight.
Lecturer: Thank you all for your warm attention this afternoon, and please check the reading list on the course portal before next week's seminar. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m3_lq31',
            number: 31,
            type: 'fill_blank',
            questionText: 'Upper typical temperature jump per downward kilometre beneath ordinary continents: ______ degrees',
            correctAnswer: 'THIRTY',
            explanation: 'Temperatures climb twenty-five to thirty degrees per kilometre.'
          },
          {
            id: 'cd_listening_m3_lq32',
            number: 32,
            type: 'short_answer',
            questionText: 'What natural porous water reservoir is missing inside solid dry deep continental granite?',
            correctAnswer: 'AQUIFERS',
            explanation: 'Dry rock lacks porous underground aquifers to carry warmth upward.'
          },
          {
            id: 'cd_listening_m3_lq33',
            number: 33,
            type: 'fill_blank',
            questionText: 'Geological rock layer warming half a million Parisian homes smoothly since 1969: ______ limestone',
            correctAnswer: 'DOGGER',
            explanation: 'Paris taps warm brine in Dogger limestone.'
          },
          {
            id: 'cd_listening_m3_lq34',
            number: 34,
            type: 'multiple_choice',
            questionText: 'How do Enhanced Geothermal Systems (EGS) harvest heat from dry hot basement granite?',
            options: [
              'A. Dropping solid copper heat-conductor rods underground',
              'B. Lowering steam condensers directly down coal mines',
              'C. Mixing chemical solvents into coastal clay seams',
              'D. Pumping water downward to open tiny hairline circulation fractures'
            ],
            correctAnswer: 'D',
            explanation: 'Pumps surface water down to reopen hairline micro-cracks.'
          },
          {
            id: 'cd_listening_m3_lq35',
            number: 35,
            type: 'fill_blank',
            questionText: 'Swiss city where 2006 pressure fracturing caused worrying 3.4 earthquakes halting work: ______',
            correctAnswer: 'BASEL',
            explanation: 'Trials near Basel in 2006 sparked 3.4 tremors.'
          },
          {
            id: 'cd_listening_m3_lq36',
            number: 36,
            type: 'summary_completion',
            questionText: 'Modern acoustic sensors throttle pump pressure down ______ before noticeable earthquakes develop.',
            correctAnswer: 'MILLISECONDS',
            explanation: 'Cut fluid pressure swiftly milliseconds before tremors form.'
          },
          {
            id: 'cd_listening_m3_lq37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'Why do U-shaped closed-loop geothermal pipes eliminate fault-splitting earthquake risks?',
            options: [
              'A. Fluid circulates sealed inside metal coils without pressurizing rock fractures',
              'B. Pipes run shallowly under topsoil',
              'C. Geothermal wells operate strictly near coastal tides',
              'D. Rubber expansion liners absorb seismic vibrations'
            ],
            correctAnswer: 'A',
            explanation: 'Closed loops work like buried car radiators without cracking fault zones.'
          },
          {
            id: 'cd_listening_m3_lq38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Steerable cutter bits transferred directly from petroleum rigs into geothermal wells: ______ drill bits',
            correctAnswer: 'DIAMOND',
            explanation: 'Precision steerable diamond drill bits slash development curves.'
          },
          {
            id: 'cd_listening_m3_lq39',
            number: 39,
            type: 'short_answer',
            questionText: 'Which grid stability output does geothermal maintain round-the-clock on frozen calm nights?',
            correctAnswer: 'BASELOAD MEGAWATTS',
            explanation: 'Supplies unwavering steady baseload megawatts 24 hours.'
          },
          {
            id: 'cd_listening_m3_lq40',
            number: 40,
            type: 'multiple_choice',
            questionText: 'What spatial land-use benefit concludes the lecture?',
            options: [
              'A. Plants eliminate regional electrical transmission pylons',
              'B. Deep plants fit unobtrusively inside compact urban footprints sparing farmland',
              'C. Surface solar fields run hotter beside geothermal vents',
              'D. Existing coal yards turn straight into recreational lakes'
            ],
            correctAnswer: 'B',
            explanation: 'Plants occupy compact basketball-court footprints saving farmland meadows.'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // MOCK 4: Heritage Railway Volunteering & Antarctic Expedition Talk
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_m4',
    testNumber: 4,
    testType: 'mock',
    title: 'CD-IELTS Listening Mock 4: Heritage Railway Volunteering & Antarctic Expedition Talk',
    description:
      'Complete CD-IELTS Academic Listening test featuring 40 authentic questions across Sections 1, 2, 3, and 4 on Heritage Railway Volunteering & Antarctic Expedition Talk.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Signing Up as a Steam Heritage Railway Volunteer',
        audioScenario:
          'A retired mechanic calls the Severndale Preservation Railway volunteer secretary to join weekend carriage restoration and platform stewarding.',
        audioDurationSeconds: 312,
        transcript: `[Audio Track 1 - Section 1: Heritage Railway Volunteer Desk]
Secretary: Good morning, Severndale Steam Trust, Fiona speaking. How can I help?
Applicant: Thank you very much. I read the brief notice board post about a Steam Heritage Railway Volunteer earlier this morning, and I wanted to make sure I followed every step properly before the busy week begins.
Secretary: Of course, take your time. We like to walk newcomers through each small detail calmly so nothing feels rushed once the term gets going. Have you used our centre services before, or is this your very first visit with us?
Applicant: This is my first time sorting this out here, so having a clear checklist will really help me stay organised over the next few weeks.
Applicant: Hello Fiona, I am a retired diesel machinist and would like to volunteer on weekends.
Secretary: [[Q1]] Lovely! May I start with your surname? Yes, it is Calderwood, spelled C-A-L-D-E-R-W-O-O-D.
Secretary: [[Q2]] Thank you. New volunteers pick between Platform Hospitality or our Carriage & Wagon Paint Barn beside Bridgenorth Depot.
Secretary: Just let me double-check that entry on the desk screen. Yes, that sits nicely in the right box. It always pays to confirm spelling and numbers aloud so our records stay neat.
Applicant: Good idea—I have seen small typos cause needless delays when letters go out in the post.
Applicant: [[Q3]] Put me in the Carriage Paint Barn! Saturday parties run from nine in the morning until half past four with free tea breaks.
Applicant: [[Q4]] Is there an annual trust subscription fee for insurance? Working members pay twenty-six pounds yearly, covering newsletters and accident coverage.
Applicant: That sounds very straightforward. People often worry that forms like this take ages, but talking it through step by step makes it feel much easier.
Secretary: That is certainly what we aim for. Our team updates the local welcome guide every few months so every caller hears the most helpful tips.
Secretary: [[Q5]] What protective clothing should I bring Saturday? Please bring steel-toed work boots and navy cotton overalls; we supply goggles and gloves.
Applicant: That all makes sense so far. Let me read back my notes on a Steam Heritage Railway Volunteer for a moment to make sure I have not missed a single word or number.
Secretary: Go right ahead. Checking those early lines now saves a lot of back-and-forth later on. Once you feel ready, we can look at the rest of the practical arrangements and local rules.
Applicant: Great, I have those first points clearly marked down on my sheet. What else should I know before we wrap up the form today?
Applicant: [[Q6]] Do shed volunteers need medical exams? Only footplate crew and signalbox operators need triennial colour-vision eyesight checks.
Secretary: [[Q7]] Where should volunteers park during busy steam galas? Use Crew Gravel Yard C right behind the water tower.
Applicant: Good to know. Keeping everything tidy and clear for everyone else using the building makes sense to me.
Secretary: It really helps the whole community run smoothly day to day. We appreciate callers who take a minute to ask ahead like you have done today.
Applicant: [[Q8]] Do volunteers earn free guest tickets? Logging twelve annual shifts earns four free return guest family tickets every summer.
Secretary: [[Q9]] Please follow one key safety rule in the yard: cross live rails only via the white wooden bridge spanning Track Two.
Applicant: [[Q10]] Understood! Please confirm my induction under Trust Card HR-602.
Applicant: Lovely, I have written every single point into my notebook, and the arrangements for a Steam Heritage Railway Volunteer look completely clear now.
Secretary: Wonderful. Keep your confirmation note handy just in case a member of staff asks to check it at the front entrance later this week.
Applicant: I certainly will keep it in my bag. Thank you again for being so patient and helpful on the phone today.
Secretary: You are very welcome. Enjoy the rest of your day, and feel free to call back anytime if anything else comes up. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m4_lq1',
            number: 1,
            type: 'fill_blank',
            questionText: 'Applicant surname: ______',
            correctAnswer: 'CALDERWOOD',
            explanation: 'Spelled C-A-L-D-E-R-W-O-O-D.'
          },
          {
            id: 'cd_listening_m4_lq2',
            number: 2,
            type: 'fill_blank',
            questionText: 'Location of Carriage & Wagon restoration shed: ______ Depot',
            correctAnswer: 'BRIDGENORTH',
            explanation: 'Located beside Bridgenorth Depot.'
          },
          {
            id: 'cd_listening_m4_lq3',
            number: 3,
            type: 'short_answer',
            questionText: 'Closing time for Saturday volunteer restoration parties:',
            correctAnswer: 'HALF PAST FOUR',
            explanation: 'Run from nine sharp until half past four.'
          },
          {
            id: 'cd_listening_m4_lq4',
            number: 4,
            type: 'fill_blank',
            questionText: 'Annual working membership subscription covering workshop liability: £ ______',
            correctAnswer: 'TWENTY-SIX',
            explanation: 'Subscription costs twenty-six pounds annually.'
          },
          {
            id: 'cd_listening_m4_lq5',
            number: 5,
            type: 'fill_blank',
            questionText: 'Workwear item volunteers must pack alongside steel-toed boots: cotton ______',
            correctAnswer: 'OVERALLS',
            explanation: 'Pack sturdy steel-toed boots and navy cotton overalls.'
          },
          {
            id: 'cd_listening_m4_lq6',
            number: 6,
            type: 'short_answer',
            questionText: 'Which vision test do signalbox lever operators and live train footplate staff pass?',
            correctAnswer: 'COLOUR-VISION EYESIGHT',
            explanation: 'Pass triennial railway colour-vision eyesight checks.'
          },
          {
            id: 'cd_listening_m4_lq7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Crew car-park landmark inside Yard C separated from tourist parking: ______ tower',
            correctAnswer: 'WATER',
            explanation: 'Crew Gravel Yard C behind the water tower.'
          },
          {
            id: 'cd_listening_m4_lq8',
            number: 8,
            type: 'multiple_choice',
            questionText: 'What summer perk unlocks once volunteers log twelve annual shifts?',
            options: [
              'A. Free hot workshop lunches year-round',
              'B. Priority seat reservations inside luxury dining cars',
              'C. Four free return guest family tickets on the line',
              'D. Commemorative brass pocket watches'
            ],
            correctAnswer: 'C',
            explanation: 'Earn four complimentary return family tickets for guests.'
          },
          {
            id: 'cd_listening_m4_lq9',
            number: 9,
            type: 'multiple_choice',
            questionText: 'How must yard staff cross live rails safely between platforms?',
            options: [
              'A. Wait until signal arms glow red',
              'B. Look both ways behind rear guard vans',
              'C. Climb via the white painted wooden bridge spanning Track Two',
              'D. Request whistle signals from yard lookouts'
            ],
            correctAnswer: 'C',
            explanation: 'Use the white timber footbridge spanning Track Two.'
          },
          {
            id: 'cd_listening_m4_lq10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Volunteer induction confirmation code: ______',
            correctAnswer: 'HR-602',
            explanation: 'Trust Card HR-602.'
          }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Guided Walkthrough of the Railway Signalbox & Engine Shed',
        audioScenario:
          'A senior chief mechanical officer explains antique brass block-telegraph signalling, boiler coal care, and heritage safety to new trainees.',
        audioDurationSeconds: 255,
        transcript: `[Audio Track 2 - Section 2: Steam Engine Shed Briefing]
Officer: Welcome new trainees to Bridgenorth Engine Shed! Please keep your yellow vests zipped while walking near Pit Two.
Officer: Before we walk across the main area, let me share a few friendly words about what you will see along the route and how our daily staff look after the site.
Officer: Over the past few years, local teams have worked closely with visitors and residents to make guided Walkthrough of the Railway Signalbox & Engine Shed clean, welcoming, and simple to follow for newcomers of all ages.
Officer: Feel free to stay close to the front so you can hear clearly, and please hold onto your map leaflet as we move from station to station.
Officer: [[Q11]] Look into Inspection Pit One: fitters top up brass oilers every hour using heavy mineral steam oil so metal rods stay cool.
Officer: [[Q12]] Above us sits our 1904 Signalbox—remember railway Golden Rule One: only one moving train occupies any track block between stations.
Officer: Look around you here for a second—notice how clearly the directional boards are painted so first-time guests never feel lost between halls.
Officer: Our weekend volunteers spent hours polishing these signposts last month, and feedback from visiting families has been warmly positive.
Officer: [[Q13]] Signallers pass heavy metal token staffs hand-to-hand inside leather hoop pouches straight onto passing train drivers.
Officer: [[Q14]] Notice the cast-iron counterweights on semaphore poles: if wire cables snap in frost, weights automatically return arms to horizontal STOP.
Officer: If any member of your group needs a quick seat or directions, just catch the eye of a uniformed steward wearing a bright lanyard.
Officer: [[Q15]] Behind the oil shop sits our Coal Stage storing clean smokeless coal lumps—never use powdery slack, which chokes fireboxes with ash.
Officer: Let us pause right here on the paved terrace for a quick breather so you can check your notes from the first part of our walk around guided Walkthrough of the Railway Signalbox & Engine Shed.
Officer: In a moment, we will step forward into the second half of the grounds, where I will point out our specialist rooms, safety habits, and take-home guides.
Officer: [[Q16]] Upstairs in the Upholstery Shop, seamstresses hand-tuft durable wool moquette seat fabric copied from 1952 patterns.
Officer: [[Q17]] Stand clear of locomotive cylinder exhaust cocks—drivers blow out hot steam bursts sideways at boot height.
Officer: Keep those practical timing habits in mind whenever you return later in the season, especially during sunny weekends when larger crowds gather near the main paths.
Officer: Taking care of shared spaces like this keeps everything pleasant for the next group arriving right behind us.
Officer: [[Q18]] Green platform water cranes treat mains water with softeners to prevent white calcium scale inside narrow copper boiler tubes.
Officer: [[Q19]] Keep restoration brushes clean by storing wooden bristles inside airtight linseed-oil jars overnight.
Officer: [[Q20]] Collect yard whistles from Foreman Ben beside Steel Gate Five before walking to tea.
Officer: That brings us neatly toward the end of our walk through guided Walkthrough of the Railway Signalbox & Engine Shed today.
Officer: Thank you all for listening attentively and keeping our shared footpaths clear throughout the morning briefing.`,
        questions: [
          {
            id: 'cd_listening_m4_lq11',
            number: 11,
            type: 'fill_blank',
            questionText: 'Lubricant refilled hourly in brass needle oilers to prevent overheated axles: ______ steam oil',
            correctAnswer: 'MINERAL',
            explanation: 'Refill hourly with heavy mineral steam oil.'
          },
          {
            id: 'cd_listening_m4_lq12',
            number: 12,
            type: 'fill_blank',
            questionText: 'Maximum moving locomotives permitted inside any single track block simultaneously: ______',
            correctAnswer: 'ONE',
            explanation: 'Strictly one moving locomotive occupies any single block.'
          },
          {
            id: 'cd_listening_m4_lq13',
            number: 13,
            type: 'short_answer',
            questionText: 'What protective pouch carries physical single-line token staffs to passing cab crews?',
            correctAnswer: 'LEATHER HOOP POUCHES',
            explanation: 'Passed cleanly inside leather hoop pouches.'
          },
          {
            id: 'cd_listening_m4_lq14',
            number: 14,
            type: 'multiple_choice',
            questionText: 'What safety mechanism happens automatically if a frosty semaphore signal wire snaps?',
            options: [
              'A. Heavy iron counterweights swing the signal arm horizontally to STOP',
              'B. Electronic warning horns buzz inside the station office',
              'C. Track brakes clamp wheels near platform ends',
              'D. Auxiliary station bells alert passing guards'
            ],
            correctAnswer: 'A',
            explanation: 'Fail-safe counterweights fling arms straight back to Horizontal STOP.'
          },
          {
            id: 'cd_listening_m4_lq15',
            number: 15,
            type: 'fill_blank',
            questionText: 'Ash risk preventing firemen from burning cheap wet garden slack coal: smothers ______',
            correctAnswer: 'FIREBOXES',
            explanation: 'Wet slack smothers roaring fireboxes in grey ash.'
          },
          {
            id: 'cd_listening_m4_lq16',
            number: 16,
            type: 'summary_completion',
            questionText: 'Carriage upholstery weavers match historic 1952 seat swatches using sturdy woven wool ______.',
            correctAnswer: 'MOQUETTE',
            explanation: 'Seamstresses hand-tuft authentic wool moquette velvet.'
          },
          {
            id: 'cd_listening_m4_lq17',
            number: 17,
            type: 'multiple_choice',
            questionText: 'What boot-level hazard escapes beside stationary steam cylinders prior to departure?',
            options: [
              'A. Sharp glowing cinders dropping onto platform ballast',
              'B. Heavy cast-iron brake shoes releasing suddenly',
              'C. Slippery spilled lubricating grease pools',
              'D. Hot sideways gusts of condensed white steam'
            ],
            correctAnswer: 'D',
            explanation: 'Hot condensed steam plumes hiss sideways at boot height.'
          },
          {
            id: 'cd_listening_m4_lq18',
            number: 18,
            type: 'short_answer',
            questionText: 'What mineral fouling inside delicate copper firetubes do water softeners block?',
            correctAnswer: 'CALCIUM',
            explanation: 'Softeners stop white calcium kettle scale fouling copper tubes.'
          },
          {
            id: 'cd_listening_m4_lq19',
            number: 19,
            type: 'fill_blank',
            questionText: 'Oil bath preserving expensive natural hog-hair paintbrushes overnight: ______-oil',
            correctAnswer: 'LINSEED',
            explanation: 'Submerge brushes safely inside linseed-oil jars.'
          },
          {
            id: 'cd_listening_m4_lq20',
            number: 20,
            type: 'fill_blank',
            questionText: 'Gate number beside Foreman Ben distributing clearance whistles: Gate ______',
            correctAnswer: 'FIVE',
            explanation: 'Wait beside Steel Gate Five.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Analyzing Heritage Rail Tourist Spending Spillover',
        audioScenario:
          'Economics students Zara and Theo evaluate local village shop spending driven by preserved steam branch trains with Dr. Grant.',
        audioDurationSeconds: 284,
        transcript: `[Audio Track 3 - Section 3: Rural Tourism Economics Tutorial]
Dr. Grant: Come in Zara and Theo. Did your summer surveys prove steam train visitors spend money in local valley shops?
Zara: Thanks for seeing us today. We spent several mornings working together on analyzing Heritage Rail Tourist Spending Spillover, and overall the early data feels much clearer than it did last Monday.
Theo: Yes, sorting through our shared spreadsheet together helped us spot clear patterns right away, and we brought a fresh printout to walk through with you.
Dr. Grant: Good to hear. Let us go step by step through what worked smoothly, what slowed you down, and how to shape your final talk.
Zara: [[Q21]] Huge split! Independent riders at Bridgenorth lingered three hours visiting town bakeries and shops, whereas package coach-tour groups boarded buses straight away.
Theo: [[Q22]] Tiny countryside stops saw little spending until the trust printed walking loop maps linking platforms to woodland tea barns.
Dr. Grant: That sounds like a very sensible practical choice early in a student project. Checking tools safely before gathering main data saves plenty of frustration.
Theo: Definitely—testing the setup on a small sample first gave us much steadier confidence before the full run.
Dr. Grant: Nice geographic link. Did festive winter Santa trains generate major yearly funds?
Zara: [[Q23]] Yes—four December weeks brought thirty-eight percent of annual cash reserves, paying for winter boiler repairs cleanly.
Dr. Grant: [[Q24]] How did you avoid double-counting repeat fans attending monthly galas? We filtered tallies using household postcode and visit-frequency weights.
Zara: Working side by side also taught us to keep clear dated notes inside our shared folder so neither of us overwrote the other's measurements.
Dr. Grant: Good team habits like that show up clearly in final project marks, especially when external examiners inspect your logbooks.
Theo: [[Q25]] Directors worried about succession too: average volunteer welder age reached sixty-seven while younger trainees chose digital IT jobs.
Dr. Grant: Let us pause for a second right here to summarize your progress on analyzing Heritage Rail Tourist Spending Spillover before we move on to the second stage of your review.
Theo: Sure—so far we have settled our early setup choices and measurement checks, and now we want your advice on verification, storage, and our class slides.
Dr. Grant: Perfect, let us dive straight into those planning questions.
Dr. Grant: [[Q26]] Recommend paid accredited welding apprenticeships clearly in Chapter Six.
Zara: [[Q27]] Fuel bills also jumped sharply: domestic mine closures forced lines to import pricey Polish steam coal by truck.
Zara: That makes complete sense for a student presentation—keeping slides focused on clear takeaways helps classmates stay engaged from the back row.
Dr. Grant: Exactly right. Clarity always beats crowding twenty dense tables onto a single screen.
Dr. Grant: [[Q28]] Add trials comparing compressed biomass briquettes beside coal costs in Table Four.
Theo: [[Q29]] For Friday’s Rural Council Tourism Committee talk, should we display track maps or shop tills?
Dr. Grant: [[Q30]] Show Main Street bakery till jumps on steam weekends—councilors back station footpath grants fast when shopkeepers prosper.
Dr. Grant: Well done both of you—your work on analyzing Heritage Rail Tourist Spending Spillover is moving forward nicely and feels well balanced between hands-on testing and tidy documentation.
Zara: Thank you! Having clear feedback today takes away a lot of guesswork before next week's deadline.
Dr. Grant: Sounds like a solid plan. See you both at next week's seminar!`,
        questions: [
          {
            id: 'cd_listening_m4_lq21',
            number: 21,
            type: 'multiple_choice',
            questionText: 'Which rail visitors contributed least to Bridgenorth high-street village shops?',
            options: [
              'A. Weekend hiking clubs taking morning return trains',
              'B. Package coach-tour riders transferring directly onto parked tour coaches',
              'C. Local county families arriving on bank holidays',
              'D. Enthusiast photographers trailing locomotives'
            ],
            correctAnswer: 'B',
            explanation: 'Package coach groups moved straight onto motor coaches spending zero.'
          },
          {
            id: 'cd_listening_m4_lq22',
            number: 22,
            type: 'short_answer',
            questionText: 'Which printed trust aid connected remote rural halts cleanly to woodland tea barns?',
            correctAnswer: 'WALKING LOOP MAPS',
            explanation: 'Printed walking loop maps sparked rural spending.'
          },
          {
            id: 'cd_listening_m4_lq23',
            number: 23,
            type: 'fill_blank',
            questionText: 'Share of yearly cash earned by December Santa Specials to fund winter repairs: ______ percent',
            correctAnswer: 'THIRTY-EIGHT',
            explanation: 'Four festive weeks yielded thirty-eight percent of annual reserves.'
          },
          {
            id: 'cd_listening_m4_lq24',
            number: 24,
            type: 'fill_blank',
            questionText: 'Identifier combined with visit frequency to avoid counting repeat gala fans twice: household ______',
            correctAnswer: 'POSTCODE',
            explanation: 'Applied postcode plus frequency weighting filters.'
          },
          {
            id: 'cd_listening_m4_lq25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Skilled boiler welder average age passed ______ while younger trainees entered IT sectors.',
            correctAnswer: 'SIXTY-SEVEN',
            explanation: 'Average boiler welder age surpassed sixty-seven.'
          },
          {
            id: 'cd_listening_m4_lq26',
            number: 26,
            type: 'fill_blank',
            questionText: 'Policy workforce fix urged inside Chapter Six instead of purely older hobbyists: paid ______',
            correctAnswer: 'APPRENTICESHIPS',
            explanation: 'Highlight paid accredited heritage welding apprenticeships.'
          },
          {
            id: 'cd_listening_m4_lq27',
            number: 27,
            type: 'fill_blank',
            questionText: 'Origin of pricey imported steam coal tripling heritage rail fuel invoices: ______ steam coal',
            correctAnswer: 'POLISH',
            explanation: 'Imported pricey Polish steam coal by heavy container lorry.'
          },
          {
            id: 'cd_listening_m4_lq28',
            number: 28,
            type: 'short_answer',
            questionText: 'Which sustainable solid fuel substitute should sit beside coal costs in Table Four?',
            correctAnswer: 'BIOMASS BRIQUETTES',
            explanation: 'Include trials burning compressed biomass briquettes.'
          },
          {
            id: 'cd_listening_m4_lq29',
            number: 29,
            type: 'fill_blank',
            questionText: 'Day scheduled for presenting evidence to the Rural Council Tourism Committee: ______',
            correctAnswer: 'FRIDAY',
            explanation: 'Presentation takes place Friday.'
          },
          {
            id: 'cd_listening_m4_lq30',
            number: 30,
            type: 'multiple_choice',
            questionText: 'Why does Dr. Grant prioritize showcasing Main Street bakery cash-register jumps?',
            options: [
              'A. Tangible local merchant profits convince councils to back path grants quickly',
              'B. Bakers sponsor steam station hanging flower baskets',
              'C. Bakery delivery vans cross heritage railway bridges',
              'D. Newspaper stories spotlight heritage tearoom recipes'
            ],
            correctAnswer: 'A',
            explanation: 'Local shopkeeper profits persuade councils swiftly.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Science Logistics on Early Heroic Antarctic Expeditions',
        audioScenario:
          'A polar history lecturer examines how Scott and Shackleton balanced harrowing geographical races alongside pioneering Antarctic meteorology and glacier science.',
        audioDurationSeconds: 296,
        transcript: `[Audio Track 4 - Section 4: Antarctic Polar Expedition Lecture]
Lecturer: Popular books paint Edwardian Antarctic explorers simply as adventurers racing for the South Pole, yet their teams also ran important scientific laboratories.
Lecturer: Over the next several minutes, we will trace how practical ideas, everyday materials, and human habits shaped science Logistics on Early Heroic Antarctic Expeditions across changing generations.
Lecturer: You do not need specialist background training to follow along today—we will move cleanly from early historical examples to modern real-world practice.
Lecturer: Keep your handout notes beside you and listen closely for clear causes, concrete turning points, and practical lessons we can apply today.
Lecturer: [[Q31]] When Robert Falcon Scott’s ship Discovery wintered in McMurdo Sound during 1902, officers set up barographs, tide gauges, and magnetic meters on shore.
Lecturer: [[Q32]] Meteorologist George Simpson kept clockwork wind gauges turning smoothly at minus forty-five Celsius by bathing gears inside non-freezing kerosene oil.
Lecturer: Think for a moment about how dramatically daily routines changed once planners solved that early structural hurdle. Simple engineering breakthroughs often reshape whole towns quietly.
Lecturer: People living through those shifts rarely noticed a sudden revolution; change arrived step by step through practical improvements.
Lecturer: [[Q33]] In 1911, three scientists walked sixty miles in pitch-dark winter cold purely to collect three unhatched Emperor penguin eggs from Cape Crozier.
Lecturer: [[Q34]] Why take that risk? Biologists mistakenly thought unhatched penguin embryos might reveal evolutionary links between reptiles and birds.
Lecturer: Whenever engineers solve one bottleneck, a brand-new practical challenge almost always appears right behind it, pushing designers back to the drawing board.
Lecturer: Observing that cycle of invention and problem-solving helps explain why modern spaces look and sound the way they do.
Lecturer: [[Q35]] In 1912, Scott’s starving sledge party still hauled sixteen kilograms of heavy coal plant fossils all the way to their last camp.
Lecturer: Let us pause briefly at this halfway mark in our talk on science Logistics on Early Heroic Antarctic Expeditions so you can glance over your notes from the historical section.
Lecturer: In the second part of today's lecture, we turn toward modern shifts, human behaviour, and how future designs balance technology with real community needs.
Lecturer: [[Q36]] Those ancient leaf fossils later proved frozen Antarctica once hosted mild forests linked across the supercontinent Gondwana.
Lecturer: [[Q37]] Nutrition gaps hurt crews too: boiled tinned meats lacked vitamin C, triggering scurvy whenever fresh seal steaks ran out inland.
Lecturer: Stories like this remind us that technology alone rarely decides how people actually use a building or public system.
Lecturer: Everyday comfort, quiet company, and thoughtful layout continue to guide smart modern planning.
Lecturer: [[Q38]] Heavy wool coats froze solid in blizzards, while Roald Amundsen succeeded using loose caribou reindeer parkas that vented body sweat.
Lecturer: [[Q39]] Thermometers and logbooks saved inside Cape Evans huts still help modern scientists trace sea-ice melting records back past 1901.
Lecturer: [[Q40]] Heroic-era polar expeditions therefore combine tough survival lessons with priceless century-old planetary baseline science.
Lecturer: To bring our lecture on science Logistics on Early Heroic Antarctic Expeditions to a close today, remember how closely physical design and human behaviour remain linked.
Lecturer: Looking closely at everyday environments reveals centuries of quiet problem-solving hidden in plain sight.
Lecturer: Thank you all for your warm attention this afternoon, and please check the reading list on the course portal before next week's seminar. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m4_lq31',
            number: 31,
            type: 'fill_blank',
            questionText: 'Year Scott’s wooden ship Discovery anchored to establish McMurdo Sound weather posts: ______',
            correctAnswer: '1902',
            explanation: 'Discovery wintered inside McMurdo Sound in 1902.'
          },
          {
            id: 'cd_listening_m4_lq32',
            number: 32,
            type: 'fill_blank',
            questionText: 'Non-freezing oil keeping Simpson’s spinning wind instruments working at -45°C: ______',
            correctAnswer: 'KEROSENE',
            explanation: 'Clockwork gears were bathed cleanly in kerosene oil.'
          },
          {
            id: 'cd_listening_m4_lq33',
            number: 33,
            type: 'short_answer',
            questionText: 'Biological specimens sought during the dangerous 1911 dark mid-winter trek to Cape Crozier:',
            correctAnswer: 'EMPEROR PENGUIN EGGS',
            explanation: 'Walked sixty miles through winter darkness for Emperor penguin eggs.'
          },
          {
            id: 'cd_listening_m4_lq34',
            number: 34,
            type: 'multiple_choice',
            questionText: 'Why did biologists risk deadly darkness to obtain unhatched embryos at Cape Crozier?',
            options: [
              'A. Museum curators paid high cash bounties for polar specimens',
              'B. Eggshell thickness tracked southern ocean cooling trends',
              'C. Fresh yolks prevented expedition sledgers developing winter scurvy',
              'D. Scientists thought penguin embryos preserved bird-reptile evolutionary links'
            ],
            correctAnswer: 'D',
            explanation: 'Biologists hoped to discover reptile-to-bird evolutionary links inside embryos.'
          },
          {
            id: 'cd_listening_m4_lq35',
            number: 35,
            type: 'fill_blank',
            questionText: 'Weight of heavy fossil rock samples Scott’s exhausted sledgers refused abandoning: ______ kilograms',
            correctAnswer: 'SIXTEEN',
            explanation: 'Men carried sixteen kilograms of fossil rocks cleanly to the end.'
          },
          {
            id: 'cd_listening_m4_lq36',
            number: 36,
            type: 'summary_completion',
            questionText: 'Fossil leaf impressions proved Antarctica once stood joined to mild ancient ______ swamps.',
            correctAnswer: 'GONDWANA',
            explanation: 'Connected smoothly across ancient Gondwana supercontinents.'
          },
          {
            id: 'cd_listening_m4_lq37',
            number: 37,
            type: 'fill_blank',
            questionText: 'Fresh coastal protein source protecting inland sailors against gum scurvy when accessible: ______ steaks',
            correctAnswer: 'SEAL',
            explanation: 'Scarcity of fresh seal steaks inland brought on scurvy.'
          },
          {
            id: 'cd_listening_m4_lq38',
            number: 38,
            type: 'multiple_choice',
            questionText: 'Why did Roald Amundsen’s reindeer parkas outperform British wool coats in polar blizzards?',
            options: [
              'A. Fur deflected coastal hurricane winds better',
              'B. Inuit jackets weighed three kilograms less per sleeve',
              'C. Loose airy hides vented sweat cleanly instead of freezing stiff like armour',
              'D. Dark fur absorbed scarce polar noon sunshine'
            ],
            correctAnswer: 'C',
            explanation: 'Airy loose caribou/reindeer parkas vented body vapor freely instead of freezing stiff.'
          },
          {
            id: 'cd_listening_m4_lq39',
            number: 39,
            type: 'short_answer',
            questionText: 'Which modern ocean climate indicator gains historical baselines from 1901 Cape Evans huts?',
            correctAnswer: 'SEA-ICE',
            explanation: 'Handwritten sea-ice logbooks extend Ross Sea melting baselines.'
          },
          {
            id: 'cd_listening_m4_lq40',
            number: 40,
            type: 'multiple_choice',
            questionText: 'What dual heritage marks the heroic Antarctic era according to the professor?',
            options: [
              'A. Mechanical tractor advances alongside sea charts',
              'B. Hard logistical lessons alongside priceless century-old scientific baselines',
              'C. Territorial flag treaties paired with mining claims',
              'D. Modern cruise tourism routes along coastal glaciers'
            ],
            correctAnswer: 'B',
            explanation: 'Unites logistical humility with priceless early baseline climate science.'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // MOCK 5: Campus Language Clinic & Ancient Agriculture Seminar
  // =========================================================================
  buildListeningTest({
    id: 'cd_listening_m5',
    testNumber: 5,
    testType: 'mock',
    title: 'CD-IELTS Listening Mock 5: Campus Language Clinic & Ancient Agriculture Seminar',
    description:
      'Complete CD-IELTS Academic Listening test featuring 40 authentic questions across Sections 1, 2, 3, and 4 on Campus Language Clinic & Ancient Agriculture Seminar.',
    sections: [
      {
        sectionNumber: 1,
        title: 'Section 1: Enrolling at the University Academic Language Clinic',
        audioScenario:
          'A master’s engineering student calls the Campus Academic Language Clinic secretary to register for thesis proofreading workshops and speaking drop-ins.',
        audioDurationSeconds: 323,
        transcript: `[Audio Track 1 - Section 1: Campus Language Clinic Desk]
Advisor: Good morning, Academic Language Support Clinic, Hannah speaking. How can I help?
Student: Cheers for taking my call right away. I have a few practical questions about enrolling at the University Academic Language Clinic and wanted to confirm the main dates, fees, and local rules with you.
Advisor: Happy to go slowly through the whole list with you. Many people ask the exact same questions at the start of the month, so feel free to pause me whenever you need a clearer note.
Student: This is my first time sorting this out here, so having a clear checklist will really help me stay organised over the next few weeks.
Student: Hi Hannah, I started my engineering dissertation and want to join speaking workshops and thesis clinics.
Advisor: [[Q1]] Happy to help! Could you spell your surname first? Yes, it is Takahashi, spelled T-A-K-A-H-A-S-H-I.
Advisor: [[Q2]] Thank you. Full-time postgraduates qualify free for up to six thirty-minute diagnostic consultations every semester.
Advisor: Just let me double-check that entry on the desk screen. Yes, that sits nicely in the right box. It always pays to confirm spelling and numbers aloud so our records stay neat.
Student: Good idea—I have seen small typos cause needless delays when letters go out in the post.
Student: [[Q3]] What about weekly group writing workshops? Our Wednesday evening Academic Writing Salon meets in Arts Wing Seminar 204 from five thirty.
Student: [[Q4]] Should I bring paper pages or email drafts? Please email up to six hundred sample words twenty-four hours prior so tutors review habits beforehand.
Student: That sounds very straightforward. People often worry that forms like this take ages, but talking it through step by step makes it feel much easier.
Advisor: That is certainly what we aim for. Our team updates the local welcome guide every few months so every caller hears the most helpful tips.
Advisor: [[Q5]] Do clinics help with fast informal campus English? Yes, our Friday Lunchtime Regional Accents & Idiom Studio explains local phrases over tea.
Student: That all makes sense so far. Let me read back my notes on enrolling at the University Academic Language Clinic for a moment to make sure I have not missed a single word or number.
Advisor: Go right ahead. Checking those early lines now saves a lot of back-and-forth later on. Once you feel ready, we can look at the rest of the practical arrangements and local rules.
Student: Great, I have those first points clearly marked down on my sheet. What else should I know before we wrap up the form today?
Student: [[Q6]] What happens if someone misses a booked appointment? Two consecutive uncancelled no-shows pause self-booking privileges for fourteen days.
Advisor: [[Q7]] Can clinic tutors sign English proficiency waivers for PhD scholarships? No, clinics provide developmental help strictly, not certified waivers or visa certificates.
Student: Good to know. Keeping everything tidy and clear for everyone else using the building makes sense to me.
Advisor: It really helps the whole community run smoothly day to day. We appreciate callers who take a minute to ask ahead like you have done today.
Student: [[Q8]] How can I borrow bilingual technical dictionaries? Check out engineering glossaries beside Blue Lockers Three using standard student library cards.
Advisor: [[Q9]] Looking for a peer grammar partner? Pin yellow contact cards onto the Exchange Match Board beside Vending Corner South.
Student: [[Q10]] Thanks! Confirm my Wednesday slot under Clinic Booking ID LC-715.
Student: Lovely, I have written every single point into my notebook, and the arrangements for enrolling at the University Academic Language Clinic look completely clear now.
Advisor: Wonderful. Keep your confirmation note handy just in case a member of staff asks to check it at the front entrance later this week.
Student: I certainly will keep it in my bag. Thank you again for being so patient and helpful on the phone today.
Advisor: You are very welcome. Enjoy the rest of your day, and feel free to call back anytime if anything else comes up. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m5_lq1',
            number: 1,
            type: 'fill_blank',
            questionText: 'Student surname: ______',
            correctAnswer: 'TAKAHASHI',
            explanation: 'Spelled T-A-K-A-H-A-S-H-I.'
          },
          {
            id: 'cd_listening_m5_lq2',
            number: 2,
            type: 'fill_blank',
            questionText: 'Maximum free 30-minute one-on-one consultations per semester: ______',
            correctAnswer: 'SIX',
            explanation: 'Up to six individual thirty-minute sessions.'
          },
          {
            id: 'cd_listening_m5_lq3',
            number: 3,
            type: 'fill_blank',
            questionText: 'Room hosting Wednesday Academic Writing Salons: Seminar ______',
            correctAnswer: '204',
            explanation: 'Meets in Arts Wing Seminar 204.'
          },
          {
            id: 'cd_listening_m5_lq4',
            number: 4,
            type: 'fill_blank',
            questionText: 'Word cap for sample prose emailed 24 hours ahead of consultations: ______ sample words',
            correctAnswer: 'SIX HUNDRED',
            explanation: 'Email up to six hundred sample words beforehand.'
          },
          {
            id: 'cd_listening_m5_lq5',
            number: 5,
            type: 'fill_blank',
            questionText: 'Weekday hosting the informal Regional Accents & Idiom listening circle: ______',
            correctAnswer: 'FRIDAY',
            explanation: 'Runs Friday lunchtime.'
          },
          {
            id: 'cd_listening_m5_lq6',
            number: 6,
            type: 'fill_blank',
            questionText: 'Suspension length following two uncancelled clinic absences: ______ days',
            correctAnswer: 'FOURTEEN',
            explanation: 'No-shows pause booking access for fourteen days.'
          },
          {
            id: 'cd_listening_m5_lq7',
            number: 7,
            type: 'multiple_choice',
            questionText: 'What official document can Language Clinic tutors NOT issue?',
            options: [
              'A. Attendance logs for departmental supervisors',
              'B. Reading lists for technical engineering vocabularies',
              'C. Customized feedback sheets on thesis citations',
              'D. Certified English waivers for PhD scholarships or visas'
            ],
            correctAnswer: 'D',
            explanation: 'Clinics give developmental support strictly, not formal waivers.'
          },
          {
            id: 'cd_listening_m5_lq8',
            number: 8,
            type: 'short_answer',
            questionText: 'Which cards check out technical engineering dictionaries beside Blue Lockers Three?',
            correctAnswer: 'LIBRARY CARDS',
            explanation: 'Borrow via standard student library cards.'
          },
          {
            id: 'cd_listening_m5_lq9',
            number: 9,
            type: 'multiple_choice',
            questionText: 'Where should learners pin yellow cards seeking casual peer grammar buddies?',
            options: [
              'A. Exchange Match Board near Vending Corner South',
              'B. Seminar 204 corkboard door',
              'C. Reception Desk Two acrylic box',
              'D. Arts Wing stairwell banner wall'
            ],
            correctAnswer: 'A',
            explanation: 'Pin onto the Exchange Match Board beside Vending Corner South.'
          },
          {
            id: 'cd_listening_m5_lq10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Confirmed Wednesday clinic booking code: ______',
            correctAnswer: 'LC-715',
            explanation: 'Booking ID LC-715.'
          }
        ]
      },
      {
        sectionNumber: 2,
        title: 'Section 2: Guided Walkthrough of the Speech Fluency & Phonetics Lab',
        audioScenario:
          'A senior speech coach introduces newcomers to sound-booth equipment, breathing posture stations, and oral presentation rehearsal rooms.',
        audioDurationSeconds: 227,
        transcript: `[Audio Track 2 - Section 2: Speech Studio Orientation]
Coach: Welcome to the Campus Speech Conservatory! Explore five specialist stations open weekdays to build clear confident speaking.
Coach: Before we walk across the main area, let me share a few friendly words about what you will see along the route and how our daily staff look after the site.
Coach: [[Q11]] First, Sound Mirrors A through C curve gently so speakers hear true voice tone without distorted internal jaw bone vibrations.
Coach: [[Q12]] Inside Pitch Curve Station Two, laptops trace vocal melodies in blue so learners practice calm downward intonation and drop nervous upward inflections.
Coach: Our weekend volunteers spent hours polishing these signposts last month, and feedback from visiting families has been warmly positive.
Coach: [[Q13]] Notice green yoga mats beside Cabinet D: coaches run morning diaphragmatic breathing drills to relax shoulders before presentations.
Coach: [[Q14]] On Tuesday afternoons at three sharp, drama seniors lead tongue-twister vowel groups sorting pairs like "ship" and "sheep" smoothly.
Coach: [[Q15]] Behind glass sits Theater Eight with real podium lights, clickers, and timed amber warning clocks flashing gently at minute nine.
Coach: Let us pause right here on the paved terrace for a quick breather so you can check your notes from the first part of our walk around guided Walkthrough of the Speech Fluency & Phonetics Lab.
Coach: In a moment, we will step forward into the second half of the grounds, where I will point out our specialist rooms, safety habits, and take-home guides.
Coach: [[Q16]] For studio hygiene with shared headsets, please put fresh single-use blue ear covers over cushions before placing phones in trays.
Coach: [[Q17]] Never bring chewing gum or rattling hard mints into recording booths—clicking noises roar through studio microphones.
Coach: Taking care of shared spaces like this keeps everything pleasant for the next group arriving right behind us.
Coach: [[Q18]] Check our monthly "Three-Minute Thesis Challenge" board by Coffee Alcove Four: winners earn fifty-pound book tokens.
Coach: [[Q19]] If a microphone meter freezes muted mid-session, simply toggle the small brushed aluminium mute switch underneath the monitor.
Coach: [[Q20]] Pick up pocket phonemic vowel magnets beside Wooden Coat Shelf One before you leave.
Coach: That brings us neatly toward the end of our walk through guided Walkthrough of the Speech Fluency & Phonetics Lab today.
Coach: Practicing in short quiet five-minute sessions at home builds steady habits much faster than rushing everything on the evening before a big talk or public event.
Coach: Feel free to jot quick reminder notes in the blank margin of your guide leaflet so every helpful detail stays fresh all week long.
Coach: I will remain beside the main notice board for another fifteen minutes if anyone wants personal tips, bus times, or extra printed maps before heading home. Enjoy the rest of your visit!`,
        questions: [
          {
            id: 'cd_listening_m5_lq11',
            number: 11,
            type: 'fill_blank',
            questionText: 'Sound Mirrors let speakers hear true voice tone without confusing internal ______ bone vibrations.',
            correctAnswer: 'JAW',
            explanation: 'Curving domes bypass internal jaw bone vibrations.'
          },
          {
            id: 'cd_listening_m5_lq12',
            number: 12,
            type: 'short_answer',
            questionText: 'Which anxious speaking habit do blue screen pitch graphs help learners replace smoothly?',
            correctAnswer: 'UPWARD INFLECTIONS',
            explanation: 'Learners replace nervous upward questioning inflections.'
          },
          {
            id: 'cd_listening_m5_lq13',
            number: 13,
            type: 'fill_blank',
            questionText: 'Physical skill coached on green cushions beside Cabinet D to calm raised shoulders: diaphragmatic ______',
            correctAnswer: 'BREATHING',
            explanation: 'Coaches guide morning diaphragmatic breathing drills.'
          },
          {
            id: 'cd_listening_m5_lq14',
            number: 14,
            type: 'multiple_choice',
            questionText: 'Who hosts Tuesday afternoon playful pronunciation vowel contrast games?',
            options: [
              'A. Applied phonetics professors',
              'B. Volunteer senior drama students',
              'C. External broadcast radio newsreaders',
              'D. Postgraduate engineering peers'
            ],
            correctAnswer: 'B',
            explanation: 'Volunteer drama seniors lead vowel gyms Tuesdays at three.'
          },
          {
            id: 'cd_listening_m5_lq15',
            number: 15,
            type: 'summary_completion',
            questionText: 'Rehearsal Theater Eight flashes gentle ______ warning clocks politely at minute nine.',
            correctAnswer: 'AMBER',
            explanation: 'Timed amber warning clocks flash at minute nine.'
          },
          {
            id: 'cd_listening_m5_lq16',
            number: 16,
            type: 'fill_blank',
            questionText: 'Hygiene disposable item mounted on dispenser rolls for shared headsets: fabric ______ covers',
            correctAnswer: 'EAR',
            explanation: 'Slip fresh blue fabric ear covers over pads.'
          },
          {
            id: 'cd_listening_m5_lq17',
            number: 17,
            type: 'short_answer',
            questionText: 'Besides chewing gum, what common throat-clearing snack ruins condenser recordings?',
            correctAnswer: 'HARD MINTS',
            explanation: 'Gum and rattling hard mints roar loudly on studio mics.'
          },
          {
            id: 'cd_listening_m5_lq18',
            number: 18,
            type: 'fill_blank',
            questionText: 'Prize awarded to winning jargon-free Three-Minute Thesis speakers: £ ______ tokens',
            correctAnswer: 'FIFTY',
            explanation: 'Victorious presenters receive fifty-pound book tokens.'
          },
          {
            id: 'cd_listening_m5_lq19',
            number: 19,
            type: 'multiple_choice',
            questionText: 'What should a learner check first if a desktop microphone abruptly shows silent levels?',
            options: [
              'A. Unplug and reset rear braided USB cords',
              'B. Restart the Windows vocal recording application',
              'C. Check the aluminium mute switch beneath the desk screen',
              'D. Fetch spare handheld mics from Reception'
            ],
            correctAnswer: 'C',
            explanation: 'Toggle the small brushed aluminium mute switch under the monitor.'
          },
          {
            id: 'cd_listening_m5_lq20',
            number: 20,
            type: 'fill_blank',
            questionText: 'Souvenir pocket fridge magnet stacked by Wooden Shelf One: phonemic ______ chart',
            correctAnswer: 'VOWEL',
            explanation: 'Pick up phonemic vowel chart magnets.'
          }
        ]
      },
      {
        sectionNumber: 3,
        title: 'Section 3: Analyzing Non-Native Lecture Listening Strategies',
        audioScenario:
          'Education postgraduates Nadia and Ben discuss university lecture note-taking habits across international cohorts with Prof. Lin.',
        audioDurationSeconds: 300,
        transcript: `[Audio Track 3 - Section 3: Academic Listening Supervision]
Prof. Lin: Good afternoon Nadia and Ben. What did eye-tracking sixty master’s students watching fast economics lectures reveal?
Nadia: Thanks for seeing us today. We spent several mornings working together on analyzing Non-Native Lecture Listening Strategies, and overall the early data feels much clearer than it did last Monday.
Ben: Yes, sorting through our shared spreadsheet together helped us spot clear patterns right away, and we brought a fresh printout to walk through with you.
Prof. Lin: Good to hear. Let us go step by step through what worked smoothly, what slowed you down, and how to shape your final talk.
Nadia: [[Q21]] Clear contrast! Weak listeners stared rigidly at PowerPoint slides trying to copy verbatim prose, missing spontaneous verbal examples off-slide.
Ben: [[Q22]] Top listeners drew rapid skeleton arrows capturing causal links and marked confused timestamps with bold purple question marks for replay later.
Prof. Lin: That sounds like a very sensible practical choice early in a student project. Checking tools safely before gathering main data saves plenty of frustration.
Ben: Definitely—testing the setup on a small sample first gave us much steadier confidence before the full run.
Prof. Lin: Did live automated captions help or hurt non-native listeners?
Nadia: [[Q23]] Mixed results! Captions helped spell hard terms like "monopsony," yet half the group stopped watching speaker gestures and missed ironic warnings.
Prof. Lin: [[Q24]] How did students use recorded video replays? Almost seventy percent replayed tough clips slowly, until learning two-minute keyword search bookmarks saved hours.
Nadia: Working side by side also taught us to keep clear dated notes inside our shared folder so neither of us overwrote the other's measurements.
Prof. Lin: Good team habits like that show up clearly in final project marks, especially when external examiners inspect your logbooks.
Ben: [[Q25]] One lecturer habit hurt comprehension too: dropping clear verbal signpost phrases like "however, three flaws follow" made shifts easy to miss.
Prof. Lin: Let us pause for a second right here to summarize your progress on analyzing Non-Native Lecture Listening Strategies before we move on to the second stage of your review.
Ben: Sure—so far we have settled our early setup choices and measurement checks, and now we want your advice on verification, storage, and our class slides.
Prof. Lin: Perfect, let us dive straight into those planning questions.
Prof. Lin: [[Q26]] Recommend explicit signpost workshops inside faculty induction manuals in Chapter Five.
Nadia: [[Q27]] International peers also struggled in seminar Q&A because polite students waited for quiet gaps while domestic peers jumped in quickly.
Nadia: That makes complete sense for a student presentation—keeping slides focused on clear takeaways helps classmates stay engaged from the back row.
Prof. Lin: Exactly right. Clarity always beats crowding twenty dense tables onto a single screen.
Prof. Lin: [[Q28]] Suggest passing visible chair speaking-queue hand-tokens during messy mixed-nationality seminars.
Ben: [[Q29]] For Tuesday’s Language Education Symposium, should we show heatmaps or real student notebook spreads?
Prof. Lin: [[Q30]] Display skeleton versus verbatim student notebook spreads side by side—educators spot copying overload in two glances.
Prof. Lin: Well done both of you—your work on analyzing Non-Native Lecture Listening Strategies is moving forward nicely and feels well balanced between hands-on testing and tidy documentation.
Nadia: Thank you! Having clear feedback today takes away a lot of guesswork before next week's deadline.
Ben: I will update our shared checklist tonight and send you a clean draft summary on Friday morning.
Prof. Lin: Sounds like a solid plan. See you both at next week's seminar!`,
        questions: [
          {
            id: 'cd_listening_m5_lq21',
            number: 21,
            type: 'fill_blank',
            questionText: 'Staring at PowerPoint bullet lists trying to copy verbatim ______ starved attention for spoken examples.',
            correctAnswer: 'PROSE',
            explanation: 'Trying to copy verbatim prose left zero attention for spoken examples.'
          },
          {
            id: 'cd_listening_m5_lq22',
            number: 22,
            type: 'short_answer',
            questionText: 'What coloured margin mark did strong listeners drop beside unclear timestamps to revisit later?',
            correctAnswer: 'PURPLE QUESTION MARKS',
            explanation: 'Tagged confused spots with bold purple question marks.'
          },
          {
            id: 'cd_listening_m5_lq23',
            number: 23,
            type: 'multiple_choice',
            questionText: 'What subtle communication channel did over-reliance on automated captions hide from students?',
            options: [
              'A. Spoken mathematical equations on side chalkboards',
              'B. Subtle volume rises highlighting exam tips',
              'C. Speaker hand gestures signaling sarcasm or caution',
              'D. Background classmate whisper exchanges'
            ],
            correctAnswer: 'C',
            explanation: 'Eye fixation on text hid speaker gestures signaling irony.'
          },
          {
            id: 'cd_listening_m5_lq24',
            number: 24,
            type: 'fill_blank',
            questionText: 'Playback shortcut cutting three-hour video scrubbing dramatically: keyword ______ bookmarks',
            correctAnswer: 'SEARCH',
            explanation: 'Saved hours using two-minute keyword search bookmarks.'
          },
          {
            id: 'cd_listening_m5_lq25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Omitting explicit verbal ______ phrases left non-native listeners missing major lecture pivots.',
            correctAnswer: 'SIGNPOST',
            explanation: 'Missing verbal signpost phrases obscured transitions.'
          },
          {
            id: 'cd_listening_m5_lq26',
            number: 26,
            type: 'fill_blank',
            questionText: 'University training document proposed for adding signpost guidance in Chapter Five: faculty ______ manuals',
            correctAnswer: 'INDUCTION',
            explanation: 'Target faculty induction manuals.'
          },
          {
            id: 'cd_listening_m5_lq27',
            number: 27,
            type: 'multiple_choice',
            questionText: 'Why did international postgraduates speak less often during lively group debates?',
            options: [
              'A. Polite listeners waited for clear pauses while fluent peers cut in mid-breath',
              'B. Complex academic idioms scared shy newcomers silent',
              'C. Lecturers graded participation unequally across tables',
              'D. Seminar circle seating pushed quieter visitors to corners'
            ],
            correctAnswer: 'A',
            explanation: 'Waiting politely for silence failed when peers jumped in mid-breath.'
          },
          {
            id: 'cd_listening_m5_lq28',
            number: 28,
            type: 'short_answer',
            questionText: 'Which practical classroom chair device balances chaotic mixed-cohort discussions?',
            correctAnswer: 'HAND-TOKENS',
            explanation: 'Suggest rotating visible speaking-queue hand-tokens.'
          },
          {
            id: 'cd_listening_m5_lq29',
            number: 29,
            type: 'fill_blank',
            questionText: 'Day scheduled for presenting notebook comparisons at the Symposium: ______',
            correctAnswer: 'TUESDAY',
            explanation: 'Symposium happens Tuesday.'
          },
          {
            id: 'cd_listening_m5_lq30',
            number: 30,
            type: 'multiple_choice',
            questionText: 'Why does Prof. Lin favor pairing real notebook pages side by side on presentation slides?',
            options: [
              'A. Paper ink photos look warmer than digital eye tracks',
              'B. Sample pages provide handy templates for seminar handouts',
              'C. Eye-tracking privacy ethics forbid showing gaze plots',
              'D. Educators recognize verbatim transcription overload instantly'
            ],
            correctAnswer: 'D',
            explanation: 'Educators spot verbatim transcription overload instantly.'
          }
        ]
      },
      {
        sectionNumber: 4,
        title: 'Section 4: Ancient Agricultural Terracing & Sustainable Water Systems',
        audioScenario:
          'An environmental archaeologist lectures at an Ancient Agriculture Seminar explaining pre-industrial desert flood-farming and mountain terrace engineering.',
        audioDurationSeconds: 299,
        transcript: `[Audio Track 4 - Section 4: Ancient Agriculture Engineering Seminar]
Lecturer: Modern farms sometimes assume ancient peasant farming was simple guesswork, yet archaeology reveals smart water systems across dry ancient lands.
Lecturer: Over the next several minutes, we will trace how practical ideas, everyday materials, and human habits shaped ancient Agricultural Terracing & Sustainable Water Systems across changing generations.
Lecturer: You do not need specialist background training to follow along today—we will move cleanly from early historical examples to modern real-world practice.
Lecturer: Keep your handout notes beside you and listen closely for clear causes, concrete turning points, and practical lessons we can apply today.
Lecturer: [[Q31]] Along steep Peruvian Andes granite slopes, pre-Inca builders sculpted stone step terraces called andenes to trap snowmelt gently and hold topsoil.
Lecturer: [[Q32]] Excavations in Moray’s sunken circular terraces reveal clever stone-and-silt layering that keeps bottom bowls up to fifteen degrees warmer than upper rims.
Lecturer: Think for a moment about how dramatically daily routines changed once planners solved that early structural hurdle. Simple engineering breakthroughs often reshape whole towns quietly.
Lecturer: People living through those shifts rarely noticed a sudden revolution; change arrived step by step through practical improvements.
Lecturer: [[Q33]] Across hot Iranian deserts lacking surface rivers, Persian qanat engineers dug sloped tunnels thirty miles into foothills flowing smoothly by gravity alone.
Lecturer: [[Q34]] Keeping qanat channels buried deep underground stopped hot sun from evaporating snowmelt and kept drinking springs clean.
Lecturer: Whenever engineers solve one bottleneck, a brand-new practical challenge almost always appears right behind it, pushing designers back to the drawing board.
Lecturer: Observing that cycle of invention and problem-solving helps explain why modern spaces look and sound the way they do.
Lecturer: [[Q35]] Around shallow Lake Texcoco in ancient Mexico, Aztec growers wove floating garden beds called chinampas staked beside quick-rooting willow trees.
Lecturer: Let us pause briefly at this halfway mark in our talk on ancient Agricultural Terracing & Sustainable Water Systems so you can glance over your notes from the historical section.
Lecturer: In the second part of today's lecture, we turn toward modern shifts, human behaviour, and how future designs balance technology with real community needs.
Lecturer: [[Q36]] Scooping decayed duckweed canal mud upward onto narrow beds yielded seven rich vegetable harvests yearly without exhausting soil.
Lecturer: [[Q37]] Similarly, dry Nabataean builders at Petra carved rock cisterns and desert gravel channels feeding sudden winter rain straight onto fig orchards.
Lecturer: Stories like this remind us that technology alone rarely decides how people actually use a building or public system.
Lecturer: Everyday comfort, quiet company, and thoughtful layout continue to guide smart modern planning.
Lecturer: [[Q38]] Sadly, twentieth-century tractors flattened many old Mediterranean stone terraces to widen straight lanes, causing winter mudslides and dry wells.
Lecturer: [[Q39]] Today, Andean farmers rebuild abandoned terrace canals alongside climate agronomists to endure dry El Niño droughts reliably.
Lecturer: [[Q40]] Ancient farming marvels prove lasting agriculture works smoothly alongside natural slope, stone, gravity, and seasonal rain.
Lecturer: To bring our lecture on ancient Agricultural Terracing & Sustainable Water Systems to a close today, remember how closely physical design and human behaviour remain linked.
Lecturer: Looking closely at everyday environments reveals centuries of quiet problem-solving hidden in plain sight.
Lecturer: Thank you all for your warm attention this afternoon, and please check the reading list on the course portal before next week's seminar. Goodbye!`,
        questions: [
          {
            id: 'cd_listening_m5_lq31',
            number: 31,
            type: 'fill_blank',
            questionText: 'Pre-Inca stepped stone hillside walls trapping snowmelt cleanly in Peru: ______',
            correctAnswer: 'ANDENES',
            explanation: 'Dry-stone step terraces known as andenes.'
          },
          {
            id: 'cd_listening_m5_lq32',
            number: 32,
            type: 'short_answer',
            questionText: 'Maximum temperature difference engineered inside Moray’s circular sunken crop bowls:',
            correctAnswer: 'FIFTEEN DEGREES',
            explanation: 'Terrace depth shifts soil temperature up to fifteen degrees.'
          },
          {
            id: 'cd_listening_m5_lq33',
            number: 33,
            type: 'fill_blank',
            questionText: 'Natural driving force powering thirty-mile underground Persian qanat tunnels silently: ______',
            correctAnswer: 'GRAVITY',
            explanation: 'Sloped tunnels carry snowmelt gently via gravity.'
          },
          {
            id: 'cd_listening_m5_lq34',
            number: 34,
            type: 'multiple_choice',
            questionText: 'What crucial advantage gained by burying Persian water channels deep underground?',
            options: [
              'A. Blocked mountain landslides tearing aqueduct bridges',
              'B. Eliminated rapid desert surface evaporation in scorching summer air',
              'C. Prevented rival kingdoms diverting rivers cleanly',
              'D. Added dissolved iron minerals into orchard water'
            ],
            correctAnswer: 'B',
            explanation: 'Keeping qanats buried halted scorching desert evaporation losses.'
          },
          {
            id: 'cd_listening_m5_lq35',
            number: 35,
            type: 'fill_blank',
            questionText: 'Fast-growing lakeside trees anchoring Aztec chinampa garden banks firmly: ______',
            correctAnswer: 'WILLOW',
            explanation: 'Staked beside quick-rooting willow trees.'
          },
          {
            id: 'cd_listening_m5_lq36',
            number: 36,
            type: 'summary_completion',
            questionText: 'Scooping rich lakebed ______ sludge onto chinampas supported seven lush annual harvests.',
            correctAnswer: 'DUCKWEED',
            explanation: 'Decayed duckweed canal sludge replenished fertility continuously.'
          },
          {
            id: 'cd_listening_m5_lq37',
            number: 37,
            type: 'short_answer',
            questionText: 'Which fruit orchards thrived around ancient Petra using stepped wadi storm dams?',
            correctAnswer: 'FIG ORCHARDS',
            explanation: 'Flash cloudbursts irrigated thriving fig orchards.'
          },
          {
            id: 'cd_listening_m5_lq38',
            number: 38,
            type: 'multiple_choice',
            questionText: 'What environmental harm followed clearing old Mediterranean hillside stone walls for tractors?',
            options: [
              'A. Violent winter mudslides washed slopes bare and wells ran dry',
              'B. Locust swarms nested across flat fields',
              'C. Clay drainage pipes rusted rapidly underground',
              'D. Olive tree blossoms froze earlier in springs'
            ],
            correctAnswer: 'A',
            explanation: 'Demolishing walls triggered severe mudslides and dried village wells.'
          },
          {
            id: 'cd_listening_m5_lq39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Specialists helping rural Andean towns restore abandoned terrace canals today: climate ______',
            correctAnswer: 'AGRONOMISTS',
            explanation: 'Communities rebuild canals alongside climate agronomists.'
          },
          {
            id: 'cd_listening_m5_lq40',
            number: 40,
            type: 'multiple_choice',
            questionText: 'What overarching agricultural principle closes the seminar?',
            options: [
              'A. Giant concrete river reservoirs always eclipse traditional earth canals',
              'B. Floating marsh farming outperforms dryland cereals globally',
              'C. Subterranean wells dry up permanently past three centuries',
              'D. Enduring harvests work gently alongside local slope, stone, gravity, and rain'
            ],
            correctAnswer: 'D',
            explanation: 'Permanence grows by working harmoniously with slope, stone, gravity, and rain.'
          }
        ]
      }
    ]
  })
];
