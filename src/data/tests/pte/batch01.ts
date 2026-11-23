/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const PTE_BATCH_01: TestItem[] = [
  // =========================================================================
  // EASY TIER: Tests 1-5
  // =========================================================================
  {
    id: 'pte_practice_1',
    testNumber: 1,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 1: Read Aloud: Synthetic Polymers and Nanotechnology',
    description: 'Easy-tier Pearson Read Aloud task focusing on clear pacing, basic scientific vocabulary, and natural phrasing.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_1_1',
        type: 'read_aloud',
        title: 'Read Aloud: Synthetic Polymers and Nanotechnology',
        prompt: 'Synthetic plastics are widely used in modern factories because they are strong, light, and easy to shape. However, many common plastics do not break down naturally in soil or ocean water, creating serious waste problems.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content (0-5), Pronunciation (0-5), Oral Fluency (0-5). Speak at an even pace and pause briefly at commas.'
      }
    ]
  },
  {
    id: 'pte_practice_2',
    testNumber: 2,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 2: Describe Image: Global Life Expectancy Trends Chart',
    description: 'Easy-tier Pearson Describe Image task presenting a straightforward upward trend from 1950 to 2025.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_2_1',
        type: 'describe_image',
        title: 'Describe Image: Global Life Expectancy Trends Chart',
        prompt: 'Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the graph is showing. You have 40 seconds to give your response.',
        imageDescription: 'Simple Line Graph — Average Global Life Expectancy (1950–2025): 1950 = 48 years, 1975 = 60 years, 2000 = 67 years, 2025 = 73 years. Key drivers noted: clean drinking water and childhood vaccines.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Easy Tier — Content (0-5): State the graph title, starting figure (48), ending figure (73), and overall steady rise.'
      }
    ]
  },
  {
    id: 'pte_practice_3',
    testNumber: 3,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 3: Repeat Sentence: Academic Economics Lecture Series',
    description: 'Easy-tier Pearson Repeat Sentence focusing on short declarative campus statements (9 words).',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_3_1',
        type: 'repeat_sentence',
        title: 'Repeat Sentence: Academic Economics Lecture Series',
        prompt: 'Please listen to the recording and repeat the sentence exactly as spoken into your microphone.',
        sampleAudioTranscript: 'The morning economics lecture starts at nine in room twelve.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Easy Tier (10 words) — Repeat all words in exact order with clear stress and steady rhythm.'
      }
    ]
  },
  {
    id: 'pte_practice_4',
    testNumber: 4,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 4: Summarize Written Text: Urban Heat Islands and Microclimates',
    description: 'Easy-tier single-sentence summary task on city temperatures and tree shade.',
    durationMinutes: 10,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_4_1',
        type: 'summarize_written_text',
        title: 'Summarize Written Text: Urban Heat Islands and Microclimates',
        prompt: 'Read the passage below and summarize it using ONE single sentence between 5 and 75 words.\nLarge cities are often noticeably warmer than nearby rural towns during summer afternoons. Dark road surfaces and tall concrete buildings absorb heat from sunlight and release it slowly at night. Fortunately, city planners can reduce this extra heat by planting shade trees along streets and painting building roofs in bright white colors.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Easy Tier — Form: Exactly ONE sentence (5-75 words). Combine why cities heat up with how planners cool them.'
      }
    ]
  },
  {
    id: 'pte_practice_5',
    testNumber: 5,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Writing',
    title: 'PTE Practice 5: Write Essay: Artificial Intelligence in Healthcare & Diagnostics',
    description: 'Easy-tier Pearson argumentative essay focusing on clear structure and everyday health examples.',
    durationMinutes: 20,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_5_1',
        type: 'write_essay',
        title: 'Write Essay: Artificial Intelligence in Healthcare & Diagnostics',
        prompt: 'You will have 20 minutes to plan, write, and revise an essay about the topic:\n"Computers and medical software are increasingly used to help doctors check X-rays and test results. Do the advantages of using computers in healthcare outweigh the disadvantages?"\nWrite between 200 and 300 words.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Easy Tier — Stay within 200-300 words, organize 4 clear paragraphs, and support your opinion with basic examples.'
      }
    ]
  },

  // =========================================================================
  // MODERATE TIER: Tests 6-10
  // =========================================================================
  {
    id: 'pte_practice_6',
    testNumber: 6,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 6: Read Aloud: Planetary Atmospheric Dynamics on Mars',
    description: 'Moderate-tier Read Aloud introducing multi-clause scientific phrasing and intermediate astronomical vocabulary.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_6_1',
        type: 'read_aloud',
        title: 'Read Aloud: Planetary Atmospheric Dynamics on Mars',
        prompt: 'Although the Martian atmosphere consists predominantly of carbon dioxide and measures less than one percent as dense as Earth’s air, seasonal dust storms frequently sweep across entire hemispheres. These suspended mineral particles absorb solar radiation, sharply altering regional wind currents and driving steep daily temperature swings near the planet’s dusty equator.',
        prepTimeSeconds: 35,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Pronounce multi-syllable words ("predominantly", "hemispheres", "radiation") smoothly without rushing.'
      }
    ]
  },
  {
    id: 'pte_practice_7',
    testNumber: 7,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 7: Describe Image: Continental Water Cycle & Precipitation Flowchart',
    description: 'Moderate-tier Describe Image comparing two regional watersheds across sequential stages.',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_7_1',
        type: 'describe_image',
        title: 'Describe Image: Continental Water Cycle & Precipitation Flowchart',
        prompt: 'Look at the chart below. In 25 seconds, please speak into the microphone and describe in detail what the diagram and data are showing. You have 40 seconds to give your response.',
        imageDescription: 'Comparative Flowchart & Bar Summary — Continental Water Cycle Losses: Ocean evaporation contributes 86% of atmospheric vapor while land transpiration provides 14%. Coastal forests return 65% of rainfall through soil infiltration, whereas paved urban basins divert 78% straight into storm runoff.',
        prepTimeSeconds: 25,
        responseTimeSeconds: 40,
        scoringGuide: 'Moderate Tier — Contrast natural forest infiltration (65%) against urban runoff (78%) alongside evaporation shares.'
      }
    ]
  },
  {
    id: 'pte_practice_8',
    testNumber: 8,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 8: Repeat Sentence: Statistical Survey Methodologies in Sociology',
    description: 'Moderate-tier Repeat Sentence featuring passive voice and academic register (13 words).',
    durationMinutes: 15,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_8_1',
        type: 'repeat_sentence',
        title: 'Repeat Sentence: Statistical Survey Methodologies in Sociology',
        prompt: 'Please listen to the recording and repeat the sentence exactly as spoken into your microphone.',
        sampleAudioTranscript: 'Statistical methodologies deployed in demographic surveys will be reviewed during tomorrow morning’s seminar.',
        prepTimeSeconds: 3,
        responseTimeSeconds: 15,
        scoringGuide: 'Moderate Tier (13 words) — Preserve exact plural endings ("methodologies", "surveys") and intonation across clauses.'
      }
    ]
  },
  {
    id: 'pte_practice_9',
    testNumber: 9,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Speaking',
    title: 'PTE Practice 9: Summarize Written Text: Ocean Acidification and Phytoplankton Calcification',
    description: 'Moderate-tier single-sentence summary requiring accurate causal linking of carbon uptake and marine shells.',
    durationMinutes: 10,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_9_1',
        type: 'summarize_written_text',
        title: 'Summarize Written Text: Ocean Acidification and Phytoplankton Calcification',
        prompt: 'Read the passage below and summarize it using ONE single sentence between 5 and 75 words.\nRoughly a quarter of industrial carbon dioxide emissions dissolve directly into Earth’s upper oceans, reacting with seawater to form weak carbonic acid. While this chemical absorption temporarily slows atmospheric warming, higher seawater acidity strips away carbonate ions that microscopic phytoplankton, corals, and juvenile shellfish rely on to build protective calcium shells. Consequently, prolonged ocean acidification threatens the base of marine food webs supporting billions of people.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 600,
        scoringGuide: 'Moderate Tier — Capture the dual trade-off: carbon uptake slows warming but depletes carbonate ions essential for marine food webs.'
      }
    ]
  },
  {
    id: 'pte_practice_10',
    testNumber: 10,
    courseType: 'PTE Academic',
    testType: 'practice',
    module: 'Writing',
    title: 'PTE Practice 10: Write Essay: Compulsory Renewable Energy Mandates for Industrial Manufacturing',
    description: 'Moderate-tier argumentative essay requiring balanced economic competitiveness and environmental analysis.',
    durationMinutes: 20,
    totalQuestions: 1,
    pteData: [
      {
        id: 'pte_item_10_1',
        type: 'write_essay',
        title: 'Write Essay: Compulsory Renewable Energy Mandates for Industrial Manufacturing',
        prompt: 'You will have 20 minutes to plan, write, and revise an essay about the topic:\n"Governments should legally require all large manufacturing plants to source at least half of their electricity from renewable energy within five years, even if production costs increase temporarily. To what extent do you agree or disagree?"\nWrite between 200 and 300 words.',
        prepTimeSeconds: 0,
        responseTimeSeconds: 1200,
        scoringGuide: 'Moderate Tier — Weigh transition costs and industrial competitiveness against emission reductions; 200-300 words.'
      }
    ]
  }
];
