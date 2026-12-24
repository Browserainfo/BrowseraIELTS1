/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const WRITING_BATCH_07: TestItem[] = [
  // =========================================================================
  // PRACTICE 36 (ULTRA-HARD / BAND 8-9): cd_writing_p36 — map
  // =========================================================================
  {
    id: 'cd_writing_p36',
    testNumber: 36,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 36: Full Exam (Task 1 & 2) — Port Redevelopment & Heritage',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Map Comparison (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p36_t1',
      taskNumber: 1,
      title: 'Northbank Harbor Estuary Port Redevelopment (2005 vs 2030)',
      courseType: 'ielts_academic',
      prompt: 'The two maps below show the Northbank Harbor industrial port district in 2005 and its proposed mixed-use redevelopment plan for 2030. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'map',
      chartDataSummary: 'Comparison maps of Northbank Harbor estuary district in 2005 (industrial port) vs 2030 (mixed-use redevelopment plan).',
      visualData: {
        kind: 'map',
        title: 'Northbank Harbor Estuary District: 2005 vs 2030 Masterplan',
        subtitle: 'Transition from bulk cargo quay to mixed residential, transit, and ecological waterfront',
        settingLabel: 'Estuary Waterfront',
        panels: [
          {
            periodLabel: '2005 Industrial Port',
            waterEdge: 'south',
            roadLayout: 'grid',
            features: [
              { label: 'Coal Storage Yard', zone: 'west', status: 'existing' },
              { label: 'Freight Rail Sidings', zone: 'northwest', status: 'existing' },
              { label: 'Red-Brick Grain Silos', zone: 'center', status: 'existing' },
              { label: 'Container Crane Quay', zone: 'southeast', status: 'existing' },
              { label: 'Diesel Oil Depot', zone: 'east', status: 'existing' },
              { label: 'Cargo Barge Slipway', zone: 'southwest', status: 'existing' },
              { label: 'Harbor Customs Office', zone: 'north', status: 'existing' }
            ]
          },
          {
            periodLabel: '2030 Redevelopment Plan',
            waterEdge: 'south',
            roadLayout: 'loop',
            features: [
              { label: 'Salt-Marsh Flood Park', zone: 'west', status: 'new' },
              { label: 'Light-Rail Interchange', zone: 'northwest', status: 'expanded' },
              { label: 'Grain Silo Arts Museum', zone: 'center', status: 'expanded' },
              { label: 'Mixed-Use Waterfront Towers', zone: 'southeast', status: 'new' },
              { label: 'Primary School & Clinic', zone: 'east', status: 'new' },
              { label: 'Electric Ferry Terminal', zone: 'southwest', status: 'new' },
              { label: 'Public Library Plaza', zone: 'north', status: 'expanded' },
              { label: 'Pedestrian Boardwalk', zone: 'south', status: 'new' }
            ]
          }
        ],
        footnote: 'Solid south boundary marks the tidal estuary shoreline; road layout shifts from freight grid to perimeter civic loop.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The two maps compare the industrial layout of the Northbank Harbor estuary district in 2005 with its projected mixed-use transformation scheduled for 2030.

Overall, the masterplan replaces heavy fossil-fuel storage, freight yards, and cargo docks entirely with residential, civic, recreational, and low-carbon transit infrastructure, shifting internal circulation from a freight grid to a perimeter loop while retaining selected historic structures through adaptive reuse.

In 2005, bulk industry dominated the waterfront. The western and eastern flanks housed a coal storage yard and diesel oil depot, respectively, while container cranes occupied the southeast quay and a barge slipway served the southwest edge. Further inland, freight rail sidings filled the northwest corner, red-brick grain silos stood centrally, and a customs office anchored the northern approach.

By 2030, every fossil-fuel and heavy-cargo facility is removed. Along the water’s edge, a new salt-marsh flood park replaces the western coal yard, an electric ferry terminal supersedes the barge slipway, and mixed-use towers rise over the former container quay, all linked by a continuous southern pedestrian boardwalk. Inland, the diesel depot gives way to a primary school and clinic. Three earlier landmarks are converted rather than demolished: the central grain silos become an arts museum, the freight sidings expand into a light-rail interchange, and the northern customs office transforms into a public library plaza. Collectively, the waterfront shifts from closed maritime logistics to continuous public access while reconfiguring internal roads from a rigid industrial grid into a perimeter civic loop.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p36_t1',
        taskNumber: 1,
        title: 'Northbank Harbor Estuary Port Redevelopment (2005 vs 2030)',
        courseType: 'ielts_academic',
        prompt: 'The two maps below show the Northbank Harbor industrial port district in 2005 and its proposed mixed-use redevelopment plan for 2030. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'map',
        chartDataSummary: 'Comparison maps of Northbank Harbor estuary district in 2005 (industrial port) vs 2030 (mixed-use redevelopment plan).',
        visualData: {
          kind: 'map',
          title: 'Northbank Harbor Estuary District: 2005 vs 2030 Masterplan',
          subtitle: 'Transition from bulk cargo quay to mixed residential, transit, and ecological waterfront',
          settingLabel: 'Estuary Waterfront',
          panels: [
            {
              periodLabel: '2005 Industrial Port',
              waterEdge: 'south',
              roadLayout: 'grid',
              features: [
                { label: 'Coal Storage Yard', zone: 'west', status: 'existing' },
                { label: 'Freight Rail Sidings', zone: 'northwest', status: 'existing' },
                { label: 'Red-Brick Grain Silos', zone: 'center', status: 'existing' },
                { label: 'Container Crane Quay', zone: 'southeast', status: 'existing' },
                { label: 'Diesel Oil Depot', zone: 'east', status: 'existing' },
                { label: 'Cargo Barge Slipway', zone: 'southwest', status: 'existing' },
                { label: 'Harbor Customs Office', zone: 'north', status: 'existing' }
              ]
            },
            {
              periodLabel: '2030 Redevelopment Plan',
              waterEdge: 'south',
              roadLayout: 'loop',
              features: [
                { label: 'Salt-Marsh Flood Park', zone: 'west', status: 'new' },
                { label: 'Light-Rail Interchange', zone: 'northwest', status: 'expanded' },
                { label: 'Grain Silo Arts Museum', zone: 'center', status: 'expanded' },
                { label: 'Mixed-Use Waterfront Towers', zone: 'southeast', status: 'new' },
                { label: 'Primary School & Clinic', zone: 'east', status: 'new' },
                { label: 'Electric Ferry Terminal', zone: 'southwest', status: 'new' },
                { label: 'Public Library Plaza', zone: 'north', status: 'expanded' },
                { label: 'Pedestrian Boardwalk', zone: 'south', status: 'new' }
              ]
            }
          ],
          footnote: 'Solid south boundary marks the tidal estuary shoreline; road layout shifts from freight grid to perimeter civic loop.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The two maps compare the industrial layout of the Northbank Harbor estuary district in 2005 with its projected mixed-use transformation scheduled for 2030.

Overall, the masterplan replaces heavy fossil-fuel storage, freight yards, and cargo docks entirely with residential, civic, recreational, and low-carbon transit infrastructure, shifting internal circulation from a freight grid to a perimeter loop while retaining selected historic structures through adaptive reuse.

In 2005, bulk industry dominated the waterfront. The western and eastern flanks housed a coal storage yard and diesel oil depot, respectively, while container cranes occupied the southeast quay and a barge slipway served the southwest edge. Further inland, freight rail sidings filled the northwest corner, red-brick grain silos stood centrally, and a customs office anchored the northern approach.

By 2030, every fossil-fuel and heavy-cargo facility is removed. Along the water’s edge, a new salt-marsh flood park replaces the western coal yard, an electric ferry terminal supersedes the barge slipway, and mixed-use towers rise over the former container quay, all linked by a continuous southern pedestrian boardwalk. Inland, the diesel depot gives way to a primary school and clinic. Three earlier landmarks are converted rather than demolished: the central grain silos become an arts museum, the freight sidings expand into a light-rail interchange, and the northern customs office transforms into a public library plaza. Collectively, the waterfront shifts from closed maritime logistics to continuous public access while reconfiguring internal roads from a rigid industrial grid into a perimeter civic loop.`
      },
      {
        id: 'cd_writing_p36_t2',
        taskNumber: 2,
        title: 'Industrial Heritage Preservation vs High-Density Urban Housing',
        courseType: 'ielts_academic',
        prompt: 'In land-scarce cities facing acute housing shortages, some planners argue that historic industrial warehouses and factories should be demolished to build high-density apartments. Others claim preserving architectural heritage matters more for civic identity and sustainability. Discuss both views and give your own opinion.',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Rapid urban population growth alongside housing affordability crises has turned former docklands, rail yards, and nineteenth-century mills into fiercely contested real estate. While demolition advocates emphasize floor-area efficiency and rapid residential supply, heritage champions warn against erasing civic memory and discarding substantial embodied carbon. In my view, adaptive reuse—retaining architecturally significant masonry shells while densifying adjacent vacant plots—outperforms binary demolition or museum-like preservation.

Supporters of clearing legacy industrial complexes raise urgent socioeconomic arguments. Old single-storey sheds, thick windowless concrete silos, and sprawling railway footprints rarely accommodate modern thermal insulation, daylight standards, or wheelchair accessibility economically. Demolishing derelict structures allows architects to optimize structural grids for mid- and high-rise apartments connected directly to transit corridors, moderating escalating rents and limiting sprawling greenfield construction on farmland outside metropolitan boundaries.

Conversely, wholesale clearance imposes lasting cultural and environmental costs. Historic dockside brickwork anchors shared neighbourhood identity, differentiating living cities from interchangeable glass-and-concrete skylines. Crucially, lifecycle carbon accounting increasingly bolsters preservationists: tearing down sound structural masonry destroys centuries of embodied energy already locked inside steel frames and kilns, whereas retrofitting existing shells alongside rooftop timber extensions saves immense upfront emissions compared with pouring fresh reinforced concrete foundations from scratch.

A pragmatic planning synthesis treats selective heritage retention and high-density housing as compatible rather than antagonistic. Cities can designate truly emblematic buildings—such as waterfront granaries, turbine halls, or cast-iron markets—for mixed-use cultural and affordable residential conversion, while simultaneously permitting crisp high-density infill across adjacent brownfield surface parking lots and low-value steel sheds. Strong anti-displacement covenants ensure regenerated districts remain accessible to working families rather than exclusively affluent buyers.

In conclusion, acute housing need justifies bold urban densification, yet indiscriminate demolition sacrifices both architectural distinctiveness and low-carbon embodied materials. Thoughtful adaptive reuse paired with selective high-density infill delivers greener, fairer, and more memorable cities.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 37 (ULTRA-HARD / BAND 8-9): cd_writing_p37 — pie_chart
  // =========================================================================
  {
    id: 'cd_writing_p37',
    testNumber: 37,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 37: Full Exam (Task 1 & 2) — Grid Storage Capital & Intergenerational Equity',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Pie Chart Comparison (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p37_t1',
      taskNumber: 1,
      title: 'Grid-Scale Energy Storage Capital Allocation (2020 vs 2035 Projected)',
      courseType: 'ielts_academic',
      prompt: 'The two pie charts compare the percentage distribution of global capital investment across five utility-scale electricity storage technologies in 2020 with projections for 2035. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'pie_chart',
      chartDataSummary: 'Global utility-scale grid storage capital allocation (%) across 5 technologies: 2020 actual ($18B) vs 2035 projected ($96B).',
      visualData: {
        kind: 'pie_chart',
        title: 'Global Grid Storage Capital Investment Mix: 2020 vs 2035 (%)',
        subtitle: 'Share of annual utility-scale storage expenditure (total $18B in 2020 vs $96B projected in 2035)',
        unit: '%',
        charts: [
          {
            label: '2020 Actual ($18B Total)',
            totalNote: '$18 billion',
            slices: [
              { label: 'Pumped Hydro', value: 46, color: '#334155' },
              { label: 'Lithium-Ion Batteries', value: 38, color: '#0284c7' },
              { label: 'Thermal Storage', value: 8, color: '#d97706' },
              { label: 'Compressed Air / Gravity', value: 5, color: '#059669' },
              { label: 'Flow / Hydrogen', value: 3, color: '#7c3aed' }
            ]
          },
          {
            label: '2035 Projected ($96B Total)',
            totalNote: '$96 billion',
            slices: [
              { label: 'Lithium-Ion Batteries', value: 41, color: '#0284c7' },
              { label: 'Flow / Hydrogen', value: 21, color: '#7c3aed' },
              { label: 'Pumped Hydro', value: 18, color: '#334155' },
              { label: 'Thermal Storage', value: 12, color: '#d97706' },
              { label: 'Compressed Air / Gravity', value: 8, color: '#059669' }
            ]
          }
        ],
        footnote: 'Percentages reflect share of annual capital expenditure across utility-scale projects exceeding 10 MWh.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The two pie charts illustrate shifts in the proportional allocation of global capital investment across five utility-scale electricity storage technologies between 2020 and projected spending in 2035.

Overall, total annual expenditure is forecast to expand more than fivefold, rising from $18 billion in 2020 to $96 billion in 2035. Over this period, investment is projected to diversify markedly away from pumped hydro—which dominated in 2020—toward chemical, thermal, and long-duration alternatives, while lithium-ion batteries assume the single largest share.

In 2020, pumped hydroelectric facilities absorbed nearly half of all capital (46%), ahead of lithium-ion batteries (38%). The remaining three categories accounted for barely one-sixth combined: thermal storage captured 8%, compressed air or gravity systems received 5%, and flow batteries or hydrogen trailed at just 3%.

By 2035, lithium-ion batteries edge upward to 41% of a vastly larger market (approximately $39.4 billion). The most dramatic relative surge occurs in flow and hydrogen storage, whose share expands sevenfold from 3% to 21%, overtaking pumped hydro (falling sharply in proportion to 18%, though still rising in absolute dollar terms). Both thermal storage (12%) and compressed air or gravity projects (8%) likewise post modest percentage gains. Consequently, the combined share held by non-hydro, non-lithium technologies is projected to more than double from 16% of global spending in 2020 to 41% by 2035.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p37_t1',
        taskNumber: 1,
        title: 'Grid-Scale Energy Storage Capital Allocation (2020 vs 2035 Projected)',
        courseType: 'ielts_academic',
        prompt: 'The two pie charts compare the percentage distribution of global capital investment across five utility-scale electricity storage technologies in 2020 with projections for 2035. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'pie_chart',
        chartDataSummary: 'Global utility-scale grid storage capital allocation (%) across 5 technologies: 2020 actual ($18B) vs 2035 projected ($96B).',
        visualData: {
          kind: 'pie_chart',
          title: 'Global Grid Storage Capital Investment Mix: 2020 vs 2035 (%)',
          subtitle: 'Share of annual utility-scale storage expenditure (total $18B in 2020 vs $96B projected in 2035)',
          unit: '%',
          charts: [
            {
              label: '2020 Actual ($18B Total)',
              totalNote: '$18 billion',
              slices: [
                { label: 'Pumped Hydro', value: 46, color: '#334155' },
                { label: 'Lithium-Ion Batteries', value: 38, color: '#0284c7' },
                { label: 'Thermal Storage', value: 8, color: '#d97706' },
                { label: 'Compressed Air / Gravity', value: 5, color: '#059669' },
                { label: 'Flow / Hydrogen', value: 3, color: '#7c3aed' }
              ]
            },
            {
              label: '2035 Projected ($96B Total)',
              totalNote: '$96 billion',
              slices: [
                { label: 'Lithium-Ion Batteries', value: 41, color: '#0284c7' },
                { label: 'Flow / Hydrogen', value: 21, color: '#7c3aed' },
                { label: 'Pumped Hydro', value: 18, color: '#334155' },
                { label: 'Thermal Storage', value: 12, color: '#d97706' },
                { label: 'Compressed Air / Gravity', value: 8, color: '#059669' }
              ]
            }
          ],
          footnote: 'Percentages reflect share of annual capital expenditure across utility-scale projects exceeding 10 MWh.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The two pie charts illustrate shifts in the proportional allocation of global capital investment across five utility-scale electricity storage technologies between 2020 and projected spending in 2035.

Overall, total annual expenditure is forecast to expand more than fivefold, rising from $18 billion in 2020 to $96 billion in 2035. Over this period, investment is projected to diversify markedly away from pumped hydro—which dominated in 2020—toward chemical, thermal, and long-duration alternatives, while lithium-ion batteries assume the single largest share.

In 2020, pumped hydroelectric facilities absorbed nearly half of all capital (46%), ahead of lithium-ion batteries (38%). The remaining three categories accounted for barely one-sixth combined: thermal storage captured 8%, compressed air or gravity systems received 5%, and flow batteries or hydrogen trailed at just 3%.

By 2035, lithium-ion batteries edge upward to 41% of a vastly larger market (approximately $39.4 billion). The most dramatic relative surge occurs in flow and hydrogen storage, whose share expands sevenfold from 3% to 21%, overtaking pumped hydro (falling sharply in proportion to 18%, though still rising in absolute dollar terms). Both thermal storage (12%) and compressed air or gravity projects (8%) likewise post modest percentage gains. Consequently, the combined share held by non-hydro, non-lithium technologies is projected to more than double from 16% of global spending in 2020 to 41% by 2035.`
      },
      {
        id: 'cd_writing_p37_t2',
        taskNumber: 2,
        title: 'Financing Multi-Decade Climate Infrastructure: Debt vs Present Taxation',
        courseType: 'ielts_academic',
        prompt: 'Transitioning electricity grids and flood defences for climate stability demands immense upfront expenditure whose benefits accrue chiefly over future decades. Should governments finance these projects primarily through long-term public borrowing or through higher current taxation? Discuss both views and give your own opinion.',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Decarbonizing energy grids, expanding seasonal storage, and hardening coastal defences confront treasuries with monumental upfront capital bills paired with payoffs stretching fifty years or longer. Debating whether current taxpayers or future bondholders should shoulder that outlay raises sharp questions of intergenerational equity and fiscal prudence. In my assessment, blending long-term sovereign borrowing for durable capital assets with progressive current levies on high-carbon activities yields the fairest and most economically coherent financing architecture.

Advocates of higher current taxation emphasize fiscal conservatism and polluter accountability. Financing infrastructure straight out of tax receipts avoids piling compounding interest obligations onto younger generations already confronting ageing pension burdens and housing scarcity. Carbon pricing, windfall levies on legacy fuel profits, and wealth surcharges simultaneously align environmental incentives immediately—curbing emissions today while funding clean grids without exposing national budgets to interest-rate spikes.

Conversely, proponents of long-term green debt invoke classic intergenerational fairness. A pumped-hydro reservoir, high-voltage transmission corridor, or estuary seawall serves citizens productively for half a century; asking solely today’s working households to finance the entire construction bill via steep income or sales taxes depresses living standards unfairly while slowing urgent rollout. Matching asset lifespans with thirty-year sovereign bonds ensures future beneficiaries who inherit stable low-carbon electricity and safer coastlines contribute proportionally toward amortizing the infrastructure they enjoy.

The soundest practical synthesis distinguishes capital investments from routine operating expenses. Multi-decade grid storage and flood protection rightfully qualify for green debt financing, provided rigorous independent cost-benefit audits filter out politically motivated white elephants. Meanwhile, progressive current taxes and carbon revenues should steadily fund ongoing maintenance, household retrofit rebates, and research grants—preventing debt ratios from drifting upward unchecked.

In conclusion, neither pure taxation nor boundless borrowing suffices alone. Aligning long-maturity bonds with durable green assets alongside targeted carbon-tax revenue distributes burdens equitably across generations without sacrificing deployment speed.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 38 (ULTRA-HARD / BAND 8-9): cd_writing_p38 — flow_chart
  // =========================================================================
  {
    id: 'cd_writing_p38',
    testNumber: 38,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 38: Full Exam (Task 1 & 2) — Adaptive Trials & Drug Safety',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Flow Chart (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p38_t1',
      taskNumber: 1,
      title: 'Adaptive Clinical Trial Review & Post-Market Approval Protocol',
      courseType: 'ielts_academic',
      prompt: 'The flow chart below illustrates a national regulator’s decision-making pathway for evaluating novel therapeutic drugs under standard versus accelerated conditional authorization. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'flow_chart',
      chartDataSummary: 'Dual-track pharmaceutical authorization flow chart branching on unmet need before converging in Phase IV surveillance.',
      visualData: {
        kind: 'flow_chart',
        title: 'Pharmaceutical Authorization & Surveillance Decision Protocol',
        subtitle: 'Dual-track review branching on unmet life-threatening need before post-market convergence',
        entryNode: { title: 'Phase I & II Dossier Filing', detail: 'Sponsor submits safety pharmacokinetics, biomarker efficacy, and GMP manufacturing data.' },
        decisionNode: { title: 'Life-Threatening Unmet Need?', criteria: 'Independent panel evaluates severity and absence of existing standard therapy.' },
        branches: [
          {
            label: 'YES — Accelerated Track',
            steps: [
              { title: 'Surrogate-Endpoint Review', detail: 'Accepts validated intermediate biomarkers alongside rolling safety updates.' },
              { title: 'Conditional Approval Grant', detail: 'Limited 24-month license subject to mandatory confirmatory Phase III trial.' }
            ],
            outcome: 'Early Patient Access (Restricted)'
          },
          {
            label: 'NO — Standard Track',
            steps: [
              { title: 'Full Phase III RCT', detail: 'Requires completed randomized double-blind clinical outcomes across large cohorts.' },
              { title: 'Comprehensive Benefit–Risk Audit', detail: 'External advisory committee verifies net clinical survival and cost-neutrality specs.' }
            ],
            outcome: 'Full Market Authorization'
          }
        ],
        convergenceSteps: [
          { title: 'Phase IV Pharmacovigilance', detail: 'Continuous adverse-event reporting across hospitals, registries, and electronic health records.' }
        ],
        finalOutcome: { title: '5-Year License Renewal / Withdrawal', detail: 'Confirmed net benefit secures permanent standing; adverse safety drift triggers immediate recall.' },
        footnote: 'Both pathways converge under mandatory Phase IV real-world monitoring.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The flow chart maps the dual-track decision sequence used by a national medical regulator to authorize new pharmaceuticals and monitor their ongoing safety once prescribed.

Overall, every candidate therapy enters via a common preclinical/early-trial filing and converges later under mandatory real-world pharmacovigilance, yet splits mid-process depending on whether it targets a life-threatening condition lacking existing treatments.

Initially, the pharmaceutical sponsor submits Phase I and II data covering safety, biomarker signals, and manufacturing quality. An independent panel then applies a pivotal triage decision assessing unmet clinical severity. If the drug addresses a life-threatening need with no standard therapy, it enters the accelerated pathway: regulators review validated surrogate endpoints on a rolling basis and may issue a conditional 24-month license tied strictly to completing a confirmatory Phase III trial. Conversely, therapies outside this urgent category follow the standard pathway, demanding completed large-scale randomized double-blind Phase III outcomes and a full benefit–risk committee audit before earning unrestricted market authorization.

Despite differing entry speeds, both routes merge into continuous Phase IV pharmacovigilance drawing adverse-event feeds from hospitals and electronic records. At the five-year review milestone, confirmed clinical benefit secures permanent renewal, whereas emerging safety failures trigger regulatory withdrawal. Thus, while the accelerated branch expedites initial access by accepting intermediate biomarkers, long-term regulatory survival enforces identical evidentiary accountability across both authorization tracks.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p38_t1',
        taskNumber: 1,
        title: 'Adaptive Clinical Trial Review & Post-Market Approval Protocol',
        courseType: 'ielts_academic',
        prompt: 'The flow chart below illustrates a national regulator’s decision-making pathway for evaluating novel therapeutic drugs under standard versus accelerated conditional authorization. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'flow_chart',
        chartDataSummary: 'Dual-track pharmaceutical authorization flow chart branching on unmet need before converging in Phase IV surveillance.',
        visualData: {
          kind: 'flow_chart',
          title: 'Pharmaceutical Authorization & Surveillance Decision Protocol',
          subtitle: 'Dual-track review branching on unmet life-threatening need before post-market convergence',
          entryNode: { title: 'Phase I & II Dossier Filing', detail: 'Sponsor submits safety pharmacokinetics, biomarker efficacy, and GMP manufacturing data.' },
          decisionNode: { title: 'Life-Threatening Unmet Need?', criteria: 'Independent panel evaluates severity and absence of existing standard therapy.' },
          branches: [
            {
              label: 'YES — Accelerated Track',
              steps: [
                { title: 'Surrogate-Endpoint Review', detail: 'Accepts validated intermediate biomarkers alongside rolling safety updates.' },
                { title: 'Conditional Approval Grant', detail: 'Limited 24-month license subject to mandatory confirmatory Phase III trial.' }
              ],
              outcome: 'Early Patient Access (Restricted)'
            },
            {
              label: 'NO — Standard Track',
              steps: [
                { title: 'Full Phase III RCT', detail: 'Requires completed randomized double-blind clinical outcomes across large cohorts.' },
                { title: 'Comprehensive Benefit–Risk Audit', detail: 'External advisory committee verifies net clinical survival and cost-neutrality specs.' }
              ],
              outcome: 'Full Market Authorization'
            }
          ],
          convergenceSteps: [
            { title: 'Phase IV Pharmacovigilance', detail: 'Continuous adverse-event reporting across hospitals, registries, and electronic health records.' }
          ],
          finalOutcome: { title: '5-Year License Renewal / Withdrawal', detail: 'Confirmed net benefit secures permanent standing; adverse safety drift triggers immediate recall.' },
          footnote: 'Both pathways converge under mandatory Phase IV real-world monitoring.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The flow chart maps the dual-track decision sequence used by a national medical regulator to authorize new pharmaceuticals and monitor their ongoing safety once prescribed.

Overall, every candidate therapy enters via a common preclinical/early-trial filing and converges later under mandatory real-world pharmacovigilance, yet splits mid-process depending on whether it targets a life-threatening condition lacking existing treatments.

Initially, the pharmaceutical sponsor submits Phase I and II data covering safety, biomarker signals, and manufacturing quality. An independent panel then applies a pivotal triage decision assessing unmet clinical severity. If the drug addresses a life-threatening need with no standard therapy, it enters the accelerated pathway: regulators review validated surrogate endpoints on a rolling basis and may issue a conditional 24-month license tied strictly to completing a confirmatory Phase III trial. Conversely, therapies outside this urgent category follow the standard pathway, demanding completed large-scale randomized double-blind Phase III outcomes and a full benefit–risk committee audit before earning unrestricted market authorization.

Despite differing entry speeds, both routes merge into continuous Phase IV pharmacovigilance drawing adverse-event feeds from hospitals and electronic records. At the five-year review milestone, confirmed clinical benefit secures permanent renewal, whereas emerging safety failures trigger regulatory withdrawal. Thus, while the accelerated branch expedites initial access by accepting intermediate biomarkers, long-term regulatory survival enforces identical evidentiary accountability across both authorization tracks.`
      },
      {
        id: 'cd_writing_p38_t2',
        taskNumber: 2,
        title: 'Accelerated Drug Approvals vs Long-Term Clinical Evidence',
        courseType: 'ielts_academic',
        prompt: 'In response to fatal rare diseases and public emergencies, medical regulators increasingly approve promising drugs early based on preliminary evidence before full long-term trials conclude. Do the benefits of faster patient access outweigh the risks of uncertain safety and efficacy?',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Regulatory gatekeeping in medicine sits along an agonizing ethical knife-edge: delay harms patients dying for lack of therapy, yet haste exposes thousands to ineffective or hazardous compounds. Expanding conditional approval tracks grounded in intermediate biomarkers rather than completed multi-year mortality trials has intensified that debate. I maintain that early-access pathways deliver net humanitarian benefits solely when tightly constrained to severe unmet conditions and enforced with automatic withdrawal triggers if confirmatory trials fail.

Proponents of accelerated authorization make a powerful compassionate case. For aggressive malignancies, degenerative neurological disorders, or emerging viral pandemics, demanding five years of conventional double-blind follow-up effectively denies treatment to an entire cohort of patients lacking alternative options. Relying prudently on validated surrogate markers—such as tumour shrinkage or sharp viral-load suppression—saves precious months while preserving patient autonomy for informed individuals willing to accept residual uncertainty.

Nevertheless, relaxing evidentiary standards creates serious systemic risks. Intermediate lab markers do not reliably translate into longer survival or improved quality of life, as repeatedly revealed when costly oncology compounds failed subsequent confirmatory trials. Worse still, once a conditional therapy enters standard prescribing habits and public insurance formularies, manufacturers lose urgency to finalize randomized trials—while recruiting placebo-arm volunteers becomes ethically awkward once patients believe access already exists. Over time, unchecked conditional approvals erode public trust in regulatory rigour and divert finite health budgets away from proven preventive care.

Consequently, durability hinges on institutional teeth rather than speed alone. Conditional approvals should expire automatically after fixed windows unless independently audited confirmatory studies deliver verifiable clinical outcomes, coupled with escrow pricing adjustments preventing exorbitant charges during uncertainty.

In conclusion, expedited drug approvals serve vital mercy during severe therapeutic vacuums, yet unconditional flexibility invites costly safety failures. Transparent patient consent backed by enforceable post-market withdrawal deadlines preserves the optimal balance between hope and scientific proof.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 39 (ULTRA-HARD / BAND 8-9): cd_writing_p39 — mixed_charts
  // =========================================================================
  {
    id: 'cd_writing_p39',
    testNumber: 39,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 39: Full Exam (Task 1 & 2) — Congestion Pricing & Equity',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Mixed Charts (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p39_t1',
      taskNumber: 1,
      title: 'Urban Commute Elasticity & Transport Cost Burden by Income Quintile',
      courseType: 'ielts_academic',
      prompt: 'The line graph shows average weekday car-entry volume and rail-passenger volume into a central congestion zone before and after introducing a peak toll in 2020. The bar chart compares household transport expenditure as a share of disposable income across five income quintiles in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'mixed_charts',
      chartDataSummary: '2018–2024 weekday central-zone car vs rail entries (thousands) paired with 2024 transport cost share (% income) across 5 quintiles.',
      visualData: {
        kind: 'mixed_charts',
        title: 'Peak Congestion Toll Impacts & Distributional Cost Share',
        subtitle: 'Panel A: Daily zone entries (thousands) | Panel B: Transport spend (% of disposable income, 2024)',
        panels: [
          {
            kind: 'line_graph',
            title: 'Weekday Central-Zone Entries (Thousands)',
            unit: 'k trips',
            xLabels: ['2018', '2019', '2020*', '2021', '2022', '2024'],
            series: [
              { name: 'Private Cars', color: '#dc2626', values: [310, 318, 224, 212, 208, 198] },
              { name: 'Commuter Rail', color: '#0284c7', values: [265, 272, 294, 336, 362, 394] }
            ],
            yMin: 150,
            yMax: 420
          },
          {
            kind: 'bar_chart',
            title: 'Transport Spend (% of Income, 2024)',
            unit: '%',
            categories: ['Q1 (Lowest)', 'Q2', 'Q3', 'Q4', 'Q5 (Highest)'],
            series: [
              { name: 'Outer Suburbs', color: '#334155', values: [18.4, 15.1, 12.6, 9.8, 7.2] },
              { name: 'Inner City', color: '#059669', values: [9.6, 8.8, 7.9, 6.4, 4.9] }
            ],
            yMax: 22
          }
        ],
        footnote: '*Peak-hour congestion charge introduced January 2020.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The line graph tracks weekday entries by private car and commuter rail into a central congestion zone from 2018 to 2024, surrounding the 2020 introduction of a peak toll. Meanwhile, the bar chart compares 2024 transport spending as a proportion of disposable income across five income quintiles in outer suburbs versus inner-city neighbourhoods.

Overall, introducing the peak charge prompted an immediate, sustained modal shift from driving to rail. However, the 2024 expenditure distribution reveals pronounced regressivity and geographic inequality: lower-income outer-suburban households devoted nearly quadruple the income share spent by affluent inner-city residents.

Prior to 2020, private car entries outnumbered rail trips (318,000 versus 272,000 in 2019). Immediately after the toll launched in 2020, car volume plunged nearly 30% to 224,000 and edged steadily lower to 198,000 by 2024. Conversely, commuter rail surged past driving in 2020 (294,000) and expanded consistently to 394,000 weekday trips in 2024—almost double car volume.

Examining affordability in 2024, spending shares fell monotonically as income rose in both zones, yet outer-suburban ratios remained roughly twice as heavy as inner-city equivalents within every quintile. Notably, the lowest-income outer-suburban group (Q1) spent 18.4% of disposable income on travel, compared with 9.6% for Q1 inner-city households, 7.2% for Q5 suburbanites, and just 4.9% for top-earning inner-city residents. Viewed together, the charts underscore a clear equity divergence between strong citywide modal shifting and concentrated affordability pressures on lower-income peripheral commuters.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p39_t1',
        taskNumber: 1,
        title: 'Urban Commute Elasticity & Transport Cost Burden by Income Quintile',
        courseType: 'ielts_academic',
        prompt: 'The line graph shows average weekday car-entry volume and rail-passenger volume into a central congestion zone before and after introducing a peak toll in 2020. The bar chart compares household transport expenditure as a share of disposable income across five income quintiles in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'mixed_charts',
        chartDataSummary: '2018–2024 weekday central-zone car vs rail entries (thousands) paired with 2024 transport cost share (% income) across 5 quintiles.',
        visualData: {
          kind: 'mixed_charts',
          title: 'Peak Congestion Toll Impacts & Distributional Cost Share',
          subtitle: 'Panel A: Daily zone entries (thousands) | Panel B: Transport spend (% of disposable income, 2024)',
          panels: [
            {
              kind: 'line_graph',
              title: 'Weekday Central-Zone Entries (Thousands)',
              unit: 'k trips',
              xLabels: ['2018', '2019', '2020*', '2021', '2022', '2024'],
              series: [
                { name: 'Private Cars', color: '#dc2626', values: [310, 318, 224, 212, 208, 198] },
                { name: 'Commuter Rail', color: '#0284c7', values: [265, 272, 294, 336, 362, 394] }
              ],
              yMin: 150,
              yMax: 420
            },
            {
              kind: 'bar_chart',
              title: 'Transport Spend (% of Income, 2024)',
              unit: '%',
              categories: ['Q1 (Lowest)', 'Q2', 'Q3', 'Q4', 'Q5 (Highest)'],
              series: [
                { name: 'Outer Suburbs', color: '#334155', values: [18.4, 15.1, 12.6, 9.8, 7.2] },
                { name: 'Inner City', color: '#059669', values: [9.6, 8.8, 7.9, 6.4, 4.9] }
              ],
              yMax: 22
            }
          ],
          footnote: '*Peak-hour congestion charge introduced January 2020.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The line graph tracks weekday entries by private car and commuter rail into a central congestion zone from 2018 to 2024, surrounding the 2020 introduction of a peak toll. Meanwhile, the bar chart compares 2024 transport spending as a proportion of disposable income across five income quintiles in outer suburbs versus inner-city neighbourhoods.

Overall, introducing the peak charge prompted an immediate, sustained modal shift from driving to rail. However, the 2024 expenditure distribution reveals pronounced regressivity and geographic inequality: lower-income outer-suburban households devoted nearly quadruple the income share spent by affluent inner-city residents.

Prior to 2020, private car entries outnumbered rail trips (318,000 versus 272,000 in 2019). Immediately after the toll launched in 2020, car volume plunged nearly 30% to 224,000 and edged steadily lower to 198,000 by 2024. Conversely, commuter rail surged past driving in 2020 (294,000) and expanded consistently to 394,000 weekday trips in 2024—almost double car volume.

Examining affordability in 2024, spending shares fell monotonically as income rose in both zones, yet outer-suburban ratios remained roughly twice as heavy as inner-city equivalents within every quintile. Notably, the lowest-income outer-suburban group (Q1) spent 18.4% of disposable income on travel, compared with 9.6% for Q1 inner-city households, 7.2% for Q5 suburbanites, and just 4.9% for top-earning inner-city residents. Viewed together, the charts underscore a clear equity divergence between strong citywide modal shifting and concentrated affordability pressures on lower-income peripheral commuters.`
      },
      {
        id: 'cd_writing_p39_t2',
        taskNumber: 2,
        title: 'Fairness of Urban Congestion Pricing and Commuter Subsidies',
        courseType: 'ielts_academic',
        prompt: 'Congestion charges reduce traffic jams and urban air pollution effectively, yet critics argue they unfairly penalize lower-income commuters forced to live far from city centres. Should cities maintain peak-hour road tolls, and if so, how can fairness be preserved?',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Peak-hour road pricing ranks among the most empirically proven instruments for taming chronic urban gridlock and curbing hazardous tailpipe particulates. Yet because skyrocketing inner-city rents have pushed working-class families into car-dependent outer suburbs, flat daily tolls frequently provoke sharp accusations of spatial and economic injustice. I believe cities should retain congestion charges, provided revenues are legally ring-fenced for frequent outer-ring public transit and targeted income-tested exemptions.

The urban efficiency case for road pricing rests on correcting a classic externality. Drivers entering saturated downtown streets impose time losses, missed deliveries, delayed ambulances, and lung-damaging nitrogen oxides on everyone around them without paying those social costs directly. Experience across London, Stockholm, and Singapore proves dynamic tolls trim private car traffic swiftly by twenty to thirty per cent, accelerating public buses whose ridership skews substantially poorer than solo central-city commuters.

Nevertheless, ignoring distributional side effects risks deep political backlash and genuine hardship. Unlike affluent consultants able to work remotely or reside beside metro stations, hospital cleaners, night-shift warehouse staff, and mobile tradespeople often commute across orbital corridors poorly served by radial rail lines. Charging an identical flat toll regardless of wage or shift schedule consumes a far steeper proportion of low-income disposable earnings while sparing wealthy motorists minimally deterred by moderate fees.

Smart policy design dissolves that apparent trade-off cleanly. Every unit of net toll revenue should flow visibly into expanded express suburban buses, park-and-ride hubs, and capped daily fares so drivers gain dependable alternatives before charges bite. Simultaneously, targeted exemptions for verified disabled residents, off-peak night workers, and lower-income households lacking transit coverage preserve social legitimacy without dismantling overall congestion relief.

In conclusion, abolishing road tolls wastes proven public health and mobility gains merely to perpetuate subsidized gridlock. Retaining peak pricing alongside ring-fenced suburban transit investment and equitable rebates achieves both cleaner streets and fairer urban mobility.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 40 (ULTRA-HARD / BAND 8-9): cd_writing_p40 — table
  // =========================================================================
  {
    id: 'cd_writing_p40',
    testNumber: 40,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 40: Full Exam (Task 1 & 2) — Multilingual Schooling & Testing',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Table (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p40_t1',
      taskNumber: 1,
      title: 'Secondary Schooling Outcomes Under Divergent Language-of-Instruction Models',
      courseType: 'ielts_academic',
      prompt: 'The table below summarizes educational outcomes across five comparable regional school districts implementing different language-of-instruction policies (2023 survey). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'table',
      chartDataSummary: '2023 educational outcomes (completion %, numeracy /600, L2 fluency %, civic trust /10) across 5 language-of-instruction models.',
      visualData: {
        kind: 'table',
        title: 'Secondary Outcomes by Language-of-Instruction Model (2023)',
        subtitle: 'District cohorts matched by median household income across five education systems',
        headers: ['District Model', 'Completion Rate (%)', 'Numeracy Score (/600)', 'L2 Fluency (%)', 'Civic Trust Index (/10)'],
        rows: [
          { label: 'Mother-Tongue → Gradual Bilingual', cells: ['91%', '534', '74%', '8.1'] },
          { label: 'Dual-Immersion (50/50)', cells: ['89%', '528', '82%', '8.4'] },
          { label: 'Late-Transition Heritage Bridge', cells: ['85%', '509', '68%', '7.6'] },
          { label: 'Early Dominant-Only Immersion', cells: ['74%', '472', '71%', '6.5'] },
          { label: 'Monolingual National Curriculum', cells: ['82%', '501', '34%', '6.9'] }
        ],
        footnote: 'L2 Fluency measures B2+ proficiency in the national/international secondary language by age 16.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The table compares four educational indicators recorded in 2023 across five income-matched regional secondary school models employing distinct language-of-instruction approaches.

Overall, systems anchored initially in learners’ mother tongues or balanced dual immersion outperformed both monolingual schooling and early dominant-only immersion on completion rates, numeracy, and civic trust. Notably, the dual-immersion model achieved the strongest combined outcomes in second-language (L2) fluency and civic trust without sacrificing core mathematics performance.

The mother-tongue-to-gradual-bilingual model posted the highest secondary completion rate (91%) and numeracy average (534 out of 600), alongside strong civic trust (8.1) and solid L2 fluency (74%). Dual-immersion (50/50) trailed only marginally in completion (89%) and numeracy (528), while leading all cohorts decisively in both L2 proficiency (82%) and civic trust (8.4).

By contrast, early dominant-only immersion recorded the weakest completion rate (74%), lowest numeracy score (472), and lowest civic trust index (6.5)—even failing to surpass gradual bilingual schooling in L2 fluency (71% versus 74%). Meanwhile, monolingual national schooling yielded mid-tier completion (82%) and numeracy (501), yet lagged far behind every bilingual alternative in second-language mastery at just 34%. Overall, the late-transition heritage bridge consistently placed third on completion (85%), numeracy (509), and civic trust (7.6), reinforcing the broader gradient favouring structured mother-tongue foundations over premature immersion.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p40_t1',
        taskNumber: 1,
        title: 'Secondary Schooling Outcomes Under Divergent Language-of-Instruction Models',
        courseType: 'ielts_academic',
        prompt: 'The table below summarizes educational outcomes across five comparable regional school districts implementing different language-of-instruction policies (2023 survey). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'table',
        chartDataSummary: '2023 educational outcomes (completion %, numeracy /600, L2 fluency %, civic trust /10) across 5 language-of-instruction models.',
        visualData: {
          kind: 'table',
          title: 'Secondary Outcomes by Language-of-Instruction Model (2023)',
          subtitle: 'District cohorts matched by median household income across five education systems',
          headers: ['District Model', 'Completion Rate (%)', 'Numeracy Score (/600)', 'L2 Fluency (%)', 'Civic Trust Index (/10)'],
          rows: [
            { label: 'Mother-Tongue → Gradual Bilingual', cells: ['91%', '534', '74%', '8.1'] },
            { label: 'Dual-Immersion (50/50)', cells: ['89%', '528', '82%', '8.4'] },
            { label: 'Late-Transition Heritage Bridge', cells: ['85%', '509', '68%', '7.6'] },
            { label: 'Early Dominant-Only Immersion', cells: ['74%', '472', '71%', '6.5'] },
            { label: 'Monolingual National Curriculum', cells: ['82%', '501', '34%', '6.9'] }
          ],
          footnote: 'L2 Fluency measures B2+ proficiency in the national/international secondary language by age 16.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The table compares four educational indicators recorded in 2023 across five income-matched regional secondary school models employing distinct language-of-instruction approaches.

Overall, systems anchored initially in learners’ mother tongues or balanced dual immersion outperformed both monolingual schooling and early dominant-only immersion on completion rates, numeracy, and civic trust. Notably, the dual-immersion model achieved the strongest combined outcomes in second-language (L2) fluency and civic trust without sacrificing core mathematics performance.

The mother-tongue-to-gradual-bilingual model posted the highest secondary completion rate (91%) and numeracy average (534 out of 600), alongside strong civic trust (8.1) and solid L2 fluency (74%). Dual-immersion (50/50) trailed only marginally in completion (89%) and numeracy (528), while leading all cohorts decisively in both L2 proficiency (82%) and civic trust (8.4).

By contrast, early dominant-only immersion recorded the weakest completion rate (74%), lowest numeracy score (472), and lowest civic trust index (6.5)—even failing to surpass gradual bilingual schooling in L2 fluency (71% versus 74%). Meanwhile, monolingual national schooling yielded mid-tier completion (82%) and numeracy (501), yet lagged far behind every bilingual alternative in second-language mastery at just 34%. Overall, the late-transition heritage bridge consistently placed third on completion (85%), numeracy (509), and civic trust (7.6), reinforcing the broader gradient favouring structured mother-tongue foundations over premature immersion.`
      },
      {
        id: 'cd_writing_p40_t2',
        taskNumber: 2,
        title: 'Standardized Global Assessments vs Culturally Responsive Curricula',
        courseType: 'ielts_academic',
        prompt: 'International ranking tests increasingly encourage governments to standardize national school curricula around uniform literacy, science, and mathematics benchmarks. Does this convergence improve educational equity, or does it weaken local cultural knowledge and holistic learning? Discuss both views and give your own opinion.',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Cross-national benchmark surveys have transformed education policy from a quiet domestic concern into a closely watched global competitiveness league. While advocates applaud standardized metrics for exposing hidden inequities and holding ministries accountable, critics warn that chasing uniform scores narrows curricula and marginalizes local heritage languages and civic breadth. In my view, global assessments provide indispensable diagnostic mirrors, yet elevating them into rigid policy mandates ultimately impoverishes educational quality.

Supporters of common international benchmarks highlight measurable equity gains. Transparent cross-system comparisons reveal whether rural districts, immigrant learners, or lower-income girls trail urban peers in foundational reading and numeracy—disparities easily concealed behind lenient domestic pass marks. Furthermore, aligning baseline competencies facilitates credential portability for globally mobile students and workers while sharing empirically tested pedagogy across countries confronting shared skill shortages.

Nevertheless, treating standardized ranking tables as primary institutional targets triggers predictable distortions. Under Goodhart’s law, once test metrics govern school funding or ministerial prestige, classrooms pivot rapidly toward narrow exam drilling—squeezing out oral rhetoric, indigenous history, environmental stewardship, and collaborative studio arts that resist multiple-choice scoring. Worse still, importing foreign dominant-language frameworks blindly ignores strong developmental evidence that children acquire abstract numeracy far more robustly when grounded first inside familiar local mother tongues and cultural contexts.

The wisest educational governance balances comparable foundations with contextual autonomy. National frameworks should use international assessments strictly as diagnostic audits—checking every few years whether core literacy and analytical skills are broadly distributed—while empowering regional educators to teach science, ethics, and literature through locally meaningful languages, ecosystems, and civic histories.

In conclusion, standardized international benchmarks illuminate systemic blind spots powerfully, yet cannot define the entirety of a humane education. Pairing diagnostic transparency with culturally grounded curricula cultivates both equitable mastery and resilient civic identity.`
      }
    ]
  }
];
