/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const WRITING_BATCH_01: TestItem[] = [
  // =========================================================================
  // EASY TIER: Practice 1-5
  // =========================================================================
  {
    id: 'cd_writing_p1',
    testNumber: 1,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 1: Academic Task 1: Energy Consumption by Source in UK (2010-2024)',
    description: 'Easy-tier Academic Task 1 report presenting clean three-year energy figures across four power sources.',
    durationMinutes: 20,
    totalQuestions: 1,
    minWords: 150,
    writingData: {
      id: 'cd_writing_p1',
      taskNumber: 1,
      title: 'CD-IELTS Writing Practice 1: Academic Task 1: Energy Consumption by Source in UK (2010-2024)',
      courseType: 'ielts_academic',
      chartType: 'bar_chart',
      chartDataSummary: 'UK Electricity Supply Share (%): Coal (2010: 28%, 2017: 7%, 2024: 0%), Natural Gas (2010: 46%, 2017: 40%, 2024: 30%), Nuclear (2010: 19%, 2017: 23%, 2024: 17%), Renewables (2010: 7%, 2017: 30%, 2024: 53%).',
      prompt: `You should spend about 20 minutes on this task.

The bar chart below compares the percentage share of United Kingdom electricity generated from four major sources in 2010, 2017, and 2024:

• Coal: 28% (2010) → 7% (2017) → 0% (2024)
• Natural Gas: 46% (2010) → 40% (2017) → 30% (2024)
• Nuclear Power: 19% (2010) → 23% (2017) → 17% (2024)
• Renewables (Wind, Solar & Hydro): 7% (2010) → 30% (2017) → 53% (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The bar chart compares the proportions of United Kingdom electricity supplied by coal, natural gas, nuclear power, and renewable sources across three years: 2010, 2017, and 2024.

Overall, the period witnessed a decisive shift away from fossil fuels toward clean generation. Renewable energy expanded dramatically to become the country's primary electricity provider by 2024, whereas coal was phased out completely.

In 2010, fossil fuels dominated UK electricity generation, with natural gas leading at 46% and coal contributing a substantial 28%. Over the next fourteen years, however, both sources fell steadily. Natural gas declined to 40% in 2017 and dropped further to 30% in 2024. Coal experienced an even sharper collapse, plummeting to just 7% in 2017 before reaching 0% in 2024.

Conversely, renewable electricity surged more than sevenfold across the timeframe. Starting from a modest 7% share in 2010, renewables jumped to 30% in 2017 and accounted for an absolute majority of 53% by 2024. Meanwhile, nuclear power remained relatively stable, rising slightly from 19% in 2010 to 23% in 2017 before edging down to 17% in 2024.`
    }
  },
  {
    id: 'cd_writing_p2',
    testNumber: 2,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 2: Academic Task 2: Free Public Transit vs Highway Expansion',
    description: 'Easy-tier Academic Task 2 opinion essay comparing free buses and trains against building wider city roads.',
    durationMinutes: 40,
    totalQuestions: 1,
    minWords: 250,
    writingData: {
      id: 'cd_writing_p2',
      taskNumber: 2,
      title: 'CD-IELTS Writing Practice 2: Academic Task 2: Free Public Transit vs Highway Expansion',
      courseType: 'ielts_academic',
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

In many growing cities, traffic congestion causes daily delays and heavy air pollution. Some people think governments should spend public money making buses and trains completely free for passengers, while others believe building wider highways is a better solution.

Do you think making public transport free is a better approach than widening highways?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
      minWords: 250,
      suggestedMinutes: 40,
      modelAnswer: `Urban traffic delays waste millions of productive hours every week and damage residents' respiratory health. While widening multi-lane highways appears at first glance to offer faster commutes, I strongly believe that investing public funds in free, reliable buses and trains provides a far smarter long-term solution.

Constructing wider roads rarely cures congestion for more than a brief period. When city planners add extra highway lanes, daily driving temporarily feels quicker, which tempts commuters who previously rode trains or walked to purchase private cars instead. Within a few years, those extra lanes fill to capacity once more, leaving neighborhoods saddled with louder traffic noise, higher road-maintenance bills, and worse vehicle emissions. Expanding concrete junctions also forces cities to demolish green parks and residential blocks, permanently shrinking walkable public space.

By contrast, waiving passenger fares on clean buses and trains attacks congestion at its root by moving far more travelers inside minimal street space. A single city bus removes roughly forty private cars from rush-hour streets, while an underground train replaces hundreds. Furthermore, zero-fare transit relieves low-income households and university students from steep monthly ticket expenses, improving equal access to jobs and schools across city districts. When Tallinn in Estonia and Luxembourg introduced free public transport, passenger numbers climbed noticeably without worsening urban parking shortages. Of course, free fares work best only when governments simultaneously keep buses frequent, clean, and punctual across outer suburbs.

In conclusion, widening highways merely invites more private vehicles onto urban streets, whereas funding free and dependable public transit moves citizens cleanly, fairly, and sustainably.`
    }
  },
  {
    id: 'cd_writing_p3',
    testNumber: 3,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 3: Academic Task 1: Water Filtration & Desalination Plant Process',
    description: 'Easy-tier Academic Task 1 sequential 6-stage process diagram turning ocean water into safe tap water.',
    durationMinutes: 20,
    totalQuestions: 1,
    minWords: 150,
    writingData: {
      id: 'cd_writing_p3',
      taskNumber: 1,
      title: 'CD-IELTS Writing Practice 3: Academic Task 1: Water Filtration & Desalination Plant Process',
      courseType: 'ielts_academic',
      chartType: 'process_diagram',
      chartDataSummary: 'Linear 6-stage desalination process: (1) Offshore Sea Intake pipe -> (2) Coarse Sand & Mesh Screen removing seaweed/sand -> (3) High-Pressure Pumps -> (4) Reverse-Osmosis Membrane tubes separating fresh permeate from salty brine -> (5) Brine Dilution Pipe back to open ocean -> (6) Post-Treatment Mineral & Chlorine Tank -> Municipal Storage Tower.',
      prompt: `You should spend about 20 minutes on this task.

The process diagram below outlines six sequential stages in a coastal seawater desalination plant:

Stage 1: Deep offshore pipe draws raw seawater into the coastal facility.
Stage 2: Pre-treatment coarse mesh screens and sand beds trap seaweed, shells, and mud.
Stage 3: Electric high-pressure pumps force clean saltwater into cylinder tubes.
Stage 4: Reverse-osmosis semi-permeable membranes separate fresh water from dissolved salt.
Stage 5: Leftover concentrated salt brine returns through a deep diffuser pipe into the open sea.
Stage 6: Fresh water passes into a conditioning tank for essential minerals and mild chlorine before entering town storage towers.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The diagram illustrates the six linear stages through which coastal seawater is filtered, desalinated, and conditioned for municipal drinking supply.

Overall, the process converts raw ocean water into potable household water via physical screening, high-pressure membrane separation, and chemical balancing, while returning concentrated salt safely back to the sea.

Initially, raw seawater is drawn from the ocean through an offshore intake pipe into pre-treatment basins. Here, coarse mesh screens and multi-layer sand beds trap large solid debris such as seaweed, shell fragments, and suspended mud particles before delicate machinery is reached. Next, electric high-pressure pumps accelerate the screened saltwater directly into rows of cylindrical reverse-osmosis chambers.

Inside these chambers, semi-permeable membranes block dissolved salt ions while allowing pure freshwater molecules to pass through. The process splits the flow into two streams: leftover salty brine is piped offshore through deep diffuser nozzles to dilute harmlessly in ocean currents, whereas separated fresh water advances to a conditioning tank. At this final stage, trace minerals and mild chlorine are added for taste and hygiene before purified water is pumped into municipal storage towers.`
    }
  },
  {
    id: 'cd_writing_p4',
    testNumber: 4,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 4: Academic Task 2: Artificial Intelligence in Medical Diagnosis',
    description: 'Easy-tier Academic Task 2 essay evaluating automated diagnostic software supporting doctors.',
    durationMinutes: 40,
    totalQuestions: 1,
    minWords: 250,
    writingData: {
      id: 'cd_writing_p4',
      taskNumber: 2,
      title: 'CD-IELTS Writing Practice 4: Academic Task 2: Artificial Intelligence in Medical Diagnosis',
      courseType: 'ielts_academic',
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Hospitals around the world increasingly use artificial intelligence software to scan X-rays and detect early signs of illness faster than human specialists. Some people fear this reduces human care, while others view it as a helpful breakthrough.

Do the advantages of using artificial intelligence in medical diagnosis outweigh the disadvantages?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
      minWords: 250,
      suggestedMinutes: 40,
      modelAnswer: `Computer algorithms capable of reading medical scans in seconds have become valuable assistants inside modern clinics. Although over-reliance on automated software carries real risks if human oversight weakens, I believe the diagnostic benefits—especially early disease detection and relief for overworked staff—clearly outweigh the drawbacks.

On the negative side, skeptics raise fair worries regarding accountability and patient trust. Software models lack human empathy and cannot comfort anxious families or notice subtle emotional cues during a hospital consultation. Moreover, if a diagnostic program overlooks a rare tumor because its training scans came mostly from a different region or age group, patients may suffer harmful treatment delays. Equally concerning, unclear software errors can create legal confusion over whether hospitals or technology vendors bear responsibility when mistakes happen. For this reason, automated programs must never replace qualified physicians when making final clinical decisions.

Nevertheless, the practical advantages of artificial intelligence as a second pair of eyes are remarkable. Human radiologists frequently review hundreds of chest scans during long hospital shifts, and natural visual fatigue raises error rates late at night. Diagnostic software never tires and can highlight tiny suspicious spots on mammograms or eye scans within moments, enabling doctors to treat conditions months earlier when recovery chances are highest. Furthermore, rural clinics that lack specialist radiologists can upload images securely to diagnostic platforms and receive accurate initial alerts within minutes.

In conclusion, while final diagnoses and compassionate treatment plans must always remain in the hands of trained doctors, artificial intelligence dramatically improves diagnostic speed and accuracy, making its overall impact overwhelmingly positive.`
    }
  },
  {
    id: 'cd_writing_p5',
    testNumber: 5,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 5: Academic Task 1: University Budget Allocation Changes (2000 vs 2025)',
    description: 'Easy-tier Academic Task 1 dual pie charts comparing five university spending categories in 2000 and 2025.',
    durationMinutes: 20,
    totalQuestions: 1,
    minWords: 150,
    writingData: {
      id: 'cd_writing_p5',
      taskNumber: 1,
      title: 'CD-IELTS Writing Practice 5: Academic Task 1: University Budget Allocation Changes (2000 vs 2025)',
      courseType: 'ielts_academic',
      chartType: 'pie_chart',
      chartDataSummary: 'University Annual Budget Shares (2000 vs 2025): Faculty Salaries (46% -> 38%), Digital Infrastructure & Software (8% -> 24%), Scientific Research Labs (22% -> 21%), Campus Buildings & Maintenance (15% -> 9%), Student Scholarships & Welfare (9% -> 8%).',
      prompt: `You should spend about 20 minutes on this task.

The two pie charts below show how a public university divided its annual operating budget across five categories in 2000 and 2025:

• Faculty & Teaching Salaries: 46% (2000) → 38% (2025)
• Digital Infrastructure & Software: 8% (2000) → 24% (2025)
• Scientific Research Laboratories: 22% (2000) → 21% (2025)
• Campus Buildings & Maintenance: 15% (2000) → 9% (2025)
• Student Scholarships & Welfare: 9% (2000) → 8% (2025)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The two pie charts compare the distribution of an annual university budget across five expenditure categories between 2000 and 2025.

Overall, while faculty salaries remained the largest single spending area in both years, the most striking change was a threefold surge in funding for digital infrastructure and software, offset by noticeable cuts in salary and building maintenance shares.

In 2000, teaching salaries absorbed nearly half of the university's entire budget at 46%, whereas digital infrastructure claimed the smallest slice at merely 8%. By 2025, however, spending on computing systems and software had climbed dramatically to 24%, surpassing both research laboratories and building upkeep to rank second overall. Conversely, faculty salaries dropped by eight percentage points to 38%, while campus buildings and maintenance declined from 15% to 9%.

By comparison, the remaining two categories saw very minor shifts across the twenty-five-year interval. Funding dedicated to scientific research laboratories remained virtually unchanged, edging down just one percentage point from 22% to 21%. Similarly, student scholarships and welfare held almost steady, moving marginally from 9% in 2000 to 8% in 2025.`
    }
  },

  // =========================================================================
  // MODERATE TIER: Practice 6-10
  // =========================================================================
  {
    id: 'cd_writing_p6',
    testNumber: 6,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 6: Academic Task 2: Plastic Packaging Taxes on Consumer Goods',
    description: 'Moderate-tier Academic Task 2 essay balancing environmental incentives against low-income grocery affordability.',
    durationMinutes: 40,
    totalQuestions: 1,
    minWords: 250,
    writingData: {
      id: 'cd_writing_p6',
      taskNumber: 2,
      title: 'CD-IELTS Writing Practice 6: Academic Task 2: Plastic Packaging Taxes on Consumer Goods',
      courseType: 'ielts_academic',
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Some policymakers propose heavy taxes on manufacturers using virgin single-use plastic packaging for groceries and household items, while consumer advocates argue that higher compliance costs will inflate food bills for struggling families.

Discuss both these views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
      minWords: 250,
      suggestedMinutes: 40,
      modelAnswer: `Single-use plastic packaging keeps retail shelves hygienic and lightweight, yet clogs municipal landfills and marine ecosystems for centuries. While consumer advocates rightly caution against regressive price spikes on basic household staples, I contend that well-designed packaging taxes on virgin plastics—paired with exemptions for recycled content—remain indispensable to drive corporate redesign.

On the one hand, critics warn that broad packaging levies disproportionately burden lower-income shoppers. When food conglomerates face sudden tax surcharges on shrink-wrapped produce, bottled cooking oil, and frozen staples, firms rarely absorb reduced profit margins quietly; instead, costs pass straight to supermarket checkout totals. For families allocating a third of monthly earnings to groceries, even modest packaging surcharges tighten household budgets while offering few affordable unpackaged alternatives in suburban supermarkets.

On the other hand, leaving single-use packaging untaxed imposes far greater hidden environmental and municipal cleanup costs on society as a whole. Virgin petrochemical plastics stay artificially cheap solely because manufacturers pay nothing for downstream incineration emissions, river microplastics, and overflowing coastal dumps. Crucially, taxing strictly non-recycled virgin polymers rather than packaging altogether gives manufacturers a lucrative escape route: switching to refillable containers, molded fiber trays, or high-percentage post-consumer recycled resin eliminates tax liability without inflating shelf prices indefinitely. Experience in European jurisdictions imposing recycled-content thresholds shows rapid packaging innovation within three years once voluntary pledges are replaced by financial penalties.

In conclusion, although indiscriminate flat levies could squeeze household food budgets unfairly, targeted taxes on virgin single-use plastics—coupled with rebates supporting reusable grocery stations—effectively align corporate manufacturing incentives with long-term ecological health.`
    }
  },
  {
    id: 'cd_practice_7',
    testNumber: 7,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 7: Academic Task 2: Remote Telecommuting vs Traditional Office Culture',
    description: 'Moderate-tier Academic Task 2 essay evaluating hybrid work, mentorship erosion, and work-life autonomy.',
    durationMinutes: 40,
    totalQuestions: 1,
    minWords: 250,
    writingData: {
      id: 'cd_practice_7',
      taskNumber: 2,
      title: 'CD-IELTS Writing Practice 7: Academic Task 2: Remote Telecommuting vs Traditional Office Culture',
      courseType: 'ielts_academic',
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Permanent remote telecommuting allows professionals greater geographic freedom and fewer commuting hours, whereas critics argue that empty offices weaken mentoring for junior staff and erode spontaneous collaboration.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
      minWords: 250,
      suggestedMinutes: 40,
      modelAnswer: `The rapid normalization of remote knowledge work has sparked an enduring debate over the future purpose of physical offices. Although distributed working unlocks substantial personal autonomy and geographic flexibility, I believe that entirely abandoning shared workplaces compromises junior career development and cross-team innovation, making structured hybrid schedules the soundest organizational model.

Proponents of full-time remote work point to tangible productivity and lifestyle gains. Eliminating two hours of crowded daily commuting restores energy for regular exercise, family caregiving, and quiet analytical concentration uninterrupted by noisy open-plan office chatter. Moreover, companies unbound by narrow local commuter belts can recruit specialized talent across regional towns while reducing expensive downtown real-estate footprints and commercial heating or cooling emissions. For mid-career specialists whose duties require deep independent analysis, rigid daily attendance rules often waste both productive time and corporate resources.

Conversely, defenders of physical office culture emphasize intangible social learning that scheduled video calls struggle to replicate. Early-career graduates typically absorb unwritten professional judgment, client negotiation etiquette, and quick troubleshooting habits simply by overhearing seasoned colleagues at adjacent desks. When every minor workplace question requires booking a formal thirty-minute calendar slot, spontaneous hallway problem-solving vanishes, leaving new hires isolated, slow to integrate, and hesitant to seek constructive feedback during stressful project deadlines.

In conclusion, treating in-person attendance and remote autonomy as mutually exclusive extremes overlooks the clear merits of structured hybrid models. Designating two or three shared office days weekly for active mentoring, team workshops, and collaborative design—while reserving quiet home days for focused individual drafting—captures the strongest advantages of both systems.`
    }
  },
  {
    id: 'cd_writing_p8',
    testNumber: 8,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 8: Academic Task 1: Coastal City Port Redevelopment Map (1995 vs Present)',
    description: 'Moderate-tier Academic Task 1 dual-era map comparison detailing industrial waterfront conversion into civic/leisure zones.',
    durationMinutes: 20,
    totalQuestions: 1,
    minWords: 150,
    writingData: {
      id: 'cd_writing_p8',
      taskNumber: 1,
      title: 'CD-IELTS Writing Practice 8: Academic Task 1: Coastal City Port Redevelopment Map (1995 vs Present)',
      courseType: 'ielts_academic',
      chartType: 'map',
      chartDataSummary: 'Harbour Bay Map (1995 vs Present): North Coast: 4 Cargo Warehouses & Freight Crane Dock replaced by Maritime Museum, Waterfront Promenade & Public Marina (East Jetty retains Ferry Terminal). Inland: Freight Railway Spur removed -> Tram Light-Rail Loop connecting Station Square; Coal Storage Yard replaced by Coastal Park & Amphitheatre; Old Lighthouse preserved; Pedestrian Footbridge added across River Mouth connecting East Residential District.',
      prompt: `You should spend about 20 minutes on this task.

The two maps below describe structural changes to Harbour Bay Waterfront between 1995 and the present day:

1995 Layout:
• Western Quay: Four corrugated cargo warehouses, twin industrial crane docks, and an unpaved coal storage yard north of the coastal road.
• Transport Links: A single-track freight railway line cutting east-west along the dock wall toward a road bridge; no river crossing near the harbor mouth.
• Eastern Zone: Fishing boat jetties, an old stone lighthouse at the headland, and scattered cottages.

Present-Day Layout:
• Western Quay: Cargo warehouses converted/replaced by a Maritime History Museum, shaded pedestrian promenade, and yacht marina; coal yard replaced by Harbourfront Park and an open-air amphitheater.
• Transport Links: Freight tracks removed and replaced by a light-rail tram line linking Town Station; a curved pedestrian footbridge now spans the river mouth linking the marina directly to the Eastern headland.
• Eastern Zone: Old lighthouse preserved as a lookout café; fishing jetties modernized into a Passenger Ferry Terminal serving island towns.

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The two maps depict the transformation of Harbour Bay Waterfront from an industrial freight port in 1995 into a pedestrian-oriented cultural and leisure precinct today.

Overall, heavy cargo storage, coal yards, and rail freight infrastructure have been systematically cleared to make way for public parks, cultural attractions, passenger transit, and waterfront walkways, while the historic lighthouse remains intact.

Along the western quay, the most extensive redevelopment involved replacing four industrial warehouses and crane docks with a Maritime History Museum, a shaded pedestrian promenade, and a recreational yacht marina. Immediately inland north of the coastal road, the former unpaved coal yard has been landscaped into Harbourfront Park featuring an open-air amphitheater.

Substantial connectivity upgrades also link the two sides of the bay. The original freight railway track along the dock wall has been dismantled and converted into a light-rail tram route connecting to Town Station. On the eastern shore, traditional fishing jetties have been upgraded into a modern Passenger Ferry Terminal, while a newly constructed curved footbridge across the river mouth links eastern residents directly to the western promenade beside the preserved headland lighthouse.`
    }
  },
  {
    id: 'cd_writing_p9',
    testNumber: 9,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 9: Academic Task 2: Preservation of Minority and Indigenous Languages',
    description: 'Moderate-tier Academic Task 2 essay assessing public spending on endangered languages vs global linguistic consolidation.',
    durationMinutes: 40,
    totalQuestions: 1,
    minWords: 250,
    writingData: {
      id: 'cd_writing_p9',
      taskNumber: 2,
      title: 'CD-IELTS Writing Practice 9: Academic Task 2: Preservation of Minority and Indigenous Languages',
      courseType: 'ielts_academic',
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Every year, dozens of minority and indigenous languages with tiny speaker populations vanish permanently. Some argue governments should invest heavily in bilingual schools and media to keep endangered languages alive, whereas others claim resources are better spent teaching widely spoken global languages for economic opportunity.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
      minWords: 250,
      suggestedMinutes: 40,
      modelAnswer: `Rapid urbanization and global digital media have accelerated the decline of hundreds of regional and indigenous languages. While some economists argue that prioritizing a handful of international tongues boosts trade efficiency and workforce mobility, I believe public investment in preserving endangered languages yields irreplaceable cultural, ecological, and cognitive benefits without blocking fluency in global languages.

Those favoring linguistic consolidation highlight practical fiscal constraints. Translating civic documents, training specialist teachers, and subsidizing television broadcasts for a language spoken by only a few thousand villagers consumes educational funds that could otherwise equip rural schools with modern science laboratories or universal English and Mandarin fluency. From this utilitarian standpoint, shared dominant languages streamline hospital healthcare delivery, national legal administration, and youth employment across competitive metropolitan job markets.

However, treating heritage language preservation and global language education as incompatible rivals ignores abundant evidence from successful bilingual regions worldwide. Every indigenous vocabulary encodes centuries of localized botanical knowledge, oral jurisprudence, and ecological wisdom regarding drought cycles or medicinal plants that vanishes permanently once replaced by imported idioms. Moreover, programs such as Welsh-medium schooling in Britain and Maori language immersion nests in New Zealand demonstrate that children raised fluently bilingual match or exceed monolingual peers in academic attainment while retaining deep community dignity and strong intergenerational family bonds.

In conclusion, although mastering major global languages clearly opens international career pathways, abandoning minority languages sacrifices living human heritage needlessly. Dual-language schooling and digital oral archives provide an affordable bridge honoring both ancestral identity and modern economic participation.`
    }
  },
  {
    id: 'cd_writing_p10',
    testNumber: 10,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 10: Academic Task 1: International Student Enrolment in Canada & Australia',
    description: 'Moderate-tier Academic Task 1 comparative line graph tracking dual trajectories and a crossover peak (2014–2024).',
    durationMinutes: 20,
    totalQuestions: 1,
    minWords: 150,
    writingData: {
      id: 'cd_writing_p10',
      taskNumber: 1,
      title: 'CD-IELTS Writing Practice 10: Academic Task 1: International Student Enrolment in Canada & Australia',
      courseType: 'ielts_academic',
      chartType: 'line_graph',
      chartDataSummary: 'International Higher-Ed Enrolment (Thousands, 2014–2024): Australia (2014: 260k, 2018: 390k, 2020: 340k dip, 2022: 310k trough, 2024: 440k rebound); Canada (2014: 185k, 2018: 310k, 2020: 345k steady, 2022: 495k surge surpassing Australia, 2024: 430k slight cap contraction).',
      prompt: `You should spend about 20 minutes on this task.

The line graph below shows annual international higher-education student enrolments (in thousands) in Canada and Australia between 2014 and 2024:

• Australia: 260k (2014) → 390k (2018) → 340k (2020) → 310k (2022) → 440k (2024)
• Canada: 185k (2014) → 310k (2018) → 345k (2020) → 495k (2022) → 430k (2024)

Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The line graph compares annual international student enrolments across higher-education institutions in Australia and Canada over a ten-year period from 2014 to 2024.

Overall, both nations recorded substantial net growth in overseas student numbers across the decade, though their trajectories diverged sharply after 2018 before reconverging near 435,000 in 2024.

Between 2014 and 2018, Australia maintained a clear lead over Canada, with both countries expanding in parallel. Australian enrolments climbed steadily from 260,000 in 2014 to 390,000 in 2018, consistently outpacing Canada, which rose over the same interval from 185,000 to 310,000.

From 2020 onward, however, trends reversed twice. During international border closures, Australian numbers contracted noticeably to 340,000 in 2020 and hit a trough of 310,000 in 2022, whereas Canadian enrolments continued climbing, overtaking Australia in 2020 (345,000) and peaking dramatically at 495,000 in 2022. In the final two years, Australia rebounded strongly to reclaim a narrow edge at 440,000 by 2024, while Canada experienced a modest policy-driven decline to 430,000.`
    }
  }
];
