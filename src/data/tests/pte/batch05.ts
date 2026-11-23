/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const PTE_BATCH_05: TestItem[] = [
  // =========================================================================
  // MOCKS 11-15: MODERATE FULL MOCKS
  // =========================================================================
  {
    id: 'pte_mock_11',
    testNumber: 11,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #11',
    description: 'Moderate-tier complete 5-task Pearson mock test covering desalination brine, seminar scheduling, university enrollment shifts, acoustic city maps, and open-access science.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_11_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Ecological Risks of Desalination Brine Discharge',
        prompt: 'Reverse-osmosis desalination plants provide drought-stricken coastal cities with reliable drinking water, yet expel concentrated salt brine back into shallow bays. Because dense brine sinks rapidly along the seabed, engineers now install multi-port diffuser nozzles that dilute salt plumes safely before bottom-dwelling seagrass meadows suffocate.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Smooth phrasing and crisp pronunciation of "reverse-osmosis", "concentrated", "seagrass".'
      },
      {
        id: 'pte_mock_item_11_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Humanities Colloquium',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Guest lectures originally scheduled for Thursday afternoon were relocated to Hall Four.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (12 words) — Preserve passive construction and proper location.'
      },
      {
        id: 'pte_mock_item_11_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Undergraduate Faculty Enrolments (2014 vs 2024)',
        prompt: 'Look at the comparative chart below. In 25 seconds, describe the shifting student enrolments across faculties.',
        imageDescription: 'Grouped Bar Chart — University Enrolments (Thousands): Computer Science jumped from 1.8k to 4.9k; Health Sciences rose from 3.1k to 4.2k; Business held flat (3.6k vs 3.5k); Pure Humanities declined from 2.9k to 1.7k.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Contrast surge in Computing (1.8k to 4.9k) against decline in Humanities (2.9k to 1.7k).'
      },
      {
        id: 'pte_mock_item_11_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Noise Pollution and Songbird Vocal Shifts',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nBioacoustic monitoring reveals that male songbirds nesting beside loud urban expressways sing at noticeably higher pitches than woodland members of the same species so their territorial calls stay audible above low-frequency engine rumble. Although shifting frequency preserves short-range communication, female listeners frequently judge higher-pitched melodies as weaker vigor signals, illustrating how highway noise alters both wildlife behavior and mate selection.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Summarize urban pitch shift adaptation and unintended reproductive penalty.'
      },
      {
        id: 'pte_mock_item_11_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Publicly Funded Research Behind Academic Paywalls',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"Scientific studies funded by taxpayer grants are frequently published in subscription journals inaccessible to ordinary citizens and small clinics. Should governments mandate immediate free open-access publication for all publicly funded research?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Weigh open scientific diffusion against editorial peer-review publishing costs, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_12',
    testNumber: 12,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #12',
    description: 'Moderate-tier complete 5-task Pearson mock test covering thermal brick storage, statistical bias, reservoir evaporation, circadian lighting, and preventive healthcare.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_12_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - High-Temperature Thermal Bricks for Industrial Heat',
        prompt: 'While public debates often focus on household electricity, heavy industries such as cement and glass require continuous extreme heat exceeding one thousand degrees. Thermal storage systems convert surplus daytime wind power into radiant heat stored inside insulated refractory firebricks, releasing steady industrial steam whenever renewable output drops.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Maintain phrasing clarity through technical process description.'
      },
      {
        id: 'pte_mock_item_12_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Quantitative Methods Note',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Sampling bias frequently skews online consumer surveys unless researchers balance demographic quotas carefully.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (13 words) — Retain conditional clause accurately.'
      },
      {
        id: 'pte_mock_item_12_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Municipal Reservoir Loss via Evaporation vs Savings',
        prompt: 'Look at the chart below. In 25 seconds, describe the annual water savings achieved by floating solar covers.',
        imageDescription: 'Bar Chart — Annual Million Liters Saved vs Power Generated across 3 Reservoirs: Reservoir Alpha = 410M L saved / 12 GWh; Beta = 680M L saved / 21 GWh; Gamma = 295M L saved / 8.5 GWh; shaded water remained 4°C cooler, curbing toxic algal blooms.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Highlight highest performer (Beta: 680M L, 21 GWh) and secondary ecological benefit.'
      },
      {
        id: 'pte_mock_item_12_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Blue-Spectrum Streetlights and Insect Nocturnal Pollinators',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nMunicipalities replacing amber sodium streetlights with bright white light-emitting diodes lowered electric utility expenses by half, yet entomologists found unexpected ecological collateral damage. Nocturnal moths—vital nighttime pollinators of wild clover and orchard crops—cluster fatally around cool blue-rich LEDs rather than foraging across meadows, prompting conservation lighting designers to install shielded warm-amber filters that cut power bills without disrupting nocturnal pollination.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Synthesize energy cost benefit, moth disruption, and amber shielding resolution.'
      },
      {
        id: 'pte_mock_item_12_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Sugar Taxes vs Public Health Education',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"To curb rising obesity and diabetes rates, some governments impose steep taxes on sweetened beverages rather than relying solely on nutrition labeling. Are fiscal food taxes fairer and more effective than educational campaigns?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Compare price incentives, regressivity concerns, and nutrition literacy, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_13',
    testNumber: 13,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #13',
    description: 'Moderate-tier complete 5-task Pearson mock test covering passive cooling architecture, laboratory notebooks, semiconductor water use, tidal marshes, and vocational training.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_13_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Vernacular Passive Cooling in Desert Architecture',
        prompt: 'Centuries before mechanical air conditioners existed, builders across arid Middle Eastern towns engineered wind-catcher towers atop thick mud-brick homes. Cool night breezes channeled downward over shaded courtyard fountains circulated naturally through thick thermal walls, keeping indoor living quarters remarkably comfortable throughout blazing summer afternoons.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Steady rhythm across historical-engineering description.'
      },
      {
        id: 'pte_mock_item_13_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Materials Engineering Seminar',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Ceramic turbine blades tolerate higher combustion temperatures without bending under sustained mechanical stress.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (13 words) — Retain exact technical vocabulary.'
      },
      {
        id: 'pte_mock_item_13_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Corporate Cloud Migration Barriers Survey',
        prompt: 'Look at the survey bar chart below. In 25 seconds, describe the primary obstacles reported by IT directors.',
        imageDescription: 'Ranked Survey Chart (Multiple Responses Permitted, %): Data Security Compliance = 64%; Legacy Software Incompatibility = 51%; Staff Skills Shortage = 43%; Unexpected Bandwidth Costs = 29%; Vendor Lock-In Concerns = 22%.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Report top obstacle (Security 64%), second (Legacy systems 51%), and lowest (Vendor lock-in 22%).'
      },
      {
        id: 'pte_mock_item_13_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Saltwater Marsh Carbon Storage',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nCoastal salt marshes sequester carbon inside waterlogged peat sediments up to ten times faster per hectare than mature tropical forests because oxygen-poor tidal mud drastically slows microbial decay. However, reclaiming estuarine marshes for coastal highways and seawalls exposes centuries of buried peat to air, abruptly flipping these vital coastal ecosystems from long-term carbon sinks into active greenhouse gas emitters.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Contrast rapid anaerobic peat carbon storage against drainage emissions reversal.'
      },
      {
        id: 'pte_mock_item_13_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Vocational Apprenticeships vs University Degrees',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"Many employers argue that practical paid apprenticeships prepare school-leavers better for skilled trades and modern industry than traditional three-year university degrees. Discuss both routes and state which deserves greater public funding."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Weigh debt-free applied trades against theoretical research degrees, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_14',
    testNumber: 14,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #14',
    description: 'Moderate-tier complete 5-task Pearson mock test covering kelp aquaculture, interlibrary scans, urban heat gradients, archival film decay, and civic voting.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_14_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Regenerative Kelp Farming in Temperate Bays',
        prompt: 'Offshore kelp aquaculture requires zero freshwater irrigation, arable soil, or synthetic fertilizer, drawing nutrients directly from coastal tidal currents. As giant sugar kelp fronds grow up to thirty centimeters daily, they absorb excess agricultural nitrogen runoff while dampening coastal wave erosion and sheltering juvenile shellfish beds.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Smooth phrasing across listing and participial clauses.'
      },
      {
        id: 'pte_mock_item_14_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Inter-Library Archival Policy',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Scanned microfiche newspapers from neighboring archives typically arrive within two business days.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (12 words) — Clear pronunciation of "microfiche" and plural endings.'
      },
      {
        id: 'pte_mock_item_14_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Surface Temperature Across Urban Land Zones',
        prompt: 'Look at the temperature profile below. In 25 seconds, describe the afternoon heat pattern across city zones.',
        imageDescription: 'Profile Line Chart — Afternoon Surface Temp (°C): Rural Farmland = 27°C; Suburban Tree Canopy = 29°C; Downtown Commercial Core = 37°C (Peak); Asphalt Industrial Warehouse Park = 39°C (Highest Peak); City Riverfront Park = 26°C (Lowest Dip).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Identify coolest zone (Riverfront Park 26°C) vs hottest zone (Warehouse Park 39°C, 13°C spread).'
      },
      {
        id: 'pte_mock_item_14_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Preserving Nitrate Cinema Reels Digitally',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nEarly twentieth-century motion pictures recorded on cellulose nitrate film stock offer irreplaceable historical glimpses of vanished streetscapes, yet chemically decompose into flammable dust even inside cooled vaults. While high-resolution digital scanning preserves frame imagery indefinitely, film archivists emphasize maintaining cold analog master copies because rapidly changing computer file formats risk becoming unreadable sooner than properly stored physical reels.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Balance chemical decay of nitrate film with obsolescence risk of purely digital storage.'
      },
      {
        id: 'pte_mock_item_14_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Compulsory Voting in Democratic Elections',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"Several democratic countries legally require eligible citizens to cast ballots in national elections or pay a modest fine. Does mandatory voting strengthen civic representation or violate individual freedom of choice?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Evaluate representative legitimacy vs individual liberty, 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_15',
    testNumber: 15,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #15',
    description: 'Moderate-tier complete 5-task Pearson mock test covering smart-grid storage, dissertation abstracts, transit mode share, urban rewilding, and remote medical care.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_15_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Bidirectional Charging in Electric Vehicle Fleets',
        prompt: 'Because private commuter vehicles sit parked over ninety percent of the day, bidirectional battery chargers can turn electric cars into distributed neighborhood power reserves. During brief evening peak demand spikes, parked vehicles sell stored midday solar electricity back to the utility grid before recharging overnight on inexpensive surplus wind power.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Natural cadence across "bidirectional", "distributed", "surplus".'
      },
      {
        id: 'pte_mock_item_15_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Graduate Thesis Defense',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Doctoral candidates must upload final thesis abstracts two weeks prior to oral defense.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (13 words) — Preserve exact sequence and prepositions.'
      },
      {
        id: 'pte_mock_item_15_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Commuter Mode Split in Three European Capitals',
        prompt: 'Look at the stacked bar chart below. In 25 seconds, contrast commuting patterns across the three cities.',
        imageDescription: 'Stacked Bar Chart (% Trips): City A (Amsterdam-style) = 42% Bicycle, 28% Transit, 18% Walk, 12% Car; City B (Zurich-style) = 14% Bicycle, 54% Transit, 19% Walk, 13% Car; City C (Car-reliant Hub) = 6% Bicycle, 24% Transit, 11% Walk, 59% Car.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Contrast active/transit dominance in Cities A & B (>85%) against private car dominance in City C (59%).'
      },
      {
        id: 'pte_mock_item_15_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Urban Pocket Meadows vs Closely Mown Lawns',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nReplacing ornamental city grass lawns with unmown native wildflower meadows cuts municipal diesel mowing expenses while boosting solitary bee and butterfly populations threefold within two summers. Because tidy lawn traditions often prompt early resident complaints about perceived neglect, parks departments now mow crisp border strips around wildflower plots and post educational signs, turning wild biodiversity corridors into welcomed civic landscapes.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Link cost/pollinator gains with aesthetic resistance overcome by mown borders and signage.'
      },
      {
        id: 'pte_mock_item_15_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Telemedicine Consultations for Rural Clinics',
        prompt: 'You have 20 minutes to write an essay (200-300 words):\n"Remote video medical consultations increasingly substitute for specialist hospital visits in isolated rural towns. Discuss the benefits of telemedicine for patient equity alongside the diagnostic limitations of non-physical examinations."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Balance rural access savings against physical diagnostic limits and connectivity gaps, 200-300 words.'
      }
    ]
  },

  // =========================================================================
  // MOCKS 16-20: VERY DIFFICULT FULL MOCKS
  // =========================================================================
  {
    id: 'pte_mock_16',
    testNumber: 16,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #16',
    description: 'Very Difficult complete 5-task Pearson mock test featuring dense academic syntax, long repeat sentences, multivariate data synthesis, and policy essays.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_16_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Epigenetic Plasticity and Transgenerational Stress Adaptation',
        prompt: 'Whereas classical Mendelian genetics attributes heritable traits exclusively to invariant nucleotide sequences, contemporary epigenetic research demonstrates that environmental famine, psychological trauma, and toxic exposures alter biochemical methylation tags governing gene expression without mutating underlying DNA. Remarkably, incomplete erasure of these molecular chromatin markers across early mammalian embryogenesis can transmit metabolic predispositions across two subsequent generations, blurring rigid boundaries between evolutionary inheritance and developmental plasticity.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Maintain unbroken pacing across high-density biological lexicon ("epigenetic", "methylation", "embryogenesis", "plasticity").'
      },
      {
        id: 'pte_mock_item_16_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Econometric Causality Seminar',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Spurious longitudinal correlations frequently mislead empirical econometricians unless instrumental variables isolate genuine exogenous policy shocks.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (16 words) — Retain abstract econometric terminology verbatim.'
      },
      {
        id: 'pte_mock_item_16_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Marginal Tax Revenue vs Compliance Elasticity Curves',
        prompt: 'Look at the multi-series econometric chart below. In 25 seconds, synthesize the divergence between nominal rates, collected revenue, and capital flight.',
        imageDescription: 'Triple-Curve Econometric Model (Tax Rate 10%–70%): Statutory Top Rate rises linearly; Effective Collected Revenue traces an inverted parabola peaking at 46% rate (24.5% of GDP) before dipping to 19.2% of GDP at a 70% rate; Meanwhile Offshore Asset Reporting Elasticity accelerates sharply past the 50% inflection point unless paired with multilateral beneficial-ownership registries (which flattened capital flight by 68%).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Synthesize peak revenue inflection (46%), inverted-U revenue decline, and policy-moderated capital flight curve.'
      },
      {
        id: 'pte_mock_item_16_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Jevons Paradox in Computational Efficiency',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nHistorical energy economists first observed through nineteenth-century coal steam engines—a counterintuitive dynamic coined the Jevons Paradox—that whenever engineering breakthroughs reduce the energy cost of performing a task, aggregate consumption frequently rises rather than falls because cheaper power stimulates vast new industrial applications. Modern cloud hyperscalers illustrate an analogous rebound effect: although specialized tensor processors perform neural-network inference with tenfold greater energy efficiency per calculation than earlier chips, plunging unit compute costs have catalyzed ubiquitous integration of generative models across search, video synthesis, and automated coding, driving aggregate data-center electricity demand steeply upward unless clean grid capacity scales concurrently.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Compress Jevons Paradox theory, AI hardware efficiency rebound, and clean grid constraint into ONE tight sentence.'
      },
      {
        id: 'pte_mock_item_16_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Geoengineering Stratospheric Aerosol Injection Governance',
        prompt: 'You have 20 minutes to write an academic argumentative essay (200-300 words):\n"As global warming threatens catastrophic monsoon failures, some climate scientists propose researching stratospheric aerosol injection to temporarily reflect sunlight, while ethicists warn of unilateral deployment, ozone depletion, and abrupt termination shock. Should international treaties impose a moratorium on solar geoengineering or permit strictly governed small-scale field trials?"',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Evaluate asymmetric geopolitical risks, moral hazard, and governance mechanisms within 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_mock_17',
    testNumber: 17,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #17',
    description: 'Very Difficult complete 5-task Pearson mock test covering paleoclimatology isotopes, judicial epistemology, grid inertia, urban housing elasticity, and algorithmic sentencing.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_17_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Oxygen Isotope Ratios in Antarctic Ice Cores',
        prompt: 'Paleoclimatologists reconstruct prehistoric atmospheric temperatures spanning eight hundred millennia by extracting sealed microscopic air bubbles from deep Antarctic ice cores. Because heavier oxygen-eighteen water molecules condense slightly earlier than lighter oxygen-sixteen isotopes as moist polar air cools across ice sheets, subtle isotopic depletion ratios provide an astonishingly precise geological thermometer alongside direct measurements of ancient trapped greenhouse gas concentrations.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Fluent delivery across "paleoclimatologists", "millennia", "isotopic depletion".'
      },
      {
        id: 'pte_mock_item_17_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Constitutional Jurisprudence Lecture',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Procedural judicial deference rarely survives statutory ambiguity when administrative agencies exceed legislatively delegated regulatory boundaries.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (16 words) — Retain abstract legal lexicon and subordination.'
      },
      {
        id: 'pte_mock_item_17_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Synchronous Grid Inertia vs Inverter Penetration Thresholds',
        prompt: 'Look at the multi-axis electrical grid stability diagram below. In 25 seconds, explain the threshold behavior and mitigation shift.',
        imageDescription: 'Dual-Axis Grid Stability Plot: As Non-Synchronous Inverter Share (Solar/Wind) climbs from 20% to 75% of instantaneous load, System Rotational Inertia drops linearly from 420 GWs to 110 GWs; Frequency Nadir drops sharply below safe 49.2 Hz threshold once inverter share breaches 62% under legacy grid-following inverters, whereas Grid-Forming Battery Inverters restore frequency stability to 49.85 Hz even at 85% renewable penetration.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Synthesize inverse inertia decline, 62% critical stability threshold, and grid-forming inverter reversal.'
      },
      {
        id: 'pte_mock_item_17_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Inclusionary Zoning vs Housing Supply Elasticity',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nMunicipalities confronting acute housing affordability crises frequently enact inclusionary zoning mandates requiring private residential developers to reserve fifteen to twenty percent of newly constructed apartments at below-market rents. While such mandates integrate lower-income households into transit-rich neighborhoods without direct municipal cash outlays, empirical urban economics studies indicate that strict unsubsidized quotas enacted in supply-constrained cities can depress overall permitting starts unless accompanied by density bonuses, streamlined environmental approvals, and tax-abatement offsets that preserve feasible project yields.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Capture socio-spatial equity goal, unintended permit contraction, and density/tax offsets in ONE sentence.'
      },
      {
        id: 'pte_mock_item_17_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Proprietary Algorithmic Risk-Assessment in Criminal Bail',
        prompt: 'You have 20 minutes to write an academic argumentative essay (200-300 words):\n"Several court systems deploy proprietary machine-learning risk scores to advise judges on pre-trial bail and sentencing. Proponents cite reduced subjective human inconsistency, whereas legal scholars challenge opaque trade-secret algorithms trained on historically biased arrest records. Evaluate whether algorithmic decision-aids can ever satisfy constitutional due process."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Synthesize statistical consistency, proxy bias, and legal transparency/confrontation rights.'
      }
    ]
  },
  {
    id: 'pte_mock_18',
    testNumber: 18,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #18',
    description: 'Very Difficult complete 5-task Pearson mock test covering CRISPR gene drives, neuroplasticity, sovereign debt restructurings, urban transit induced demand, and antimicrobial stewardship.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_18_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Ecological Safeguards for Synthetic Gene Drives',
        prompt: 'Unlike standard Mendelian modifications inherited by merely half an organism’s offspring, engineered CRISPR gene drives bias chromosomal inheritance upward toward ninety-nine percent, enabling rapid spread through wild mosquito vectors carrying malaria. Because self-propagating alleles could theoretically cross national borders irreversibly, molecular biosafety researchers engineer split daisy-chain drives whose cascading genetic elements extinguish naturally after predetermined generations.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Crisp cadence over complex biotechnology ("Mendelian", "chromosomal", "self-propagating alleles").'
      },
      {
        id: 'pte_mock_item_18_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Sovereign Debt Restructuring Colloquium',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Holdout commercial bondholders frequently delay sovereign debt restructuring negotiations unless collective action clauses bind dissenting creditors.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (16 words) — Maintain exact legal-financial collocations.'
      },
      {
        id: 'pte_mock_item_18_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Highway Capacity Expansion vs Induced Traffic Equilibrium',
        prompt: 'Look at the multi-year longitudinal diagram below. In 25 seconds, explain why lane expansion fails to preserve initial travel-time gains.',
        imageDescription: 'Longitudinal Transportation Equilibrium (Years 0–8 Post-Widening +40% Lanes): Year 0 Baseline Delay Index = 100; Year 1 Immediate Drop = 62 (-38% congestion); Year 3 Behavioral Mode Shift & Suburban Sprawl = 84; Year 6 Latent Demand Saturation = 98; Year 8 Long-Run Equilibrium = 104 (+4% worse delay than pre-widening, alongside +31% total vehicle-kilometers driven).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Articulate short-term relief (62) reversing into induced-demand overshoot (104, +31% VMT).'
      },
      {
        id: 'pte_mock_item_18_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Market Failure in Novel Antibiotic R&D',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nEven as multidrug-resistant bacterial infections cause over a million deaths annually, major pharmaceutical conglomerates have systematically exited novel antibiotic discovery because strict hospital stewardship rightly holds new reserve drugs in rare emergency lockboxes to slow resistance. This prudent public-health restraint starves developers of high-volume sales revenues required to recoup billion-dollar clinical trials, prompting health economists to advocate delinked subscription prizes that pay biotech innovators fixed annual readiness fees independent of pill volume.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Compress antimicrobial stewardship paradox, R&D revenue collapse, and delinked subscription reform into ONE sentence.'
      },
      {
        id: 'pte_mock_item_18_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Synthetic Human Organoid Consciousness & Bioethics',
        prompt: 'You have 20 minutes to write an academic argumentative essay (200-300 words):\n"Advancing stem-cell engineering now enables laboratories to grow vascularized human cerebral organoids exhibiting complex neural oscillations useful for modeling Alzheimer’s disease, while raising unprecedented moral uncertainty regarding potential sentience. Propose a principled regulatory threshold balancing neurotherapeutic breakthroughs against precautionary moral status."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Synthesize biomedical utility, operational markers of sentience, and tiered oversight governance.'
      }
    ]
  },
  {
    id: 'pte_mock_19',
    testNumber: 19,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #19',
    description: 'Very Difficult complete 5-task Pearson mock test covering dark matter gravitational lensing, epistemic echo chambers, central bank liquidity, phage therapy, and cultural restitution.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_19_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Weak Gravitational Lensing and Cosmic Web Cartography',
        prompt: 'Because non-baryonic dark matter neither emits nor absorbs electromagnetic radiation, observational cosmologists map its invisible filamentary scaffolding by measuring minute elliptic distortions imprinted upon light rays traveling from billions of distant background galaxies. Statistical weak-lensing tomography thus reveals how dark-energy acceleration gradually suppresses gravitational clustering across expanding cosmic epochs.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Seamless pronunciation across "non-baryonic", "electromagnetic", "tomography", "filamentary".'
      },
      {
        id: 'pte_mock_item_19_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Computational Sociology Lecture',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Algorithmic engagement ranking amplifies morally outraged partisan rhetoric disproportionately compared with nuanced bipartisan policy deliberation.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (15 words) — Exact word retention under high abstract lexical weight.'
      },
      {
        id: 'pte_mock_item_19_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Central Bank Inflation Targeting vs Wage-Price Spiral Lag',
        prompt: 'Look at the quarterly macroeconomic phase chart below. In 25 seconds, explain the lagged transmission between policy rates, core inflation, and unemployment.',
        imageDescription: 'Lagged Phase Plot (Quarters Q1–Q12): Policy Rate spikes from 1.5% to 5.5% cleanly by Q4; Headline CPI peaks at 8.9% in Q3 before decelerating smoothly to 2.4% by Q10; Sticky Services Core Inflation lags by 4 quarters (peaking at 6.1% in Q6); Unemployment ticks up only after Q5 (3.6% to 5.1% in Q11), demonstrating the classic 4-to-6-quarter monetary transmission lag.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Distinguish fast rate action (Q4) from lagged core inflation (Q6) and delayed labor-market cooling (Q11).'
      },
      {
        id: 'pte_mock_item_19_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Bacteriophage Co-Evolution Against Bacterial Biofilms',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nStatic chemical antibiotics steadily lose efficacy as bacteria mutate efflux pumps and encase colonies inside impenetrable polysaccharide biofilms. In contrast, therapeutic bacteriophages—naturally occurring viruses that exclusively infect specific bacterial strains—penetrate deep biofilm matrices using surface-degrading enzymes and co-evolve alongside resistant bacterial mutants, though their extreme host specificity demands rapid precision diagnostics and flexible regulatory pathways unsuited to conventional standardized batch-drug approvals.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Contrast chemical antibiotic limits with phage biofilm penetration/co-evolution and regulatory hurdles.'
      },
      {
        id: 'pte_mock_item_19_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Cultural Artefact Restitution vs Universal Museum Stewardship',
        prompt: 'You have 20 minutes to write an academic argumentative essay (200-300 words):\n"Encyclopedic metropolitan museums contend they safeguard world heritage for diverse global audiences, whereas origin nations demand the unconditional repatriation of colonial-era antiquities removed under coercion. Critically assess legal, ethical, and curatorial frameworks for resolving contested cultural patrimony."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Balance encyclopedic stewardship claims against historical provenance justice and collaborative loan treaties.'
      }
    ]
  },
  {
    id: 'pte_mock_20',
    testNumber: 20,
    courseType: 'PTE Academic',
    testType: 'mock',
    module: 'Full Mock',
    title: 'PTE Academic Full Mock Test #20',
    description: 'Very Difficult complete 5-task Pearson mock test covering topological quantum computing, historiography, deep-sea polymetallic mining, linguistic relativity, and carbon border adjustments.',
    durationMinutes: 120,
    totalQuestions: 5,
    pteData: [
      {
        id: 'pte_mock_item_20_1',
        type: 'read_aloud',
        title: 'Section 1: Read Aloud - Topological Qubits and Fault-Tolerant Quantum Error Mitigation',
        prompt: 'Because stray thermal vibrations rapidly scramble delicate superconducting quantum bits through environmental decoherence, contemporary hardware prototypes expend over ninety percent of physical qubits merely on error-correcting overhead. Theoretical physicists instead pursue topological braiding of non-Abelian quasiparticles, encoding logical information globally across geometric lattice symmetries inherently shielded from localized electromagnetic perturbations.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Articulation mastery over "decoherence", "quasiparticles", "non-Abelian", "perturbations".'
      },
      {
        id: 'pte_mock_item_20_2',
        type: 'repeat_sentence',
        title: 'Section 2: Repeat Sentence - Historiography & Archival Epistemology',
        prompt: 'Listen to the sentence and repeat it exactly as spoken.',
        sampleAudioTranscript: 'Postcolonial archival scholarship interrogates how administrative census categories actively reconstructed fluid indigenous kinship networks.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (15 words) — Preserve complex nominalizations and passive-free agency.'
      },
      {
        id: 'pte_mock_item_20_3',
        type: 'describe_image',
        title: 'Section 3: Describe Image - Abyssal Benthic Biomass Recovery Post-Dredging Simulation',
        prompt: 'Look at the 30-year ecological impact projection below. In 25 seconds, synthesize the divergence across abyssal sediment fauna.',
        imageDescription: 'Multi-Series Recovery Curve (Years 0–30 Post-Nodules Extraction, % Pre-Disturbance Baseline): Abyssal Plankton Water Column = recovers 92% within Year 3; Mobile Scavenger Crustaceans = rebounds 74% by Year 12; Sessile Nodule-Dependent Sponges & Corals = merely 11% after Year 30 (near-irreversible substrate loss over human timescales, compounded by sediment plume smothering 40 km down-current).',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Contrast rapid water-column bounce (92%) against near-permanent sessile fauna loss (11% at Year 30) and plume radius.'
      },
      {
        id: 'pte_mock_item_20_4',
        type: 'summarize_written_text',
        title: 'Section 4: Summarize Written Text - Carbon Border Adjustments and Industrial Decarbonization',
        prompt: 'Read the passage and summarize it using ONE single sentence between 5 and 75 words.\nUnilateral domestic carbon pricing risks triggering industrial "carbon leakage," wherein energy-intensive steel, aluminum, and fertilizer producers relocate factories toward laxly regulated jurisdictions, undermining global emissions reductions while hollowing out compliant regional manufacturing. Carbon border adjustment mechanisms resolve this distortion by levying equivalent embedded-emission tariffs upon imported industrial commodities, simultaneously shielding domestic climate pioneers and incentivizing exporting trade partners to adopt transparent carbon accounting rather than forfeiting tariff revenues abroad.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Synthesize carbon leakage hazard, border tariff parity mechanism, and diplomatic decarbonization incentive in ONE sentence.'
      },
      {
        id: 'pte_mock_item_20_5',
        type: 'write_essay',
        title: 'Section 5: Write Essay - Sovereign AI Compute Monopolies vs Open-Weight Models',
        prompt: 'You have 20 minutes to write an academic argumentative essay (200-300 words):\n"Proponents of open-weight foundation AI models argue that transparent weights foster independent safety auditing, academic innovation, and competition against concentrated compute monopolies, whereas biosecurity analysts warn irrevocable weight release disables downstream misuse revocation. Evaluate where public policy should draw the boundary between open scientific diffusion and frontier capability restriction."',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Balance democratization/auditability against irreversible bio-cyber proliferation risk within 200-300 words.'
      }
    ]
  },

  // =========================================================================
  // PTE LISTENING PACKS (TestNumbers 51, 52, 53 — High-Precision Academic/UKVI/Core)
  // =========================================================================
  {
    id: 'pte_listening_academic_1',
    testNumber: 51,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Listening',
    title: 'PTE Academic Listening Practice 1: Summarize Spoken Text & Write from Dictation',
    description: 'High-precision Pearson PTE Academic Listening test featuring Summarize Spoken Text, Write from Dictation, Highlight Correct Summary, and complex distractor traps.',
    durationMinutes: 30,
    totalQuestions: 4,
    pteData: [
      {
        id: 'pte_item_ac_l1',
        type: 'summarize_spoken_text',
        title: 'Summarize Spoken Text: Astrophysics & Exoplanetary Atmospheres',
        prompt: 'You will hear a short academic lecture. Write a 50-70 word summary in the box below. You have 10 minutes to finish your response. Check grammar and spelling.',
        sampleAudioTranscript: 'Astronomers utilizing space-based infrared spectrographs have detected unexpected methane and carbon-dioxide signatures within the hydrogen-rich atmospheres of temperate sub-Neptune exoplanets. Crucially, researchers caution that abiotic photochemical reactions and deep interior outgassing can mimic biological gases, prompting teams to cross-verify multiple disequilibrium chemical ratios rather than prematurely declaring extraterrestrial life from single spectral lines.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Content (0-2), Form (50-70 words: 2 pts), Grammar (0-2), Vocabulary (0-2), Spelling (0-2). Must note false-positive abiotic mimicry.'
      },
      {
        id: 'pte_item_ac_l2',
        type: 'write_from_dictation',
        title: 'Write from Dictation: Longitudinal Econometrics & Confounding Bias',
        prompt: 'You will hear a sentence. Type the sentence in the box below exactly as you hear it. Write carefully with correct capitalization and punctuation.',
        sampleAudioTranscript: 'Researchers must control for confounding socioeconomic variables before inferring causality from observational cohort studies.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 60,
        scoringGuide: 'One point per accurately spelled word in sequence (14 words).'
      },
      {
        id: 'pte_item_ac_l3',
        type: 'highlight_correct_summary',
        title: 'Highlight Correct Summary: Albedo Modification & Urban Stormwater Ecology',
        prompt: 'You will hear a recording. Choose the paragraph below that best relates to the recording.',
        sampleAudioTranscript: 'Controlled urban hydrology trials reveal that replacing impervious asphalt alleys with permeable interlocking pavers and shaded bioswales cuts peak storm sewer surges by over forty percent while cooling local pavement surfaces—though maintenance crews must vacuum fine silt twice yearly to prevent pore clogging.',
        options: [
          'Permeable alleys and bioswales substantially curb peak stormwater surges and lower surface heat, provided crews perform biannual silt vacuuming to keep pores unblocked.',
          'Impervious asphalt pavements absorb forty percent more storm runoff than permeable pavers while requiring zero annual maintenance.',
          'Municipal hydrologists abandoned shaded bioswales because cool surfaces consistently trigger severe winter sewer freezing.',
          'High-albedo reflective coatings eliminate urban flooding completely without requiring permeable drainage basins or silt clearing.'
        ],
        correctAnswer: 'Permeable alleys and bioswales substantially curb peak stormwater surges and lower surface heat, provided crews perform biannual silt vacuuming to keep pores unblocked.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 90,
        scoringGuide: 'Correct summary identification including conditional silt maintenance (1 point).'
      },
      {
        id: 'pte_item_ac_l4',
        type: 'write_from_dictation',
        title: 'Write from Dictation: Archival Spectroscopy Conservation',
        prompt: 'You will hear a sentence. Type the sentence in the box below exactly as spoken.',
        sampleAudioTranscript: 'Non-destructive multispectral imaging revealed hidden medieval ink palimpsests beneath faded parchment manuscripts.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 60,
        scoringGuide: 'One point for each accurately transcribed word (12 words).'
      }
    ]
  },
  {
    id: 'pte_listening_ukvi_1',
    testNumber: 52,
    courseType: 'PTE Academic UKVI',
    testType: 'practice',
    module: 'Listening',
    title: 'PTE Academic UKVI Listening Practice 1: UK Visa & University Induction',
    description: 'Official UKVI-compliant Pearson PTE Academic Listening test for UK Student Route compliance, academic conduct, and complex spoken details.',
    durationMinutes: 30,
    totalQuestions: 4,
    pteData: [
      {
        id: 'pte_item_ukvi_l1',
        type: 'summarize_spoken_text',
        title: 'Summarize Spoken Text: UK Student Route Sponsorship & Digital eVisa Rules',
        prompt: 'You will hear an official UK University International Student Office briefing. Write a 50-70 word summary explaining mandatory sponsorship and visa reporting duties.',
        sampleAudioTranscript: 'Welcome to the International Student Compliance Briefing. Under current UK Visas and Immigration sponsorship regulations, all Student Route visa holders must maintain at least eighty-five percent seminar attendance, adhere strictly to the twenty-hour term-time paid employment ceiling, and notify the registry within seven calendar days of any residential relocation or degree-duration change via their UKVI digital eVisa account.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Form (50-70 words), Content: 85% attendance, 20-hour term work cap, 7-day address/degree update via eVisa.'
      },
      {
        id: 'pte_item_ukvi_l2',
        type: 'write_from_dictation',
        title: 'Write from Dictation: Biometric Sponsorship Audit',
        prompt: 'You will hear a sentence. Type the sentence in the box below exactly as spoken.',
        sampleAudioTranscript: 'Sponsored postgraduate students must verify original passport endorsements before term registration closes.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 60,
        scoringGuide: 'One point for each accurately transcribed word with British/standard spelling (12 words).'
      },
      {
        id: 'pte_item_ukvi_l3',
        type: 'highlight_correct_summary',
        title: 'Highlight Correct Summary: British Academic Integrity & Algorithmic Ghostwriting',
        prompt: 'Listen to the recording and choose the paragraph that accurately reflects the UK academic standards discussed.',
        sampleAudioTranscript: 'British higher education institutions enforce stringent academic integrity regulations distinguishing legitimate spell-checking tools from unauthorized third-party essay mills or undisclosed generative drafting. Even when students paraphrase secondary arguments accurately, omitting full Harvard or MHRA footnotes constitutes careless plagiarism carrying formal disciplinary panels.',
        options: [
          'UK universities distinguish basic editing aids from unauthorized essay outsourcing, penalizing omitted citations even in accurately paraphrased work.',
          'Paraphrased arguments from secondary literature require Harvard footnotes only in doctoral theses rather than undergraduate modules.',
          'Automated generative drafting is permitted across UK coursework exams provided students use Oxford referencing.',
          'British university disciplinary panels exempt first-year international students from academic citation audits.'
        ],
        correctAnswer: 'UK universities distinguish basic editing aids from unauthorized essay outsourcing, penalizing omitted citations even in accurately paraphrased work.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 90,
        scoringGuide: 'Accurate conceptual distinction including paraphrase citation rule (1 point).'
      },
      {
        id: 'pte_item_ukvi_l4',
        type: 'write_from_dictation',
        title: 'Write from Dictation: Extended Examination Library Access',
        prompt: 'You will hear a sentence. Type the sentence in the box below exactly as spoken.',
        sampleAudioTranscript: 'Quiet postgraduate research carrels remain reserved exclusively for registered thesis candidates during examination weeks.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 60,
        scoringGuide: 'One point for each word transcribed accurately (14 words).'
      }
    ]
  },
  {
    id: 'pte_listening_core_1',
    testNumber: 53,
    courseType: 'PTE Core',
    testType: 'practice',
    module: 'Listening',
    title: 'PTE Core Listening Practice 1: Workplace Communication & Voice Messages',
    description: 'Official Pearson PTE Core Listening test tailored for Canadian immigration, occupational safety, logistics revisions, and subtle correction traps.',
    durationMinutes: 30,
    totalQuestions: 4,
    pteData: [
      {
        id: 'pte_item_core_l1',
        type: 'summarize_spoken_text',
        title: 'Summarize Spoken Text: Cold-Chain Freight Rerouting & Customs Hold',
        prompt: 'You will hear a workplace voice message. Write a concise summary in 20-30 words explaining the updated logistics schedule and required follow-up.',
        sampleAudioTranscript: 'Hi Marcus, this is Sarah in Toronto logistics regarding medical shipment four-zero-eight. Originally we expected customs clearance at Montreal by Tuesday noon, but freezing rain closed Highway 401 overnight, rerouting refrigerated trucks through Ottawa for Thursday 7 AM unloading. Please notify St. Lawrence Clinic promptly and upload revised temperature logs before five.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 480,
        scoringGuide: 'Concise summary capturing weather reroute via Ottawa, Thursday 7 AM arrival, clinic notice, and temperature logs.'
      },
      {
        id: 'pte_item_core_l2',
        type: 'write_from_dictation',
        title: 'Write from Dictation: Procurement Invoice Reimbursement',
        prompt: 'You will hear a sentence. Type the sentence in the box below exactly as spoken.',
        sampleAudioTranscript: 'Itemized travel accommodation receipts must reach provincial payroll before Friday’s reimbursement cutoff.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 60,
        scoringGuide: 'One point for each accurately transcribed word (12 words).'
      },
      {
        id: 'pte_item_core_l3',
        type: 'highlight_correct_summary',
        title: 'Highlight Correct Summary: Municipal HVAC & Elevator Inspection Notice',
        prompt: 'Listen to the building supervisor’s announcement and select the accurate summary.',
        sampleAudioTranscript: 'Attention all third-to-eighth floor office tenants. While initial schedules closed the south passenger lifts on Friday, contractors moved electrical hoist inspections to Saturday between 07:30 and 13:00 so weekday staff face zero delays; freight elevator B remains strictly reserved for heavy medical couriers.',
        options: [
          'South passenger lift inspections were rescheduled from Friday to Saturday morning (07:30–13:00) to avoid weekday disruption, while freight lift B stays restricted to medical couriers.',
          'The south passenger lifts will shut down throughout Friday afternoon, forcing office workers onto freight elevator B.',
          'Contractors postponed all building elevator maintenance indefinitely following complaints from medical couriers.',
          'Upper-floor tenants must evacuate offices between 07:30 and 13:00 on Saturday while HVAC units are replaced.'
        ],
        correctAnswer: 'South passenger lift inspections were rescheduled from Friday to Saturday morning (07:30–13:00) to avoid weekday disruption, while freight lift B stays restricted to medical couriers.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 90,
        scoringGuide: 'Correct identification including Friday-to-Saturday reschedule distractor (1 point).'
      },
      {
        id: 'pte_item_core_l4',
        type: 'write_from_dictation',
        title: 'Write from Dictation: Occupational WHMIS Safety Compliance',
        prompt: 'You will hear a sentence. Type the sentence in the box below exactly as spoken.',
        sampleAudioTranscript: 'Warehouse supervisors must document forklift safety checklists prior to every morning loading shift.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 60,
        scoringGuide: 'Accurate transcription with proper grammar and spelling (13 words).'
      }
    ]
  }
];
