/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';

export const WRITING_BATCH_06: TestItem[] = [
  // =========================================================================
  // PRACTICE 31 (ULTRA-HARD / BAND 8-9): cd_writing_p31 — line_graph
  // =========================================================================
  {
    id: 'cd_writing_p31',
    testNumber: 31,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 31: Full Exam (Task 1 & 2) — Sovereign Bond Yields & Fiscal Austerity',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Line Graph (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p31_t1',
      taskNumber: 1,
      title: 'Ten-Year Sovereign Bond Yields vs Core Inflation (2005–2025)',
      courseType: 'ielts_academic',
      prompt: 'The line graph below compares ten-year government bond yields in three advanced-economy blocs (Eurozone Core, United Kingdom, and United States) alongside OECD average core inflation between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'line_graph',
      chartDataSummary: '2005–2025 ten-year bond yields (%) vs OECD core inflation (%) at 4-year intervals.',
      visualData: {
        kind: 'line_graph',
        title: 'Ten-Year Sovereign Bond Yields vs OECD Core Inflation (2005–2025)',
        subtitle: 'Annual percentage averages across three sovereign blocs and core inflation benchmark',
        unit: '%',
        xLabels: ['2005', '2009', '2013', '2017', '2021', '2025'],
        series: [
          { name: 'US 10Y Yield', color: '#0f172a', values: [4.3, 3.3, 2.4, 2.3, 1.5, 4.1] },
          { name: 'UK 10Y Yield', color: '#0284c7', values: [4.4, 3.7, 2.4, 1.2, 0.7, 4.2] },
          { name: 'Eurozone Core 10Y', color: '#059669', values: [3.4, 3.2, 1.6, 0.3, -0.3, 2.5] },
          { name: 'OECD Core Inflation', color: '#dc2626', values: [2.1, 1.6, 1.5, 1.8, 3.1, 2.7], dashed: true }
        ],
        yMin: -1,
        yMax: 5,
        footnote: 'Negative yields reflect real-rate quantitative easing peaks; 2025 figures represent preliminary annual averages.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The line graph charts changes in ten-year sovereign bond yields for the United States, the United Kingdom, and core Eurozone economies relative to average OECD core inflation over a twenty-year span from 2005 to 2025.

Overall, all three sovereign yields traced a pronounced U-shaped trajectory, declining persistently from mid-2000s highs to historic troughs in 2021 before rebounding sharply by 2025. Crucially, the period between 2017 and 2021 saw nominal bond yields fall beneath core inflation across every bloc, reversing the positive real-yield cushion that prevailed in 2005.

In 2005, UK and US yields stood almost identically at 4.4% and 4.3%, respectively, noticeably above both Eurozone core bonds (3.4%) and OECD core inflation (2.1%). Over the subsequent twelve years, borrowing costs drifted steadily downward, converging near 2.4% in the US and UK during 2013. By 2021, ultra-accommodative monetary policy pushed Eurozone yields briefly into negative territory (-0.3%), while UK gilts tumbled to 0.7% and US Treasuries reached 1.5%—far below core inflation, which surged to its period peak of 3.1%.

Following that trough, yields climbed abruptly between 2021 and 2025 as inflation moderated modestly to 2.7%. By the final year, UK and US ten-year yields returned near 2005 benchmarks at 4.2% and 4.1%, re-establishing positive real returns, whereas Eurozone core yields recovered more moderately to 2.5%, ending just under the OECD inflation line.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p31_t1',
        taskNumber: 1,
        title: 'Ten-Year Sovereign Bond Yields vs Core Inflation (2005–2025)',
        courseType: 'ielts_academic',
        prompt: 'The line graph below compares ten-year government bond yields in three advanced-economy blocs (Eurozone Core, United Kingdom, and United States) alongside OECD average core inflation between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'line_graph',
        chartDataSummary: '2005–2025 ten-year bond yields (%) vs OECD core inflation (%) at 4-year intervals.',
        visualData: {
          kind: 'line_graph',
          title: 'Ten-Year Sovereign Bond Yields vs OECD Core Inflation (2005–2025)',
          subtitle: 'Annual percentage averages across three sovereign blocs and core inflation benchmark',
          unit: '%',
          xLabels: ['2005', '2009', '2013', '2017', '2021', '2025'],
          series: [
            { name: 'US 10Y Yield', color: '#0f172a', values: [4.3, 3.3, 2.4, 2.3, 1.5, 4.1] },
            { name: 'UK 10Y Yield', color: '#0284c7', values: [4.4, 3.7, 2.4, 1.2, 0.7, 4.2] },
            { name: 'Eurozone Core 10Y', color: '#059669', values: [3.4, 3.2, 1.6, 0.3, -0.3, 2.5] },
            { name: 'OECD Core Inflation', color: '#dc2626', values: [2.1, 1.6, 1.5, 1.8, 3.1, 2.7], dashed: true }
          ],
          yMin: -1,
          yMax: 5,
          footnote: 'Negative yields reflect real-rate quantitative easing peaks; 2025 figures represent preliminary annual averages.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The line graph charts changes in ten-year sovereign bond yields for the United States, the United Kingdom, and core Eurozone economies relative to average OECD core inflation over a twenty-year span from 2005 to 2025.

Overall, all three sovereign yields traced a pronounced U-shaped trajectory, declining persistently from mid-2000s highs to historic troughs in 2021 before rebounding sharply by 2025. Crucially, the period between 2017 and 2021 saw nominal bond yields fall beneath core inflation across every bloc, reversing the positive real-yield cushion that prevailed in 2005.

In 2005, UK and US yields stood almost identically at 4.4% and 4.3%, respectively, noticeably above both Eurozone core bonds (3.4%) and OECD core inflation (2.1%). Over the subsequent twelve years, borrowing costs drifted steadily downward, converging near 2.4% in the US and UK during 2013. By 2021, ultra-accommodative monetary policy pushed Eurozone yields briefly into negative territory (-0.3%), while UK gilts tumbled to 0.7% and US Treasuries reached 1.5%—far below core inflation, which surged to its period peak of 3.1%.

Following that trough, yields climbed abruptly between 2021 and 2025 as inflation moderated modestly to 2.7%. By the final year, UK and US ten-year yields returned near 2005 benchmarks at 4.2% and 4.1%, re-establishing positive real returns, whereas Eurozone core yields recovered more moderately to 2.5%, ending just under the OECD inflation line.`
      },
      {
        id: 'cd_writing_p31_t2',
        taskNumber: 2,
        title: 'Fiscal Austerity vs Counter-Cyclical Investment During Economic Downturns',
        courseType: 'ielts_academic',
        prompt: 'Some economists argue that governments facing severe recessions should cut public spending aggressively to reassure bond markets and stabilize national debt ratios. Others contend that counter-cyclical public investment is essential to preserve demand and long-term productivity. Discuss both views and give your own opinion.',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Fiscal management during acute economic contractions forces governments to reconcile immediate macroeconomic stabilization with long-term sovereign credibility. While advocates of rapid retrenchment emphasize bond-market discipline and debt sustainability, proponents of counter-cyclical stimulus warn that austerity during depressed private demand risks inflicting lasting structural damage. In my view, targeted public investment paired with credible medium-term fiscal rules generally outperforms abrupt across-the-board spending cuts—except where sovereign liquidity crises remove borrowing access altogether.

Those championing fiscal consolidation point to genuine constraints imposed by financial markets. When public deficits swell amid shrinking tax revenues, investors may demand steeply elevated risk premiums, diverting fiscal capacity away from essential services toward interest payments. Demonstrating expenditure restraint early can reassure creditors, anchor sovereign borrowing spreads, and prevent private firms from retreating in anticipation of punitive future tax hikes. For small open economies heavily dependent on external foreign-currency financing, reassuring lenders may be an unavoidable prerequisite to stabilizing exchange rates and halting capital flight.

Conversely, aggressive austerity executed while households and corporations are simultaneously deleveraging tends to compound downturns through elevated fiscal multipliers. Slashing infrastructure maintenance, health budgets, or retraining schemes depresses employment and erodes aggregate demand, shrinking the very nominal GDP denominator used to assess debt ratios. Paradoxically, severe cuts during deep recessions frequently push debt-to-GDP ratios upward rather than downward while leaving behind degraded transport links, higher youth unemployment, and weaker productivity growth years later—outcomes widely observed as scarring effects.

On balance, effective recessionary policy depends less on dogmatic slogans than on institutional context and expenditure composition. Governments issuing debt in trusted domestic currencies retain room to protect productive capital investments—such as grid modernization, childcare, and research—while simultaneously legislating transparent consolidation pathways that trigger automatically once employment recovers. Where external credibility is fragile, phased structural reforms coupled with multilateral liquidity bridges avoid the worst extremes of self-defeating austerity.

In conclusion, reassuring debt markets remains vital, yet treating immediate spending cuts as a universal remedy overlooks how deep contractions undermine fiscal health itself. Counter-cyclical investment embedded inside credible long-term rules best safeguards both economic resilience and sovereign solvency.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 32 (ULTRA-HARD / BAND 8-9): cd_writing_p32 — mixed_charts
  // =========================================================================
  {
    id: 'cd_writing_p32',
    testNumber: 32,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 32: Full Exam (Task 1 & 2) — Subsea Infrastructure & Digital Sovereignty',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Mixed Charts (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p32_t1',
      taskNumber: 1,
      title: 'Subsea Bandwidth Growth & Primary Fault Causes',
      courseType: 'ielts_academic',
      prompt: 'The bar chart shows average lit subsea cable capacity (in terabits per second) across three intercontinental corridors between 2016 and 2024, while the table breaks down the percentage share of recorded physical cable faults by cause across those corridors. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'mixed_charts',
      chartDataSummary: '2016–2024 lit subsea bandwidth (Tbps) across 3 corridors paired with % fault attribution by cause.',
      visualData: {
        kind: 'mixed_charts',
        title: 'Global Subsea Cable Capacity & Fault Attribution (2016–2024)',
        subtitle: 'Panel A: Lit bandwidth capacity (Tbps) | Panel B: Share of recorded physical faults (%)',
        panels: [
          {
            kind: 'bar_chart',
            title: 'Lit Bandwidth Capacity (Tbps)',
            unit: 'Tbps',
            categories: ['Trans-Atlantic', 'Trans-Pacific', 'Europe–Asia'],
            series: [
              { name: '2016', color: '#475569', values: [42, 31, 24] },
              { name: '2020', color: '#0284c7', values: [128, 94, 72] },
              { name: '2024', color: '#059669', values: [295, 224, 186] }
            ],
            yMax: 320
          },
          {
            kind: 'table',
            title: 'Recorded Physical Fault Causes (% of Corridor Total, 2016–2024)',
            headers: ['Corridor', 'Fishing Gear', 'Ship Anchors', 'Seabed Quakes', 'Component/Other'],
            rows: [
              { label: 'Trans-Atlantic', cells: ['46%', '29%', '6%', '19%'] },
              { label: 'Trans-Pacific', cells: ['31%', '18%', '34%', '17%'] },
              { label: 'Europe–Asia', cells: ['38%', '41%', '9%', '12%'] }
            ]
          }
        ],
        footnote: 'Fault shares represent percentage distributions within each individual corridor.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The bar chart tracks the expansion of lit submarine cable bandwidth across three major intercontinental routes from 2016 to 2024, while the table summarizes the distribution of physical fault causes inside each corridor over the same timeframe.

Overall, lit capacity surged more than sevenfold on every route during the eight-year span, with the Trans-Atlantic corridor consistently retaining the largest total volume. Fault attribution, however, diverged sharply by geography: human maritime activity accounted for the clear majority of breaks in the Atlantic and Europe–Asia routes, whereas tectonic events played a disproportionately larger role across the Pacific.

In 2016, Trans-Atlantic bandwidth stood at 42 Tbps, outpacing the Trans-Pacific (31 Tbps) and Europe–Asia (24 Tbps) corridors. Capacity roughly tripled across all three trunks by 2020 before accelerating again to 295 Tbps, 224 Tbps, and 186 Tbps respectively in 2024. Although the Europe–Asia corridor remained smallest in absolute capacity, its relative growth rate (nearly eightfold) slightly exceeded that of the Trans-Atlantic link.

Turning to physical disruptions, fishing gear represented the single leading cause along Trans-Atlantic cables (46%), followed by ship anchors (29%), component or other issues (19%), and seabed quakes (6%). By contrast, ship anchors dominated Europe–Asia outages (41%), narrowly ahead of fishing gear (38%), reflecting congested shallow chokepoints. Uniquely, the Trans-Pacific corridor attributed over one-third of its faults (34%) to seabed earthquakes—more than triple the proportion seen elsewhere—while anchors accounted for just 18%. Taken together, the two datasets indicate that rapid capacity expansion across every major trunk remains exposed to distinctly different regional hazards requiring tailored route-protection strategies.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p32_t1',
        taskNumber: 1,
        title: 'Subsea Bandwidth Growth & Primary Fault Causes',
        courseType: 'ielts_academic',
        prompt: 'The bar chart shows average lit subsea cable capacity (in terabits per second) across three intercontinental corridors between 2016 and 2024, while the table breaks down the percentage share of recorded physical cable faults by cause across those corridors. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'mixed_charts',
        chartDataSummary: '2016–2024 lit subsea bandwidth (Tbps) across 3 corridors paired with % fault attribution by cause.',
        visualData: {
          kind: 'mixed_charts',
          title: 'Global Subsea Cable Capacity & Fault Attribution (2016–2024)',
          subtitle: 'Panel A: Lit bandwidth capacity (Tbps) | Panel B: Share of recorded physical faults (%)',
          panels: [
            {
              kind: 'bar_chart',
              title: 'Lit Bandwidth Capacity (Tbps)',
              unit: 'Tbps',
              categories: ['Trans-Atlantic', 'Trans-Pacific', 'Europe–Asia'],
              series: [
                { name: '2016', color: '#475569', values: [42, 31, 24] },
                { name: '2020', color: '#0284c7', values: [128, 94, 72] },
                { name: '2024', color: '#059669', values: [295, 224, 186] }
              ],
              yMax: 320
            },
            {
              kind: 'table',
              title: 'Recorded Physical Fault Causes (% of Corridor Total, 2016–2024)',
              headers: ['Corridor', 'Fishing Gear', 'Ship Anchors', 'Seabed Quakes', 'Component/Other'],
              rows: [
                { label: 'Trans-Atlantic', cells: ['46%', '29%', '6%', '19%'] },
                { label: 'Trans-Pacific', cells: ['31%', '18%', '34%', '17%'] },
                { label: 'Europe–Asia', cells: ['38%', '41%', '9%', '12%'] }
              ]
            }
          ],
          footnote: 'Fault shares represent percentage distributions within each individual corridor.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The bar chart tracks the expansion of lit submarine cable bandwidth across three major intercontinental routes from 2016 to 2024, while the table summarizes the distribution of physical fault causes inside each corridor over the same timeframe.

Overall, lit capacity surged more than sevenfold on every route during the eight-year span, with the Trans-Atlantic corridor consistently retaining the largest total volume. Fault attribution, however, diverged sharply by geography: human maritime activity accounted for the clear majority of breaks in the Atlantic and Europe–Asia routes, whereas tectonic events played a disproportionately larger role across the Pacific.

In 2016, Trans-Atlantic bandwidth stood at 42 Tbps, outpacing the Trans-Pacific (31 Tbps) and Europe–Asia (24 Tbps) corridors. Capacity roughly tripled across all three trunks by 2020 before accelerating again to 295 Tbps, 224 Tbps, and 186 Tbps respectively in 2024. Although the Europe–Asia corridor remained smallest in absolute capacity, its relative growth rate (nearly eightfold) slightly exceeded that of the Trans-Atlantic link.

Turning to physical disruptions, fishing gear represented the single leading cause along Trans-Atlantic cables (46%), followed by ship anchors (29%), component or other issues (19%), and seabed quakes (6%). By contrast, ship anchors dominated Europe–Asia outages (41%), narrowly ahead of fishing gear (38%), reflecting congested shallow chokepoints. Uniquely, the Trans-Pacific corridor attributed over one-third of its faults (34%) to seabed earthquakes—more than triple the proportion seen elsewhere—while anchors accounted for just 18%. Taken together, the two datasets indicate that rapid capacity expansion across every major trunk remains exposed to distinctly different regional hazards requiring tailored route-protection strategies.`
      },
      {
        id: 'cd_writing_p32_t2',
        taskNumber: 2,
        title: 'Digital Sovereignty vs Open Transnational Infrastructure',
        courseType: 'ielts_academic',
        prompt: 'Governments are increasingly insisting that critical digital data and cloud infrastructure be hosted strictly within national borders for security reasons. Do the advantages of such digital sovereignty mandates outweigh the drawbacks for global innovation and economic efficiency?',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `As economic activity, civic governance, and healthcare records migrate onto interconnected cloud platforms, governments confront growing anxiety over storing sensitive citizen data on servers governed by foreign jurisdictions. While proponents argue localization strengthens legal oversight and national resilience, critics warn it fragments the open internet and inflates compliance expenses. In my judgment, sweeping mandatory localization imposes disproportionate economic and resilience costs that outweigh its narrow security benefits; targeted safeguards for genuinely sensitive datasets offer a far sounder compromise.

Advocates of digital sovereignty emphasize legitimate jurisdictional vulnerabilities. When domestic banking records or biometric registries sit offshore, local courts may struggle to compel timely audits, enforce privacy remedies, or prevent extraterritorial surveillance requests issued by foreign agencies. Additionally, geopolitical friction has illustrated how sanctions or subsea cable disruptions can sever remote access unexpectedly. Keeping strategic backups and core payment ledgers inside domestic borders plausibly bolsters continuity during regional crises and nurtures local cloud engineering ecosystems.

Nevertheless, blanket localization mandates carry severe countervailing drawbacks. Replicating capital-intensive data centres inside every mid-sized jurisdiction raises electricity demand, forfeits global economies of scale, and disproportionately burdens startups unable to maintain parallel national infrastructure stacks. Ironically, strict physical localization can even undermine security: concentrating all national data inside fewer geographically clustered hubs creates lucrative single points of failure while impeding cross-border threat intelligence sharing essential to detecting coordinated cyberattacks. Furthermore, scientific collaboration—spanning genomics, climate modeling, and pharmaceutical safety—stalls rapidly when researchers cannot pool anonymized datasets seamlessly across institutions.

A nuanced risk-tiered framework resolves this tension far more effectively than blanket border walls. Strictly national sovereign clouds make clear sense for classified defence networks, electoral infrastructure, and critical grid controls. Ordinary commercial, academic, and consumer data, however, benefit far more from harmonized encryption standards, verifiable zero-knowledge access controls, and mutual international adequacy agreements that guarantee legal protection regardless of server geography.

In conclusion, national security concerns deserve serious institutional remedies, yet forcing all digital infrastructure inside rigid domestic boundaries sacrifices innovation, efficiency, and systemic resilience. Targeted sovereignty combined with strong cryptographic portability achieves far safer long-term governance.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 33 (ULTRA-HARD / BAND 8-9): cd_writing_p33 — process_diagram
  // =========================================================================
  {
    id: 'cd_writing_p33',
    testNumber: 33,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 33: Full Exam (Task 1 & 2) — Direct Air Capture & Geoengineering',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Process Diagram (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p33_t1',
      taskNumber: 1,
      title: 'Direct Air Capture and Subterranean Basalt Carbon Mineralization',
      courseType: 'ielts_academic',
      prompt: 'The diagram below illustrates the six-stage industrial process used to capture carbon dioxide directly from ambient air and store it permanently as carbonate rock inside underground basalt formations. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'process_diagram',
      chartDataSummary: '6-stage linear Direct Air Capture and basalt mineralization process with closed-loop sorbent regeneration.',
      visualData: {
        kind: 'process_diagram',
        title: 'Direct Air Capture (DAC) & Basalt Carbon Mineralization',
        subtitle: 'Six-stage engineered removal cycle with closed-loop aqueous recycling',
        mode: 'linear',
        stages: [
          { stepNumber: 1, title: 'Ambient Air Intake', detail: 'Industrial fan banks draw open air (~420 ppm CO₂) through collector modules.', tag: 'Capture' },
          { stepNumber: 2, title: 'Chemical Sorbent Binding', detail: 'Solid amine filters selectively trap gaseous CO₂ molecules at ambient pressure.', tag: 'Adsorption' },
          { stepNumber: 3, title: 'Thermal Desorption', detail: 'Low-carbon geothermal heat (100°C) releases concentrated pure CO₂ gas stream.', tag: 'Regeneration' },
          { stepNumber: 4, title: 'Aqueous Dissolution', detail: 'Pressurized gas mixes with fresh or saline water, forming weak carbonic acid.', tag: 'Dissolution' },
          { stepNumber: 5, title: 'Deep Basalt Injection', detail: 'Charged fluid is pumped 600–800 m underground into porous reactive basalt rock.', tag: 'Injection' },
          { stepNumber: 6, title: 'Carbonate Mineralization', detail: 'Dissolved carbon reacts with calcium/magnesium ions, solidifying into stable calcite.', tag: 'Storage' }
        ],
        sideLoop: {
          title: 'Closed-Loop Sorbent Regeneration',
          detail: 'After Step 3 releases pure CO₂, cooled solid amine filters recycle back to Step 2 for hundreds of repeat capture cycles.',
          connectsFromStep: 3,
          connectsToStep: 2
        },
        footnote: 'Mineralization fixes CO₂ permanently as solid rock within approximately two years.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The diagram depicts the six sequential industrial stages involved in removing carbon dioxide directly from ambient air and immobilizing it permanently as solid carbonate minerals inside subterranean basalt strata, alongside a recycling loop for the capture medium.

Overall, the linear sequence converts extremely dilute atmospheric gas into chemically stable rock over depths of 600 to 800 metres, combining mechanical air handling, moderate geothermal heating, aqueous chemistry, and geological storage.

Initially, large fan banks draw outdoor air containing roughly 420 ppm of carbon dioxide across modular collector units. In the second stage, solid amine filter beds selectively bind gaseous carbon dioxide while letting remaining atmospheric components pass outward. Once saturated, the filters enter thermal desorption, where low-carbon geothermal heat near 100°C strips away a pure, concentrated carbon dioxide stream. Crucially, a closed side loop cools and returns the regenerated amine sorbents back to the second stage for repeated reuse across hundreds of cycles.

During the downstream storage phases, purified gas is dissolved under pressure into fresh or saline water to produce weak carbonic acid. This charged solution is subsequently injected deep underground into porous, reactive basalt formations. Finally, the dissolved carbon reacts naturally with calcium and magnesium minerals inside the basalt, crystallizing permanently into solid calcite within roughly two years. Overall, separating reusable chemical capture upstream from irreversible rock mineralization downstream enables continuous atmospheric drawdown without consuming fresh sorbent material on each cycle.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p33_t1',
        taskNumber: 1,
        title: 'Direct Air Capture and Subterranean Basalt Carbon Mineralization',
        courseType: 'ielts_academic',
        prompt: 'The diagram below illustrates the six-stage industrial process used to capture carbon dioxide directly from ambient air and store it permanently as carbonate rock inside underground basalt formations. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'process_diagram',
        chartDataSummary: '6-stage linear Direct Air Capture and basalt mineralization process with closed-loop sorbent regeneration.',
        visualData: {
          kind: 'process_diagram',
          title: 'Direct Air Capture (DAC) & Basalt Carbon Mineralization',
          subtitle: 'Six-stage engineered removal cycle with closed-loop aqueous recycling',
          mode: 'linear',
          stages: [
            { stepNumber: 1, title: 'Ambient Air Intake', detail: 'Industrial fan banks draw open air (~420 ppm CO₂) through collector modules.', tag: 'Capture' },
            { stepNumber: 2, title: 'Chemical Sorbent Binding', detail: 'Solid amine filters selectively trap gaseous CO₂ molecules at ambient pressure.', tag: 'Adsorption' },
            { stepNumber: 3, title: 'Thermal Desorption', detail: 'Low-carbon geothermal heat (100°C) releases concentrated pure CO₂ gas stream.', tag: 'Regeneration' },
            { stepNumber: 4, title: 'Aqueous Dissolution', detail: 'Pressurized gas mixes with fresh or saline water, forming weak carbonic acid.', tag: 'Dissolution' },
            { stepNumber: 5, title: 'Deep Basalt Injection', detail: 'Charged fluid is pumped 600–800 m underground into porous reactive basalt rock.', tag: 'Injection' },
            { stepNumber: 6, title: 'Carbonate Mineralization', detail: 'Dissolved carbon reacts with calcium/magnesium ions, solidifying into stable calcite.', tag: 'Storage' }
          ],
          sideLoop: {
            title: 'Closed-Loop Sorbent Regeneration',
            detail: 'After Step 3 releases pure CO₂, cooled solid amine filters recycle back to Step 2 for hundreds of repeat capture cycles.',
            connectsFromStep: 3,
            connectsToStep: 2
          },
          footnote: 'Mineralization fixes CO₂ permanently as solid rock within approximately two years.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The diagram depicts the six sequential industrial stages involved in removing carbon dioxide directly from ambient air and immobilizing it permanently as solid carbonate minerals inside subterranean basalt strata, alongside a recycling loop for the capture medium.

Overall, the linear sequence converts extremely dilute atmospheric gas into chemically stable rock over depths of 600 to 800 metres, combining mechanical air handling, moderate geothermal heating, aqueous chemistry, and geological storage.

Initially, large fan banks draw outdoor air containing roughly 420 ppm of carbon dioxide across modular collector units. In the second stage, solid amine filter beds selectively bind gaseous carbon dioxide while letting remaining atmospheric components pass outward. Once saturated, the filters enter thermal desorption, where low-carbon geothermal heat near 100°C strips away a pure, concentrated carbon dioxide stream. Crucially, a closed side loop cools and returns the regenerated amine sorbents back to the second stage for repeated reuse across hundreds of cycles.

During the downstream storage phases, purified gas is dissolved under pressure into fresh or saline water to produce weak carbonic acid. This charged solution is subsequently injected deep underground into porous, reactive basalt formations. Finally, the dissolved carbon reacts naturally with calcium and magnesium minerals inside the basalt, crystallizing permanently into solid calcite within roughly two years. Overall, separating reusable chemical capture upstream from irreversible rock mineralization downstream enables continuous atmospheric drawdown without consuming fresh sorbent material on each cycle.`
      },
      {
        id: 'cd_writing_p33_t2',
        taskNumber: 2,
        title: 'Engineered Carbon Removal vs Structural Consumption Restraint',
        courseType: 'ielts_academic',
        prompt: 'Some commentators maintain that future technological breakthroughs such as direct air capture will eliminate the need for unpopular lifestyle changes to combat climate change. Others warn that relying on unproven engineering delays essential emissions cuts. To what extent do you agree or disagree?',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `The promise of large-scale carbon dioxide removal has increasingly shaped contemporary climate policy debates. While technological optimists hope engineered capture plants can offset aviation, agriculture, and heavy industry without requiring painful behavioural adjustments, skeptics caution that treating speculative machinery as a substitute for rapid decarbonization invites severe moral hazard. I largely disagree with the claim that technology removes the necessity for structural demand changes; engineered removal serves responsibly only as a modest complement for genuinely hard-to-abate residual emissions.

Proponents of technological removal correctly observe that certain high-emission sectors lack immediate zero-carbon replacements. Long-haul intercontinental aviation, clinker calcination in cement, and enteric emissions from livestock cannot realistically vanish overnight without severe food-security or mobility shocks. Developing verifiable mineralization and bio-sequestration pipelines today therefore acts as essential insurance against residual emissions remaining stubbornly above net-zero thresholds later this century, and may eventually draw down legacy carbon already warming oceans.

Nevertheless, assuming future removal machines can neutralize unconstrained current consumption overlooks stark thermodynamic and economic realities. Ambient carbon dioxide constitutes barely 0.04% of atmospheric air; capturing gigatonnes demands colossal electricity reserves, land footprints, water volumes, and specialized mineral formations—resources competing directly with renewable grid electrification. Moreover, promising painless future clean-up weakens political accountability in the present, encouraging high-emitting industries to prolong fossil-fuel extraction while counting on hypothetical plants running decades hence. Should costs fall more slowly than projected, humanity remains locked into irreversible warming and extreme weather instability.

Accordingly, durable climate strategy demands a clear hierarchy of action. First priority must remain rapid phase-out of unabated fossil energy, electrified mass transit, compact urban design, and moderated resource consumption—measures that deliver immediate co-benefits including cleaner urban air and lower household energy bills. Second, targeted public investment should mature direct air capture strictly to balance genuinely unavoidable residual sectors rather than underwriting continued excess.

In conclusion, technological innovation is indispensable inside a realistic net-zero toolkit, yet invoking it to justify avoiding immediate lifestyle and industrial reforms mistakes a narrow emergency backstop for a substitute solution.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 34 (ULTRA-HARD / BAND 8-9): cd_writing_p34 — table
  // =========================================================================
  {
    id: 'cd_writing_p34',
    testNumber: 34,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 34: Full Exam (Task 1 & 2) — Research Output & Basic Science',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Statistical Table (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p34_t1',
      taskNumber: 1,
      title: 'Comparative R&D Expenditure, Doctoral Retention, and Patent Density',
      courseType: 'ielts_academic',
      prompt: 'The table below compares five advanced research indicators across six economies in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'table',
      chartDataSummary: '2024 R&D share of GDP, public financing %, patent filings per million, and 5-year STEM PhD retention across 6 economies.',
      visualData: {
        kind: 'table',
        title: 'National Research Ecosystem Indicators (2024)',
        subtitle: 'Public/private R&D share, patent filings per million inhabitants, and STEM doctoral retention',
        headers: ['Economy', 'R&D (% of GDP)', 'Public Share (%)', 'Patents / Million', '5-Yr PhD Retention (%)'],
        rows: [
          { label: 'South Korea', cells: ['4.9%', '21%', '4,120', '78%'] },
          { label: 'United States', cells: ['3.5%', '24%', '1,790', '84%'] },
          { label: 'Germany', cells: ['3.1%', '31%', '1,480', '76%'] },
          { label: 'United Kingdom', cells: ['2.9%', '28%', '940', '69%'] },
          { label: 'Canada', cells: ['1.8%', '36%', '610', '64%'] },
          { label: 'Australia', cells: ['1.7%', '42%', '490', '61%'] }
        ],
        footnote: 'Patent figures count resident priority filings per million inhabitants; retention tracks STEM PhDs employed domestically five years post-graduation.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The table compares six advanced economies across four science and innovation metrics in 2024: total research and development (R&D) spending relative to GDP, the public sector’s share of that expenditure, patent filings per million residents, and five-year domestic retention of STEM doctoral graduates.

Overall, higher aggregate R&D intensity correlates closely with greater patent density and stronger domestic retention of doctoral talent, while displaying an inverse relationship with the proportion of research financed by the public sector. South Korea leads decisively in spending and patenting, whereas the United States retains the highest fraction of its STEM PhD cohort.

South Korea devoted 4.9% of GDP to R&D—nearly triple Australia’s 1.7%—and generated 4,120 resident patents per million inhabitants, more than double the next-highest economy, the United States (1,790). Yet private industry funded the overwhelming majority of Korean and American innovation, leaving public shares at just 21% and 24%, respectively. Germany occupied a strong middle position, allocating 3.1% of GDP (31% public) alongside 1,480 patents per million residents.

In contrast, the United Kingdom, Canada, and Australia recorded progressively lower overall intensity (2.9% down to 1.7%), fewer patents (940 down to 490), and noticeably heavier reliance on government budgets, culminating in Australia’s 42% public share. Domestic doctoral retention mirrored this gradient closely, tapering from 84% in the United States and 78% in South Korea to 64% in Canada and 61% in Australia. Notably, South Korea was the only economy combining sub-25% public funding with over 4,000 resident patents per million inhabitants, highlighting private-sector scale as a decisive differentiator.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p34_t1',
        taskNumber: 1,
        title: 'Comparative R&D Expenditure, Doctoral Retention, and Patent Density',
        courseType: 'ielts_academic',
        prompt: 'The table below compares five advanced research indicators across six economies in 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'table',
        chartDataSummary: '2024 R&D share of GDP, public financing %, patent filings per million, and 5-year STEM PhD retention across 6 economies.',
        visualData: {
          kind: 'table',
          title: 'National Research Ecosystem Indicators (2024)',
          subtitle: 'Public/private R&D share, patent filings per million inhabitants, and STEM doctoral retention',
          headers: ['Economy', 'R&D (% of GDP)', 'Public Share (%)', 'Patents / Million', '5-Yr PhD Retention (%)'],
          rows: [
            { label: 'South Korea', cells: ['4.9%', '21%', '4,120', '78%'] },
            { label: 'United States', cells: ['3.5%', '24%', '1,790', '84%'] },
            { label: 'Germany', cells: ['3.1%', '31%', '1,480', '76%'] },
            { label: 'United Kingdom', cells: ['2.9%', '28%', '940', '69%'] },
            { label: 'Canada', cells: ['1.8%', '36%', '610', '64%'] },
            { label: 'Australia', cells: ['1.7%', '42%', '490', '61%'] }
          ],
          footnote: 'Patent figures count resident priority filings per million inhabitants; retention tracks STEM PhDs employed domestically five years post-graduation.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The table compares six advanced economies across four science and innovation metrics in 2024: total research and development (R&D) spending relative to GDP, the public sector’s share of that expenditure, patent filings per million residents, and five-year domestic retention of STEM doctoral graduates.

Overall, higher aggregate R&D intensity correlates closely with greater patent density and stronger domestic retention of doctoral talent, while displaying an inverse relationship with the proportion of research financed by the public sector. South Korea leads decisively in spending and patenting, whereas the United States retains the highest fraction of its STEM PhD cohort.

South Korea devoted 4.9% of GDP to R&D—nearly triple Australia’s 1.7%—and generated 4,120 resident patents per million inhabitants, more than double the next-highest economy, the United States (1,790). Yet private industry funded the overwhelming majority of Korean and American innovation, leaving public shares at just 21% and 24%, respectively. Germany occupied a strong middle position, allocating 3.1% of GDP (31% public) alongside 1,480 patents per million residents.

In contrast, the United Kingdom, Canada, and Australia recorded progressively lower overall intensity (2.9% down to 1.7%), fewer patents (940 down to 490), and noticeably heavier reliance on government budgets, culminating in Australia’s 42% public share. Domestic doctoral retention mirrored this gradient closely, tapering from 84% in the United States and 78% in South Korea to 64% in Canada and 61% in Australia. Notably, South Korea was the only economy combining sub-25% public funding with over 4,000 resident patents per million inhabitants, highlighting private-sector scale as a decisive differentiator.`
      },
      {
        id: 'cd_writing_p34_t2',
        taskNumber: 2,
        title: 'Commercial Relevance vs Curiosity-Driven Basic Science',
        courseType: 'ielts_academic',
        prompt: 'Some policymakers argue that publicly funded universities should prioritize scientific research with demonstrable near-term commercial returns rather than open-ended theoretical inquiry. Others insist that basic curiosity-driven research generates society’s most transformative breakthroughs. Discuss both views and give your own opinion.',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `As national budgets tighten, research ministries face growing pressure to justify university grants through measurable industrial outputs such as patents, startups, and GDP growth. While linking public science tightly to commercial priorities carries pragmatic appeal, sidelining foundational curiosity-driven investigation risks starving the very intellectual breakthroughs future industries rely upon. I firmly believe public funding should protect a substantial core for basic science, leaving short-term commercialization primarily to private enterprise.

Those advocating commercially targeted grants emphasize fiscal accountability and urgent societal problems. Public taxes support university laboratories, so citizens reasonably expect tangible returns—cleaner battery chemistries, drought-tolerant crops, or affordable diagnostics—rather than esoteric papers read exclusively by handfuls of specialists. Directing resources toward translational partnerships bridges the notorious "valley of death" separating academic prototypes from market deployment, helping smaller domestic economies retain doctoral graduates and sustain high-wage manufacturing jobs.

Conversely, history repeatedly demonstrates that humanity’s highest-value commercial technologies originated inside open-ended inquiries lacking any foreseeable business plan. Quantum mechanics enabled modern semiconductors and GPS timing; microbial enzyme studies investigating thermal hot springs inadvertently yielded PCR genetic testing; fundamental RNA stability research laid the foundation for rapid vaccine platforms decades before any pandemic struck. Because private corporations answer to quarterly shareholder horizons, they rationally under-invest in speculative multi-decade science whose eventual profits cannot be captured exclusively inside one firm’s patents.

Consequently, a resilient innovation ecosystem requires division of labour rather than forced uniformity. Public grants excel precisely at absorbing high-uncertainty foundational risks and publishing open methodologies accessible to every entrepreneur, while targeted tax incentives and co-funded innovation hubs smoothly accelerate mature discoveries toward market adoption. Requiring every theoretical physicist or evolutionary biologist to forecast five-year revenue streams simply encourages timid incremental projects repackaged beneath exaggerated grant promises.

In conclusion, commercial relevance matters inside translational institutes, yet making immediate market returns the dominant test for university funding would severely diminish future prosperity. Safeguarding autonomous curiosity-driven science remains one of society’s highest-return public investments.`
      }
    ]
  },

  // =========================================================================
  // PRACTICE 35 (ULTRA-HARD / BAND 8-9): cd_writing_p35 — bar_chart
  // =========================================================================
  {
    id: 'cd_writing_p35',
    testNumber: 35,
    courseType: 'CD-IELTS',
    testType: 'practice',
    module: 'Writing',
    title: 'CD-IELTS Writing Practice 35: Full Exam (Task 1 & 2) — Waste Diversion & Producer Liability',
    description: 'Ultra-Hard (Band 8–9) 60-minute IELTS Academic Writing practice exam: Task 1 Stacked Bar Chart (20 mins, 150+ words) followed automatically by Task 2 Academic Essay (40 mins, 250+ words).',
    durationMinutes: 60,
    totalQuestions: 2,
    minWords: 400,
    writingData: {
      id: 'cd_writing_p35_t1',
      taskNumber: 1,
      title: 'Municipal Solid Waste Treatment Pathways (2000–2025)',
      courseType: 'ielts_academic',
      prompt: 'The stacked bar chart below compares the percentage share of municipal solid waste managed via recycling and composting, energy-recovery incineration, and landfilling in four European nations in 2000 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chartType: 'bar_chart',
      chartDataSummary: '2000 vs 2025 municipal solid waste treatment shares (%) across recycling, incineration, and landfill in 4 European nations.',
      visualData: {
        kind: 'bar_chart',
        title: 'Municipal Waste Treatment Share: 2000 vs 2025 (%)',
        subtitle: 'Percentage of collected urban waste directed to recycling/composting, incineration, and landfill',
        unit: '%',
        stacked: true,
        categories: ['Germany 2000', 'Germany 2025', 'Sweden 2000', 'Sweden 2025', 'Italy 2000', 'Italy 2025', 'Poland 2000', 'Poland 2025'],
        series: [
          { name: 'Recycling & Composting', color: '#059669', values: [52, 69, 38, 49, 18, 56, 8, 41] },
          { name: 'Incineration (Energy)', color: '#d97706', values: [22, 30, 39, 50, 10, 23, 2, 24] },
          { name: 'Landfill', color: '#475569', values: [26, 1, 23, 1, 72, 21, 90, 35] }
        ],
        yMax: 100,
        footnote: 'Totals equal 100% of municipal solid waste collected in each year.'
      },
      minWords: 150,
      suggestedMinutes: 20,
      modelAnswer: `The stacked bar chart illustrates how four European countries shifted their municipal solid waste management across recycling and composting, waste-to-energy incineration, and landfilling between 2000 and 2025.

Overall, every nation cut its reliance on landfill dramatically over the twenty-five-year period while expanding both material recycling and energy-recovery incineration. Germany and Sweden virtually eliminated landfilling by 2025, whereas Italy and Poland achieved the sharpest absolute reductions from far higher starting points.

In 2000, Germany already led in recycling and composting (52%), relegating landfill to 26% and incineration to 22%. By 2025, German recycling reached 69% and incineration climbed to 30%, leaving merely 1% landfilled. Sweden followed a different non-landfill model: while recycling rose moderately from 38% to 49%, energy-recovery incineration expanded from 39% to 50%, likewise shrinking landfill from 23% to just 1%.

By contrast, Italy and Poland relied overwhelmingly on landfilling in 2000, sending 72% and 90% of municipal waste to dumps, respectively. Italy subsequently tripled its recycling share from 18% to 56% and more than doubled incineration (10% to 23%), cutting landfill to 21%. Poland underwent an even steeper relative shift, lifting recycling fivefold from 8% to 41% and introducing large-scale incineration (rising from 2% to 24%) to bring landfill down to 35% by 2025. Even after those gains, however, landfilling still accounted for more than one-third of Polish waste—leaving a 34-percentage-point gap behind both Germany and Sweden.`
    },
    writingTasks: [
      {
        id: 'cd_writing_p35_t1',
        taskNumber: 1,
        title: 'Municipal Solid Waste Treatment Pathways (2000–2025)',
        courseType: 'ielts_academic',
        prompt: 'The stacked bar chart below compares the percentage share of municipal solid waste managed via recycling and composting, energy-recovery incineration, and landfilling in four European nations in 2000 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        chartType: 'bar_chart',
        chartDataSummary: '2000 vs 2025 municipal solid waste treatment shares (%) across recycling, incineration, and landfill in 4 European nations.',
        visualData: {
          kind: 'bar_chart',
          title: 'Municipal Waste Treatment Share: 2000 vs 2025 (%)',
          subtitle: 'Percentage of collected urban waste directed to recycling/composting, incineration, and landfill',
          unit: '%',
          stacked: true,
          categories: ['Germany 2000', 'Germany 2025', 'Sweden 2000', 'Sweden 2025', 'Italy 2000', 'Italy 2025', 'Poland 2000', 'Poland 2025'],
          series: [
            { name: 'Recycling & Composting', color: '#059669', values: [52, 69, 38, 49, 18, 56, 8, 41] },
            { name: 'Incineration (Energy)', color: '#d97706', values: [22, 30, 39, 50, 10, 23, 2, 24] },
            { name: 'Landfill', color: '#475569', values: [26, 1, 23, 1, 72, 21, 90, 35] }
          ],
          yMax: 100,
          footnote: 'Totals equal 100% of municipal solid waste collected in each year.'
        },
        minWords: 150,
        suggestedMinutes: 20,
        modelAnswer: `The stacked bar chart illustrates how four European countries shifted their municipal solid waste management across recycling and composting, waste-to-energy incineration, and landfilling between 2000 and 2025.

Overall, every nation cut its reliance on landfill dramatically over the twenty-five-year period while expanding both material recycling and energy-recovery incineration. Germany and Sweden virtually eliminated landfilling by 2025, whereas Italy and Poland achieved the sharpest absolute reductions from far higher starting points.

In 2000, Germany already led in recycling and composting (52%), relegating landfill to 26% and incineration to 22%. By 2025, German recycling reached 69% and incineration climbed to 30%, leaving merely 1% landfilled. Sweden followed a different non-landfill model: while recycling rose moderately from 38% to 49%, energy-recovery incineration expanded from 39% to 50%, likewise shrinking landfill from 23% to just 1%.

By contrast, Italy and Poland relied overwhelmingly on landfilling in 2000, sending 72% and 90% of municipal waste to dumps, respectively. Italy subsequently tripled its recycling share from 18% to 56% and more than doubled incineration (10% to 23%), cutting landfill to 21%. Poland underwent an even steeper relative shift, lifting recycling fivefold from 8% to 41% and introducing large-scale incineration (rising from 2% to 24%) to bring landfill down to 35% by 2025. Even after those gains, however, landfilling still accounted for more than one-third of Polish waste—leaving a 34-percentage-point gap behind both Germany and Sweden.`
      },
      {
        id: 'cd_writing_p35_t2',
        taskNumber: 2,
        title: 'Extended Producer Responsibility Laws vs Consumer Packaging Fees',
        courseType: 'ielts_academic',
        prompt: 'Some governments believe charging households higher disposal fees is the best way to curb packaging waste. Others argue that manufacturers should bear full legal and financial responsibility for the end-of-life collection and recycling of the packaging they sell. Discuss both views and give your own opinion.',
        minWords: 250,
        suggestedMinutes: 40,
        modelAnswer: `Escalating volumes of single-use plastics and multilayer packaging have forced municipalities to confront the limits of relying solely on voluntary household sorting. While pay-as-you-throw household fees incentivize residents to trim waste at the kerbside, extended producer responsibility (EPR) schemes shift end-of-life costs squarely upstream onto manufacturers. In my opinion, producer liability is markedly more effective as the primary policy driver, because corporations—not ordinary shoppers—control packaging materials, recyclability, and refill design.

Advocates of household disposal fees point out that transparent price signals directly shape daily consumer behaviour. When residents pay proportionally for residual non-recyclable sacks rather than absorbing flat municipal taxes, families separate food organics, glass, and cardboard far more diligently and choose bulk refills during grocery trips. Moreover, kerbside revenue helps cash-strapped councils modernize local sorting plants without squeezing property taxpayers who already generate minimal waste.

Nevertheless, placing principal financial blame on end consumers suffers from severe structural asymmetry. Shoppers standing in supermarket aisles face limited choices when virtually every product arrives sealed inside laminated multi-plastic pouches that municipal facilities cannot recycle mechanically. Excessive household fees also risk regressive outcomes, penalizing larger lower-income families and occasionally encouraging illegal fly-tipping or backyard burning. By contrast, eco-modulated producer responsibility levies force manufacturers to pay steeper fees whenever they deploy hard-to-recycle dyes, mixed laminates, or unnecessary outer sleeves—creating a potent market incentive to redesign goods for mono-material durability and standardized deposit return.

In practice, pairing robust EPR statutes upstream with modest pay-as-you-throw incentives downstream achieves the cleanest division of labour. Manufacturers fund collection logistics and optimize packaging chemistry, while residents retain fair, accessible recycling infrastructure with clear rewards for minimizing residual refuse.

In conclusion, kerbside pricing plays a constructive supporting role in raising civic diligence, yet meaningful reductions in packaging waste depend fundamentally on holding producers legally and financially accountable for the lifecycles they engineer.`
      }
    ]
  }
];
