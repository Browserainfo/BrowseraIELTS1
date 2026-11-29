/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WritingTask } from '../../../types';

type Task1Seed = {
  id: string;
  title: string;
  chartType: 'bar_chart' | 'line_graph' | 'pie_chart' | 'table' | 'process_diagram' | 'map';
  chartDataSummary: string;
  prompt: string;
  modelAnswer: string;
};

function makeAcadTask1(seed: Task1Seed): WritingTask {
  return {
    id: `${seed.id}_t1`,
    taskNumber: 1,
    title: seed.title,
    courseType: 'ielts_academic',
    chartType: seed.chartType,
    chartDataSummary: seed.chartDataSummary,
    prompt: seed.prompt,
    minWords: 150,
    suggestedMinutes: 20,
    modelAnswer: seed.modelAnswer,
  };
}

export const ACADEMIC_COMPANION_TASK1_MAP: Record<string, WritingTask> = {
  // === PRACTICE TESTS (missing Task 1 -> 15 items) ===
  // EASY (1-5): p2, p4
  cd_writing_p2: makeAcadTask1({
    id: 'cd_writing_p2',
    title: 'Academic Task 1: Daily Commute Modes in Four Cities (2015 vs 2024)',
    chartType: 'bar_chart',
    chartDataSummary: 'Primary Commute Share (%): Metro Rail (2015: 24% -> 2024: 34%), Public Bus (2015: 21% -> 2024: 22%), Private Car (2015: 45% -> 2024: 29%), Cycling & Walking (2015: 10% -> 2024: 15%).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart below compares how daily commuters traveled to work across a metropolitan area in 2015 and 2024:

• Private Car: 45% (2015) → 29% (2024)
• Metro Rail: 24% (2015) → 34% (2024)
• Public Bus: 21% (2015) → 22% (2024)
• Cycling & Walking: 10% (2015) → 15% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart illustrates changes in the proportion of commuters using four modes of transport in a metropolitan area between 2015 and 2024.

Overall, private car usage fell substantially over the nine-year period, whereas metro rail and active travel gained popularity. By 2024, metro rail had overtaken private automobiles as the single most common way to commute.

In 2015, nearly half of all travelers drove private cars to work at 45%, more than double the figure for public buses at 21%. Metro rail accounted for roughly a quarter of journeys (24%), while cycling and walking made up the smallest share at just 10%.

By 2024, however, driving had dropped steeply by sixteen percentage points to 29%. Over the same span, metro rail ridership rose by ten points to reach 34%, overtaking cars cleanly. Cycling and walking also grew by half to 15%, while public bus usage remained almost unchanged, edging up slightly from 21% to 22%.`
  }),

  cd_writing_p4: makeAcadTask1({
    id: 'cd_writing_p4',
    title: 'Academic Task 1: Monthly Telehealth Consultations at City Clinics (2020–2024)',
    chartType: 'line_graph',
    chartDataSummary: 'Hospital Appointments (Thousands/Year): In-Person Visits (2020: 420k, 2021: 310k, 2022: 360k, 2023: 390k, 2024: 405k); Video Telehealth Visits (2020: 45k, 2021: 215k, 2022: 195k, 2023: 225k, 2024: 260k).',
    prompt: `You should spend about 20 minutes on this task.

The line graph below shows annual patient appointments (in thousands) conducted in person and via video telehealth across public city clinics from 2020 to 2024:

• In-Person Visits: 420k (2020) → 310k (2021) → 360k (2022) → 390k (2023) → 405k (2024)
• Video Telehealth Visits: 45k (2020) → 215k (2021) → 195k (2022) → 225k (2023) → 260k (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The line graph tracks the annual number of in-person and video telehealth appointments recorded at public city clinics between 2020 and 2024.

Overall, face-to-face consultations remained the most common format in every year, despite dipping sharply in 2021. Meanwhile, video consultations expanded more than fivefold across the five-year period to become an established part of routine healthcare.

In 2020, clinics hosted 420,000 in-person visits compared with only 45,000 online consultations. In 2021, however, physical appointments fell steeply to a low of 310,000, while video visits surged almost fivefold to 215,000.

From 2022 onward, both channels grew together. In-person consultations recovered steadily to 360,000 in 2022 and 390,000 in 2023 before reaching 405,000 in 2024, nearly matching their initial 2020 level. After a modest dip to 195,000 in 2022, telehealth visits climbed again to 225,000 in 2023 and finished at a peak of 260,000 in 2024, noticeably narrowing the earlier gap between clinic attendance formats.`
  }),

  // MODERATE (6-15): p6, cd_practice_7, p9, p11, p13, p15
  cd_writing_p6: makeAcadTask1({
    id: 'cd_writing_p6',
    title: 'Academic Task 1: Municipal Household Waste Recovery by Material (2012–2024)',
    chartType: 'table',
    chartDataSummary: 'Recycling & Recovery Rate (%): Paper & Cardboard (2012: 58%, 2018: 66%, 2024: 74%), Glass Bottles (2012: 49%, 2018: 57%, 2024: 68%), Aluminum Cans (2012: 61%, 2018: 72%, 2024: 81%), Flexible Plastic Film (2012: 9%, 2018: 14%, 2024: 23%), Organic Compostables (2012: 24%, 2018: 38%, 2024: 52%).',
    prompt: `You should spend about 20 minutes on this task.

The table below gives the percentage of five municipal waste streams successfully recycled or composted in a regional city across 2012, 2018, and 2024:

• Paper & Cardboard: 58% (2012) | 66% (2018) | 74% (2024)
• Glass Bottles: 49% (2012) | 57% (2018) | 68% (2024)
• Aluminum Cans: 61% (2012) | 72% (2018) | 81% (2024)
• Flexible Plastic Film: 9% (2012) | 14% (2018) | 23% (2024)
• Organic Kitchen/Garden Waste: 24% (2012) | 38% (2018) | 52% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table compares municipal recovery rates across five distinct household waste categories in 2012, 2018, and 2024.

Overall, recycling and composting rates rose consistently across every waste stream over the twelve-year timeframe. Aluminum cans maintained the highest recovery rate throughout, whereas flexible plastic film lagged far behind all other materials despite more than doubling its share.

In 2012, rigid packaging materials already achieved strong recovery, led by aluminum cans at 61%, paper and cardboard at 58%, and glass bottles at 49%. By contrast, organic kitchen waste stood at only 24%, while flexible plastic film recorded single-digit recovery at 9%.

Between 2012 and 2024, recovery performance improved markedly across the board. Aluminum climbed twenty percentage points to 81%, while paper and glass rose to 74% and 68% respectively. Notably, organic composting experienced the largest absolute percentage-point jump, more than doubling from 24% to 52%. Even though flexible plastics expanded proportionally from 9% to 23%, over three-quarters of plastic film still went unrecovered in 2024.`
  }),

  cd_practice_7: makeAcadTask1({
    id: 'cd_practice_7',
    title: 'Academic Task 1: Hybrid vs On-Site Work Arrangements by Sector (2024)',
    chartType: 'bar_chart',
    chartDataSummary: 'Work Location Breakdown (%): Software & IT (Remote 48%, Hybrid 39%, On-Site 13%); Finance & Accounting (Remote 22%, Hybrid 54%, On-Site 24%); Higher Education Staff (Remote 15%, Hybrid 41%, On-Site 44%); Retail & Hospitality (Remote 3%, Hybrid 11%, On-Site 86%).',
    prompt: `You should spend about 20 minutes on this task.

The stacked bar data below compares employee working arrangements across four employment sectors in 2024:

• Software & IT: 48% Fully Remote | 39% Hybrid | 13% Fully On-Site
• Finance & Accounting: 22% Fully Remote | 54% Hybrid | 24% Fully On-Site
• University Administration: 15% Fully Remote | 41% Hybrid | 44% Fully On-Site
• Retail & Hospitality: 3% Fully Remote | 11% Hybrid | 86% Fully On-Site

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart compares the distribution of fully remote, hybrid, and fully on-site working arrangements across four distinct industry sectors in 2024.

Overall, flexible work patterns dominated digital and office-based professions, whereas customer-facing retail and hospitality remained overwhelmingly tied to physical workplaces. Hybrid schedules represented the single most common arrangement in finance, while fully remote roles led in software.

In Software & IT, nearly half of all staff worked exclusively from home (48%), and another 39% followed hybrid rosters, leaving just 13% attending offices full time. Finance & Accounting displayed a similarly flexible profile, though employers preferred balanced attendance: over half of finance staff (54%) split their week via hybrid schedules, with the remainder divided almost evenly between remote (22%) and on-site work (24%).

Conversely, physical presence remained far higher in education and service trades. University administrators were split roughly evenly between hybrid (41%) and on-site roles (44%), while 86% of retail and hospitality workers operated exclusively on site, with merely 3% working fully remotely.`
  }),

  cd_writing_p9: makeAcadTask1({
    id: 'cd_writing_p9',
    title: 'Academic Task 1: Language Immersion School Enrolments by Age Group (2016–2024)',
    chartType: 'line_graph',
    chartDataSummary: 'Regional Bilingual Academy Enrolments: Primary Ages 6-11 (2016: 1,200; 2018: 1,450; 2020: 1,680; 2022: 1,920; 2024: 2,350); Secondary Ages 12-17 (2016: 900; 2018: 980; 2020: 1,040; 2022: 1,190; 2024: 1,420); Adult Evening Learners (2016: 650; 2018: 610; 2020: 490; 2022: 720; 2024: 880).',
    prompt: `You should spend about 20 minutes on this task.

The line graph below tracks student enrolments across three age groups at regional bilingual immersion academies between 2016 and 2024:

• Primary Pupils (Ages 6–11): 1,200 (2016) → 1,450 (2018) → 1,680 (2020) → 1,920 (2022) → 2,350 (2024)
• Secondary Students (Ages 12–17): 900 (2016) → 980 (2018) → 1,040 (2020) → 1,190 (2022) → 1,420 (2024)
• Adult Evening Learners (18+): 650 (2016) → 610 (2018) → 490 (2020) → 720 (2022) → 880 (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The line graph depicts changes in student enrolments across three learner age cohorts at regional bilingual immersion academies from 2016 to 2024.

Overall, enrolments across all three brackets ended the eight-year period notably higher than in 2016. Primary-school pupils consistently formed the largest group and achieved the sharpest uninterrupted expansion, whereas adult learner numbers fluctuated before recovering strongly after 2020.

In 2016, primary pupils led with 1,200 enrollees, followed by secondary students at 900 and adult learners at 650. Both school-aged groups grew steadily thereafter. Primary numbers climbed smoothly across every two-year checkpoint, nearly doubling to 2,350 by 2024, while secondary attendance advanced more gradually to 1,420.

By contrast, adult evening enrolments dipped moderately from 650 in 2016 to 610 in 2018 before falling to a trough of 490 in 2020. Following that decline, adult participation rebounded briskly to 720 in 2022 and reached 880 learners in 2024, although this remained noticeably smaller than either school-aged cohort.`
  }),

  cd_writing_p11: makeAcadTask1({
    id: 'cd_writing_p11',
    title: 'Academic Task 1: National Research Budget Allocation Across Six Disciplines (2014 vs 2024)',
    chartType: 'pie_chart',
    chartDataSummary: 'Public R&D Grant Distribution (2014 vs 2024): Medical & Life Sciences (31% -> 34%), Clean Energy & Climate (11% -> 24%), Aerospace & Space Tech (18% -> 14%), Computing & AI (12% -> 18%), Agricultural Sciences (16% -> 6%), Social Sciences & Humanities (12% -> 4%).',
    prompt: `You should spend about 20 minutes on this task.

The two pie charts compare how a national science council allocated public research grants across six disciplines in 2014 and 2024:

• Medical & Life Sciences: 31% (2014) → 34% (2024)
• Clean Energy & Climate: 11% (2014) → 24% (2024)
• Computing & AI: 12% (2014) → 18% (2024)
• Aerospace & Space Tech: 18% (2014) → 14% (2024)
• Agricultural Sciences: 16% (2014) → 6% (2024)
• Social Sciences & Humanities: 12% (2014) → 4% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The two pie charts compare the distribution of national public research funding across six academic disciplines in 2014 and 2024.

Overall, medical research remained the largest recipient in both years, while clean energy and computing attracted dramatically larger funding shares by 2024. Conversely, agricultural sciences and humanities experienced steep relative reductions.

In 2014, medical and life sciences absorbed nearly one-third of all grants (31%), followed by aerospace at 18% and agriculture at 16%. Clean energy and computing received smaller allocations at 11% and 12% respectively, matching social sciences at 12%.

Ten years later, funding priorities had shifted decisively toward decarbonization and digital technology. Clean energy's share more than doubled from 11% to 24% to become the second-largest category, while computing and AI rose by half to 18% and medical sciences edged up to 34%. By contrast, aerospace slipped to 14%, agricultural grants contracted sharply to 6%, and humanities fell to a third of their 2014 level at just 4%.`
  }),

  cd_writing_p13: makeAcadTask1({
    id: 'cd_writing_p13',
    title: 'Academic Task 1: Elderly Living Arrangements in Four OECD Countries (2024)',
    chartType: 'table',
    chartDataSummary: 'Share of Adults Aged 75+ (%): Living Independently/Couple (Sweden 79%, Germany 72%, Japan 58%, Italy 51%), Multi-Generational Family Home (Sweden 4%, Germany 11%, Japan 27%, Italy 36%), Assisted Residential Care (Sweden 17%, Germany 17%, Japan 15%, Italy 13%).',
    prompt: `You should spend about 20 minutes on this task.

The table below summarizes living arrangements among citizens aged 75 and over in four countries in 2024:

• Sweden: 79% Independent Household | 4% Multi-Generational Family Home | 17% Residential Care
• Germany: 72% Independent Household | 11% Multi-Generational Family Home | 17% Residential Care
• Japan: 58% Independent Household | 27% Multi-Generational Family Home | 15% Residential Care
• Italy: 51% Independent Household | 36% Multi-Generational Family Home | 13% Residential Care

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table compares the residential arrangements of adults aged 75 and above across Sweden, Germany, Japan, and Italy in 2024.

Overall, independent living was the majority arrangement in all four nations, though Northern European countries relied far more heavily on autonomous households than Japan and Italy, where multi-generational family co-residence remained substantial. Residential care shares stayed relatively uniform across all four countries.

Sweden recorded the highest rate of independent living at 79%, closely followed by Germany at 72%. In both nations, multi-generational family living was rare, accounting for only 4% of older adults in Sweden and 11% in Germany.

By contrast, family co-residence played a far larger social role in Italy and Japan. Over a third of Italian seniors (36%) and more than a quarter of Japanese seniors (27%) shared homes with extended relatives, lowering independent living shares to 51% and 58% respectively. Across every nation, assisted residential care housed a remarkably consistent minority, ranging narrowly between 13% in Italy and 17% in both Sweden and Germany.`
  }),

  cd_writing_p15: makeAcadTask1({
    id: 'cd_writing_p15',
    title: 'Academic Task 1: Secondary School Arts Studio Conversion Map (2005 vs Present)',
    chartType: 'map',
    chartDataSummary: 'Eastwood School Cultural Wing (2005 vs Present): Old Timber Shed & Car Park replaced by Acoustic Music Recital Hall & Sculpture Courtyard; Single Drama Classroom expanded into Black-Box Theatre; Darkroom Photography Lab converted to Digital Media & Animation Suite; Library Annex preserved.',
    prompt: `You should spend about 20 minutes on this task.

The two floor plans describe changes made to Eastwood Secondary School's Creative Arts Wing between 2005 and the present day:

2005 Layout:
• North Side: Gravel staff car park adjacent to a small timber storage shed and outdoor dustbin yard.
• Central Wing: One standard drama classroom, a chemical darkroom photography lab, and a quiet library annex along the western corridor.
• South Courtyard: Open concrete courtyard with two benches.

Present-Day Layout:
• North Side: Car park and timber shed cleared and replaced by a soundproof Acoustic Music Recital Hall and three individual rehearsal pods.
• Central Wing: Drama room expanded northward into a tiered Black-Box Theatre; chemical darkroom converted into a Digital Media & Animation Lab; library annex retained and linked via a glass atrium.
• South Courtyard: Concrete courtyard landscaped into a Sculpture & Ceramics Courtyard with covered kiln shelter.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The two floor plans compare the layout of Eastwood Secondary School's Creative Arts Wing in 2005 and today.

Overall, the wing has been substantially expanded and modernized for specialized arts instruction, replacing external parking and storage space with purpose-built performance venues, digital studio facilities, and a landscaped sculpture area, while retaining the western library annex.

The northern edge underwent the most complete transformation: the gravel staff car park, timber shed, and bin yard were demolished to construct an Acoustic Music Recital Hall accompanied by three soundproof practice pods. Centrally, the original single drama classroom was enlarged northward into a tiered Black-Box Theatre, while the former chemical photography darkroom was refurbished into a Digital Media and Animation Lab.

Along the western corridor, the library annex remained intact and gained a glass atrium link. Finally, the plain concrete yard on the southern side was redeveloped into an outdoor Sculpture and Ceramics Courtyard featuring a covered kiln shelter.`
  }),

  // VERY DIFFICULT (16-30 practice): p17, p19, p21, p23, p25, p27, p29
  cd_writing_p17: makeAcadTask1({
    id: 'cd_writing_p17',
    title: 'Academic Task 1: Heritage City Tourist Arrivals vs Resident Housing Affordability (2012–2024)',
    chartType: 'line_graph',
    chartDataSummary: 'Dual Indicators: Annual Overnight Visitors (Millions: 2012=3.2M, 2016=4.6M, 2019=6.1M, 2020=1.4M, 2024=6.8M); Short-Term Holiday Rental Listings (Thousands: 2012=1.8k, 2016=5.9k, 2019=11.4k, 2020=9.8k, 2024=14.6k); Median Long-Term Rent Index (2012=100, 2016=124, 2019=149, 2020=144, 2024=182).',
    prompt: `You should spend about 20 minutes on this task.

The multi-series chart data tracks three housing and tourism metrics in a historic European city between 2012 and 2024:

• Annual Overnight Visitors (Millions): 3.2M (2012) → 4.6M (2016) → 6.1M (2019) → 1.4M (2020) → 6.8M (2024)
• Short-Term Holiday Rental Units (Thousands): 1.8k (2012) → 5.9k (2016) → 11.4k (2019) → 9.8k (2020) → 14.6k (2024)
• Median Long-Term Residential Rent Index (2012 = 100): 100 (2012) → 124 (2016) → 149 (2019) → 144 (2020) → 182 (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The multi-series data illustrates longitudinal trajectories across overnight tourist arrivals, short-term holiday rental conversions, and residential rent inflation in a historic European city between 2012 and 2024.

Overall, sustained growth in visitor volume coincided with an eightfold expansion in short-term holiday listings and an 82% surge in long-term residential rents. Notably, while tourist arrivals collapsed briefly during 2020, both short-term rental inventory and underlying housing costs proved strikingly sticky before surging to record highs by 2024.

Between 2012 and 2019, overnight arrivals nearly doubled from 3.2 million to 6.1 million. Over the identical interval, holiday rental listings expanded over sixfold from 1,800 to 11,400 units, accompanied by a 49-point climb in the long-term rental index.

During 2020, visitor volume plunged by over three-quarters to 1.4 million; however, short-term rental units contracted modestly to 9,800 and residential rents dipped merely five index points to 144. By 2024, tourism rebounded above pre-pandemic levels to 6.8 million arrivals, propelling short-term listings to 14,600 and pushing local rents to an index peak of 182.`
  }),

  cd_writing_p19: makeAcadTask1({
    id: 'cd_writing_p19',
    title: 'Academic Task 1: Manufacturing Automation Density vs Wage Share Across Five Economies',
    chartType: 'table',
    chartDataSummary: 'Industrial Automation & Labor Indicators (2015 vs 2024): South Korea (Robots/10k workers: 531 -> 1,012; Mfg Employment Share: 17.4% -> 15.8%; Real Output Index: 100 -> 134); Germany (301 -> 429; 19.2% -> 17.9%; 100 -> 118); USA (176 -> 295; 10.4% -> 9.6%; 100 -> 121); UK (71 -> 112; 8.5% -> 7.4%; 100 -> 106).',
    prompt: `You should spend about 20 minutes on this task.

The table compares industrial robot density (robots per 10,000 manufacturing employees), manufacturing's share of total employment, and real manufacturing output (2015 = 100) across four economies in 2015 and 2024:

• South Korea: Robots 531 → 1,012 | Employment Share 17.4% → 15.8% | Output Index 100 → 134
• Germany: Robots 301 → 429 | Employment Share 19.2% → 17.9% | Output Index 100 → 118
• United States: Robots 176 → 295 | Employment Share 10.4% → 9.6% | Output Index 100 → 121
• United Kingdom: Robots 71 → 112 | Employment Share 8.5% → 7.4% | Output Index 100 → 106

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table juxtaposes industrial robot density, manufacturing's share of aggregate employment, and indexed real manufacturing output across four advanced economies in 2015 and 2024.

Overall, every country expanded robotic automation and real industrial output simultaneously while experiencing gradual declines in manufacturing's workforce share. Countries deploying higher robot density consistently retained substantially larger manufacturing employment shares and achieved stronger output expansion, led decisively by South Korea.

South Korea doubled its automation intensity from 531 to 1,012 robots per 10,000 workers, pairing the steepest automation growth with the largest output expansion (+34 index points) while retaining 15.8% of total employment in manufacturing. Germany started with the largest manufacturing workforce share (19.2%) and ended at 17.9%, raising robot density from 301 to 429 alongside an 18-point output gain.

By contrast, the United States and the United Kingdom displayed lower baseline industrialization. US robot adoption increased by roughly two-thirds (176 to 295) to lift output to 121 despite employment easing to 9.6%, whereas the UK recorded the lowest density (112) and modest 6% net output expansion.`
  }),

  cd_writing_p21: makeAcadTask1({
    id: 'cd_writing_p21',
    title: 'Academic Task 1: Circular Textile Fiber Recycling Lifecycle Process',
    chartType: 'process_diagram',
    chartDataSummary: 'Closed-Loop Cotton/Polyester Textile Recycling Process: (1) Post-consumer garment sorting by infrared spectroscopy -> (2) Mechanical shredding & hardware/zipper removal -> (3) Enzymatic chemical separation of cotton cellulose from polyester -> (4) Pulp spinning / PET depolymerization pellets -> (5) Blended yarn weaving -> (6) Retail garment fabrication.',
    prompt: `You should spend about 20 minutes on this task.

The process diagram illustrates a six-stage industrial chemical-mechanical closed-loop system for recycling blended post-consumer clothing:

Stage 1: Collected garments pass beneath near-infrared optical scanners that sort pure cotton, polyester, and poly-cotton blends.
Stage 2: Automated cutters strip zippers, buttons, and metallic rivets before mechanical shredders tear fabric into loose fiber flock.
Stage 3: Blended flock enters a mild alkaline enzymatic reactor that dissolves cotton into liquid cellulose pulp while leaving solid polyester chips intact.
Stage 4: Recovered cellulose pulp is spun into regenerated viscose filament, while filtered polyester chips undergo glycolysis and re-polymerization into virgin-grade resin pellets.
Stage 5: Both regenerated filaments are twisted into high-tensile yarn on industrial ring frames.
Stage 6: Circular mills weave new durable textiles returned to retail supply chains.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The diagram outlines a six-stage hybrid mechanical and chemical closed-loop process engineered to transform discarded poly-cotton garments back into retail-grade woven textiles.

Overall, the system resolves the challenge of blended fabrics by pairing automated optical sorting and hardware removal with selective enzymatic separation, allowing natural cellulose and synthetic polyester streams to be regenerated independently before reconverging at the spinning mill.

In the initial preparation phase, discarded clothing passes beneath near-infrared optical sensors to segregate pure fibers from mixed blends. Hardware components including buttons, zippers, and metallic rivets are then excised prior to mechanical shredding into raw fiber flock.

During the core separation stage, mixed flock enters a mild alkaline enzymatic bath that selectively liquefies cotton cellulose into soluble pulp while preserving polyester flakes in solid form. Once filtered apart, the two streams follow parallel regeneration pathways: cellulose liquid is extruded into regenerated viscose filaments, whereas polyester chips undergo glycolysis and re-polymerization into pure resin pellets. Finally, both recovered fibers are twisted together on ring-spinning frames and woven into finished retail fabrics, closing the textile material loop.`
  }),

  cd_writing_p23: makeAcadTask1({
    id: 'cd_writing_p23',
    title: 'Academic Task 1: Graduate Earnings Premium vs Debt Burden by Funding Model (Four Nations)',
    chartType: 'bar_chart',
    chartDataSummary: 'Higher Education Economics (2024): Country A (Zero Tuition / Higher Tax: Avg Debt $2k, Enrolment 54%, Age-30 Net Premium +$11k); Country B (Income-Contingent Loans: Avg Debt $34k, Enrolment 51%, Net Premium +$13k); Country C (Private/Commercial Loans: Avg Debt $46k, Enrolment 43%, Net Premium +$14k); Country D (Dual Apprenticeship Model: Avg Debt $1k, Enrolment 36% + 28% Vocational, Net Premium +$12k).',
    prompt: `You should spend about 20 minutes on this task.

The chart data compares tertiary funding models across four countries in 2024 on three metrics—youth university enrolment (%), average graduate debt ($ USD thousands), and annual after-tax earnings premium at age 30 ($ USD thousands):

• Country A (Tax-Funded Free Tuition): Enrolment 54% | Avg Graduate Debt $2k | Age-30 Net Premium +$11k
• Country B (Income-Contingent Public Loans): Enrolment 51% | Avg Graduate Debt $34k | Age-30 Net Premium +$13k
• Country C (Market-Priced Tuition + Private Loans): Enrolment 43% | Avg Graduate Debt $46k | Age-30 Net Premium +$14k
• Country D (Free Tuition + Dual Vocational Track): Enrolment 36% Univ (+28% Vocational) | Avg Debt $1k | Age-30 Net Premium +$12k

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The multi-metric chart contrasts four national university funding models across youth participation rates, graduate debt burdens, and net after-tax earnings premiums at age 30 in 2024.

Overall, tuition-free and income-contingent systems achieved noticeably broader university participation alongside minimal or deferred repayment pressure, whereas market-priced tuition generated the steepest graduate indebtedness alongside only a marginally higher net wage premium.

Country A (tax-funded tuition) recorded the highest university participation at 54% with negligible debt ($2,000), while its progressive tax structure yielded a slightly narrower after-tax premium of $11,000. Country B, operating income-contingent public loans, achieved a nearly comparable 51% enrolment despite substantial average debt ($34,000), delivering a +$13,000 premium.

By contrast, Country C's market-based system combined the lowest pure university enrolment among tuition-only models (43%) with the heaviest debt ($46,000) and a +$14,000 premium. Notably, Country D achieved 64% combined tertiary and vocational participation with near-zero debt ($1,000) while sustaining a competitive +$12,000 earnings advantage.`
  }),

  cd_writing_p25: makeAcadTask1({
    id: 'cd_writing_p25',
    title: 'Academic Task 1: Adolescent Media Exposure Channels & Food Brand Recall (2018 vs 2024)',
    chartType: 'pie_chart',
    chartDataSummary: 'Youth Screen Ad Exposure Share (2018 vs 2024): Broadcast TV Commercials (44% -> 14%), Influencer/Short-Form Video Sponsorships (16% -> 49%), In-Game Product Placements (9% -> 19%), Static Web Banners (21% -> 11%), Print & Outdoor Billboards (10% -> 7%).',
    prompt: `You should spend about 20 minutes on this task.

The pie charts illustrate shifts in the channels through which children aged 8–15 encounter commercial food and beverage promotions in 2018 and 2024:

• Broadcast Television Commercials: 44% (2018) → 14% (2024)
• Short-Form Video & Influencer Integrations: 16% (2018) → 49% (2024)
• In-Game & Streaming App Placements: 9% (2018) → 19% (2024)
• Static Website Display Banners: 21% (2018) → 11% (2024)
• Print Magazines & Outdoor Billboards: 10% (2018) → 7% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The two pie charts compare the distribution of commercial food and beverage advertising channels reaching 8-to-15-year-olds in 2018 and 2024.

Overall, youth marketing migrated decisively away from regulated linear broadcast television and static web banners toward embedded influencer content and interactive gaming environments. By 2024, nearly half of all ad impressions occurred inside short-form social video streams.

In 2018, traditional broadcast television spots accounted for the single largest share at 44%, more than double static website banners (21%) and nearly triple influencer video placements (16%). In-game promotions and print/billboard formats represented smaller shares at 9% and 10% respectively.

Six years later, broadcast television exposure had collapsed by thirty percentage points to just 14%, while static web banners nearly halved to 11% and print/outdoor eased to 7%. Filling that gap, short-form influencer integrations tripled from 16% to become the overwhelming dominant channel at 49%, accompanied by a more than doubling of in-game and app placements from 9% to 19%.`
  }),

  cd_writing_p27: makeAcadTask1({
    id: 'cd_writing_p27',
    title: 'Academic Task 1: Per-Kilogram Greenhouse Emissions & Land Footprint Across Protein Sources',
    chartType: 'table',
    chartDataSummary: 'Environmental Footprint per 100g Protein: Beef (49.8 kg CO2e, 163 m2 land), Lamb & Mutton (19.9 kg CO2e, 185 m2 land), Farmed Prawns (18.2 kg CO2e, 2.0 m2 land), Pork (7.6 kg CO2e, 11.0 m2 land), Poultry (5.7 kg CO2e, 7.1 m2 land), Lentils & Pulses (0.8 kg CO2e, 3.4 m2 land).',
    prompt: `You should spend about 20 minutes on this task.

The table compares greenhouse gas emissions (kg CO2-equivalent) and agricultural land use (square meters) required to produce 100 grams of edible protein across six dietary sources:

• Beef (Ruminant Herd): 49.8 kg CO2e | 163.0 m² land
• Lamb & Mutton: 19.9 kg CO2e | 185.0 m² land
• Farmed Prawns: 18.2 kg CO2e | 2.0 m² land
• Pork: 7.6 kg CO2e | 11.0 m² land
• Poultry: 5.7 kg CO2e | 7.1 m² land
• Lentils & Dry Pulses: 0.8 kg CO2e | 3.4 m² land

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table quantifies greenhouse gas emissions and land requirements per 100 grams of edible protein across six animal and plant food sources.

Overall, ruminant red meats carry vastly higher environmental footprints than poultry, pork, or plant legumes. Beef generates by far the greatest carbon impact, whereas lamb demands the most extensive land area; conversely, lentils deliver equivalent protein at a tiny fraction of both emissions and land area.

Beef produces 49.8 kg of CO2-equivalent per 100 grams of protein—more than double lamb (19.9 kg) and over sixty times higher than lentils (0.8 kg). While lamb emits roughly 60% less carbon than beef, grazing sheep consume the largest land area at 185 m², slightly exceeding beef's 163 m².

Among non-ruminant animal proteins, farmed prawns exhibit a sharp divergence: their land footprint is minimal at just 2.0 m², yet pond energy and mangrove loss push emissions to 18.2 kg CO2e—nearly matching lamb. Pork and poultry score substantially lower on both metrics (7.6 kg / 11.0 m² and 5.7 kg / 7.1 m²), though neither approaches the efficiency of pulses at 0.8 kg CO2e and 3.4 m².`
  }),

  cd_writing_p29: makeAcadTask1({
    id: 'cd_writing_p29',
    title: 'Academic Task 1: Adolescent Sleep Duration & Evening Screen Time Cohort Survey (2014–2024)',
    chartType: 'line_graph',
    chartDataSummary: 'High School Survey (Ages 14-17): Recreational Evening Screen Hours (2014: 1.9h, 2017: 2.6h, 2020: 3.8h, 2024: 4.1h); Share Sleeping 8+ Hours/Night (2014: 52%, 2017: 43%, 2020: 31%, 2024: 26%); Self-Reported Morning Fatigue (2014: 29%, 2017: 37%, 2020: 51%, 2024: 58%).',
    prompt: `You should spend about 20 minutes on this task.

The multi-series survey data records evening recreational screen exposure alongside sleep sufficiency and morning fatigue among secondary students (ages 14–17) between 2014 and 2024:

• Daily Evening Recreational Screen Time (Hours): 1.9h (2014) → 2.6h (2017) → 3.8h (2020) → 4.1h (2024)
• Students Sleeping 8+ Hours/Night (%): 52% (2014) → 43% (2017) → 31% (2020) → 26% (2024)
• Students Reporting Frequent Morning Fatigue (%): 29% (2014) → 37% (2017) → 51% (2020) → 58% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The longitudinal survey tracks evening recreational screen duration alongside sleep sufficiency and morning exhaustion among adolescents aged 14 to 17 between 2014 and 2024.

Overall, average evening screen time more than doubled across the decade, displaying a stark inverse relationship with adequate sleep: as screen hours expanded steadily, the proportion of teenagers attaining eight hours of sleep halved while morning fatigue doubled.

In 2014, adolescents averaged 1.9 hours of recreational evening screen use, with a narrow majority (52%) sleeping at least eight hours nightly and 29% reporting regular morning fatigue. Between 2014 and 2020, screen duration doubled to 3.8 hours—accelerating most sharply between 2017 and 2020—while sufficient sleep dropped abruptly to 31% and fatigue surpassed half of respondents at 51%.

Over the final four years to 2024, evening screen exposure plateaued slightly higher at 4.1 hours, yet sleep indicators continued deteriorating: barely a quarter of teenagers (26%) obtained recommended rest, while frequent morning exhaustion climbed to 58%.`
  }),

  // === MOCK TESTS (missing Task 1 -> ALL 20 mocks!) ===
  // MOCK EASY (1-5): m1..m5
  cd_writing_m1: makeAcadTask1({
    id: 'cd_writing_m1',
    title: 'Academic Task 1: Municipal Library Physical Loans vs E-Book Downloads (2016–2024)',
    chartType: 'line_graph',
    chartDataSummary: 'City Library Borrowing (Thousands/Year): Physical Books (2016: 640k, 2018: 580k, 2020: 320k, 2022: 430k, 2024: 460k); Digital E-Books & Audiobooks (2016: 110k, 2018: 190k, 2020: 410k, 2022: 470k, 2024: 540k).',
    prompt: `You should spend about 20 minutes on this task.

The line graph compares annual physical book loans and digital e-book/audiobook downloads at a city library system from 2016 to 2024 (in thousands):

• Physical Book Loans: 640k (2016) → 580k (2018) → 320k (2020) → 430k (2022) → 460k (2024)
• Digital E-Book & Audiobook Downloads: 110k (2016) → 190k (2018) → 410k (2020) → 470k (2022) → 540k (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The line graph illustrates annual borrowing trends for printed books and digital downloads at a city public library network between 2016 and 2024.

Overall, digital borrowing expanded continuously across all eight years, overtaking print loans in 2020 to become the library's main format. Although print circulation fell sharply in 2020, it staged a partial recovery by 2024.

In 2016, physical books dominated library usage at 640,000 annual loans—nearly six times higher than digital downloads (110,000). Two years later, print loans had dipped moderately to 580,000 while digital borrowing climbed to 190,000.

A major reversal occurred in 2020, when physical borrowing dropped abruptly to 320,000 while digital downloads more than doubled to 410,000. From 2020 onward, digital circulation kept growing steadily through 470,000 in 2022 to finish at 540,000 in 2024. Over the same period, print book borrowing rebounded to 430,000 in 2022 and 460,000 in 2024, demonstrating enduring patron demand for both reading formats.`
  }),

  cd_writing_m2: makeAcadTask1({
    id: 'cd_writing_m2',
    title: 'Academic Task 1: Youth Community Volunteering Hours by Activity (2024)',
    chartType: 'bar_chart',
    chartDataSummary: 'Average Weekly Hours by Teen Volunteers: Environmental Clean-Ups (3.8 hrs), Elderly Companion Visits (2.6 hrs), After-School Peer Tutoring (4.2 hrs), Animal Shelter Care (3.1 hrs), Food Bank Sorting (2.1 hrs).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart shows the average weekly hours contributed by secondary school volunteers across five community programs in 2024:

• After-School Peer Tutoring: 4.2 hours/week
• Environmental & Park Clean-Ups: 3.8 hours/week
• Animal Shelter Care: 3.1 hours/week
• Elderly Companion Visits: 2.6 hours/week
• Community Food Bank Sorting: 2.1 hours/week

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart compares the average number of weekly hours contributed by teenage volunteers across five local community programs in 2024.

Overall, student volunteers devoted the longest weekly hours to educational mentoring and environmental conservation, whereas food bank sorting attracted the shortest weekly commitment—exactly half that of tutoring.

After-school peer tutoring ranked highest at an average of 4.2 hours per week, ahead of environmental and park clean-ups in second place at 3.8 hours. Together, these two activities represented the strongest draw for student helpers seeking regular weekday or weekend projects.

Among care and welfare programs, animal shelter care ranked third overall at an average of 3.1 weekly hours, placing roughly one full hour above the lowest-ranked task. By contrast, elderly companion visits occupied 2.6 hours per week, while community food bank sorting recorded the smallest average participation at just 2.1 hours weekly, reflecting shorter scheduled warehouse shifts and lighter weekend demand.`
  }),

  cd_writing_m3: makeAcadTask1({
    id: 'cd_writing_m3',
    title: 'Academic Task 1: National Museum Annual Visitors Before & After Free Entry (2018–2024)',
    chartType: 'bar_chart',
    chartDataSummary: 'Annual Attendance (Thousands): Science Museum (2018 Paid: 410k -> 2024 Free: 780k), Art Gallery (2018 Paid: 290k -> 2024 Free: 540k), Natural History Hall (2018 Paid: 520k -> 2024 Free: 890k), Maritime Collection (2018 Paid: 160k -> 2024 Free: 245k).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart compares annual visitor numbers (in thousands) at four national museums in 2018 (when entry fees applied) and 2024 (after general admission became free):

• Natural History Hall: 520k (2018) → 890k (2024)
• Science Museum: 410k (2018) → 780k (2024)
• National Art Gallery: 290k (2018) → 540k (2024)
• Maritime Collection: 160k (2018) → 245k (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart compares annual attendance figures at four national museums in 2018 under paid ticketing and in 2024 following the introduction of free general admission.

Overall, eliminating entrance charges led to major attendance growth across all four institutions, while preserving their exact ranking order. The Natural History Hall remained the busiest venue in both years, whereas the Science Museum recorded the steepest relative expansion.

In 2018, the Natural History Hall attracted 520,000 paying visitors, comfortably ahead of the Science Museum (410,000) and the National Art Gallery (290,000), while the Maritime Collection drew the smallest audience at 160,000.

By 2024, visitor numbers had climbed sharply at every site across the capital. The Science Museum nearly doubled attendance with a 90% jump to 780,000, and the National Art Gallery surged by 86% to 540,000. The Natural History Hall grew by 370,000 annual visits to reach 890,000, while the Maritime Collection rose more modestly by 53% to finish at 245,000.`
  }),

  cd_writing_m4: makeAcadTask1({
    id: 'cd_writing_m4',
    title: 'Academic Task 1: Old Town Market Square Pedestrianization Map (2010 vs Present)',
    chartType: 'map',
    chartDataSummary: 'Market Square Map (2010 vs Present): Central Two-Lane Road & Surface Parking removed -> Cobblestone Pedestrian Plaza & Fountain; Bus Stop moved to Outer Ring Road; Corner Bank retained; Bicycle Hire Dock & Outdoor Cafe Seating added.',
    prompt: `You should spend about 20 minutes on this task.

The two maps show layout changes to a historic Old Town Market Square between 2010 and the present day:

2010 Layout:
• Center: Two-lane motor road running north-south through the square, flanked by 40 open-air car parking bays on the eastern side and a bus stop on the western curb.
• Perimeter: Historic clock tower preserved at the north corner, corner bank building on the southwest, and narrow sidewalks with small grocery shops.

Present-Day Layout:
• Center: Motor traffic banned; road and parking bays replaced by a wide cobblestone pedestrian plaza, central stone fountain, and shaded wooden seating.
• Transport: Bus stop relocated outside the square to the Ring Road; 24-dock public bicycle hire station installed near the north clock tower.
• Perimeter: Corner bank retained; grocery shop fronts expanded into outdoor café terraces.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The two maps depict the transformation of Old Town Market Square from a vehicle-dominated thoroughfare in 2010 into a car-free pedestrian plaza today.

Overall, all private motor lanes, street parking, and internal bus stops have been removed from the central square to prioritize walking, cycling, and outdoor dining, while historic landmarks and commercial buildings remain in place.

In the center of the square, the original north-south two-lane road and forty eastern parking spaces were completely dismantled and repaved as a cobblestone pedestrian plaza featuring a central stone fountain and shaded public benches. Meanwhile, the western bus stop was shifted outward to the Ring Road perimeter, and a 24-bike rental station was added beside the preserved northern clock tower.

Along the outer perimeter, the southwest corner bank stayed completely unchanged in both plans, while narrow shopfront sidewalks were noticeably widened to host outdoor café terraces overlooking the landscaped plaza, further reinforcing the square's shift from commuter transit space into a welcoming civic gathering area.`
  }),

  cd_writing_m5: makeAcadTask1({
    id: 'cd_writing_m5',
    title: 'Academic Task 1: Young Adults Monthly Personal Spending Breakdown (Age 18–24)',
    chartType: 'pie_chart',
    chartDataSummary: 'Monthly Income Allocation (%): Housing & Utilities (41%), Groceries & Dining (21%), Transport & Commuting (13%), Digital Subscriptions & Phones (11%), Personal Savings & Emergency Fund (8%), Leisure & Clothing (6%).',
    prompt: `You should spend about 20 minutes on this task.

The pie chart illustrates how young adults aged 18–24 divided their average monthly take-home income across six spending categories in 2024:

• Housing & Utilities: 41%
• Groceries & Dining: 21%
• Transport & Commuting: 13%
• Digital Subscriptions & Mobile Plans: 11%
• Personal Savings & Debt Repayment: 8%
• Leisure & Clothing: 6%

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The pie chart shows how young adults aged between 18 and 24 allocated their average monthly net income across six expenditure and saving categories in 2024.

Overall, essential living costs—principally housing and food—consumed well over half of young workers' monthly income, leaving less than one-tenth set aside for savings or debt reduction.

Housing and utility bills formed by far the largest slice at 41%, nearly double the share allocated to groceries and dining out (21%). Together, basic shelter and food absorbed roughly three-fifths (62%) of average monthly take-home pay across this age bracket.

Among remaining expenditure categories, daily transport and public-transit commuting accounted for 13%, slightly exceeding the 11% spent on digital subscriptions, broadband, and mobile phone plans. Finally, only 8% of monthly net income went toward personal savings, emergency funds, or debt repayment, while discretionary leisure, entertainment, and clothing made up the smallest individual slice at 6%, barely trailing savings allocation overall.`
  }),

  // MOCK MODERATE (6-15): m6..m15
  cd_writing_m6: makeAcadTask1({
    id: 'cd_writing_m6',
    title: 'Academic Task 1: University Enrolments by Faculty and Gender (2014 vs 2024)',
    chartType: 'table',
    chartDataSummary: 'Undergraduate Enrolments (Thousands): Engineering & CS (2014: 18M / 5F -> 2024: 26M / 12F); Health & Medicine (2014: 11M / 19F -> 2024: 14M / 25F); Arts & Humanities (2014: 8M / 15F -> 2024: 6M / 12F); Business & Economics (2014: 15M / 13F -> 2024: 17M / 16F).',
    prompt: `You should spend about 20 minutes on this task.

The table compares male and female undergraduate enrolments (in thousands) across four academic faculties at a national university system in 2014 and 2024:

• Engineering & Computer Science: 2014 (18k Male / 5k Female) → 2024 (26k Male / 12k Female)
• Health & Medicine: 2014 (11k Male / 19k Female) → 2024 (14k Male / 25k Female)
• Business & Economics: 2014 (15k Male / 13k Female) → 2024 (17k Male / 16k Female)
• Arts & Humanities: 2014 (8k Male / 15k Female) → 2024 (6k Male / 12k Female)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table details male and female undergraduate enrolments across four major academic faculties in 2014 and 2024.

Overall, total enrolments expanded in STEM, health, and business faculties over the ten-year span while declining in arts and humanities. Persistent gender imbalances remained evident—men continued outnumbering women in engineering and women outnumbered men in health and humanities—yet female representation in engineering more than doubled.

Engineering and computer science recorded the sharpest expansion, climbing from 23,000 total students in 2014 to 38,000 in 2024, driven by a 44% rise in male students (18k to 26k) and a 140% surge in female enrollees (5k to 12k). Health and medicine also grew robustly from 30,000 to 39,000 students, retaining the largest overall enrolment by 2024 with female students reaching 25,000.

Meanwhile, business and economics approached near gender parity (17k male versus 16k female by 2024), whereas arts and humanities stood out as the sole shrinking faculty, falling by roughly a fifth from 23,000 combined students to 18,000.`
  }),

  cd_writing_m7: makeAcadTask1({
    id: 'cd_writing_m7',
    title: 'Academic Task 1: Household Sugar Intake by Product Category Before & After Excise Tax',
    chartType: 'bar_chart',
    chartDataSummary: 'Average Weekly Added Sugar per Adult (Grams): Carbonated Soft Drinks (2017 Pre-Tax: 145g -> 2024 Post-Tax: 78g); Packaged Sweet Biscuits & Cakes (2017: 92g -> 2024: 96g); Flavored Yogurts & Cereals (2017: 64g -> 2024: 48g); Fruit Juices & Smoothies (2017: 55g -> 2024: 49g).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart compares average weekly added sugar consumption per adult (in grams) from four retail food categories in 2017 (prior to a national sugary-drink levy) and in 2024:

• Carbonated Soft Drinks: 145g (2017) → 78g (2024)
• Packaged Biscuits & Pastries: 92g (2017) → 96g (2024)
• Flavored Yogurts & Breakfast Cereals: 64g (2017) → 48g (2024)
• Bottled Juices & Smoothies: 55g (2017) → 49g (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart compares weekly per-adult added sugar intake derived from four retail product groups in 2017, prior to a targeted beverage excise tax, and in 2024.

Overall, total weekly sugar consumption across these sources fell markedly from 356 grams to 271 grams, driven primarily by a steep drop in sugar from carbonated soft drinks. Conversely, sugar intake from untaxed biscuits and pastries edged upward to surpass soft drinks as the leading single source by 2024.

In 2017, carbonated soft drinks contributed 145 grams weekly—more than any other item and over twice the sugar supplied by yogurts and cereals (64g). Following implementation of the drink levy, soft-drink sugar nearly halved by 46% to 78 grams in 2024, while yogurt/cereal and bottled juice contributions fell moderately to 48 grams and 49 grams respectively.

By contrast, sugar derived from packaged biscuits and pastries resisted the downward trend, rising slightly from 92 to 96 grams weekly and replacing soft drinks in top position.`
  }),

  cd_writing_m8: makeAcadTask1({
    id: 'cd_writing_m8',
    title: 'Academic Task 1: Downtown Commercial Office Occupancy & Cafeteria Revenue (2019–2024)',
    chartType: 'line_graph',
    chartDataSummary: 'Central Business District Metrics (2019=100 Index): Midweek Office Desk Occupancy (2019: 100, 2020: 24, 2021: 38, 2022: 59, 2023: 68, 2024: 72); Friday Occupancy (2019: 94, 2020: 18, 2021: 27, 2022: 39, 2023: 41, 2024: 43); Downtown Independent Café Revenue (2019: 100, 2020: 31, 2021: 46, 2022: 65, 2023: 74, 2024: 77).',
    prompt: `You should spend about 20 minutes on this task.

The line graph tracks three indexed central business district activity metrics from 2019 to 2024 (2019 Midweek = 100):

• Tuesday–Thursday Office Occupancy: 100 (2019) → 24 (2020) → 38 (2021) → 59 (2022) → 68 (2023) → 72 (2024)
• Friday Office Occupancy: 94 (2019) → 18 (2020) → 27 (2021) → 39 (2022) → 41 (2023) → 43 (2024)
• Downtown Lunchtime Café Revenue: 100 (2019) → 31 (2020) → 46 (2021) → 65 (2022) → 74 (2023) → 77 (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The line graph charts central business district office occupancy on midweek days versus Fridays alongside lunchtime café revenues from 2019 through 2024, indexed to 2019 midweek levels.

Overall, all three indicators fell precipitously in 2020 and recovered only partially by 2024, signaling a durable shift toward hybrid schedules. Most strikingly, a pronounced gap opened between midweek office attendance and Friday occupancy, while café revenues closely mirrored Tuesday-to-Thursday footfall.

In 2019, Friday desk occupancy trailed midweek levels narrowly (94 versus 100). Following the 2020 trough—when midweek occupancy plunged to 24 and Friday to 18—recovery proceeded unevenly. Midweek attendance climbed steadily to 59 in 2022 and reached 72 by 2024, whereas Friday occupancy stalled near 43, less than half its 2019 baseline.

Lunchtime café revenues tracked core midweek commuters closely throughout the recovery phase, rebounding from an index low of 31 in 2020 to 65 in 2022 and 77 in 2024—slightly outperforming raw office attendance.`
  }),

  cd_writing_m9: makeAcadTask1({
    id: 'cd_writing_m9',
    title: 'Academic Task 1: Historic Warehouse District Conversion to Mixed-Use Housing (Map Comparison)',
    chartType: 'map',
    chartDataSummary: 'Millbrook Historic Quarter (2000 vs Present): 3 Brick Textile Mills -> 2 Restored as Loft Apartments & Cultural Hub, 1 Demolished for Pocket Park; Foundry Parking Lot -> 12-Story Timber-Hybrid Residential Tower; Canal Towpath widened into Cycle Greenway.',
    prompt: `You should spend about 20 minutes on this task.

The two maps illustrate redevelopment in the Millbrook Historic Canal Quarter between 2000 and the present day:

2000 Layout:
• North Bank: Three 19th-century brick textile mills (Mills A, B, and C) facing a narrow cobbled canal towpath.
• West Side: Asphalt foundry truck yard and single-story tin repair garage.
• South Side: Low-density terraced cottages and an unused rail siding.

Present-Day Layout:
• North Bank: Mills A and B structurally preserved and converted into loft apartments with ground-floor galleries; dilapidated Mill C cleared to create Heritage Mill Pocket Park; canal towpath widened into a lit Cycle Greenway.
• West Side: Truck yard and tin garage replaced by a 12-story mass-timber residential apartment tower with childcare center.
• South Side: Terraced cottages preserved; rail siding converted into a community allotment garden and tram stop.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The two maps compare the spatial layout of the Millbrook Historic Canal Quarter in 2000 and today.

Overall, the district evolved from a semi-abandoned industrial corridor into a higher-density mixed-use neighborhood combining heritage building preservation, new vertical housing, green public spaces, and sustainable transport links.

Along the northern canal bank, historic preservation was balanced with open-space creation: Mills A and B were retained and refurbished into residential loft apartments with street-level galleries, whereas Mill C was demolished to open Heritage Mill Pocket Park. Immediately beside them, the narrow cobbled towpath was widened and lit to form a dedicated Cycle Greenway.

Further west, the former foundry truck yard and tin repair garage gave way to a 12-story mass-timber apartment block incorporating a childcare facility. On the southern perimeter, existing terraced cottages remained untouched, while the disused railway siding beside them was repurposed into community allotment gardens served by a new tram stop.`
  }),

  cd_writing_m10: makeAcadTask1({
    id: 'cd_writing_m10',
    title: 'Academic Task 1: Average Video Session Length & Format Share by Age Bracket (2019 vs 2024)',
    chartType: 'table',
    chartDataSummary: 'Daily Video Viewing (Minutes): Ages 13-19 (2019: Long-Form 68m / Short-Form Clips 32m -> 2024: Long-Form 34m / Short-Form 98m); Ages 20-34 (2019: 82m / 24m -> 2024: 58m / 71m); Ages 35-54 (2019: 95m / 11m -> 2024: 84m / 36m).',
    prompt: `You should spend about 20 minutes on this task.

The table shows average daily minutes spent watching long-form video (15+ minutes) versus short-form vertical clips (under 3 minutes) across three age brackets in 2019 and 2024:

• Ages 13–19: Long-Form 68m / Short-Form 32m (2019) → Long-Form 34m / Short-Form 98m (2024)
• Ages 20–34: Long-Form 82m / Short-Form 24m (2019) → Long-Form 58m / Short-Form 71m (2024)
• Ages 35–54: Long-Form 95m / Short-Form 11m (2019) → Long-Form 84m / Short-Form 36m (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table compares daily viewing minutes split between long-form videos and short vertical clips across three age cohorts in 2019 and 2024.

Overall, total daily video viewing rose in every age bracket over the five years, driven overwhelmingly by rapid expansion in short-form clip consumption. While older adults continued devoting most viewing time to longer programming, younger cohorts flipped decisively toward short clips.

In 2019, long-form viewing dominated across all age groups: teenagers watched 68 minutes of long video versus 32 minutes of short clips, while 35-to-54-year-olds watched nearly nine times as much long video (95 minutes) as short clips (11 minutes).

By 2024, teenage short-form viewing had tripled to 98 minutes daily while their long-form watching halved to 34 minutes. Young adults aged 20 to 34 showed a similar crossover, with short clips nearly tripling from 24 to 71 minutes and surpassing long-form video (down to 58 minutes). Adults aged 35 to 54 tripled short-clip viewing to 36 minutes, yet remained predominantly long-form viewers at 84 minutes daily.`
  }),

  cd_writing_m11: makeAcadTask1({
    id: 'cd_writing_m11',
    title: 'Academic Task 1: National Health Budget Split: Preventive vs Acute Hospital Care (2010–2024)',
    chartType: 'pie_chart',
    chartDataSummary: 'Health Ministry Expenditure (%): Country X (2010: Acute Hospital 76%, Primary & Preventive 14%, Long-Term Care 10% -> 2024: Acute 64%, Preventive 24%, Long-Term 12%); Country Y (2010: Acute 74%, Preventive 15%, Long-Term 11% -> 2024: Acute 77%, Preventive 11%, Long-Term 12%).',
    prompt: `You should spend about 20 minutes on this task.

The comparative figures below show how two countries divided public healthcare expenditure across three categories in 2010 and 2024:

Country X:
• Acute Hospital Treatment: 76% (2010) → 64% (2024)
• Primary & Preventive Screening: 14% (2010) → 24% (2024)
• Long-Term & Rehabilitation Care: 10% (2010) → 12% (2024)

Country Y:
• Acute Hospital Treatment: 74% (2010) → 77% (2024)
• Primary & Preventive Screening: 15% (2010) → 11% (2024)
• Long-Term & Rehabilitation Care: 11% (2010) → 12% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The figures compare how Country X and Country Y allocated public healthcare budgets across acute hospital care, primary preventive services, and long-term care in 2010 and 2024.

Overall, both nations started in 2010 with almost identical spending structures dominated by acute hospital care, yet diverged sharply thereafter: Country X reallocated ten percentage points toward preventive screening, whereas Country Y shifted even further toward emergency and inpatient treatment.

In 2010, acute hospitals absorbed roughly three-quarters of total spending in both nations (76% in Country X; 74% in Country Y), while preventive care received 14–15% and rehabilitation 10–11%.

By 2024, Country X had expanded primary and preventive care spending by ten percentage points from 14% to 24%—bringing acute hospital demand down from 76% to 64%—alongside a slight rise in long-term care to 12%. Conversely, Country Y reduced preventive funding from 15% to 11% as emergency and inpatient hospital expenditures climbed to 77%, highlighting clearly diverging national health-policy priorities.`
  }),

  cd_writing_m12: makeAcadTask1({
    id: 'cd_writing_m12',
    title: 'Academic Task 1: University Admissions Outcomes by Application Pathway (2024)',
    chartType: 'bar_chart',
    chartDataSummary: 'First-Year University Retention & Graduation Rates (%): Test-Only Entry (89% Yr-1 Retention, 78% 4-Yr Graduation); Holistic Portfolio + Interview (93% Retention, 84% Graduation); Combined Score + Contextual Review (95% Retention, 87% Graduation); Open-Access Lottery (76% Retention, 61% Graduation).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart compares first-year retention rates and four-year graduation rates (%) across four university admissions pathways in 2024:

• Combined Exam + Contextual Portfolio: 95% Year-1 Retention | 87% 4-Year Graduation
• Holistic Portfolio & Interview Only: 93% Year-1 Retention | 84% 4-Year Graduation
• Standardized Exam Score Only: 89% Year-1 Retention | 78% 4-Year Graduation
• Open-Access Lottery (Minimum Pass): 76% Year-1 Retention | 61% 4-Year Graduation

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart compares first-year student retention and four-year degree completion rates across four distinct university admissions models in 2024.

Overall, blended admissions combining standardized testing with holistic portfolio review achieved the strongest student persistence, whereas unscreened open-access lottery entry recorded the highest attrition across both timelines. Across every pathway, four-year graduation trailed Year-1 retention by roughly ten to fifteen percentage points.

Students admitted through combined examination scores and contextual portfolios achieved 95% first-year retention and 87% timely graduation, slightly outperforming holistic portfolio-and-interview entrants (93% and 84% respectively). Examination-only admission ranked third, retaining 89% of entrants after Year 1 and graduating 78% within four years.

By contrast, unscreened open-access lottery admission registered a steep completion drop-off across both horizons: nearly one in four entrants departed before the second academic year (76% retention), and only 61% completed their undergraduate degrees within four years—trailing the selective combined admissions pathway by 26 percentage points overall.`
  }),

  cd_writing_m13: makeAcadTask1({
    id: 'cd_writing_m13',
    title: 'Academic Task 1: Last-Mile Parcel Delivery Carbon Footprint by Fulfillment Mode',
    chartType: 'process_diagram',
    chartDataSummary: 'Two E-Commerce Delivery Chains: (A) Same-Day Van Express (Single-item cardboard box -> Regional air/express van at 40% load -> Doorstep individual drop -> 1.85 kg CO2/parcel); (B) Consolidated Locker Route (Multi-item batching -> Electric cargo hub -> Scheduled locker bank pickup -> 0.32 kg CO2/parcel).',
    prompt: `You should spend about 20 minutes on this task.

The diagram contrasts two e-commerce fulfillment chains from warehouse dispatch to customer receipt, showing packaging steps and average per-parcel carbon emissions:

Chain A (Same-Day Individual Doorstep Delivery — 1.85 kg CO2/parcel):
1. Single item packed immediately in oversized cardboard box -> 2. Dispatched on partially loaded diesel express van (40% capacity) -> 3. Direct stop-start routing across dispersed suburbs with repeat redelivery if recipient is absent.

Chain B (Consolidated Neighborhood Locker Delivery — 0.32 kg CO2/parcel):
1. Multiple orders batched at fulfillment hub in reusable tote crates -> 2. Overnight bulk trunk transport on full electric lorry (95% capacity) -> 3. Single bulk drop at neighborhood smart parcel locker within 400m of buyers -> 4. Buyer walks to collect via QR code.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The diagram compares the operational stages and per-parcel carbon emissions of two e-commerce fulfillment workflows: same-day individual doorstep delivery and consolidated parcel-locker delivery.

Overall, consolidating multi-item orders into full electric vehicles serving shared neighborhood lockers reduces per-parcel carbon emissions by more than five-sixths (0.32 kg versus 1.85 kg CO2), mainly by eliminating underutilized express runs and unsuccessful doorstep redeliveries.

Under Chain A, individual products are boxed immediately on receipt and dispatched aboard diesel express vans operating at only 40% load capacity. Dispersed suburban routing combined with frequent missed-delivery repeat trips drives emissions up to 1.85 kg CO2 per item.

Chain B follows a multi-stage consolidation pathway instead. Customer orders are first held briefly at the fulfillment hub for batch packing inside reusable crates before overnight transport in near-full electric lorries (95% load). A single bulk drop-off at neighborhood smart lockers replaces dozens of residential stops, with buyers collecting parcels on foot—cutting emissions to 0.32 kg CO2.`
  }),

  cd_writing_m14: makeAcadTask1({
    id: 'cd_writing_m14',
    title: 'Academic Task 1: Floodwater Peak Discharge & Biodiversity After River Restoration',
    chartType: 'line_graph',
    chartDataSummary: 'Pre- vs Post-Restoration Floodplain River Section (Years 0 to 6): Peak Storm Discharge Downstream (Yr 0 Concrete Channel: 480 m3/s -> Yr 6 Re-meandered Floodplain: 295 m3/s); Native Fish & Invertebrate Species Count (Yr 0: 14 species -> Yr 6: 42 species).',
    prompt: `You should spend about 20 minutes on this task.

The graph data tracks downstream storm peak discharge (cubic meters per second) and native aquatic species count over six years following removal of concrete river embankments in favor of natural floodplain wetlands:

• Peak Storm Discharge (m³/s): 480 (Year 0) → 435 (Year 2) → 350 (Year 4) → 295 (Year 6)
• Native Aquatic & Bird Species Recorded: 14 (Year 0) → 23 (Year 2) → 34 (Year 4) → 42 (Year 6)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The data illustrates changes in downstream storm surge velocity and native wildlife diversity across a six-year urban river restoration project that replaced concrete embankments with natural floodplain wetlands.

Overall, restoring natural river meanders and marshlands produced simultaneous flood-mitigation and ecological gains: peak storm discharge downstream dropped steadily by nearly 40%, while native aquatic and bird biodiversity tripled over the same six-year horizon.

At project launch (Year 0), when runoff accelerated rapidly through concrete channels, storm peak discharge reached 480 m³/s and only 14 native species inhabited the waterway. Following wetland re-connection, peak surge intensity moderated to 435 m³/s by Year 2 and declined sharply to 350 m³/s in Year 4 as marsh soils absorbed excess rainwater.

By Year 6, peak flood discharge had stabilized at 295 m³/s—185 m³/s below initial baseline—while native species diversity climbed continuously from 23 in Year 2 to 34 in Year 4 and 42 species by Year 6.`
  }),

  cd_writing_m15: makeAcadTask1({
    id: 'cd_writing_m15',
    title: 'Academic Task 1: Digital Archiving Status of 1,200 Endangered World Languages (2024)',
    chartType: 'bar_chart',
    chartDataSummary: 'Documentation Coverage (% of 1,200 At-Risk Languages): Written Dictionary & Grammar Published (38%), Audio/Video Oral Corpus Recorded (29%), Mobile Keyboard / Spellcheck Tool (11%), Primary School Teaching Materials (14%), Undocumented / Critical Gap (28%).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart summarizes the percentage of 1,200 critically endangered world languages currently supported by four documentation resources—and the proportion lacking any digital record—in 2024:

• Published Written Dictionary & Grammar: 38%
• Digitized Audio/Video Oral Corpus: 29%
• Undocumented (No Digital Record): 28%
• Primary School Bilingual Primers: 14%
• Mobile Keyboard & Spellcheck Support: 11%

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The bar chart illustrates documentation and digital-preservation coverage across 1,200 critically endangered world languages in 2024.

Overall, academic print reference works remain substantially more common than everyday digital or classroom revitalization tools, while more than a quarter of endangered languages still lack any digital archive whatsoever.

Written dictionaries and grammatical reference guides cover the largest proportion of threatened languages at 38%, followed by digitized audio and video oral recordings at 29%. However, an alarming 28% of the surveyed languages—roughly one in three—remain entirely undocumented in digital repositories.

By contrast, practical tools required for daily youth transmission lag noticeably behind formal academic print archiving efforts across all surveyed regions. Only 14% of endangered languages possess primary school bilingual primers designed for early classroom instruction, and merely 11% feature dedicated smartphone keyboards, predictive text dictionaries, or spellcheck software—less than a third the coverage rate of written reference grammars—severely limiting everyday digital communication and peer messaging among younger heritage speakers in rapidly urbanizing communities.`
  }),

  // MOCK VERY DIFFICULT (16-20): m16..m20
  cd_writing_m16: makeAcadTask1({
    id: 'cd_writing_m16',
    title: 'Academic Task 1: Loan Approval Rates Across Income Quintiles: Manual vs Algorithmic Underwriting',
    chartType: 'table',
    chartDataSummary: 'Consumer Credit Approval (%) & Default Rate (%): Top Income Quintile (Manual: 88% approval / 1.4% default; Algorithmic: 92% / 1.1%); Middle Quintile (Manual: 66% / 3.2%; Algorithmic: 71% / 2.6%); Lowest Income Quintile (Manual: 41% / 6.1%; Algorithmic: 32% approval despite 4.8% actual historical default — postcode proxy penalty).',
    prompt: `You should spend about 20 minutes on this task.

The table compares small-business credit approval rates and observed 24-month default rates across three household income tiers under Traditional Human Underwriting versus Automated Algorithmic Scoring in 2024:

• Top Income Quintile: Human (88% Approved | 1.4% Default) vs Algorithmic (92% Approved | 1.1% Default)
• Middle Income Quintile: Human (66% Approved | 3.2% Default) vs Algorithmic (71% Approved | 2.6% Default)
• Lowest Income Quintile: Human (41% Approved | 6.1% Default) vs Algorithmic (32% Approved | 4.8% Default)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table contrasts small-business credit approval rates and subsequent 24-month default rates across three borrower income tiers evaluated by traditional human underwriters versus automated algorithmic models in 2024.

Overall, algorithmic scoring simultaneously raised approval rates and lowered default incidence among middle- and high-income applicants, yet contracted credit access sharply for the lowest-income cohort despite delivering substantially lower defaults within that bracket.

Among top-quintile applicants, automated scoring improved approval from 88% to 92% while trimming defaults from 1.4% to 1.1%. A parallel efficiency gain emerged in the middle income tier, where algorithmic approval expanded five percentage points (66% to 71%) and defaults dropped from 3.2% to 2.6%.

Conversely, low-income borrowers experienced stark credit rationing under automated screening: although the algorithm's narrower selection reduced defaults from 6.1% to 4.8%, it slashed approval rates by nine percentage points from 41% down to 32%—widening the approval gap between top and bottom quintiles from 47 to 60 percentage points.`
  }),

  cd_writing_m17: makeAcadTask1({
    id: 'cd_writing_m17',
    title: 'Academic Task 1: Global Pandemic Vaccine Dose Delivery by Income Tier & Production Location',
    chartType: 'bar_chart',
    chartDataSummary: 'Cumulative Doses Administered per 100 Residents (Month 12 vs Month 24): High-Income Nations (M12: 142 -> M24: 218 doses/100); Upper-Middle Income (M12: 88 -> M24: 174); Lower-Middle Income (M12: 34 -> M24: 112); Low-Income Nations (M12: 7 -> M24: 38 doses/100; 94% imported).',
    prompt: `You should spend about 20 minutes on this task.

The bar chart tracks cumulative vaccine doses administered per 100 residents at Month 12 and Month 24 of a global immunization rollout across four national income tiers, alongside the share produced domestically:

• High-Income Nations (68% Domestic Production): 142 doses/100 (M12) → 218 doses/100 (M24)
• Upper-Middle Income (44% Domestic): 88 doses/100 (M12) → 174 doses/100 (M24)
• Lower-Middle Income (19% Domestic): 34 doses/100 (M12) → 112 doses/100 (M24)
• Low-Income Nations (6% Domestic): 7 doses/100 (M12) → 38 doses/100 (M24)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The chart compares cumulative vaccine doses administered per 100 inhabitants at Months 12 and 24 of a global rollout across four World Bank income categories, annotated with each tier's domestic manufacturing share.

Overall, immunization coverage correlated closely with domestic biomanufacturing capacity throughout the two-year window. Although lower-income tiers narrowed relative disparities slightly during the second year, low-income countries remained over fivefold behind high-income peers by Month 24.

At Month 12, high-income nations—producing 68% of supplies domestically—had administered 142 doses per 100 residents, more than twenty times the coverage achieved in low-income nations (7 doses per 100, with merely 6% domestic manufacturing). Upper-middle-income states reached 88 doses per 100, while lower-middle-income nations stood at 34.

Between Months 12 and 24, catch-up supply deliveries lifted lower-middle-income uptake more than threefold to 112 doses per 100 and nearly doubled upper-middle-income coverage to 174. Nevertheless, low-income populations reached only 38 doses per 100 by Month 24, well below a fifth of high-income saturation (218).`
  }),

  cd_writing_m18: makeAcadTask1({
    id: 'cd_writing_m18',
    title: 'Academic Task 1: Embedded Carbon Intensity of Steel Imports by Production Route & Region',
    chartType: 'table',
    chartDataSummary: 'Tons CO2 per Ton Crude Steel & Carbon Tariff Liability ($/ton at $80/tCO2): EU Average (EAF Scrap 0.48t / BF-BOF 1.72t -> Weighted 1.18t); Country A Coal-Heavy BF-BOF (2.34t -> $93/t tariff); Country B Hydro-EAF (0.41t -> $0/t tariff); Country C Gas-DRI (1.12t -> $18/t tariff).',
    prompt: `You should spend about 20 minutes on this task.

The table compares average greenhouse emissions intensity (tonnes CO2 per tonne crude steel), primary production technology, and projected border carbon tariff cost ($ USD per tonne imported under an $80/tCO2 benchmark above 0.90t threshold) across four steel-producing jurisdictions:

• EU Domestic Average (56% Scrap Electric-Arc / 44% Blast Furnace): 1.18 tCO2/t | Reference Baseline
• Exporter A (92% Coal Blast Furnace): 2.34 tCO2/t | $115/t Border Levy
• Exporter B (85% Hydro-Powered Electric Arc): 0.41 tCO2/t | $0/t Border Levy (Exempt)
• Exporter C (Natural-Gas Direct Reduction): 1.12 tCO2/t | $18/t Border Levy

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The table compares steelmaking production mixes, embedded carbon emissions per tonne of crude steel, and projected border carbon adjustment tariffs across the European Union and three exporting nations.

Overall, carbon border levies vary dramatically according to metallurgical technology and grid energy sources rather than geography alone: hydro-powered electric-arc producers escape tariffs altogether, whereas coal-intensive blast-furnace exporters incur substantial per-tonne surcharges.

Exporter A, relying on coal-fired blast furnaces for 92% of output, records the highest emissions intensity at 2.34 tonnes CO2 per tonne of steel—nearly double the EU weighted average (1.18 tonnes)—triggering a steep $115-per-tonne border tariff. Exporter C, utilizing natural-gas direct reduction, sits slightly below the EU average at 1.12 tCO2/t and faces a modest $18 surcharge.

Conversely, Exporter B manufactures 85% of its steel through electric-arc furnaces powered by hydroelectricity, lowering embedded emissions to just 0.41 tCO2/t—almost a third of the EU baseline and nearly six times cleaner than Exporter A—thereby avoiding border carbon charges entirely.`
  }),

  cd_writing_m19: makeAcadTask1({
    id: 'cd_writing_m19',
    title: 'Academic Task 1: Stratospheric Aerosol Injection Cooling vs Termination Shock Trajectory',
    chartType: 'line_graph',
    chartDataSummary: 'Global Mean Temp Anomaly (°C above 1850-1900): Unmitigated High Emissions (2030: +1.5°C, 2050: +2.2°C, 2070: +3.0°C); Deep Abatement + CDR (2030: +1.5°C, 2050: +1.7°C, 2070: +1.5°C); Stratospheric Geoengineering Deployed 2035-2055 then Abruptly Halted (2030: +1.5°C, 2050: +1.4°C masked, 2060 post-halt: +2.6°C rapid spike, 2070: +3.0°C).',
    prompt: `You should spend about 20 minutes on this task.

The climate model projections below compare global mean surface temperature anomalies (°C above pre-industrial baseline) from 2030 to 2070 across three scenarios:

• Unmitigated High Emissions: +1.5°C (2030) → +2.2°C (2050) → +2.6°C (2060) → +3.0°C (2070)
• Deep Decarbonization & Carbon Removal: +1.5°C (2030) → +1.7°C (2050) → +1.6°C (2060) → +1.5°C (2070)
• Stratospheric Aerosol Injection (2035–2055 Only, High Emissions Continued): +1.5°C (2030) → +1.4°C (2050) → +2.6°C (2060 termination shock) → +3.0°C (2070)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The climate projection data contrasts global mean surface temperature anomalies between 2030 and 2070 under three pathways: unmitigated emissions, deep decarbonization with carbon removal, and temporary stratospheric aerosol injection (SAI) halted in 2055.

Overall, while aerosol injection suppresses surface warming below +1.5°C throughout active deployment, failing to curb underlying greenhouse gases produces an abrupt "termination shock" once deployment ceases, erasing two decades of masking within five years. Only deep abatement achieves durable stabilization.

All three trajectories diverge from +1.5°C in 2030. Without emissions cuts, warming climbs steadily to +2.2°C in 2050 and +3.0°C by 2070. Under active SAI deployment from 2035, temperatures temporarily cool to +1.4°C in 2050—below even the decarbonization path (+1.7°C).

However, halting aerosol spraying in 2055 without underlying emissions abatement triggers catastrophic rebound warming of +1.2°C within a single decade, jumping to +2.6°C by 2060 and converging with the unmitigated trajectory at +3.0°C by 2070, whereas deep decarbonization returns smoothly to +1.5°C.`
  }),

  cd_writing_m20: makeAcadTask1({
    id: 'cd_writing_m20',
    title: 'Academic Task 1: Central Bank Digital Currency Settlement Flow & Privacy Architecture',
    chartType: 'process_diagram',
    chartDataSummary: 'Two-Tier Retail CBDC Architecture: (1) Central Bank Minting Ledger issuing wholesale CBDC tokens -> (2) Licensed Commercial Banks & Payment Providers managing KYC/AML wallets -> (3) Dual Settlement Split: High-Value Transfers (> $500) logged with regulated identity tokens vs Low-Value Offline Hardware Wallets (< $500) settled via Zero-Knowledge cryptographic vouchers.',
    prompt: `You should spend about 20 minutes on this task.

The architectural diagram illustrates a two-tier Central Bank Digital Currency (CBDC) retail payment system balancing banking stability with tiered transaction privacy:

Stage 1: Central Bank core ledger mints sovereign CBDC liabilities and distributes wholesale liquidity reserves strictly to licensed commercial banks (preventing direct central-bank retail deposit hoarding).
Stage 2: Commercial banks and regulated fintech providers onboard citizens via KYC verification and issue mobile or hardware CBDC wallets capped at $5,000 balance.
Stage 3 (Threshold Router): Transactions automatically split by value:
• Path A (> $500): Cleared online via commercial bank nodes with encrypted regulatory audit tags for anti-money-laundering compliance.
• Path B (≤ $500 / Offline Mode): Executed peer-to-peer between secure hardware chips using zero-knowledge cryptographic vouchers—mirroring cash anonymity without central transaction tracking.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
    modelAnswer: `The architectural diagram illustrates a two-tier Central Bank Digital Currency (CBDC) framework designed to protect commercial bank intermediation while distinguishing regulatory oversight for large transfers from cash-like privacy for small everyday payments.

Overall, the central bank restricts direct issuance to wholesale financial intermediaries rather than individual consumers, while an automated value-based router directs higher-value transfers through auditable compliance rails and low-value payments through zero-knowledge offline hardware tokens.

At the top tier, the central bank issues sovereign digital liabilities exclusively to licensed commercial banks and regulated payment providers, which conduct mandatory customer KYC onboarding and enforce $5,000 individual wallet holding caps to deter bank-run deposit flight.

At transaction execution, retail payments bifurcate cleanly according to value thresholds. Transfers exceeding $500 clear online across commercial bank nodes carrying encrypted anti-money-laundering audit metadata for regulatory traceability. Conversely, everyday purchases of $500 or less—including offline payments without network coverage—settle peer-to-peer between secure hardware chips using zero-knowledge cryptographic vouchers, preserving cash-equivalent personal privacy without central ledger surveillance.`
  }),
};
