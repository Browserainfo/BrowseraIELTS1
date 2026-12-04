/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AcademicVisualSpecEntry } from './academicVisualSpecsPart1';

export const ACADEMIC_VISUAL_SPECS_PART2: Record<string, AcademicVisualSpecEntry> = {
  cd_writing_m1: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'City Library Network: Physical Book Loans vs Digital Downloads (2016–2024)',
      subtitle: 'Annual circulation transactions across municipal branches (thousands)',
      unit: 'k loans',
      xLabels: ['2016', '2018', '2020', '2022', '2024'],
      series: [
        { name: 'Physical Book Loans', color: '#0f172a', values: [640, 580, 320, 430, 460] },
        { name: 'Digital E-Books & Audiobooks', color: '#0284c7', values: [110, 190, 410, 470, 540] },
      ],
      yMin: 0,
      yMax: 700,
      footnote: 'Digital downloads surpassed print circulation in 2020 and reached 540k in 2024.',
    },
  },

  cd_writing_m2: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Teenage Volunteers: Average Weekly Hours by Community Program (2024)',
      subtitle: 'Mean weekly hours contributed by secondary school volunteers across five initiatives',
      unit: ' hrs/wk',
      orientation: 'horizontal',
      categories: [
        'After-School Peer Tutoring',
        'Environmental & Park Clean-Ups',
        'Animal Shelter Care',
        'Elderly Companion Visits',
        'Community Food Bank Sorting',
      ],
      series: [
        { name: 'Average Weekly Hours (2024)', color: '#059669', values: [4.2, 3.8, 3.1, 2.6, 2.1] },
      ],
      yMax: 5,
      footnote: 'Survey of registered school volunteers aged 14–18 across municipal programs.',
    },
  },

  cd_writing_m3: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'National Museum Attendance: Paid Entry (2018) vs Free Admission (2024)',
      subtitle: 'Annual visitors across four national institutions (thousands)',
      unit: 'k visits',
      categories: ['Natural History Hall', 'Science Museum', 'National Art Gallery', 'Maritime Collection'],
      series: [
        { name: '2018 (Paid Ticket Entry)', color: '#475569', values: [520, 410, 290, 160] },
        { name: '2024 (Free General Entry)', color: '#0284c7', values: [890, 780, 540, 245] },
      ],
      yMax: 1000,
      footnote: 'Counts cover general-admission exhibitions prior to and following fee abolition.',
    },
  },

  cd_writing_m4: {
    chartType: 'map',
    visualData: {
      kind: 'map',
      title: 'Old Town Market Square Pedestrianization Plan (2010 vs Present)',
      subtitle: 'Removal of through-traffic and parking bays in favor of plaza, cycle dock, and café terraces',
      settingLabel: 'Old Town Market Square',
      panels: [
        {
          periodLabel: '2010 Vehicle Layout',
          waterEdge: 'none',
          roadLayout: 'cross',
          features: [
            { label: 'Historic Clock Tower', zone: 'north', status: 'existing', note: 'North corner monument' },
            { label: 'Bus Stop (Western Curb)', zone: 'west', status: 'removed', note: 'Curbside bay' },
            { label: 'Two-Lane Motor Road', zone: 'center', status: 'removed', note: 'North–south traffic' },
            { label: '40 Open-Air Car Parking Bays', zone: 'east', status: 'removed', note: 'Eastern asphalt lot' },
            { label: 'Corner Bank Building', zone: 'southwest', status: 'existing', note: 'Southwest frontage' },
            { label: 'Grocery Shops & Narrow Sidewalks', zone: 'south', status: 'expanded', note: 'Tight pedestrian strip' },
          ],
        },
        {
          periodLabel: 'Present Pedestrian Plaza',
          waterEdge: 'none',
          roadLayout: 'loop',
          features: [
            { label: 'Historic Clock Tower + 24-Bike Dock', zone: 'north', status: 'new', note: 'Public cycle hire added' },
            { label: 'Bus Stop Moved to Outer Ring Road', zone: 'west', status: 'new', note: 'External transit bay' },
            { label: 'Cobblestone Plaza, Fountain & Shaded Benches', zone: 'center', status: 'new', note: '100% car-free center' },
            { label: 'Outdoor Seating & Pedestrian Promenade', zone: 'east', status: 'new', note: 'Former 40-car lot' },
            { label: 'Corner Bank Building Retained', zone: 'southwest', status: 'existing', note: 'Unchanged structure' },
            { label: 'Widened Shopfronts & Outdoor Café Terraces', zone: 'south', status: 'expanded', note: 'Expanded al fresco zone' },
          ],
        },
      ],
      footnote: 'Private vehicle traffic banned inside the square; bus stops moved outside to Ring Road.',
    },
  },

  cd_writing_m5: {
    chartType: 'pie_chart',
    visualData: {
      kind: 'pie_chart',
      title: 'Young Adults (Age 18–24) Average Monthly Income Allocation (2024)',
      subtitle: 'Percentage distribution across six monthly spending and saving categories',
      unit: '%',
      charts: [
        {
          label: 'Ages 18–24 Monthly Budget (2024)',
          totalNote: '100% Take-Home Pay',
          slices: [
            { label: 'Housing & Utilities', value: 41, color: '#0f172a' },
            { label: 'Groceries & Dining', value: 21, color: '#0284c7' },
            { label: 'Transport & Commuting', value: 13, color: '#d97706' },
            { label: 'Digital Subs & Phones', value: 11, color: '#7c3aed' },
            { label: 'Personal Savings & Debt', value: 8, color: '#059669' },
            { label: 'Leisure & Clothing', value: 6, color: '#dc2626' },
          ],
        },
      ],
      footnote: 'Housing and food together consume 62% of average monthly net income.',
    },
  },

  cd_writing_m6: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'University Undergraduate Enrolments by Faculty & Gender (2014 vs 2024)',
      subtitle: 'Enrolled students across four faculties in a national university system (thousands)',
      headers: [
        'Academic Faculty',
        '2014 Male (k)',
        '2014 Female (k)',
        '2024 Male (k)',
        '2024 Female (k)',
        'Total 2014 → 2024',
      ],
      rows: [
        { label: 'Engineering & Computer Sci.', cells: ['18k', '5k', '26k', '12k', '23k → 38k'] },
        { label: 'Health & Medicine', cells: ['11k', '19k', '14k', '25k', '30k → 39k'] },
        { label: 'Business & Economics', cells: ['15k', '13k', '17k', '16k', '28k → 33k'] },
        { label: 'Arts & Humanities', cells: ['8k', '15k', '6k', '12k', '23k → 18k'] },
      ],
      footnote: 'Figures reported in thousands of full-time domestic & international undergraduates.',
    },
  },

  cd_writing_m7: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Weekly Added Sugar Intake per Adult Before & After Sugary-Drink Levy (2017 vs 2024)',
      subtitle: 'Grams of added sugar per adult per week from four retail product groups',
      unit: 'g',
      categories: [
        'Carbonated Soft Drinks',
        'Biscuits & Pastries',
        'Yogurts & Cereals',
        'Juices & Smoothies',
      ],
      series: [
        { name: '2017 (Pre-Tax)', color: '#475569', values: [145, 92, 64, 55] },
        { name: '2024 (Post-Tax)', color: '#d97706', values: [78, 96, 48, 49] },
      ],
      yMax: 160,
      footnote: 'Total weekly sugar across these four categories fell from 356g (2017) to 271g (2024).',
    },
  },

  cd_writing_m8: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'Downtown CBD Office Occupancy & Lunchtime Café Revenue (2019–2024)',
      subtitle: 'Annual activity index normalized to 2019 midweek level (2019 = 100)',
      unit: ' idx',
      xLabels: ['2019', '2020', '2021', '2022', '2023', '2024'],
      series: [
        { name: 'Tue–Thu Office Occupancy', color: '#0f172a', values: [100, 24, 38, 59, 68, 72] },
        { name: 'Downtown Lunchtime Café Revenue', color: '#059669', values: [100, 31, 46, 65, 74, 77] },
        { name: 'Friday Office Occupancy', color: '#dc2626', values: [94, 18, 27, 39, 41, 43], dashed: true },
      ],
      yMin: 0,
      yMax: 110,
      footnote: 'Index baseline: 2019 midweek (Tue–Thu) office occupancy & café sales = 100.',
    },
  },

  cd_writing_m9: {
    chartType: 'map',
    visualData: {
      kind: 'map',
      title: 'Millbrook Historic Canal Quarter Redevelopment Plan (2000 vs Present)',
      subtitle: 'Heritage mill conversions, infill residential tower, canal greenway, and rail siding reuse',
      settingLabel: 'Millbrook Canal Quarter',
      panels: [
        {
          periodLabel: '2000 Industrial District',
          waterEdge: 'canal',
          roadLayout: 'grid',
          features: [
            { label: 'Mills A, B & Dilapidated Mill C', zone: 'north', status: 'removed', note: '3 brick textile mills' },
            { label: 'Narrow Cobbled Canal Towpath', zone: 'northeast', status: 'expanded', note: 'Unlit canal path' },
            { label: 'Foundry Truck Yard & Tin Repair Garage', zone: 'west', status: 'removed', note: 'Asphalt freight lot' },
            { label: '19th-Century Terraced Cottages', zone: 'southwest', status: 'existing', note: 'Preserved row houses' },
            { label: 'Unused Freight Rail Siding', zone: 'south', status: 'removed', note: 'Overgrown tracks' },
          ],
        },
        {
          periodLabel: 'Present Mixed-Use Quarter',
          waterEdge: 'canal',
          roadLayout: 'grid',
          features: [
            { label: 'Mills A & B Lofts/Galleries + Heritage Pocket Park (ex-Mill C)', zone: 'north', status: 'new', note: '2 restored + 1 park' },
            { label: 'Widened Lit Cycle Greenway', zone: 'northeast', status: 'expanded', note: 'Active canal corridor' },
            { label: '12-Story Timber Residential Tower & Childcare Center', zone: 'west', status: 'new', note: 'On former truck yard' },
            { label: 'Terraced Cottages Retained', zone: 'southwest', status: 'existing', note: 'Heritage housing intact' },
            { label: 'Community Allotment Gardens & Tram Stop', zone: 'south', status: 'new', note: 'Replaced rail siding' },
          ],
        },
      ],
      footnote: 'Blue horizontal corridor depicts the Millbrook Canal separating the north mill bank.',
    },
  },

  cd_writing_m10: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Average Daily Video Viewing Duration by Format & Age Cohort (2019 vs 2024)',
      subtitle: 'Minutes per day split between long-form (15m+) and short-form vertical clips (< 3m)',
      headers: [
        'Age Bracket',
        '2019 Long-Form (15m+)',
        '2019 Short Clips (<3m)',
        '2024 Long-Form (15m+)',
        '2024 Short Clips (<3m)',
        '2019 → 2024 Total Daily',
      ],
      rows: [
        { label: 'Ages 13–19', cells: ['68 min', '32 min', '34 min', '98 min', '100m → 132m'] },
        { label: 'Ages 20–34', cells: ['82 min', '24 min', '58 min', '71 min', '106m → 129m'] },
        { label: 'Ages 35–54', cells: ['95 min', '11 min', '84 min', '36 min', '106m → 120m'] },
      ],
      footnote: 'Teenage short-form clip consumption tripled (+66 min/day) while long-form viewing halved.',
    },
  },

  cd_writing_m11: {
    chartType: 'pie_chart',
    visualData: {
      kind: 'pie_chart',
      title: 'Public Healthcare Budget Allocation: Country X vs Country Y (2010 vs 2024)',
      subtitle: 'Contrasting shifts between acute hospital care, primary prevention, and long-term care (%)',
      unit: '%',
      charts: [
        {
          label: 'Country X (2010)',
          slices: [
            { label: 'Acute Hospital Care', value: 76, color: '#0f172a' },
            { label: 'Primary & Preventive', value: 14, color: '#059669' },
            { label: 'Long-Term & Rehab', value: 10, color: '#0284c7' },
          ],
        },
        {
          label: 'Country X (2024)',
          slices: [
            { label: 'Acute Hospital Care', value: 64, color: '#0f172a' },
            { label: 'Primary & Preventive', value: 24, color: '#059669' },
            { label: 'Long-Term & Rehab', value: 12, color: '#0284c7' },
          ],
        },
        {
          label: 'Country Y (2010)',
          slices: [
            { label: 'Acute Hospital Care', value: 74, color: '#0f172a' },
            { label: 'Primary & Preventive', value: 15, color: '#059669' },
            { label: 'Long-Term & Rehab', value: 11, color: '#0284c7' },
          ],
        },
        {
          label: 'Country Y (2024)',
          slices: [
            { label: 'Acute Hospital Care', value: 77, color: '#0f172a' },
            { label: 'Primary & Preventive', value: 11, color: '#059669' },
            { label: 'Long-Term & Rehab', value: 12, color: '#0284c7' },
          ],
        },
      ],
      footnote: 'Country X shifted 10 percentage points toward prevention; Country Y concentrated further on acute hospitals.',
    },
  },

  cd_writing_m12: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'University Year-1 Retention & 4-Year Graduation by Admissions Pathway (2024)',
      subtitle: 'Student persistence across four university selection mechanisms (%)',
      unit: '%',
      categories: [
        'Combined Exam + Portfolio',
        'Holistic Portfolio + Interview',
        'Standardized Exam Only',
        'Open-Access Lottery',
      ],
      series: [
        { name: 'Year-1 Retention Rate (%)', color: '#0284c7', values: [95, 93, 89, 76] },
        { name: '4-Year Graduation Rate (%)', color: '#059669', values: [87, 84, 78, 61] },
      ],
      yMax: 100,
      footnote: 'Cohort completion rates tracked across four-year undergraduate degree programs.',
    },
  },

  cd_writing_m13: {
    chartType: 'flow_chart',
    visualData: {
      kind: 'flow_chart',
      title: 'E-Commerce Last-Mile Parcel Fulfillment & Per-Parcel Carbon Footprint',
      subtitle: 'Operational comparison between express doorstep van delivery and consolidated locker pickup',
      entryNode: {
        title: 'Customer Online Order Received at Regional Hub',
        detail: 'Warehouse WMS assigns dispatch workflow based on buyer delivery tier selection.',
      },
      decisionNode: {
        title: 'Fulfillment Mode Router',
        criteria: 'Same-Day Express vs Consolidated Locker Delivery',
      },
      branches: [
        {
          label: 'Chain A: Same-Day Doorstep Express',
          steps: [
            { title: '1. Immediate Single-Item Boxing', detail: 'Individual order sealed in oversized cardboard carton.' },
            { title: '2. Partially Loaded Diesel Van', detail: 'Dispatched urgently at only 40% vehicle cargo capacity.' },
            { title: '3. Dispersed Stop-Start Routing', detail: 'Suburban residential stops + repeat redelivery trips.' },
          ],
          outcome: 'High Carbon Output: 1.85 kg CO2 / parcel',
        },
        {
          label: 'Chain B: Consolidated Smart Locker',
          steps: [
            { title: '1. Multi-Order Reusable Crate Batching', detail: 'Orders grouped overnight in durable shared tote crates.' },
            { title: '2. Full Electric Trunk Lorry', detail: 'Night dispatch at 95% payload load factor.' },
            { title: '3. Bulk Locker Drop -> QR Foot Pickup', detail: 'Single drop at 400m locker; buyer collects on foot.' },
          ],
          outcome: 'Low Carbon Output: 0.32 kg CO2 / parcel (-83%)',
        },
      ],
      footnote: 'Consolidating parcels into electric trunk lorries and smart lockers cuts emissions by more than five-sixths.',
    },
  },

  cd_writing_m14: {
    chartType: 'mixed_charts',
    visualData: {
      kind: 'mixed_charts',
      title: 'Urban River Floodplain Restoration: Peak Discharge vs Native Biodiversity (Years 0–6)',
      subtitle: 'Coordinated hydrological bar chart and ecological biodiversity line graph',
      panels: [
        {
          kind: 'bar_chart',
          title: 'A. Downstream Storm Peak Discharge (m³/s)',
          unit: ' m³/s',
          categories: ['Year 0 (Concrete)', 'Year 2', 'Year 4', 'Year 6 (Wetland)'],
          series: [
            { name: 'Peak Storm Discharge (m³/s)', color: '#0284c7', values: [480, 435, 350, 295] },
          ],
          yMax: 540,
        },
        {
          kind: 'line_graph',
          title: 'B. Native Aquatic & Bird Species Recorded (Count)',
          unit: ' spp',
          xLabels: ['Year 0', 'Year 2', 'Year 4', 'Year 6'],
          series: [
            { name: 'Native Fish, Invertebrate & Bird Species', color: '#059669', values: [14, 23, 34, 42] },
          ],
          yMin: 0,
          yMax: 50,
        },
      ],
      footnote: 'Replacing concrete river embankments with natural wetlands cut peak storm discharge by 39% while tripling native species.',
    },
  },

  cd_writing_m15: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Documentation & Digital Preservation Coverage of 1,200 Endangered Languages (2024)',
      subtitle: 'Percentage of critically endangered languages possessing each resource or remaining unrecorded',
      unit: '%',
      orientation: 'horizontal',
      categories: [
        'Published Written Dictionary & Grammar',
        'Digitized Audio/Video Oral Corpus',
        'Undocumented (No Digital Record)',
        'Primary School Bilingual Primers',
        'Mobile Keyboard & Spellcheck Support',
      ],
      series: [
        { name: 'Share of 1,200 Surveyed Languages (%)', color: '#0f172a', values: [38, 29, 28, 14, 11] },
      ],
      yMax: 50,
      footnote: 'Multiple resource types may overlap for a given documented language; 28% remain completely unarchived.',
    },
  },

  cd_writing_m16: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Small-Business Credit Underwriting: Traditional Human vs Algorithmic Scoring (2024)',
      subtitle: 'Approval rates (%) and observed 24-month default rates (%) across three household income tiers',
      headers: [
        'Applicant Income Tier',
        'Human Approval Rate',
        'Human 24-Mo Default Rate',
        'Algorithmic Approval Rate',
        'Algorithmic 24-Mo Default Rate',
      ],
      rows: [
        { label: 'Top Income Quintile', cells: ['88%', '1.4%', '92%', '1.1%'] },
        { label: 'Middle Income Quintile', cells: ['66%', '3.2%', '71%', '2.6%'] },
        { label: 'Lowest Income Quintile', cells: ['41%', '6.1%', '32%', '4.8%'] },
      ],
      footnote: 'Top-to-bottom quintile approval gap widens from 47 percentage points (human) to 60 pp (algorithmic).',
    },
  },

  cd_writing_m17: {
    chartType: 'mixed_charts',
    visualData: {
      kind: 'mixed_charts',
      title: 'Global Immunization Rollout: Doses per 100 Residents & Domestic Manufacturing Share',
      subtitle: 'Month 12 vs Month 24 vaccination coverage (Panel A) paired with domestic biomanufacturing share (Panel B)',
      panels: [
        {
          kind: 'bar_chart',
          title: 'A. Cumulative Vaccine Doses Administered per 100 Residents (Month 12 vs Month 24)',
          unit: ' doses',
          categories: ['High-Income', 'Upper-Middle', 'Lower-Middle', 'Low-Income'],
          series: [
            { name: 'Month 12 Rollout', color: '#475569', values: [142, 88, 34, 7] },
            { name: 'Month 24 Rollout', color: '#0284c7', values: [218, 174, 112, 38] },
          ],
          yMax: 240,
        },
        {
          kind: 'bar_chart',
          title: 'B. Share of Administered Doses Produced Domestically (%)',
          unit: '%',
          orientation: 'horizontal',
          categories: ['High-Income', 'Upper-Middle', 'Lower-Middle', 'Low-Income'],
          series: [
            { name: 'Domestic Production Share (%)', color: '#059669', values: [68, 44, 19, 6] },
          ],
          yMax: 80,
        },
      ],
      footnote: 'Low-income nations imported 94% of supplies and reached 38 doses/100 at Month 24 vs 218 in high-income states.',
    },
  },

  cd_writing_m18: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Embedded Carbon Intensity of Crude Steel Production & Border Carbon Levy Exposure',
      subtitle: 'Greenhouse gas emissions (tCO2/tonne steel) and tariff at $80/tCO2 above 0.90t benchmark',
      headers: [
        'Jurisdiction / Exporter',
        'Primary Production Technology Mix',
        'Embedded Intensity (tCO2 / t)',
        'Projected Border Tariff ($ / tonne)',
      ],
      rows: [
        { label: 'EU Domestic Average', cells: ['56% Scrap EAF / 44% Blast Furnace', '1.18 tCO2/t', 'Reference Baseline'] },
        { label: 'Exporter A', cells: ['92% Coal-Fired Blast Furnace (BF-BOF)', '2.34 tCO2/t', '$115 / t Levy'] },
        { label: 'Exporter B', cells: ['85% Hydro-Powered Electric Arc (EAF)', '0.41 tCO2/t', '$0 / t (Exempt)'] },
        { label: 'Exporter C', cells: ['Natural-Gas Direct Reduction (Gas-DRI)', '1.12 tCO2/t', '$18 / t Levy'] },
      ],
      footnote: 'Carbon levy calculation: $80/tCO2 applied to emissions exceeding the 0.90 tCO2/t benchmark.',
    },
  },

  cd_writing_m19: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'Global Mean Surface Temperature Anomaly Projections (2030–2070)',
      subtitle: 'Comparison of Unmitigated Emissions, Deep Decarbonization, and Halted Geoengineering (°C vs pre-industrial)',
      unit: '°C',
      xLabels: ['2030', '2050', '2060', '2070'],
      series: [
        { name: 'Unmitigated High Emissions', color: '#dc2626', values: [1.5, 2.2, 2.6, 3.0] },
        { name: 'Temporary SAI (Halted 2055, High Emissions)', color: '#d97706', values: [1.5, 1.4, 2.6, 3.0], dashed: true },
        { name: 'Deep Decarbonization + CDR', color: '#059669', values: [1.5, 1.7, 1.6, 1.5] },
      ],
      yMin: 1.0,
      yMax: 3.4,
      footnote: 'Termination shock occurs between 2055 and 2060 (+1.2°C rebound) once temporary aerosol masking stops.',
    },
  },

  cd_writing_m20: {
    chartType: 'flow_chart',
    visualData: {
      kind: 'flow_chart',
      title: 'Two-Tier Retail CBDC Settlement Architecture & Value-Based Privacy Routing',
      subtitle: 'Central bank wholesale issuance, commercial wallet onboarding ($5k cap), and dual clearing paths',
      entryNode: {
        title: '1. Central Bank Core Minting Ledger',
        detail: 'Issues sovereign CBDC liabilities wholesale strictly to licensed commercial banks (prevents direct retail bank-run hoarding).',
      },
      decisionNode: {
        title: '2. KYC Wallet Onboarding ($5,000 Holding Cap) -> 3. Threshold Payment Router',
        criteria: 'Commercial banks & fintechs onboard users; payments route by transaction value',
      },
      branches: [
        {
          label: 'Path A: High-Value Transfers (> $500)',
          steps: [
            { title: 'Online Commercial Bank Node', detail: 'Processed via regulated clearing infrastructure.' },
            { title: 'Encrypted Regulatory Audit Tags', detail: 'Full AML/KYC compliance traceability attached.' },
          ],
          outcome: 'Auditable Regulated Settlement',
        },
        {
          label: 'Path B: Low-Value / Offline (≤ $500)',
          steps: [
            { title: 'Peer-to-Peer Hardware Chip Transfer', detail: 'Operates directly between devices even without internet.' },
            { title: 'Zero-Knowledge Cryptographic Voucher', detail: 'Verifies valid funds without central ledger surveillance.' },
          ],
          outcome: 'Cash-Like Everyday Privacy',
        },
      ],
      footnote: 'Two-tier architecture preserves commercial banking stability while balancing compliance and micro-payment anonymity.',
    },
  },
};
