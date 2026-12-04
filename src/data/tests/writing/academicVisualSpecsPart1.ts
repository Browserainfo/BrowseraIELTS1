/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WritingChartType, WritingVisualData } from '../../../types';

export interface AcademicVisualSpecEntry {
  chartType: WritingChartType;
  visualData: WritingVisualData;
}

export const ACADEMIC_VISUAL_SPECS_PART1: Record<string, AcademicVisualSpecEntry> = {
  write_task_1: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Renewable Energy Share of Total Consumption (2010 vs 2025)',
      subtitle: 'Five developed nations (% of national energy demand)',
      unit: '%',
      categories: ['Germany', 'UK', 'USA', 'Australia', 'Canada'],
      series: [
        { name: '2010 Actual', color: '#334155', values: [22, 14, 8, 11, 16] },
        { name: '2025 Projected', color: '#0284c7', values: [48, 42, 24, 36, 29] },
      ],
      yMax: 60,
      footnote: 'Source: Comparative Energy Outlook (2010 baseline vs 2025 projection).',
    },
  },

  cd_writing_p1: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'United Kingdom Electricity Generation by Source (2010–2024)',
      subtitle: 'Percentage share of annual national electricity supply',
      unit: '%',
      categories: ['Coal', 'Natural Gas', 'Nuclear Power', 'Renewables'],
      series: [
        { name: '2010', color: '#334155', values: [28, 46, 19, 7] },
        { name: '2017', color: '#0284c7', values: [7, 40, 23, 30] },
        { name: '2024', color: '#059669', values: [0, 30, 17, 53] },
      ],
      yMax: 60,
      footnote: 'Renewables combine wind, solar photovoltaic, and hydroelectric output.',
    },
  },

  cd_writing_p2: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Primary Daily Commute Modes in a Metropolitan Area (2015 vs 2024)',
      subtitle: 'Share of employed urban residents by main journey mode (%)',
      unit: '%',
      categories: ['Private Car', 'Metro Rail', 'Public Bus', 'Cycling & Walking'],
      series: [
        { name: '2015', color: '#475569', values: [45, 24, 21, 10] },
        { name: '2024', color: '#d97706', values: [29, 34, 22, 15] },
      ],
      yMax: 50,
      footnote: 'Totals equal 100% of surveyed daily commuters in each census year.',
    },
  },

  cd_writing_p3: {
    chartType: 'process_diagram',
    visualData: {
      kind: 'process_diagram',
      title: 'Coastal Seawater Desalination & Potable Water Process',
      subtitle: 'Six sequential treatment stages from offshore intake to municipal supply',
      mode: 'linear',
      stages: [
        {
          stepNumber: 1,
          title: 'Offshore Sea Intake',
          detail: 'Deep subsea intake pipe draws raw seawater into the coastal plant.',
          tag: 'Raw Water',
        },
        {
          stepNumber: 2,
          title: 'Pre-Treatment Screening',
          detail: 'Coarse mesh screens & sand beds trap seaweed, shells, and mud.',
          tag: 'Physical Filter',
        },
        {
          stepNumber: 3,
          title: 'High-Pressure Pumping',
          detail: 'Electric pumps pressurize screened saltwater into membrane banks.',
          tag: 'Pressurization',
        },
        {
          stepNumber: 4,
          title: 'Reverse-Osmosis Tubes',
          detail: 'Semi-permeable membranes separate fresh water from dissolved salt ions.',
          tag: 'Membrane Split',
        },
        {
          stepNumber: 5,
          title: 'Conditioning Tank',
          detail: 'Essential minerals & mild chlorine stabilize taste and hygiene.',
          tag: 'Remineralization',
        },
        {
          stepNumber: 6,
          title: 'Municipal Storage Towers',
          detail: 'Potable drinking water enters elevated town distribution reserves.',
          tag: 'Town Supply',
        },
      ],
      sideLoop: {
        title: 'Stage 5 Stream: Concentrated Brine Return',
        detail: 'Rejected salty brine exits Stage 4 via an offshore diffuser pipe back into deep open sea currents.',
        connectsFromStep: 4,
      },
      footnote: 'Reverse-osmosis membrane separation splits incoming water into potable permeate and ocean-diluted brine.',
    },
  },

  cd_writing_p4: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'Public City Clinic Appointments: In-Person vs Video Telehealth (2020–2024)',
      subtitle: 'Annual patient consultations recorded across municipal clinics (thousands)',
      unit: 'k visits',
      xLabels: ['2020', '2021', '2022', '2023', '2024'],
      series: [
        { name: 'In-Person Visits', color: '#0f172a', values: [420, 310, 360, 390, 405] },
        { name: 'Video Telehealth Visits', color: '#0284c7', values: [45, 215, 195, 225, 260] },
      ],
      yMin: 0,
      yMax: 480,
      footnote: 'Figures represent thousands of completed outpatient appointments per calendar year.',
    },
  },

  cd_writing_p5: {
    chartType: 'pie_chart',
    visualData: {
      kind: 'pie_chart',
      title: 'Public University Annual Operating Budget Allocation (2000 vs 2025)',
      subtitle: 'Percentage breakdown across five institutional expenditure categories',
      unit: '%',
      charts: [
        {
          label: 'Year 2000',
          totalNote: '100% Budget',
          slices: [
            { label: 'Faculty Salaries', value: 46, color: '#0f172a' },
            { label: 'Research Labs', value: 22, color: '#0284c7' },
            { label: 'Buildings & Maint.', value: 15, color: '#d97706' },
            { label: 'Scholarships', value: 9, color: '#059669' },
            { label: 'Digital Infra.', value: 8, color: '#dc2626' },
          ],
        },
        {
          label: 'Year 2025',
          totalNote: '100% Budget',
          slices: [
            { label: 'Faculty Salaries', value: 38, color: '#0f172a' },
            { label: 'Research Labs', value: 21, color: '#0284c7' },
            { label: 'Buildings & Maint.', value: 9, color: '#d97706' },
            { label: 'Scholarships', value: 8, color: '#059669' },
            { label: 'Digital Infra.', value: 24, color: '#dc2626' },
          ],
        },
      ],
      footnote: 'Digital Infrastructure includes campus networks, cloud compute, and academic software licenses.',
    },
  },

  cd_writing_p6: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Municipal Waste Recycling & Composting Rates by Material (2012–2024)',
      subtitle: 'Share of discarded household stream successfully recovered in regional city (%)',
      headers: ['Waste Material Stream', '2012 (%)', '2018 (%)', '2024 (%)', '2012–2024 Change'],
      rows: [
        { label: 'Aluminum Cans', cells: ['61%', '72%', '81%', '+20 pp'] },
        { label: 'Paper & Cardboard', cells: ['58%', '66%', '74%', '+16 pp'] },
        { label: 'Glass Bottles', cells: ['49%', '57%', '68%', '+19 pp'] },
        { label: 'Organic Kitchen / Garden Waste', cells: ['24%', '38%', '52%', '+28 pp'] },
        { label: 'Flexible Plastic Film', cells: ['9%', '14%', '23%', '+14 pp'] },
      ],
      footnote: 'pp = percentage points. Unrecovered residuals enter thermal treatment or landfill.',
    },
  },

  cd_practice_7: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Employee Working Arrangements by Employment Sector (2024)',
      subtitle: 'Distribution across fully remote, hybrid, and fully on-site schedules (%)',
      unit: '%',
      orientation: 'horizontal',
      stacked: true,
      categories: [
        'Software & IT',
        'Finance & Accounting',
        'University Admin',
        'Retail & Hospitality',
      ],
      series: [
        { name: 'Fully Remote', color: '#0284c7', values: [48, 22, 15, 3] },
        { name: 'Hybrid Schedule', color: '#d97706', values: [39, 54, 41, 11] },
        { name: 'Fully On-Site', color: '#334155', values: [13, 24, 44, 86] },
      ],
      yMax: 100,
      footnote: 'Each horizontal bar totals 100% of full-time employees surveyed in Q2 2024.',
    },
  },

  cd_writing_p8: {
    chartType: 'map',
    visualData: {
      kind: 'map',
      title: 'Harbour Bay Waterfront Redevelopment Plan (1995 vs Present)',
      subtitle: 'Spatial comparison of harbour facilities, transport corridors, and coastal zones',
      settingLabel: 'Harbour Bay Coastline',
      panels: [
        {
          periodLabel: '1995 Layout',
          waterEdge: 'north',
          roadLayout: 'coastal',
          features: [
            { label: '4 Cargo Warehouses & Crane Docks', zone: 'northwest', status: 'removed', note: 'Industrial quay' },
            { label: 'Coal Storage Yard', zone: 'west', status: 'removed', note: 'North of road' },
            { label: 'Single-Track Freight Rail Line', zone: 'center', status: 'removed', note: 'East–west dock wall' },
            { label: 'Fishing Boat Jetties', zone: 'northeast', status: 'expanded', note: 'Small craft mooring' },
            { label: 'Old Stone Lighthouse', zone: 'east', status: 'existing', note: 'Headland beacon' },
            { label: 'Town Station & Cottages', zone: 'south', status: 'existing', note: 'Road bridge inland' },
          ],
        },
        {
          periodLabel: 'Present-Day Layout',
          waterEdge: 'north',
          roadLayout: 'coastal',
          features: [
            { label: 'Maritime Museum, Promenade & Yacht Marina', zone: 'northwest', status: 'new', note: 'Replaced warehouses' },
            { label: 'Harbourfront Park & Amphitheatre', zone: 'west', status: 'new', note: 'Former coal yard' },
            { label: 'Light-Rail Tram Line + River Footbridge', zone: 'center', status: 'new', note: 'Links marina to headland' },
            { label: 'Passenger Ferry Terminal', zone: 'northeast', status: 'expanded', note: 'Island ferry hub' },
            { label: 'Lighthouse Lookout Café', zone: 'east', status: 'existing', note: 'Tower preserved' },
            { label: 'Town Station & Residential District', zone: 'south', status: 'existing', note: 'Linked by tram' },
          ],
        },
      ],
      footnote: 'Scale unchanged. Dashed blue corridors mark harbour mouth and east-west coastal frontage.',
    },
  },

  cd_writing_p9: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'Regional Bilingual Immersion Academy Enrolments by Age Group (2016–2024)',
      subtitle: 'Biennial headcount of enrolled learners across three cohorts',
      unit: ' students',
      xLabels: ['2016', '2018', '2020', '2022', '2024'],
      series: [
        { name: 'Primary Pupils (Ages 6–11)', color: '#059669', values: [1200, 1450, 1680, 1920, 2350] },
        { name: 'Secondary Students (Ages 12–17)', color: '#0284c7', values: [900, 980, 1040, 1190, 1420] },
        { name: 'Adult Evening Learners (18+)', color: '#d97706', values: [650, 610, 490, 720, 880] },
      ],
      yMin: 0,
      yMax: 2600,
      footnote: 'Counts cover accredited regional immersion campuses in October of each reporting year.',
    },
  },

  cd_writing_p10: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'International Higher-Education Enrolments: Australia vs Canada (2014–2024)',
      subtitle: 'Annual foreign tertiary student headcount (thousands)',
      unit: 'k students',
      xLabels: ['2014', '2018', '2020', '2022', '2024'],
      series: [
        { name: 'Australia', color: '#0f172a', values: [260, 390, 340, 310, 440] },
        { name: 'Canada', color: '#dc2626', values: [185, 310, 345, 495, 430] },
      ],
      yMin: 0,
      yMax: 550,
      footnote: 'Canada overtook Australia between 2019 and 2022 before visa caps moderated 2024 totals.',
    },
  },

  cd_writing_p11: {
    chartType: 'pie_chart',
    visualData: {
      kind: 'pie_chart',
      title: 'National Science Council Research Grant Distribution (2014 vs 2024)',
      subtitle: 'Share of public R&D funding allocated across six disciplines (%)',
      unit: '%',
      charts: [
        {
          label: '2014 Grants',
          totalNote: '100% Pool',
          slices: [
            { label: 'Medical & Life Sci.', value: 31, color: '#0f172a' },
            { label: 'Aerospace & Space', value: 18, color: '#475569' },
            { label: 'Agricultural Sci.', value: 16, color: '#d97706' },
            { label: 'Computing & AI', value: 12, color: '#0284c7' },
            { label: 'Social Sci. & Hum.', value: 12, color: '#94a3b8' },
            { label: 'Clean Energy & Climate', value: 11, color: '#059669' },
          ],
        },
        {
          label: '2024 Grants',
          totalNote: '100% Pool',
          slices: [
            { label: 'Medical & Life Sci.', value: 34, color: '#0f172a' },
            { label: 'Aerospace & Space', value: 14, color: '#475569' },
            { label: 'Agricultural Sci.', value: 6, color: '#d97706' },
            { label: 'Computing & AI', value: 18, color: '#0284c7' },
            { label: 'Social Sci. & Hum.', value: 4, color: '#94a3b8' },
            { label: 'Clean Energy & Climate', value: 24, color: '#059669' },
          ],
        },
      ],
      footnote: 'Represents percentage shares of competitive multi-year public research council grants.',
    },
  },

  cd_writing_p12: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Municipal Household Waste Treatment Across Five European Nations (2023)',
      subtitle: 'Percentage share of household waste by final disposal route (%)',
      unit: '%',
      categories: ['Germany', 'Netherlands', 'France', 'Spain', 'Greece'],
      series: [
        { name: 'Recycled / Composted', color: '#059669', values: [68, 57, 43, 37, 21] },
        { name: 'Incinerated (Energy)', color: '#0284c7', values: [31, 41, 37, 12, 2] },
        { name: 'Landfill', color: '#dc2626', values: [1, 2, 20, 51, 77] },
      ],
      yMax: 100,
      footnote: 'All three treatment streams sum to 100% per nation in 2023 Eurostat municipal reporting.',
    },
  },

  cd_writing_p13: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Living Arrangements of Adults Aged 75+ Across Four OECD Countries (2024)',
      subtitle: 'Percentage distribution by primary household residence type (%)',
      headers: [
        'Country',
        'Independent / Couple (%)',
        'Multi-Generational Family (%)',
        'Assisted Residential Care (%)',
      ],
      rows: [
        { label: 'Sweden', cells: ['79%', '4%', '17%'] },
        { label: 'Germany', cells: ['72%', '11%', '17%'] },
        { label: 'Japan', cells: ['58%', '27%', '15%'] },
        { label: 'Italy', cells: ['51%', '36%', '13%'] },
      ],
      footnote: 'Row totals equal 100% of national residents aged 75 years and above.',
    },
  },

  cd_writing_p14: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Tropical Land-Cover Changes Across Three Regions (1990 vs 2020)',
      subtitle: 'Area in millions of hectares (M ha) by land classification',
      headers: [
        'Tropical Region',
        'Forest (1990 → 2020)',
        'Pasture (1990 → 2020)',
        'Arable / Tree Crops (1990 → 2020)',
      ],
      rows: [
        {
          label: 'South America',
          cells: ['920 → 810 (-110M)', '540 → 625 (+85M)', '115 → 145 (+30M)'],
        },
        {
          label: 'Southeast Asia',
          cells: ['270 → 232 (-38M)', '18 → 21 (+3M)', '85 → 120 (+35M)'],
        },
        {
          label: 'Sub-Saharan Africa',
          cells: ['705 → 620 (-85M)', '820 → 870 (+50M)', '190 → 240 (+50M)'],
        },
      ],
      footnote: 'Units: Millions of hectares (M ha). Negative figures denote net forest loss.',
    },
  },

  cd_writing_p15: {
    chartType: 'map',
    visualData: {
      kind: 'map',
      title: "Eastwood Secondary School's Creative Arts Wing (2005 vs Present)",
      subtitle: 'Architectural floor-plan comparison across north, central, and south zones',
      settingLabel: 'School Creative Arts Wing',
      panels: [
        {
          periodLabel: '2005 Floor Plan',
          waterEdge: 'none',
          roadLayout: 'campus',
          features: [
            { label: 'Gravel Staff Car Park, Timber Shed & Bin Yard', zone: 'north', status: 'removed', note: 'External north lot' },
            { label: 'Library Annex', zone: 'west', status: 'existing', note: 'Western corridor' },
            { label: 'Single Drama Classroom', zone: 'center', status: 'expanded', note: 'Central wing' },
            { label: 'Chemical Darkroom Photography Lab', zone: 'east', status: 'removed', note: 'Wet-film room' },
            { label: 'Open Concrete Courtyard (2 Benches)', zone: 'south', status: 'removed', note: 'Unshaded yard' },
          ],
        },
        {
          periodLabel: 'Present-Day Floor Plan',
          waterEdge: 'none',
          roadLayout: 'campus',
          features: [
            { label: 'Acoustic Music Recital Hall + 3 Practice Pods', zone: 'north', status: 'new', note: 'Soundproof wing' },
            { label: 'Library Annex + Glass Atrium Link', zone: 'west', status: 'existing', note: 'Preserved & linked' },
            { label: 'Tiered Black-Box Theatre', zone: 'center', status: 'expanded', note: 'Expanded northward' },
            { label: 'Digital Media & Animation Lab', zone: 'east', status: 'new', note: 'Converted darkroom' },
            { label: 'Sculpture & Ceramics Courtyard + Kiln Shelter', zone: 'south', status: 'new', note: 'Landscaped court' },
          ],
        },
      ],
      footnote: 'Western library corridor preserved while outdoor car park and concrete court were redeveloped.',
    },
  },

  cd_writing_p16: {
    chartType: 'process_diagram',
    visualData: {
      kind: 'process_diagram',
      title: 'Commercial Glass Bottle Manufacture & Closed-Loop Cullet Recycling',
      subtitle: 'Dual raw-material & cullet melting system (74% closed-loop recovery vs 26% loss)',
      mode: 'cyclic',
      stages: [
        {
          stepNumber: 1,
          title: 'Virgin Batch Formulation',
          detail: 'Silica sand (72%), soda ash (15%), and limestone (13%) are weighed and mixed.',
          tag: 'Raw Feed',
        },
        {
          stepNumber: 2,
          title: 'Primary Smelting Furnace',
          detail: 'Virgin raw materials melt at 1,500°C; cullet path enters lower-heat 1,150°C furnace (-30% energy).',
          tag: '1,500°C / 1,150°C',
        },
        {
          stepNumber: 3,
          title: 'Gob Cutting & Blow Molding',
          detail: 'Molten gobs drop into steel blow-and-blow molds shaped by compressed air.',
          tag: 'Forming',
        },
        {
          stepNumber: 4,
          title: 'Annealing Lehr & Laser QA',
          detail: 'Controlled gradual cooling prevents thermal fracture before automated optical defect scan.',
          tag: 'Conditioning',
        },
        {
          stepNumber: 5,
          title: 'Filling & Retail Distribution',
          detail: 'Approved bottles are filled by beverage plants, shipped to stores, and consumed.',
          tag: 'Consumer Use',
        },
        {
          stepNumber: 6,
          title: 'Post-Consumer Recovery Split',
          detail: '74% enter municipal bottle banks for recycling; 26% contaminated glass goes to landfill.',
          tag: '74% Loop / 26% Loss',
        },
      ],
      sideLoop: {
        title: 'Secondary Cullet Loop (74% Recovered Bottles)',
        detail: 'Municipal bottle banks -> Optical Color Sorting (clear/amber/green) -> High-pressure steam wash (caps/labels removed) -> Crushed into fine cullet -> Re-entry furnace at 1,150°C.',
        connectsFromStep: 6,
        connectsToStep: 2,
      },
      footnote: 'Using recycled cullet lowers furnace melting temperature by 350°C and cuts energy demand by 30%.',
    },
  },

  cd_writing_p17: {
    chartType: 'mixed_charts',
    visualData: {
      kind: 'mixed_charts',
      title: 'Historic City Tourism Growth vs Short-Term Rentals & Housing Rents (2012–2024)',
      subtitle: 'Coordinated bar chart (visitor & rental volume) and line graph (long-term rent index)',
      panels: [
        {
          kind: 'bar_chart',
          title: 'A. Overnight Visitors (Millions) & Short-Term Rental Listings (Thousands)',
          unit: '',
          categories: ['2012', '2016', '2019', '2020', '2024'],
          series: [
            { name: 'Overnight Visitors (Millions)', color: '#0284c7', values: [3.2, 4.6, 6.1, 1.4, 6.8] },
            { name: 'Short-Term Rentals (Thousands)', color: '#d97706', values: [1.8, 5.9, 11.4, 9.8, 14.6] },
          ],
          yMax: 16,
        },
        {
          kind: 'line_graph',
          title: 'B. Median Long-Term Residential Rent Index (2012 = 100)',
          unit: ' pts',
          xLabels: ['2012', '2016', '2019', '2020', '2024'],
          series: [
            { name: 'Residential Rent Index', color: '#dc2626', values: [100, 124, 149, 144, 182] },
          ],
          yMin: 80,
          yMax: 200,
        },
      ],
      footnote: 'Despite the 2020 tourism shock (1.4M), short-term listings (9.8k) and rents (144 index) barely eased.',
    },
  },

  cd_writing_p18: {
    chartType: 'mixed_charts',
    visualData: {
      kind: 'mixed_charts',
      title: 'Global Electric Vehicle Adoption Share & 2025 Technology Mix (2015–2025)',
      subtitle: 'Composite regional trajectory line graph and 2025 powertrain breakdown table',
      panels: [
        {
          kind: 'line_graph',
          title: 'A. EV Share of New Passenger Car Sales (2015–2025, %)',
          unit: '%',
          xLabels: ['2015', '2019', '2021', '2023', '2025'],
          series: [
            { name: 'China', color: '#dc2626', values: [1.0, 5.0, 16.0, 38.0, 51.0] },
            { name: 'Europe', color: '#0284c7', values: [1.2, 3.5, 19.0, 21.0, 25.0] },
            { name: 'North America', color: '#d97706', values: [0.7, 2.1, 4.5, 9.5, 12.0] },
            { name: 'Rest of World', color: '#475569', values: [0.1, 0.8, 1.5, 3.8, 6.5] },
          ],
          yMin: 0,
          yMax: 60,
        },
        {
          kind: 'table',
          title: 'B. 2025 Market Segment Split (BEV vs PHEV) & Total Annual EV Volume',
          headers: ['Region', '2025 Total EV Share', 'Battery Electric (BEV)', 'Plug-In Hybrid (PHEV)', '2025 Annual Units'],
          rows: [
            { label: 'China', cells: ['51.0%', '31.0%', '20.0%', '11.4M units'] },
            { label: 'Europe', cells: ['25.0%', '16.0%', '9.0%', '3.4M units'] },
            { label: 'North America', cells: ['12.0%', '9.5%', '2.5%', '2.1M units'] },
            { label: 'Rest of World', cells: ['6.5%', '4.5%', '2.0%', '1.8M units'] },
          ],
        },
      ],
      footnote: 'BEV = all-electric battery vehicle; PHEV = plug-in hybrid electric vehicle.',
    },
  },

  cd_writing_p19: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Manufacturing Automation Density, Employment Share & Output (2015 vs 2024)',
      subtitle: 'Four industrial economies compared on robots per 10k workers, workforce %, and output index',
      headers: [
        'Economy',
        'Robots / 10k Workers (2015 → 2024)',
        'Mfg. Employment Share (2015 → 2024)',
        'Real Output Index (2015 = 100 → 2024)',
      ],
      rows: [
        { label: 'South Korea', cells: ['531 → 1,012', '17.4% → 15.8%', '100 → 134'] },
        { label: 'Germany', cells: ['301 → 429', '19.2% → 17.9%', '100 → 118'] },
        { label: 'United States', cells: ['176 → 295', '10.4% → 9.6%', '100 → 121'] },
        { label: 'United Kingdom', cells: ['71 → 112', '8.5% → 7.4%', '100 → 106'] },
      ],
      footnote: 'Real output normalized to 2015 = 100 in constant domestic manufacturing value added.',
    },
  },

  cd_writing_p20: {
    chartType: 'map',
    visualData: {
      kind: 'map',
      title: 'Meridian Regional Airport Terminal Reconfiguration (2012 vs 2025)',
      subtitle: 'Landside access, check-in concourse, and airside boarding pier transformations',
      settingLabel: 'Airport Terminal Footprint',
      panels: [
        {
          periodLabel: '2012 Terminal Layout',
          waterEdge: 'none',
          roadLayout: 'grid',
          features: [
            { label: 'Single Rectangular Pier (6 Tarmac Walk-Out Gates)', zone: 'north', status: 'removed', note: 'No jet bridges' },
            { label: '4 Compact X-Ray Security Lanes & Café', zone: 'center', status: 'expanded', note: 'Mid-hall zone' },
            { label: '18 Staffed Check-In Desks', zone: 'southwest', status: 'removed', note: 'Southern wall' },
            { label: 'Surface Short-Stay Car Park & Bus Curb', zone: 'south', status: 'removed', note: 'No rail link' },
          ],
        },
        {
          periodLabel: '2025 Expanded Layout',
          waterEdge: 'none',
          roadLayout: 'grid',
          features: [
            { label: 'West Domestic Wing & East Intl. Wing (14 Jet-Bridge Gates)', zone: 'north', status: 'new', note: 'Y-shaped concourse' },
            { label: 'Duty-Free Atrium & 10 CT-Scanner Security Lanes', zone: 'center', status: 'expanded', note: 'Relocated north' },
            { label: '32 Automated Self-Bag-Drop Kiosks + 6 Help Desks', zone: 'southwest', status: 'new', note: '2× check-in depth' },
            { label: 'West Multi-Storey Garage + Underground Express Rail', zone: 'south', status: 'new', note: 'Direct rail plaza' },
          ],
        },
      ],
      footnote: 'Airside north capacity rose from 6 open tarmac gates to 14 weather-protected jet bridges.',
    },
  },

  cd_writing_p21: {
    chartType: 'process_diagram',
    visualData: {
      kind: 'process_diagram',
      title: 'Closed-Loop Poly-Cotton Textile Recycling Process',
      subtitle: 'Six hybrid mechanical-enzymatic stages regenerating cellulose & polyester fibers',
      mode: 'cyclic',
      stages: [
        {
          stepNumber: 1,
          title: 'Infrared Optical Sorting',
          detail: 'Near-infrared scanners separate pure cotton, polyester, and poly-cotton blends.',
          tag: 'Spectroscopy',
        },
        {
          stepNumber: 2,
          title: 'Hardware Removal & Shredding',
          detail: 'Automated cutters strip zippers, buttons & rivets before tearing fabric into flock.',
          tag: 'Mechanical',
        },
        {
          stepNumber: 3,
          title: 'Enzymatic Separation Bath',
          detail: 'Mild alkaline enzyme liquefies cotton cellulose while solid polyester chips remain intact.',
          tag: 'Selective Split',
        },
        {
          stepNumber: 4,
          title: 'Parallel Fiber Regeneration',
          detail: 'Cellulose pulp spins into viscose filament; polyester chips undergo glycolysis into PET pellets.',
          tag: 'Dual Recovery',
        },
        {
          stepNumber: 5,
          title: 'Industrial Ring Spinning',
          detail: 'Recovered cellulosic & synthetic filaments twist together into high-tensile blended yarn.',
          tag: 'Yarn Mill',
        },
        {
          stepNumber: 6,
          title: 'Circular Weaving & Retail',
          detail: 'Textiles return to apparel stores before eventual post-consumer collection back to Step 1.',
          tag: 'Closed Loop',
        },
      ],
      footnote: 'Enzymatic separation solves the challenge of blended poly-cotton garments without burning.',
    },
  },

  cd_writing_p22: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Household Budget Allocation in Three Developing Economies (1995 vs 2024)',
      subtitle: 'Average share of annual household expenditure across five categories (%)',
      headers: [
        'Spending Category',
        'Country X (1995 → 2024)',
        'Country Y (1995 → 2024)',
        'Country Z (1995 → 2024)',
      ],
      rows: [
        { label: 'Food & Basic Staples', cells: ['54% → 34%', '48% → 29%', '62% → 44%'] },
        { label: 'Housing & Utilities', cells: ['16% → 27%', '20% → 31%', '14% → 21%'] },
        { label: 'Education & Healthcare', cells: ['9% → 18%', '11% → 19%', '7% → 14%'] },
        { label: 'Transport & Telecoms', cells: ['8% → 14%', '10% → 14%', '6% → 13%'] },
        { label: 'Household Savings / Other', cells: ['13% → 7%', '11% → 7%', '11% → 8%'] },
      ],
      footnote: 'Each country column sums to 100% in both 1995 and 2024.',
    },
  },

  cd_writing_p23: {
    chartType: 'mixed_charts',
    visualData: {
      kind: 'mixed_charts',
      title: 'Higher Education Funding Models: Participation, Debt & Earnings Premium (2024)',
      subtitle: 'Coordinated participation bar chart and debt vs net earnings chart across four nations',
      panels: [
        {
          kind: 'bar_chart',
          title: 'A. Youth University & Vocational Enrolment Rate (%)',
          unit: '%',
          categories: ['Country A (Tax Free)', 'Country B (Income Loans)', 'Country C (Private Loans)', 'Country D (Dual Model)'],
          series: [
            { name: 'University Enrolment (%)', color: '#0f172a', values: [54, 51, 43, 36] },
            { name: 'Vocational Apprenticeship (%)', color: '#059669', values: [0, 0, 0, 28] },
          ],
          yMax: 70,
        },
        {
          kind: 'bar_chart',
          title: 'B. Average Graduate Debt vs Age-30 Net Earnings Premium ($ USD Thousands)',
          unit: 'k',
          categories: ['Country A', 'Country B', 'Country C', 'Country D'],
          series: [
            { name: 'Average Graduate Debt ($k)', color: '#dc2626', values: [2, 34, 46, 1] },
            { name: 'Age-30 Net Wage Premium (+$k/yr)', color: '#0284c7', values: [11, 13, 14, 12] },
          ],
          yMax: 50,
        },
      ],
      footnote: 'Country D achieves 64% combined tertiary/vocational participation (36% + 28%) with $1k average debt.',
    },
  },

  cd_writing_p24: {
    chartType: 'flow_chart',
    visualData: {
      kind: 'flow_chart',
      title: 'Specialty Coffee Processing Flowchart: Harvest to Maritime Export',
      subtitle: 'Divergent wet (washed) vs dry (natural) regional routes converging at hulling & grading',
      entryNode: {
        title: '1. Selective Hand-Picking',
        detail: 'Ripe red coffee cherries harvested manually -> 2. Water Floatation Density Tank separates dense ripe sinkers from defective floaters.',
      },
      decisionNode: {
        title: 'Regional Processing Route Selection',
        criteria: 'Water-abundant highlands vs Arid sun-drying regions',
      },
      branches: [
        {
          label: 'Wet (Washed) Method — 10 Days',
          steps: [
            { title: 'Mechanical Depulping', detail: 'Strips outer fruit skin from fresh cherry.' },
            { title: '24h Fermentation & Sluice Wash', detail: 'Dissolves sticky mucilage in fresh water channels.' },
            { title: 'Raised Mesh Solar Drying', detail: 'Airflow drying over 10 days to 11% moisture.' },
          ],
          outcome: 'Clean Parchment Bean (11% moisture)',
        },
        {
          label: 'Dry (Natural) Method — 21 Days',
          steps: [
            { title: 'Whole-Cherry Patio Spread', detail: 'Unpulped whole cherries spread directly on open brick patios.' },
            { title: 'Continuous Hand-Raking', detail: 'Turned daily for 21 days to prevent mold fermentation.' },
            { title: 'Target Moisture Check', detail: 'Sun-dried husk stabilized at 11% internal moisture.' },
          ],
          outcome: 'Dried Whole Cherry Pod (11% moisture)',
        },
      ],
      convergenceSteps: [
        { title: 'Mechanical Hulling', detail: 'Strips dry parchment or fruit husks to expose raw green beans.' },
        { title: 'Gravity & Laser Sorting', detail: 'Vibrating density tables and optical sorters eject defective beans.' },
        { title: 'Cupping Lab Moisture QA', detail: 'Sample roast verifies uniform 11% moisture & flavor grade.' },
      ],
      finalOutcome: {
        title: 'Export Packaging & Maritime Freight',
        detail: 'Sealed in 60 kg hermetic GrainPro & jute sacks for container shipment.',
      },
      footnote: 'Both branches target an identical 11% moisture benchmark before hulling convergence.',
    },
  },

  cd_writing_p25: {
    chartType: 'pie_chart',
    visualData: {
      kind: 'pie_chart',
      title: 'Adolescent Food & Beverage Ad Exposure Channels (2018 vs 2024)',
      subtitle: 'Percentage share of commercial impressions reaching youth aged 8–15',
      unit: '%',
      charts: [
        {
          label: '2018 Channels',
          totalNote: 'Ages 8–15',
          slices: [
            { label: 'Broadcast TV Ads', value: 44, color: '#0f172a' },
            { label: 'Static Web Banners', value: 21, color: '#475569' },
            { label: 'Short-Form Influencer', value: 16, color: '#dc2626' },
            { label: 'Print & Billboards', value: 10, color: '#94a3b8' },
            { label: 'In-Game Placements', value: 9, color: '#0284c7' },
          ],
        },
        {
          label: '2024 Channels',
          totalNote: 'Ages 8–15',
          slices: [
            { label: 'Broadcast TV Ads', value: 14, color: '#0f172a' },
            { label: 'Static Web Banners', value: 11, color: '#475569' },
            { label: 'Short-Form Influencer', value: 49, color: '#dc2626' },
            { label: 'Print & Billboards', value: 7, color: '#94a3b8' },
            { label: 'In-Game Placements', value: 19, color: '#0284c7' },
          ],
        },
      ],
      footnote: 'Short-form influencer integrations tripled from 16% to 49% over six years.',
    },
  },

  cd_writing_p26: {
    chartType: 'line_graph',
    visualData: {
      kind: 'line_graph',
      title: 'Public Transport Passenger Journeys by Mode (1980–2020)',
      subtitle: 'Annual journeys in a coastal metropolis (millions, including 2019 peak & 2020 shock)',
      unit: 'M trips',
      xLabels: ['1980', '1990', '2000', '2010', '2019', '2020'],
      series: [
        { name: 'Heavy Metro Rail', color: '#0f172a', values: [410, 490, 620, 840, 1020, 540] },
        { name: 'Municipal Buses', color: '#d97706', values: [520, 460, 430, 470, 510, 310] },
        { name: 'Suburban Trains', color: '#0284c7', values: [190, 230, 290, 380, 460, 205] },
        { name: 'Light-Rail Trams', color: '#059669', values: [85, 70, 115, 210, 310, 195] },
        { name: 'Harbour Ferries', color: '#dc2626', values: [35, 40, 48, 56, 65, 42] },
      ],
      yMin: 0,
      yMax: 1150,
      footnote: 'Notice sharp pandemic disruption in 2020 following record 2019 metro ridership (1,020M).',
    },
  },

  cd_writing_p27: {
    chartType: 'table',
    visualData: {
      kind: 'table',
      title: 'Greenhouse Emissions & Land Footprint per 100g Edible Protein',
      subtitle: 'Lifecycle carbon emissions (kg CO2e) and agricultural land use (m²) across six protein foods',
      headers: ['Protein Source', 'Greenhouse Gas Emissions (kg CO2e / 100g)', 'Land Use Footprint (m² / 100g)', 'Relative Carbon Tier'],
      rows: [
        { label: 'Beef (Ruminant Herd)', cells: ['49.8 kg', '163.0 m²', 'Highest Emissions'] },
        { label: 'Lamb & Mutton', cells: ['19.9 kg', '185.0 m²', 'Highest Land Use'] },
        { label: 'Farmed Prawns', cells: ['18.2 kg', '2.0 m²', 'High Emission / Low Land'] },
        { label: 'Pork', cells: ['7.6 kg', '11.0 m²', 'Moderate'] },
        { label: 'Poultry', cells: ['5.7 kg', '7.1 m²', 'Moderate-Low'] },
        { label: 'Lentils & Dry Pulses', cells: ['0.8 kg', '3.4 m²', 'Lowest Emissions'] },
      ],
      footnote: 'Normalized to 100 grams of consumable protein including feed cultivation and farm energy.',
    },
  },

  cd_writing_p28: {
    chartType: 'bar_chart',
    visualData: {
      kind: 'bar_chart',
      title: 'Installed Renewable Wind & Solar Capacity: Asia vs Europe (2014–2024)',
      subtitle: 'Cumulative utility & distributed generation capacity (Gigawatts, GW)',
      unit: ' GW',
      categories: [
        'Asia Solar PV',
        'Asia Onshore Wind',
        'Asia Offshore Wind',
        'Europe Solar PV',
        'Europe Onshore Wind',
        'Europe Offshore Wind',
      ],
      series: [
        { name: '2014', color: '#64748b', values: [60, 115, 1, 88, 120, 8] },
        { name: '2019', color: '#0284c7', values: [330, 260, 7, 142, 175, 22] },
        { name: '2024', color: '#059669', values: [1080, 520, 48, 310, 235, 41] },
      ],
      yMax: 1200,
      footnote: 'Asia Solar PV grew 18-fold from 60 GW (2014) to 1,080 GW (2024).',
    },
  },

  cd_writing_p29: {
    chartType: 'mixed_charts',
    visualData: {
      kind: 'mixed_charts',
      title: 'Adolescent Evening Screen Exposure vs Sleep Sufficiency & Fatigue (2014–2024)',
      subtitle: 'Coordinated bar chart (screen hours) and line graph (% sleeping 8h+ vs morning fatigue)',
      panels: [
        {
          kind: 'bar_chart',
          title: 'A. Average Daily Recreational Evening Screen Time (Hours, Ages 14–17)',
          unit: 'h',
          categories: ['2014', '2017', '2020', '2024'],
          series: [
            { name: 'Evening Screen Exposure (Hours)', color: '#d97706', values: [1.9, 2.6, 3.8, 4.1] },
          ],
          yMax: 5,
        },
        {
          kind: 'line_graph',
          title: 'B. Adolescent Sleep Sufficiency & Morning Fatigue Rates (%)',
          unit: '%',
          xLabels: ['2014', '2017', '2020', '2024'],
          series: [
            { name: 'Sleeping 8+ Hours/Night (%)', color: '#059669', values: [52, 43, 31, 26] },
            { name: 'Frequent Morning Fatigue (%)', color: '#dc2626', values: [29, 37, 51, 58] },
          ],
          yMin: 0,
          yMax: 70,
        },
      ],
      footnote: 'National secondary school health cohort survey (ages 14–17, n ≈ 18,000 per wave).',
    },
  },

  cd_writing_p30: {
    chartType: 'map',
    visualData: {
      kind: 'map',
      title: 'Coral Key Island Spatial Evolution: Natural Atoll -> Resort Peak -> Eco-Restored',
      subtitle: 'Three-phase island and coastal lagoon comparison',
      settingLabel: 'Coral Key Island & Lagoon',
      panels: [
        {
          periodLabel: 'Phase 1: Natural Atoll',
          waterEdge: 'perimeter',
          roadLayout: 'none',
          features: [
            { label: 'Intact Shallow Coral Lagoon', zone: 'northeast', status: 'natural', note: 'Eastern & northern reef' },
            { label: 'Untouched Sandy Beach', zone: 'west', status: 'natural', note: 'Western bay' },
            { label: 'Dense Inland Mangrove Thicket', zone: 'center', status: 'natural', note: 'Island interior' },
            { label: 'Small Timber Fishing Jetty', zone: 'south', status: 'existing', note: 'Southern cove' },
          ],
        },
        {
          periodLabel: 'Phase 2: Commercial Peak',
          waterEdge: 'perimeter',
          roadLayout: 'loop',
          features: [
            { label: '20 Over-Water Stilt Bungalows', zone: 'north', status: 'new', note: 'Across reef lagoon' },
            { label: 'Mangrove Halved -> Pool & Pavilion', zone: 'center', status: 'removed', note: 'Compacted cart tracks' },
            { label: 'Diesel Generator Shed', zone: 'southeast', status: 'new', note: 'Southern headland' },
            { label: 'Widened Motorized Boat Pier', zone: 'south', status: 'expanded', note: 'Replaced timber jetty' },
          ],
        },
        {
          periodLabel: 'Phase 3: Eco-Restored',
          waterEdge: 'perimeter',
          roadLayout: 'loop',
          features: [
            { label: '8 Huts Removed -> Coral Nursery Zone', zone: 'north', status: 'new', note: 'Protected northern reef' },
            { label: 'Replanted Mangroves + Timber Boardwalks', zone: 'center', status: 'new', note: 'Silent electric buggies' },
            { label: 'Rooftop Solar Panels (Diesel Removed)', zone: 'southeast', status: 'new', note: 'Above staff quarters' },
            { label: 'Motorized Boat Pier Retained', zone: 'south', status: 'existing', note: 'Controlled mooring' },
          ],
        },
      ],
      footnote: 'Phase 3 dismantles diesel power and removes 8 outer lagoon huts to restore reef & mangroves.',
    },
  },
};
