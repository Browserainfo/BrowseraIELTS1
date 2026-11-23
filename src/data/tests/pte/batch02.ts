/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const PTE_BATCH_02: TestItem[] = [
  // =========================================================================
  // MODERATE TIER: Tests 11-15
  // =========================================================================
  {
    id: 'pte_practice_11',
    testNumber: 11,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 11: Read Aloud: Cognitive Neuroscience of Sleep and Memory Consolidation',
    description: 'Moderate-tier Read Aloud examining neural replay during slow-wave sleep.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_11_1',
        type: 'read_aloud',
        title: 'Read Aloud: Cognitive Neuroscience of Sleep and Memory Consolidation',
        prompt: 'Neuroimaging experiments demonstrate that deep slow-wave sleep actively strengthens newly encoded factual memories rather than merely providing passive rest. During these silent nocturnal cycles, synchronized electrical ripples transfer fragile short-term patterns from the hippocampus toward distributed cortical networks, improving problem-solving recall the following morning.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Maintain smooth rhythm through specialized terms ("neuroimaging", "hippocampus", "cortical").'
      }
    ]
  },
  {
    id: 'pte_practice_12',
    testNumber: 12,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 12: Describe Image: Global Renewable Electricity Generation by Source (Bar Chart)',
    description: 'Moderate-tier grouped bar chart comparing four clean power technologies across 2015 and 2024.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_12_1',
        type: 'describe_image',
        title: 'Describe Image: Global Renewable Electricity Generation by Source (Bar Chart)',
        prompt: 'Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the graph is showing. You have 40 seconds to give your response.',
        imageDescription: 'Grouped Bar Chart — Global Renewable Output in Terawatt-Hours (2015 vs 2024): Hydropower rose modestly from 3,900 TWh to 4,400 TWh; Wind more than doubled from 830 TWh to 2,310 TWh; Solar Photovoltaic surged sevenfold from 255 TWh to 1,850 TWh; Bioenergy edged up from 470 TWh to 690 TWh.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Highlight hydropower as largest overall source while noting solar and wind had the fastest percentage growth.'
      }
    ]
  },
  {
    id: 'pte_practice_13',
    testNumber: 13,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 13: Repeat Sentence: Genetic Editing and CRISPR Innovations in Agriculture',
    description: 'Moderate-tier Repeat Sentence combining scientific nouns and complex modifiers (14 words).',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_13_1',
        type: 'repeat_sentence',
        title: 'Repeat Sentence: Genetic Editing and CRISPR Innovations in Agriculture',
        prompt: 'Please listen to the recording and repeat the sentence exactly as spoken into your microphone.',
        sampleAudioTranscript: 'Precision gene editing enables agronomists to cultivate drought-tolerant wheat varieties without introducing foreign species DNA.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (14 words) — Chunk phrases cleanly: "Precision gene editing / enables agronomists / to cultivate drought-tolerant wheat varieties..."'
      }
    ]
  },
  {
    id: 'pte_practice_14',
    testNumber: 14,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 14: Summarize Written Text: High-Speed Rail Systems and Regional Economic Disparities',
    description: 'Moderate-tier synthesis task weighing urban connectivity benefits against peripheral town stagnation.',
    durationMinutes: 10,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_14_1',
        type: 'summarize_written_text',
        title: 'Summarize Written Text: High-Speed Rail Systems and Regional Economic Disparities',
        prompt: 'Read the passage below and summarize it using ONE single sentence between 5 and 75 words.\nHigh-speed rail corridors dramatically compress travel times between major commercial hubs, often cutting carbon emissions compared with short-haul aviation. Yet regional economists caution against assuming every connected town shares equal prosperity. While central capitals frequently attract specialized financial firms and high-wage headquarters, intermediate provincial cities lacking strong local universities or commuter links sometimes experience talent drainage rather than sustained industrial revival.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Contrast faster connectivity and lower emissions against uneven regional growth favoring central capitals.'
      }
    ]
  },
  {
    id: 'pte_practice_15',
    testNumber: 15,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Writing',
    title: 'PTE Practice 15: Write Essay: The Ethical Implications of Autonomous Vehicles in Urban Freight',
    description: 'Moderate-tier argumentative essay addressing road safety, labor displacement, and liability.',
    durationMinutes: 20,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_15_1',
        type: 'write_essay',
        title: 'Write Essay: The Ethical Implications of Autonomous Vehicles in Urban Freight',
        prompt: 'You will have 20 minutes to plan, write, and revise an essay about the topic:\n"Automated delivery trucks promise lower fuel waste and fewer fatigue-related highway collisions, yet critics warn of mass job losses for commercial drivers and unresolved legal responsibility after accidents. Discuss both viewpoints and state your own position."\nWrite between 200 and 300 words.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Address both efficiency/safety and workforce/liability dimensions evenly within 200-300 words.'
      }
    ]
  },

  // =========================================================================
  // VERY DIFFICULT TIER: Tests 16-20
  // =========================================================================
  {
    id: 'pte_practice_16',
    testNumber: 16,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 16: Read Aloud: Quantum Entanglement and Cryptographic Key Distribution',
    description: 'Very Difficult Read Aloud containing dense physics terminology, parenthetical qualification, and complex consonant clusters.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_16_1',
        type: 'read_aloud',
        title: 'Read Aloud: Quantum Entanglement and Cryptographic Key Distribution',
        prompt: 'Unlike conventional asymmetric encryption—whose security hinges upon the assumed computational intractability of factoring colossal prime integers—quantum key distribution exploits non-local photon entanglement and Heisenberg’s measurement-disturbance principle. Should an unauthorized eavesdropper intercept polarized optical pulses in transit, the fragile quantum superposition collapses instantaneously, elevating bit-error thresholds and alerting legitimate recipients before any confidential cryptographic key is compromised.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Maintain unbroken fluency across specialized compound phrases ("intractability", "superposition", "eavesdropper") and em-dash parenthetical pacing.'
      }
    ]
  },
  {
    id: 'pte_practice_17',
    testNumber: 17,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 17: Describe Image: World Population Demographic Age Pyramid 1950 vs 2050',
    description: 'Very Difficult Describe Image comparing dual population pyramids across four age bands and dependency ratios.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_17_1',
        type: 'describe_image',
        title: 'Describe Image: World Population Demographic Age Pyramid 1950 vs 2050',
        prompt: 'Look at the dual charts below. In 25 seconds, please speak into the microphone and synthesize the structural demographic shift shown. You have 40 seconds to give your response.',
        imageDescription: 'Comparative Population Pyramids (1950 vs Projected 2050, % of Global Total): In 1950, pyramid formed a steep broad-based triangle: ages 0–14 accounted for 34%, 15–39 for 39%, 40–64 for 22%, and 65+ merely 5% (median age 23.6). By 2050, geometry flattens into a column: ages 0–14 contract to 21%, 15–39 drop to 32%, 40–64 rise to 31%, while 65+ triple to 16% (median age 36.2), sharply elevating old-age dependency ratios.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Very Difficult Tier — Articulate structural shape transformation (triangle to column), extreme cohorts (0-14 vs 65+), median age shift, and fiscal implication.'
      }
    ]
  },
  {
    id: 'pte_practice_18',
    testNumber: 18,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 18: Repeat Sentence: Marine Coral Bleaching and Thermotolerant Symbiosis',
    description: 'Very Difficult Repeat Sentence testing memory retention across 17 specialized academic words.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_18_1',
        type: 'repeat_sentence',
        title: 'Repeat Sentence: Marine Coral Bleaching and Thermotolerant Symbiosis',
        prompt: 'Please listen to the recording and repeat the sentence exactly as spoken into your microphone.',
        sampleAudioTranscript: 'Prolonged marine heatwaves expel photosynthetic dinoflagellates from calcifying coral polyps, unless resilient thermotolerant algal clades recolonize bleached colonies.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Very Difficult Tier (17 words) — High lexical load ("photosynthetic dinoflagellates", "calcifying", "thermotolerant clades"). Retain exact word sequence.'
      }
    ]
  },
  {
    id: 'pte_practice_19',
    testNumber: 19,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 19: Summarize Written Text: Microplastics in Freshwater Rivers and Trophic Bioaccumulation',
    description: 'Very Difficult single-sentence synthesis covering hydrological transport, sorption kinetics, and trophic transfer.',
    durationMinutes: 10,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_19_1',
        type: 'summarize_written_text',
        title: 'Summarize Written Text: Microplastics in Freshwater Rivers and Trophic Bioaccumulation',
        prompt: 'Read the passage below and summarize it using ONE single sentence between 5 and 75 words.\nAlthough oceanic gyres dominate public headlines regarding plastic pollution, freshwater river catchments serve both as primary conduits and long-term sediment reservoirs for synthetic microfibers shed from domestic laundering and tire abrasion. Once submerged in turbulent riverbeds, fragmented polymers develop bio-organic surface films that adsorb hydrophobic heavy metals and persistent agricultural pesticides from surrounding water columns. Filter-feeding benthic invertebrates inadvertently ingest these toxin-coated microparticles alongside organic detritus, initiating biomagnification cascades as predatory fish and riverine birds accumulate progressively higher concentrations at upper trophic tiers. Even after floodwaters flush visible debris downstream, buried floodplain sediments continue re-suspending legacy microplastics during seasonal storm surges, complicating watershed remediation.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Very Difficult Tier — Compress multi-stage causal chain (sources -> chemical adsorption -> trophic biomagnification -> legacy floodplain resuspension) into ONE tight grammatical sentence (5-75 words).'
      }
    ]
  },
  {
    id: 'pte_practice_20',
    testNumber: 20,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Writing',
    title: 'PTE Practice 20: Write Essay: Remote Telework vs Urban Commuting: Environmental and Social Impacts',
    description: 'Very Difficult essay evaluating unintended second-order economic, municipal tax, and spatial inequality consequences of permanent remote work.',
    durationMinutes: 20,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_20_1',
        type: 'write_essay',
        title: 'Write Essay: Remote Telework vs Urban Commuting: Environmental and Social Impacts',
        prompt: 'You will have 20 minutes to plan, write, and revise an essay about the topic:\n"While widespread remote telework eliminates daily commuter emissions and decentralizes housing demand, urban economists warn it erodes municipal transit revenues, hollows out downtown service economies, and deepens occupational inequality between knowledge workers and in-person staff. Evaluate these competing structural impacts and defend a coherent policy response."\nWrite between 200 and 300 words.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Very Difficult Tier — Synthesize environmental, fiscal, and socio-occupational trade-offs cleanly within 200-300 words using advanced academic register.'
      }
    ]
  }
];
