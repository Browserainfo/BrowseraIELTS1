/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const PTE_BATCH_04: TestItem[] = [
  // =========================================================================
  // MOCKS 1-5: EASY FULL MOCKS
  // =========================================================================
  {
    id: 'pte_mock_1',
    testNumber: 1,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #1',
    description: 'Easy-tier complete 5-task Pearson mock test covering renewable power, campus study spaces, library usage, honeybee pollination, and remote schooling.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_1_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Solar Panel Adoption on Home Rooftops',
        prompt: 'Homeowners around the country are installing rooftop solar panels in growing numbers each year. Falling equipment prices and government rebates make clean electricity affordable for ordinary families.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content, Pronunciation, Oral Fluency.'
      },
      {
        id: 'pte_mock_item_1_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Campus Library Check-In',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Please bring your student identification card when borrowing books overnight.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Easy Tier (10 words) — Repeat exact word sequence.'
      },
      {
        id: 'pte_mock_item_1_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Public Library Daily Visitors by Age Group',
        prompt: 'Look at the chart below. In 25 seconds, speak into the microphone and describe the main features shown.',
        imageDescription: 'Bar Chart — Daily Visitors at Central Library (Average Weekday): Children (under 12) = 180 visitors; University Students (18–24) = 420 visitors; Working Adults (25–59) = 140 visitors; Seniors (60+) = 260 visitors.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — State the highest group (Students: 420), lowest group (Working Adults: 140), and summary.'
      },
      {
        id: 'pte_mock_item_1_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Honeybees and Orchard Crops',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nHoneybees visit millions of orchard blossoms every spring to collect sweet nectar and yellow pollen. As bees move from flower to flower, they transfer pollen grains that enable apple, almond, and cherry trees to grow healthy fruit. Protecting wildflower strips near farms helps keep local bee colonies strong throughout the harvest season.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Easy Tier — Single complete sentence combining pollination role and wildflower habitat protection.'
      },
      {
        id: 'pte_mock_item_1_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Online Homework Platforms in High Schools',
        prompt: 'You have 20 minutes to write an essay (200-300 words) on:\n"Many secondary schools now require students to submit all homework online rather than on paper. Do the benefits of digital homework outweigh the drawbacks?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Easy Tier — Clear stance, 4 paragraphs, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_2',
    testNumber: 2,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #2',
    description: 'Easy-tier complete 5-task Pearson mock test covering urban cycling lanes, science lab orientation, coffee exports, freshwater wetlands, and physical exercise.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_2_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Expanding Dedicated Bicycle Lanes',
        prompt: 'Cities that build safe, separated bicycle lanes quickly notice fewer traffic jams during morning rush hours. Commuters appreciate having a healthy, low-cost way to reach downtown offices on time.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content, Pronunciation, Oral Fluency.'
      },
      {
        id: 'pte_mock_item_2_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Chemistry Lab Orientation',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Every safety locker near the chemistry lab closes before six.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Easy Tier (10 words) — Repeat exact word sequence.'
      },
      {
        id: 'pte_mock_item_2_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Quarterly Coffee Sales at Campus Cafe',
        prompt: 'Look at the chart below. In 25 seconds, speak into the microphone and describe the main trends shown.',
        imageDescription: 'Line Graph — Monthly Cups Sold at University Cafe (Sep–Dec): September = 2,100 cups; October = 2,850 cups; November = 3,400 cups; December = 2,600 cups (dip due to winter exam break).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Note rise to November peak (3,400) followed by December drop (2,600).'
      },
      {
        id: 'pte_mock_item_2_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Coastal Mangrove Forests',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nMangrove trees grow along warm tropical coastlines where their tangled roots hold sandy soil firmly in place. During severe ocean storms, healthy mangrove belts slow down giant waves and reduce flooding in nearby fishing villages. In addition, young fish and crabs shelter among the shaded roots before swimming into deeper seas.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Easy Tier — Single sentence covering coastal wave protection and marine nursery shelter.'
      },
      {
        id: 'pte_mock_item_2_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Daily Physical Exercise for Office Staff',
        prompt: 'You have 20 minutes to write an essay (200-300 words) on:\n"Some employers give staff an extra paid break each afternoon to walk or stretch outdoors. Is this a positive development for companies and workers?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Easy Tier — Clear stance, health/focus examples, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_3',
    testNumber: 3,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #3',
    description: 'Easy-tier complete 5-task Pearson mock test covering community gardens, registrar deadlines, train ridership, rain harvesting, and language clubs.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_3_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Neighborhood Community Gardens',
        prompt: 'Shared neighborhood gardens turn empty city lots into welcoming green corners where residents plant fresh tomatoes and herbs together. Neighbors who garden side by side soon build stronger friendships.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content, Pronunciation, Oral Fluency.'
      },
      {
        id: 'pte_mock_item_3_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Student Registrar Notice',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Course registration forms must reach the main office by Friday.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Easy Tier (10 words) — Repeat exact word sequence.'
      },
      {
        id: 'pte_mock_item_3_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Weekend Passenger Numbers on Light Rail',
        prompt: 'Look at the chart below. In 25 seconds, speak into the microphone and describe the main figures shown.',
        imageDescription: 'Pie Chart — Weekend Light Rail Ticket Types: Single Return Tickets = 45%; Family Day Passes = 30%; Student Concessions = 15%; Senior Free Passes = 10%.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Contrast largest share (Single Return 45%) with smallest share (Senior 10%).'
      },
      {
        id: 'pte_mock_item_3_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Rooftop Rainwater Tanks',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nInstalling simple rainwater storage tanks beside homes captures clean runoff from roof gutters during wet seasons. Families can later filter this stored rainwater to irrigate backyard lawns and wash outdoor paths during dry summer months, lowering monthly water bills and easing pressure on municipal reservoirs.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Easy Tier — Single sentence linking rainwater storage to summer use, lower bills, and reservoir relief.'
      },
      {
        id: 'pte_mock_item_3_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Learning a Second Language in Primary School',
        prompt: 'You have 20 minutes to write an essay (200-300 words) on:\n"Children should begin learning a foreign language at age six rather than waiting until secondary school. Do you agree or disagree?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Easy Tier — Clear position with classroom/pronunciation examples, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_4',
    testNumber: 4,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #4',
    description: 'Easy-tier complete 5-task Pearson mock test covering digital textbooks, campus shuttle bus, museum visits, desert cactus water, and paper recycling.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_4_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Digital Textbooks in University Courses',
        prompt: 'Many college students now download electronic textbooks directly onto lightweight tablets instead of carrying heavy backpacks across campus. Instant keyword search also helps readers locate key definitions within seconds.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content, Pronunciation, Oral Fluency.'
      },
      {
        id: 'pte_mock_item_4_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Campus Shuttle Bus',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'The green campus shuttle bus stops outside the sports center.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Easy Tier (10 words) — Repeat exact word sequence.'
      },
      {
        id: 'pte_mock_item_4_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Annual City Museum Attendance (2021–2024)',
        prompt: 'Look at the chart below. In 25 seconds, speak into the microphone and describe the overall trend.',
        imageDescription: 'Bar Chart — Annual Visitors to Maritime Museum: 2021 = 42,000; 2022 = 58,000; 2023 = 71,000; 2024 = 84,000 (attendance doubled over four years).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Describe steady year-by-year growth from 42,000 in 2021 to 84,000 in 2024.'
      },
      {
        id: 'pte_mock_item_4_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - How Desert Cacti Survive Drought',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nDesert cacti thrive in scorching dry climates because they store large reserves of water inside thick spongy stems. Instead of wide green leaves that lose moisture quickly in hot winds, cacti grow sharp spines that create shade and keep hungry desert animals from biting into the plant.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Easy Tier — Single sentence explaining water-storing stems and protective moisture-saving spines.'
      },
      {
        id: 'pte_mock_item_4_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Charging for Plastic Shopping Bags',
        prompt: 'You have 20 minutes to write an essay (200-300 words) on:\n"Supermarkets should charge customers a small fee for every single-use plastic bag rather than providing them free of charge. Do you agree or disagree?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Easy Tier — Practical consumer behavior and litter reduction examples, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_5',
    testNumber: 5,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #5',
    description: 'Easy-tier complete 5-task Pearson mock test covering sleep schedules, sports locker pass, household recycling, Arctic owls, and free museums.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_5_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Healthy Sleep Routines for Students',
        prompt: 'Getting eight full hours of quiet sleep every night helps university students concentrate clearly during early morning classes. Turning off bright phone screens thirty minutes before bedtime improves sleep quality noticeably.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content, Pronunciation, Oral Fluency.'
      },
      {
        id: 'pte_mock_item_5_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Sports Center Reception',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Swimming pool lockers require a small refundable coin at entry.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Easy Tier (10 words) — Repeat exact word sequence.'
      },
      {
        id: 'pte_mock_item_5_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Household Waste Materials Recycled (%)',
        prompt: 'Look at the chart below. In 25 seconds, speak into the microphone and describe the comparison shown.',
        imageDescription: 'Horizontal Bar Chart — Share of Materials Recycled in Maplewood Town: Paper & Cardboard = 72%; Glass Bottles = 64%; Aluminum Cans = 58%; Food Scraps Composted = 31%.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Highlight Paper (72%) as highest and Food Scraps (31%) as lowest.'
      },
      {
        id: 'pte_mock_item_5_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Snowy Owls of the Arctic Tundra',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nThick white feathers cover snowy owls from head to toe, keeping them warm against freezing Arctic winds and blending cleanly with winter snowfields. Unlike most woodland owls that hunt strictly after sunset, snowy owls stay active throughout the bright twenty-four-hour polar summer to feed their fast-growing chicks.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Easy Tier — Combine insulating camouflage feathers with daytime hunting during polar summer.'
      },
      {
        id: 'pte_mock_item_5_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Free Public Entry to National Museums',
        prompt: 'You have 20 minutes to write an essay (200-300 words) on:\n"Public museums and art galleries should offer free admission to all citizens every day of the week. Do the advantages of free museum entry outweigh the costs?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Easy Tier — Discuss cultural education access versus maintenance funding, 200-300 words.'
      }
    ]
  },

  // =========================================================================
  // MOCKS 6-10: MODERATE FULL MOCKS
  // =========================================================================
  {
    id: 'pte_mock_6',
    testNumber: 6,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #6',
    description: 'Moderate-tier complete 5-task Pearson mock test covering precision agriculture, ethics committee filings, electricity sources, thermal ocean vents, and packaging bans.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_6_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Precision Sensors in Modern Agriculture',
        prompt: 'Soil moisture sensors linked to automated drip irrigation networks enable commercial farmers to deliver exact volumes of water directly to crop roots. By monitoring real-time evaporation rates rather than spraying fields on fixed schedules, farms conserve scarce groundwater aquifers while reducing nitrate runoff into neighboring rivers.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Steady phrasing across cause-and-effect clauses.'
      },
      {
        id: 'pte_mock_item_6_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Research Ethics Review',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Undergraduate field researchers must submit ethics approval paperwork prior to interviewing local residents.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (13 words) — Retain exact tense and plural markers.'
      },
      {
        id: 'pte_mock_item_6_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - National Grid Electricity Mix (2010 vs 2024)',
        prompt: 'Look at the dual charts below. In 25 seconds, speak into the microphone and compare the electricity shifts.',
        imageDescription: 'Stacked Comparison — Electricity Generation Shares (2010 vs 2024): Coal dropped sharply from 44% to 12%; Natural Gas held steady near 32% vs 30%; Nuclear dipped from 16% to 13%; Wind & Solar climbed dramatically from 8% to 45%.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Contrast coal decline (44% to 12%) against wind/solar expansion (8% to 45%).'
      },
      {
        id: 'pte_mock_item_6_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Urban Street Trees and Mental Wellbeing',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nLongitudinal public health surveys across twelve European cities reveal that residents living on tree-lined streets report measurably lower stress hormones and fewer prescriptions for anxiety medication than neighbors on bare asphalt avenues. Beyond filtering airborne particulate exhaust and shading pedestrians, roadside greenery encourages spontaneous walking and informal social encounters among neighbors, demonstrating that urban forestry functions simultaneously as climate infrastructure and preventative mental healthcare.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Link tree-lined streets to lower stress, cleaner air, and social/climate co-benefits in ONE sentence.'
      },
      {
        id: 'pte_mock_item_6_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Four-Day Workweeks in Knowledge Industries',
        prompt: 'You have 20 minutes to plan, write, and revise an essay (200-300 words):\n"Several large technology and finance firms have trialed a four-day workweek with no reduction in salary. While employees report higher morale, critics question whether client-facing businesses can maintain service levels. Discuss both perspectives and give your own reasoned conclusion."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Balanced productivity vs client-coverage analysis, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_7',
    testNumber: 7,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #7',
    description: 'Moderate-tier complete 5-task Pearson mock test covering archaeological lidar, dissertation drafts, coworking growth, wetland filtration, and youth media literacy.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_7_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Airborne Lidar Mapping of Ancient Settlements',
        prompt: 'Airborne laser scanning, known as lidar, allows archaeologists to strip away dense rainforest canopies digitally without felling a single tree. Within hours, aircraft surveys reveal buried stone causeways, terraced fields, and sunken plazas that had remained invisible beneath centuries of jungle growth.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Clear consonant articulation on "archaeologists", "canopies", "terraced".'
      },
      {
        id: 'pte_mock_item_7_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Dissertation Revision Workshop',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Preliminary bibliography drafts should follow uniform citation guidelines outlined in the faculty handbook.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (13 words) — Smooth multi-syllable fluency.'
      },
      {
        id: 'pte_mock_item_7_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Remote vs Hybrid vs On-Site Office Preferences by Age',
        prompt: 'Look at the grouped bar chart below. In 25 seconds, describe the differences across age brackets.',
        imageDescription: 'Grouped Bar Chart — Preferred Work Mode (%): Ages 22–34 = 48% Hybrid, 34% Full Remote, 18% On-Site; Ages 35–50 = 56% Hybrid, 28% Full Remote, 16% On-Site; Ages 51–65 = 38% Hybrid, 17% Full Remote, 45% On-Site.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Note Hybrid leads among under-50 workers while On-Site leads (45%) among ages 51–65.'
      },
      {
        id: 'pte_mock_item_7_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Constructed Reed-Bed Water Treatment',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nRural municipalities facing costly concrete sewage upgrades increasingly construct terraced reed-bed wetlands to purify domestic wastewater naturally. As effluent trickles through gravel basins planted with cattails and rushes, root-zone microbes break down organic pollutants and absorb excess phosphorus before treated water enters streams. Although constructed wetlands demand wider land footprints than mechanical treatment tanks, they consume almost no grid electricity and provide sheltered habitat for amphibians and wading birds.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Capture microbial purification, low power cost, land trade-off, and wildlife value.'
      },
      {
        id: 'pte_mock_item_7_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Mandatory Digital Fact-Checking Classes in High Schools',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"As unverified health and political claims spread rapidly online, secondary schools should replace a portion of traditional literature classes with compulsory digital media literacy and source-verification training. To what extent do you agree or disagree?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Weigh civic/information hygiene against humanistic literature breadth, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_8',
    testNumber: 8,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #8',
    description: 'Moderate-tier complete 5-task Pearson mock test covering tidal turbines, archive reservations, freight mode carbon costs, bilingual brains, and tourist congestion taxes.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_8_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Predictability of Underwater Tidal Turbines',
        prompt: 'Unlike wind gusts and afternoon cloud cover, ocean tides follow exact gravitational cycles driven by the Moon and Sun. Engineers can therefore forecast electricity output from submerged coastal turbines decades in advance, allowing utility grid operators to schedule baseload power with remarkable reliability.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Accurate stress on compound terms ("gravitational", "submerged", "reliability").'
      },
      {
        id: 'pte_mock_item_8_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Rare Manuscript Desk',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Rare historical manuscripts require advance reservation before entering the climate-controlled reading hall.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (12 words) — Preserve exact prepositional phrasing.'
      },
      {
        id: 'pte_mock_item_8_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Carbon Intensity by Freight Transport Mode',
        prompt: 'Look at the chart below. In 25 seconds, describe the emission differences across freight vehicles.',
        imageDescription: 'Bar Chart — Grams of CO2 per Tonne-Kilometre of Cargo: Maritime Container Ship = 15g; Electrified Freight Rail = 28g; Heavy Diesel Highway Truck = 105g; Regional Air Cargo Plane = 620g.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Contrast Air Cargo (620g, >40x higher) against sea shipping (15g) and electric rail (28g).'
      },
      {
        id: 'pte_mock_item_8_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Executive Control in Bilingual Speakers',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nBehavioral studies indicate that individuals who regularly speak two languages continuously activate both vocabularies simultaneously inside the brain, forcing the prefrontal cortex to inhibit the non-target language in milliseconds. While early twentieth-century educators worried bilingualism confused young children, contemporary neuroimaging links this lifelong mental juggling to stronger task-switching focus and delayed cognitive decline in older adulthood.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Contrast historical misconceptions with modern evidence on prefrontal inhibition and cognitive reserve.'
      },
      {
        id: 'pte_mock_item_8_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Daily Entry Fees for Overcrowded Heritage Cities',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"Several historic European cities now charge day-trippers an entry fee during peak holiday months to protect local housing and fragile monuments. Evaluate whether visitor fees solve overtourism or merely restrict heritage access to wealthy travelers."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Address preservation revenue vs socio-economic exclusivity, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_9',
    testNumber: 9,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #9',
    description: 'Moderate-tier complete 5-task Pearson mock test covering timber skyscrapers, engineering lab audits, broadband gaps, urban wildlife corridors, and gig economy protections.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_9_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Cross-Laminated Timber in Mid-Rise Architecture',
        prompt: 'Structural engineers increasingly replace carbon-intensive steel and concrete frames in mid-rise apartment buildings with cross-laminated timber panels. By bonding kiln-dried wooden layers perpendicular to one another, manufacturers create lightweight prefabricated beams that lock stored forest carbon inside city neighborhoods for generations.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Clear pronunciation of "perpendicular", "prefabricated", "cross-laminated".'
      },
      {
        id: 'pte_mock_item_9_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Engineering Wind Tunnel',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Acoustic sensors inside the wind tunnel failed during yesterday afternoon’s calibration sequence.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (12 words) — Accurate stress on "calibration sequence".'
      },
      {
        id: 'pte_mock_item_9_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - High-Speed Fiber Internet Access: Urban vs Rural (2018–2024)',
        prompt: 'Look at the comparative line graph below. In 25 seconds, describe how the broadband gap narrowed.',
        imageDescription: 'Dual Line Graph — Household Fiber Coverage (%): Urban Areas rose from 76% (2018) to 95% (2024); Rural Areas climbed faster from 24% (2018) to 68% (2024), narrowing the urban-rural gap from 52 percentage points to 27 points.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Compare starting/ending percentages and emphasize the narrowing gap (52 pts down to 27 pts).'
      },
      {
        id: 'pte_mock_item_9_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Vegetated Highway Overpasses for Wildlife',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nMulti-lane expressways bisect forests and meadows into isolated habitat fragments, preventing deer, amphibians, and wide-ranging carnivores from locating seasonal food or mates. Constructing wide soil-covered wildlife bridges planted with native shrubs above busy highways restores safe ecological corridors, cutting costly animal-vehicle highway collisions by up to eighty percent while preserving genetic diversity across fragmented populations.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Summarize highway fragmentation problem, vegetated bridge solution, and dual benefits (safety + genetics).'
      },
      {
        id: 'pte_mock_item_9_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Regulating App-Based Gig Delivery Platforms',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"App-based food and parcel couriers offer flexible hours and immediate income opportunities, yet rarely receive paid sick leave or minimum-wage guarantees. Should governments reclassify gig workers as full employees or create a flexible intermediate legal category?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Compare flexibility preservation against worker welfare protections, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_10',
    testNumber: 10,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #10',
    description: 'Moderate-tier complete 5-task Pearson mock test covering lithium battery recycling, geological field journals, hospital wait times, permafrost microbes, and night flight bans.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_10_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Closed-Loop Recycling of Lithium-Ion Batteries',
        prompt: 'As electric vehicle fleets expand worldwide, recovering cobalt, nickel, and lithium from retired battery packs becomes economically vital. Hydrometallurgical recycling plants dissolve crushed black electrode powders in mild organic acids, yielding battery-grade minerals with substantially lower energy demand than open-pit mining.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Smooth delivery across "hydrometallurgical" and technical compounds.'
      },
      {
        id: 'pte_mock_item_10_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Geological Field Excursion',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Geological field notebooks must record exact compass bearings beside every sediment sketch.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (12 words) — Preserve exact nouns and modifiers.'
      },
      {
        id: 'pte_mock_item_10_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Emergency Clinic Triage Outcomes & Wait Times',
        prompt: 'Look at the process chart below. In 25 seconds, describe the patient flow and waiting-time stages.',
        imageDescription: 'Clinical Triage Flowchart — 1,000 Monthly Arrivals: Automated Check-In (Avg 4 mins) splits into Urgent Care (22%, seen within 10 mins), Standard Observation (54%, avg 38 min wait before physician consult), and Fast-Track Pharmacy Advice (24%, avg 16 mins).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Report branching shares (22%, 54%, 24%) and contrast urgent (10 min) vs standard (38 min) wait times.'
      },
      {
        id: 'pte_mock_item_10_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Thawing Arctic Permafrost Carbon Feedbacks',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nFrozen northern tundra soils lock away roughly twice as much ancient organic carbon as currently circulates throughout Earth’s entire atmosphere. When rising polar summer temperatures thaw deep permafrost layers, dormant soil bacteria awaken and digest long-preserved plant matter, releasing carbon dioxide and potent methane gas that amplify planetary warming beyond predictions based solely on industrial fossil fuel combustion.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Capture huge carbon reservoir, bacterial thaw decomposition, and climate feedback loop in ONE sentence.'
      },
      {
        id: 'pte_mock_item_10_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Restricting Short-Haul Domestic Flights Where Rail Exists',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"Several nations have banned commercial flights between cities connected by fast trains taking under three hours. Weigh the environmental benefits of restricting short-haul aviation against regional business connectivity and passenger choice."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Balanced climate vs connectivity policy analysis, 200-300 words.'
      }
    ]
  }
];
