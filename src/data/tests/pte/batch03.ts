/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const PTE_BATCH_03: TestItem[] = [
  // =========================================================================
  // VERY DIFFICULT TIER: Tests 21-30
  // =========================================================================
  {
    id: 'pte_practice_21',
    testNumber: 21,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 21: Read Aloud: Plate Tectonics and Subduction Zone Seismic Dynamics',
    description: 'Very Difficult Read Aloud featuring geophysical terminology, numerical precision, and nested subordinate clauses.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_21_1',
        type: 'read_aloud',
        title: 'Read Aloud: Plate Tectonics and Subduction Zone Seismic Dynamics',
        prompt: 'Where dense oceanic lithosphere converges beneath buoyant continental crust along deep-sea trenches, frictional interlocking along the megathrust interface accumulates elastic strain over centuries. Because hydrated mineral veins within the descending slab release supercritical fluids under extreme geothermal pressures, episodic slow-slip tremors frequently precede catastrophic megathrust ruptures exceeding magnitude 8.5, complicating probabilistic earthquake forecasting across populated circum-Pacific archipelagos.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Articulate complex phonological sequences ("lithosphere", "megathrust", "geothermal", "archipelagos") without hesitation.'
      }
    ]
  },
  {
    id: 'pte_practice_22',
    testNumber: 22,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 22: Describe Image: Geological Strata and Fossil Index Layer Diagram',
    description: 'Very Difficult Describe Image requiring interpretation of stratigraphic chronology, index fossils, and an angular unconformity.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_22_1',
        type: 'describe_image',
        title: 'Describe Image: Geological Strata and Fossil Index Layer Diagram',
        prompt: 'Look at the geological cross-section diagram below. In 25 seconds, speak into the microphone and describe how the stratified layers and fossil indices establish relative age.',
        imageDescription: 'Cross-Section Stratigraphy Diagram (4 Zones + Fault Intrusion): Lowest Stratum D (510 Ma Cambrian Shale) yields trilobite index fossils tilted at 35 degrees; Stratum C (380 Ma Devonian Limestone) sits horizontally atop an angular unconformity containing ammonite precursors; Basaltic Magma Dike X slices vertically through D and C but terminates cleanly below Stratum B (145 Ma Jurassic Sandstone with fern spores); Top Stratum A (2 Ma Quaternary Alluvium) caps the sequence.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Synthesize relative chronology using superposition, cross-cutting dike X (between 380 Ma and 145 Ma), and unconformity break.'
      }
    ]
  },
  {
    id: 'pte_practice_23',
    testNumber: 23,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 23: Repeat Sentence: Classical Macroeconomics and Central Bank Monetary Policy',
    description: 'Very Difficult Repeat Sentence testing auditory span over 18 dense macroeconomic words.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_23_1',
        type: 'repeat_sentence',
        title: 'Repeat Sentence: Classical Macroeconomics and Central Bank Monetary Policy',
        prompt: 'Please listen to the recording and repeat the sentence exactly as spoken into your microphone.',
        sampleAudioTranscript: 'Contractionary monetary tightening rarely curbs supply-driven inflation rapidly without simultaneously dampening private capital investment and wage growth.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (17 words) — High abstract collocation density ("contractionary monetary tightening", "supply-driven inflation", "capital investment").'
      }
    ]
  },
  {
    id: 'pte_practice_24',
    testNumber: 24,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 24: Summarize Written Text: Soil Microbiome Diversity and Regenerative Crop Rotations',
    description: 'Very Difficult single-sentence summary weighing mycorrhizal symbiosis against synthetic fertilizer dependency.',
    durationMinutes: 10,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_24_1',
        type: 'summarize_written_text',
        title: 'Summarize Written Text: Soil Microbiome Diversity and Regenerative Crop Rotations',
        prompt: 'Read the passage below and summarize it using ONE single sentence between 5 and 75 words.\nDecades of intensive monoculture and heavy synthetic nitrogen application boosted short-term grain yields while inadvertently depleting soil mycorrhizal fungal networks that mediate natural phosphorus uptake and carbon sequestration. When commercial growers substitute diverse multi-species cover crops and zero-till practices, root exudates reactivate dormant microbial consortia that aggregate clay particles, dramatically expanding rainwater infiltration during droughts. Nonetheless, agronomic transitions carry an initial three-year yield stabilization dip while microbial mineralization adjusts, meaning smallholders often cannot adopt regenerative rotations unless crop insurance and transition subsidies cushion early revenue volatility.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Integrate ecological restoration mechanisms (fungi, cover crops, infiltration) with the economic transition barrier (3-year dip/subsidies) in ONE sentence.'
      }
    ]
  },
  {
    id: 'pte_practice_25',
    testNumber: 25,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Writing',
    title: 'PTE Practice 25: Write Essay: Higher Education Funding: Public Tax Revenue vs Graduate Student Tuition',
    description: 'Very Difficult essay dissecting fiscal equity, regressive tax transfers, and labor market signaling.',
    durationMinutes: 20,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_25_1',
        type: 'write_essay',
        title: 'Write Essay: Higher Education Funding: Public Tax Revenue vs Graduate Student Tuition',
        prompt: 'You will have 20 minutes to plan, write, and revise an essay about the topic:\n"Critics of universal tuition-free university policies argue that funding higher education solely through general taxation transfers wealth from lower-earning non-graduates to future high-income professionals, whereas proponents maintain student debt depresses innovation and social mobility. Critically evaluate both fiscal models and propose an equitable alternative."\nWrite between 200 and 300 words.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Address distributional equity, progressive vs regressive transfers, and income-contingent alternatives within 200-300 words.'
      }
    ]
  },
  {
    id: 'pte_practice_26',
    testNumber: 26,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 26: Read Aloud: The Biophysics of Avian Magnetoreception and Navigation',
    description: 'Very Difficult Read Aloud combining quantum biology vocabulary, biochemical acronyms, and contrastive cadence.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_26_1',
        type: 'read_aloud',
        title: 'Read Aloud: The Biophysics of Avian Magnetoreception and Navigation',
        prompt: 'Migratory songbirds traverse thousands of featureless oceanic kilometers with pinpoint seasonal fidelity by integrating solar azimuth cues alongside an enigmatic quantum-biological compass located inside retinal cryptochrome proteins. Photochemically generated radical electron pairs oscillate between quantum spin states whose lifetimes shift subtly according to geomagnetic inclination angles, effectively translating Earth’s invisible magnetic vector field into subtle luminance patterns superimposed across the bird’s visual horizon.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Precisely stress polysyllabic terms ("magnetoreception", "cryptochrome", "photochemically", "superimposed") with crisp pauses.'
      }
    ]
  },
  {
    id: 'pte_practice_27',
    testNumber: 27,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 27: Describe Image: Global Trade Shipping Lanes and Port Congestion Heatmap',
    description: 'Very Difficult Describe Image interpreting multi-metric maritime corridor dwell times and container throughput anomalies.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_27_1',
        type: 'describe_image',
        title: 'Describe Image: Global Trade Shipping Lanes and Port Congestion Heatmap',
        prompt: 'Look at the maritime logistics heatmap and berth-delay summary below. In 25 seconds, speak into the microphone and synthesize the critical bottlenecks and outlier regions.',
        imageDescription: 'Maritime Bottleneck Heatmap (Annual Container Throughput vs Mean Vessel Dwell Hours, 2024): East Asia–Northern Europe corridor handled 28M TEUs with low mean dwell (18 hrs at automated Rotterdam terminals vs 42 hrs at congestion-prone regional feeders); Red Sea rerouting added +11 transit days around the Cape of Good Hope; Panama Canal drought restrictions cut daily Panamax transits from 36 to 24, spiking US East Coast berth wait times by 64% while Pacific Northwest ports operated at 71% capacity.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Synthesize throughput contrast, automated vs feeder dwell disparity, chokepoint shocks (Suez/Panama), and capacity underutilization.'
      }
    ]
  },
  {
    id: 'pte_practice_28',
    testNumber: 28,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 28: Repeat Sentence: Cellular Senescence and Telomere Shortening Mechanisms',
    description: 'Very Difficult Repeat Sentence testing verbatim recall of an 18-word molecular biology statement.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_28_1',
        type: 'repeat_sentence',
        title: 'Repeat Sentence: Cellular Senescence and Telomere Shortening Mechanisms',
        prompt: 'Please listen to the recording and repeat the sentence exactly as spoken into your microphone.',
        sampleAudioTranscript: 'Cumulative telomere attrition triggers irreversible cellular senescence pathways, suppressing malignant proliferation while paradoxically accelerating chronic tissue inflammation.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (17 words) — Capture contrasting biological effects ("suppressing malignant proliferation" vs "accelerating chronic tissue inflammation").'
      }
    ]
  },
  {
    id: 'pte_practice_29',
    testNumber: 29,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 29: Summarize Written Text: Deep-Sea Hydrothermal Chemosynthesis and Prebiotic Chemistry',
    description: 'Very Difficult single-sentence synthesis connecting alkaline vent gradients to abiogenesis hypotheses.',
    durationMinutes: 10,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_29_1',
        type: 'summarize_written_text',
        title: 'Summarize Written Text: Deep-Sea Hydrothermal Chemosynthesis and Prebiotic Chemistry',
        prompt: 'Read the passage below and summarize it using ONE single sentence between 5 and 75 words.\nFar below sunlit photic zones, alkaline hydrothermal chimneys percolate warm, hydrogen-rich geological fluids across iron-sulfide mineral membranes into slightly acidic primordial oceans, generating sustained natural proton gradients strikingly analogous to modern cellular respiration. Astrobiologists hypothesize that these porous catalytic compartments concentrated simple dissolved carbon gases into primitive fatty-acid vesicles and self-replicating RNA precursors long before photosynthetic bacteria existed. Because analogous geochemical interfaces plausibly operate beneath the frozen crusts of icy moons such as Enceladus and Europa, hydrothermal chemosynthesis widens scientific boundaries for habitable environments beyond stars’ traditional liquid-surface zones.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Synthesize proton-gradient biochemistry, prebiotic vesicle catalysis, and extraterrestrial habitability implications in ONE tight sentence.'
      }
    ]
  },
  {
    id: 'pte_practice_30',
    testNumber: 30,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Writing',
    title: 'PTE Practice 30: Write Essay: Digital Privacy Legislation and Facial Recognition Surveillance in Public Spaces',
    description: 'Very Difficult analytical essay examining biometric false-positive bias, chilling effects on civic assembly, and proportionality law.',
    durationMinutes: 20,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_30_1',
        type: 'write_essay',
        title: 'Write Essay: Digital Privacy Legislation and Facial Recognition Surveillance in Public Spaces',
        prompt: 'You will have 20 minutes to plan, write, and revise an essay about the topic:\n"Proponents argue that live biometric facial recognition in public transit hubs deters violent crime and locates missing persons swiftly, whereas civil-rights jurists contend mass algorithmic identification erodes democratic anonymity, exacerbates demographic misidentification bias, and chills peaceful assembly. Assess whether statutory moratoria or strict judicial-warrant frameworks offer the sounder governance model."\nWrite between 200 and 300 words.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Balance public security claims against constitutional anonymity, algorithmic error asymmetry, and statutory governance within 200-300 words.'
      }
    ]
  }
];
