/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WritingTask } from '../../../types';

type Task2Seed = {
  id: string;
  title: string;
  prompt: string;
  modelAnswer: string;
};

function makeAcadTask2(seed: Task2Seed): WritingTask {
  return {
    id: `${seed.id}_t2`,
    taskNumber: 2,
    title: seed.title,
    courseType: 'ielts_academic',
    prompt: seed.prompt,
    minWords: 250,
    suggestedMinutes: 40,
    modelAnswer: seed.modelAnswer,
  };
}

export const ACADEMIC_COMPANION_TASK2_MAP: Record<string, WritingTask> = {
  // === EASY TIER (1-5): p1, p3, p5 ===
  cd_writing_p1: makeAcadTask2({
    id: 'cd_writing_p1',
    title: 'Academic Task 2: Home Solar Energy Subsidies vs Industrial Wind Farms',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

As nations transition away from fossil fuels, some policymakers favor offering generous grants to individual homeowners who install rooftop solar panels, whereas others argue public money produces far more clean electricity when invested directly in large offshore wind farms.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Governments committed to decarbonizing national electricity grids face an important strategic decision over how best to allocate finite clean-energy budgets. Although utility-scale wind farms generate bulk renewable power more cheaply per megawatt, I believe combining grid-scale wind investment with targeted homeowner solar incentives delivers the fastest and fairest transition.

Supporters of large industrial wind projects highlight undeniable economies of scale. Installing giant coastal turbines across breezy offshore waters produces steady, high-volume electricity without requiring thousands of separate roof inspections or household wiring upgrades. Central energy engineers can link huge offshore arrays directly into high-voltage transmission corridors, supplying industrial factories, electric trains, and densely packed apartment districts where residents lack private roofs altogether. Measured strictly by unit cost per kilowatt-hour, commercial wind installations routinely outperform small residential rooftop systems.

Nevertheless, residential solar subsidies unlock unique practical benefits that central power plants cannot easily match. When households generate clean electricity directly above their own meters, transmission energy losses across long cables drop sharply and midday air-conditioning demand is relieved right inside suburban neighborhoods. Pairing rooftop panels with modest home battery grants also shields regional hospitals and families from storm-related blackouts while lowering monthly household utility expenses during inflation. Crucially, public grants visibly engage ordinary homeowners in climate solutions, strengthening civic support for long-term energy reform.

In conclusion, rather than choosing exclusively between distributed rooftop solar and utility-scale wind power, governments should direct baseline infrastructure funds toward offshore wind turbines while retaining targeted solar rebates for sunny suburban roofs, rural clinics, and lower-income households seeking lasting utility savings.`
  }),

  cd_writing_p3: makeAcadTask2({
    id: 'cd_writing_p3',
    title: 'Academic Task 2: Strict Urban Water Metering vs Household Conservation Education',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Freshwater shortages increasingly threaten growing metropolitan areas. Some authorities believe higher tiered water tariffs and smart meters are the most effective way to curb household waste, while others rely primarily on public school education and community awareness campaigns.

Which approach do you think is more effective in reducing domestic water consumption?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `As erratic droughts and expanding urban populations strain municipal reservoirs, city planners debate whether steep tiered water tariffs or voluntary public education campaigns conserve domestic freshwater more reliably. In my view, smart metering and tiered pricing achieve deeper, faster reductions in waste, provided essential baseline household needs remain affordable and conservation education reinforces these price signals.

Awareness campaigns clearly nurture lasting civic habits, particularly among younger generations. School workshops explaining river ecology alongside public advertisements demonstrating shorter showers and rainwater garden barrels build genuine shared pride in local watersheds. Unlike rigid financial penalties, positive education fosters voluntary cooperation without angering residents. Yet experience across drought-prone cities reveals that posters and leaflets rarely deter affluent households from running automatic garden sprinklers daily or leaving silent toilet leaks unfixed for months when tap water stays practically free.

By contrast, real-time smart meters paired with progressive tiered billing make hidden water waste immediately visible and financially meaningful. Under well-designed lifeline tariffs, the modest daily volume needed for drinking, cooking, and basic washing stays inexpensive for low-income families, while excessive luxury volumes—such as filling private swimming pools or watering vast lawns—trigger sharply escalating per-liter rates. Simultaneously, smart meters detect underground pipe leaks within hours rather than quarters, sparing cities millions of liters lost invisibly beneath streets. When Singapore and drought-stricken Cape Town combined smart consumption alerts with tiered pricing, residential water usage fell noticeably within months.

In conclusion, conservation education builds essential public goodwill, yet transparent smart metering and progressive water tariffs provide the indispensable practical feedback required to protect urban freshwater sustainably.`
  }),

  cd_writing_p5: makeAcadTask2({
    id: 'cd_writing_p5',
    title: 'Academic Task 2: University Lecture Recordings vs Compulsory In-Person Seminars',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Most universities now record lectures online, leading many undergraduates to watch classes from home rather than attending campus rooms in person. Some educators wish to ban recorded streams to restore classroom attendance, while others view flexible access as essential.

Do the disadvantages of recording university lectures outweigh the advantages for higher education?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `On-demand video archives have become standard across modern university campuses, prompting fierce faculty debate when lecture theater seats sit half-empty during morning courses. Although excessive reliance on passive video playback can weaken live academic debate, I firmly believe the educational advantages of recorded lectures far outweigh the drawbacks, provided interactive tutorials remain mandatory in person.

Opponents of lecture recordings rightly observe a troubling dip in spontaneous campus engagement. When freshmen know every Tuesday morning slide deck waits online, mild winter rain or late nights easily tempt students to skip live sessions, leaving auditoriums sparsely populated and draining conversational energy from professors. Worse still, procrastinating undergraduates frequently accumulate weeks of unwatched recordings before cramming superficially ahead of final examinations without debating peers in hallways afterward.

Yet banning lecture recordings would penalize conscientious learners while failing to address why passive lectures struggle to engage students. International students listening in a second language, learners with hearing impairments or attention conditions, and working undergraduates juggling evening care shifts rely heavily upon pause-and-replay video controls to clarify dense scientific formulas accurately. Even full-time campus attendees benefit enormously when revising complex organic chemistry or economic derivations by replaying challenging explanations at their own pace. Rather than withholding recordings, progressive faculties reserve live campus hours for small-group laboratory workshops, seminar debates, and active case-study coaching where physical presence genuinely matters.

In conclusion, recorded lectures represent an invaluable accessibility and revision tool; pairing open video archives with engaging, mandatory small-group seminars captures both instructional flexibility and vibrant campus dialogue.`
  }),

  // === MODERATE TIER (6-15): p8, p10, p12, p14 ===
  cd_writing_p8: makeAcadTask2({
    id: 'cd_writing_p8',
    title: 'Academic Task 2: Brownfield Waterfront Regeneration vs Affordable Working-Class Housing',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

When former industrial dockyards and factory zones are redeveloped, municipal planners frequently prioritize upscale museums, yacht marinas, and luxury apartments that attract tourists and wealthy buyers, often displacing longtime working-class residents through rising rents.

How can city governments balance urban waterfront revitalization with housing affordability and community inclusion?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Transforming polluted industrial shipyards and abandoned rail yards into vibrant public parks and cultural waterfronts frequently rescues declining coastal cities economically, yet poorly regulated redevelopment often triggers rapid gentrification that prices out longtime neighborhood families. Municipal planners can harmonize physical revitalization with social inclusion by mandating mixed-income inclusionary zoning, investing in civic amenities accessible to all residents, and capturing land-value gains for community land trusts.

Purely market-driven dockland renewal routinely skews toward high-margin luxury towers and boutique tourism complexes. Private developers bidding heavily to remediate contaminated industrial soil naturally seek maximum returns through waterfront penthouses, high-end galleries, and marina dining districts. While these flagship projects boost municipal property-tax receipts and international tourism visibility, surrounding working-class tenants soon face surging commercial leases, closure of affordable neighborhood grocers, and relentless residential rent hikes. Over time, historic maritime districts risk becoming sterile enclaves hollowed of the diverse tradespeople and families who sustained them for generations.

City authorities possess proven planning instruments to share urban renewal equitably. First, before granting lucrative rezoning approvals on reclaimed waterfront tracts, councils should require developers to set aside at least twenty-five to thirty percent of residential floor space as permanently deed-restricted affordable apartments integrated seamlessly alongside market units—an approach pioneered successfully in Vienna and Vancouver. Second, prioritizing public promenades, free coastal playgrounds, community clinics, and light-rail links ahead of gated luxury marinas ensures non-affluent citizens enjoy restored shoreline access daily. Finally, transferring a portion of municipal land into perpetual community land trusts insulates modest neighborhood workshops and cooperative housing from speculative resale booms.

In conclusion, waterfront regeneration need not displace ordinary citizens; enforceable affordable-housing quotas, inclusive public transit, and community land stewardship allow cities to reclaim industrial coasts for everyone.`
  }),

  cd_writing_p10: makeAcadTask2({
    id: 'cd_writing_p10',
    title: 'Academic Task 2: International Student Caps vs Campus Housing & Infrastructure Strain',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Several major destination countries have recently imposed strict annual caps on international university student visas, arguing that rapid enrolment growth has exacerbated urban rental shortages and classroom crowding. Universities counter that international tuition fees fund essential domestic research and cross-cultural vitality.

To what extent do you agree that capping overseas student numbers is an effective response to urban housing pressures?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Sharp spikes in overseas higher-education enrolments across major Anglophone cities have recently prompted national governments to introduce strict annual visa caps, blaming international learners for surging suburban rents and stretched public services. While sudden unchecked student inflows can intensify pressure on inner-city rental markets, I largely disagree that blanket enrolment caps offer a wise solution, because they damage academic research capacity while overlooking the deeper structural causes of urban housing scarcity.

Supporters of temporary intake limits point to localized infrastructure strain around major metropolitan campuses. When large private colleges expand enrolments dramatically within a two-year span without building new dormitories, thousands of incoming undergraduates compete directly with young local nurses, teachers, and retail workers for scarce one-bedroom apartments near subway lines. In isolated neighborhoods where speculative institutions operate low-quality degree programs primarily as migration conduits, targeted regulatory quality audits and slower growth targets undeniably protect both domestic renters and educational standards.

Nevertheless, imposing blunt national visa ceilings confuses acute housing supply failures with international academic exchange. Across cities in Canada, Australia, and the United Kingdom, rental shortages stem primarily from decades of restrictive suburban zoning bans, sluggish social housing construction, and short-term tourist apartment conversions—factors that persist regardless of foreign student numbers. Simultaneously, international students subsidize costly domestic engineering laboratories, regional university campuses, and cross-cultural scholarship networks while often filling critical graduate shortages in healthcare and civil engineering. A far smarter policy pairs strict accreditation oversight of predatory private colleges with mandatory campus housing quotas requiring expanding universities to finance dedicated student residences alongside new enrolment cohorts.

In conclusion, blanket international student caps penalize reputable universities and national innovation without building a single additional home; mandating purpose-built university housing and zoning reform tackles urban affordability directly.`
  }),

  cd_writing_p12: makeAcadTask2({
    id: 'cd_writing_p12',
    title: 'Academic Task 2: Strict National Recycling Targets vs Producer Packaging Responsibility',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Municipal governments frequently penalize households or spend millions sorting domestic recycling bins, yet national recycling rates often stall because manufacturers design multi-layered composite packaging that cannot easily be reprocessed.

Should environmental policy shift primary legal responsibility for waste recovery from households to product manufacturers?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `For decades, municipal waste policy has placed primary civic duty upon individual households to rinse jars, separate cardboard, and navigate complex local bin rules, while packaged-goods conglomerates remained largely insulated from disposal outcomes. I strongly agree that shifting primary legal and financial accountability onto manufacturers through Extended Producer Responsibility (EPR) frameworks is essential, while retaining straightforward household sorting participation.

Relying predominantly on consumer sorting behavior reaches a structural ceiling whenever product engineering ignores recyclability. Even the most conscientious household cannot recycle laminated snack pouches, black carbon-dyed plastic trays invisible to optical sorting lasers, or glued blister packs combining paperboard and foil. When towns shoulder the entire cost of collecting and hauling unrecyclable composite rubbish to incinerators or landfills, manufacturers enjoy an implicit public subsidy encouraging ever-cheaper disposable packaging regardless of downstream municipal strain.

Making producers legally accountable for end-of-life packaging recovery transforms corporate design incentives upstream. Under modern EPR legislation enacted across Germany and several Canadian provinces, companies pay eco-modulated fees calibrated strictly to the true recyclability and mass of materials they place on shelves—meaning easy-to-recycle aluminum or mono-material glass attracts minimal fees whereas multi-layer composite plastics incur steep surcharges. Faced with direct balance-sheet incentives, beverage and grocery firms rapidly standardize bottle resins, eliminate toxic inks, and finance standardized curbside sorting equipment nationwide. Households still play an indispensable closing role by placing clean recyclables and deposit bottles into clearly color-coded streams rather than general refuse.

In conclusion, household conscientiousness alone cannot overcome unrecyclable packaging engineering; shifting primary recovery financing and design accountability onto manufacturers creates cleaner products and dramatically higher national recovery rates.`
  }),

  cd_writing_p14: makeAcadTask2({
    id: 'cd_writing_p14',
    title: 'Academic Task 2: Global Food Security: Intensifying Existing Farmland vs Expanding Protected Reserves',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Feeding a growing global population while halting tropical deforestation poses one of modern agriculture's greatest dilemmas. Some agronomists advocate "land sparing"—using precision fertilizers and high-yield crops to maximize output on existing farms so wild forests stay untouched—while others favor "land sharing" through lower-yield organic farms blended among natural habitats.

Discuss both agricultural strategies and evaluate which offers a more sustainable path for global food security and biodiversity.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Reconciling rising global caloric demand with urgent biodiversity protection sits at the center of contemporary ecological debate. Comparing "land sparing"—maximizing yields on strictly bounded farmland to leave intact wilderness unplowed—with "land sharing," which integrates lower-input organic farming alongside hedgerows and woodland patches, indicates that high-yield sustainable intensification paired with firm forest protection preserves far more threatened wildlife overall.

Advocates of land sharing emphasize genuine ecological richness within low-intensity farmlands. Avoiding synthetic herbicides, planting multi-species meadow strips, and shading coffee crops beneath native canopy trees sustains pollinators, beneficial soil microbes, and adaptable farmland birds directly across cultivated landscapes. Moreover, diversified agroecological plots guard smallholder rural livelihoods against single-crop blights and erratic fertilizer price shocks. Yet lower per-hectare yields carry an uncomfortable mathematical trade-off: feeding eight billion people strictly through lower-output farming requires clearing vast tracts of additional savanna or tropical rainforest to maintain total harvest tonnage.

Empirical ecological surveys across Southeast Asia and South America largely favor well-governed land sparing. Countless endemic amphibians, forest primates, and apex predators cannot survive inside fragmented smallholder gardens regardless of organic methods; they require vast, contiguous stretches of undisturbed primary forest. When precision drip irrigation, drought-resilient crop breeding, and targeted soil nutrition elevate harvest yields cleanly on existing plains—combined simultaneously with strict legal moratoriums banning woodland clearance, food-waste reduction, and moderated livestock demand—society feeds growing populations while leaving fragile wilderness intact.

In conclusion, although wildlife-friendly agroforestry holds real local merit in buffer zones, high-efficiency sustainable intensification on existing farmland paired with strict forest reserves provides the decisive path toward feeding humanity without sacrificing irreplaceable ecosystems.`
  }),

  // === VERY DIFFICULT TIER (16-30): p16, p18, p20, p22, p24, p26, p28, p30 ===
  cd_writing_p16: makeAcadTask2({
    id: 'cd_writing_p16',
    title: 'Academic Task 2: Circular Materials Mandates vs Free-Market Packaging Innovation',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Despite widespread corporate sustainability pledges, virgin glass, aluminum, and petrochemical plastic production continues expanding globally because raw extraction often remains cheaper than collecting, sorting, and remanufacturing recycled feedstock. Some economists advocate strict statutory recycled-content quotas across manufacturing sectors, whereas free-market theorists warn rigid mandates distort supply chains and raise consumer prices.

Evaluate both arguments and examine how governments can accelerate genuine industrial circularity without triggering counterproductive economic distortions.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Corporate voluntary sustainability pledges have repeatedly fallen short of halting exponential virgin raw-material extraction, largely because unpriced ecological externalities render freshly mined silica, bauxite, and fossil polymers artificially cheaper than sorted post-consumer feedstock. Weighing statutory recycled-content quotas against free-market deregulation demonstrates that calibrated regulatory mandates paired with upstream collection investment overcome structural market failures far more reliably than laissez-faire pricing alone, provided transition schedules reflect technical reprocessing constraints.

Free-market critics advance noteworthy supply-chain cautions against rigid statutory mandates. Recycled resin and cullet quality fluctuate substantially with municipal collection contamination, creating acute compliance bottlenecks when poorly designed quotas force food-grade manufacturers to bid frantically over scarce food-safe recycled pellets. Abruptly enforcing inflexible minimums without expanding optical-sorting capacity or harmonizing chemical safety standards risks temporary packaging shortages, cost pass-through onto lower-income staples, and perverse substitutions toward heavier alternative materials with larger transport carbon footprints.

Yet leaving industrial material loops purely to voluntary market price signals perpetuates a classic collective-action failure. Virgin extraction enjoys decades of entrenched infrastructure scale, volatile commodity dips that periodically bankrupt independent recyclers whenever crude oil prices plunge, and zero accounting for quarry depletion or toxic landfill leaching. Guaranteed statutory recycled-content floors—phased predictably upward over five- to ten-year horizons—create bankable long-term demand that unlocks private capital for advanced mechanical and closed-loop recycling refineries. Crucially, coupling phased quotas with uniform deposit-return systems ensures uncontaminated, high-grade feedstock reaches bottle and metal smelters reliably, eliminating purity bottlenecks while internalizing extraction costs cleanly.

In conclusion, unregulated commodity markets systematically undervalue closed-loop materials; predictable, phased recycled-content mandates backed by deposit-return infrastructure catalyse genuine circular engineering without destabilizing consumer affordability.`
  }),

  cd_writing_p18: makeAcadTask2({
    id: 'cd_writing_p18',
    title: 'Academic Task 2: Subsidizing Electric Vehicles vs Decarbonizing Public Mass Transit and Grid Storage',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

To curb transport emissions rapidly, many wealthy nations spend billions subsidizing consumer purchases of private battery-electric cars and suburban home chargers. Critics contend these subsidies disproportionately enrich affluent motorists while consuming funds urgently needed for electrified regional rail, electric buses, and grid-scale renewable storage.

To what extent should public decarbonization budgets prioritize collective electrified mass transit over private electric-vehicle purchase rebates?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Generous consumer tax credits for battery-electric passenger cars have undeniably accelerated automotive battery manufacturing scale, yet growing fiscal scrutiny questions the climate efficiency and social equity of subsidizing private multi-tonne vehicles rather than collective electrified transit. While targeted clean-vehicle incentives retain merit for rural drivers and high-mileage commercial fleets lacking transit alternatives, public decarbonization budgets should heavily prioritize electrified mass rail, zero-emission municipal buses, and grid-scale energy storage.

Defenders of consumer electric-vehicle rebates emphasize practical industrial momentum and suburban realities. Lowering upfront sticker prices helped push global battery-cell costs down precipitously over the past decade, nudging major legacy automakers toward rapid assembly-line electrification. Furthermore, millions of residents across dispersed rural townships and outer industrial parks operate shift patterns unserved by evening trains; replacing high-mileage combustion sedans with cleaner electric drivetrains yields real tailpipe emission cuts where zero transit alternatives exist.

Nevertheless, pouring billions into flat private electric-car rebates frequently represents regressive and spatially inefficient climate spending. Surveys consistently reveal that early adopters claiming hefty luxury electric-SUV tax credits largely belong to affluent multi-car, driveway-owning households who would likely upgrade regardless—effectively subsidizing wealthier commuters while apartment-dwelling bus riders fund those rebates through general taxation. Worse still, swapping internal-combustion gridlock one-for-one with heavier electric automobiles fails to relieve urban congestion, tire-particulate pollution, asphalt land consumption, or strained lithium mineral supply chains. Investing equivalent capital into fast tramways, electric municipal bus corridors, and utility battery storage displaces orders-of-magnitude more vehicle kilometers per public dollar while guaranteeing equitable daily mobility across every income tier.

In conclusion, retaining modest means-tested electric incentives solely for commercial vans and transit-isolated rural drivers makes sense, yet public climate capital achieves far deeper decarbonization and equity when anchored in collective electrified mass transit.`
  }),

  cd_writing_p20: makeAcadTask2({
    id: 'cd_writing_p20',
    title: 'Academic Task 2: Aviation Growth, Carbon Offsets, and Demand Management at Hub Airports',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Global air passenger demand is projected to double within two decades, prompting major international hubs to construct vast new runways and terminals even as aviation remains one of the hardest sectors to decarbonize. Airline coalitions claim sustainable aviation fuels (SAF) and voluntary carbon offsets justify continued airport expansion, whereas climate scientists advocate strict slot freezes and frequent-flyer levies.

Evaluate whether airport infrastructure expansion is compatible with binding net-zero climate commitments.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Airport authorities worldwide justify multi-billion-dollar terminal and runway expansions by citing inexorable trade, tourism, and family-connectivity growth, assuring regulators that sustainable aviation fuels (SAF) and carbon-offsetting markets will decouple flight volume from climate warming. A rigorous assessment of physical energy constraints, land-use limits, and offset accounting failures demonstrates, however, that unrestricted hub expansion is fundamentally incompatible with credible net-zero trajectories unless paired with aggressive short-haul rail substitution and progressive aviation demand management.

Proponents of capacity expansion argue that penalizing aviation starves global commerce and peripheral economies. Modern jetliners carry high-value pharmaceuticals, perishable exports, and international researchers across oceans where no rail tunnel can replace flight. Moreover, industry analysts note that modern wide-body turbines have improved per-seat fuel efficiency significantly since the 1990s, while synthetic e-kerosene and waste-oil SAF promise drop-in compatibility with existing airport fueling pipelines without waiting decades for experimental hydrogen airframes.

Yet scaling alternative jet fuels cleanly enough to permit unconstrained global fleet doubling encounters unforgiving thermodynamic and ecological bottlenecks. Crop-based biofuels compete directly against food acreage and tropical forests, whereas producing synthetic green e-kerosene at global aviation scale demands vast dedicated surpluses of zero-carbon electricity better utilized first to decarbonize heating, steelmaking, and ground transport. Compounding this gap, independent audits repeatedly expose voluntary forestry carbon offsets as severely over-credited or impermanent when wildfires strike. Consequently, freezing speculative airport runway expansion, shifting sub-four-hour continental routes onto high-speed electric rail, and applying escalating frequent-flyer levies reserve scarce aviation fuel capacity fairly for essential long-haul connectivity.

In conclusion, betting climate stability on speculative offsets and scarce SAF volumes while doubling runway throughput courts severe overshoot; binding airport slot caps, rail integration, and progressive demand management remain essential for realistic aviation decarbonization.`
  }),

  cd_writing_p22: makeAcadTask2({
    id: 'cd_writing_p22',
    title: 'Academic Task 2: Rising Food Costs, Sovereign Agricultural Subsidies, and Developing-Economy Vulnerability',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Households in lower-income developing economies spend upwards of forty to fifty percent of disposable income on basic food staples, rendering them acutely vulnerable to global grain price shocks and fertilizer volatility. While free-trade advocates urge eliminating all farm tariffs and subsidies to lower food costs via global efficiency, other economists argue developing nations must maintain targeted agricultural supports to shield rural smallholders and domestic harvests.

Discuss both economic perspectives and evaluate how developing nations can strengthen household food affordability without crippling domestic farm resilience.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Because food purchases consume nearly half of household budgets across lower-income economies, international grain spikes and currency depreciations translate swiftly into acute malnutrition and social instability. Resolving the clash between orthodox free-trade liberalization—which counsels abolishing domestic farm protections to import cheaper world surpluses—and strategic agricultural intervention reveals that developing nations require carefully targeted public investments in rural productivity, storage infrastructure, and nutrition safety nets rather than either blind import dependence or stagnant protectionism.

Trade liberalization proponents advance serious efficiency arguments. Erecting steep import tariffs on staple rice, wheat, or vegetable oil in the name of national self-sufficiency artificially inflates grocery prices for impoverished urban laborers and landless villagers who buy food daily. When global shipping runs smoothly, sourcing calories from regions endowed with abundant rainfall and mechanized river basins lowers consumer prices immediately while freeing domestic workers to transition into higher-wage light manufacturing or urban services.

Nevertheless, relying uncritically upon volatile international spot markets exposes vulnerable import-dependent states to severe geopolitical and climatic whiplash. Whenever major grain exporters impose sudden export bans during regional droughts or maritime chokepoint conflicts, low-income importers face immediate shelf shortages and catastrophic fiscal deficits. Furthermore, dumping heavily subsidized wealthy-nation agricultural surpluses onto developing markets can wipe out millions of unassisted smallholder farmers overnight, triggering rapid distress migration into overcrowded urban slums lacking formal jobs. Strategic public funding directed toward cold-chain village silos, feeder roads, drought-tolerant seed extension, and targeted cash transfers for poorest families raises domestic crop yields without distorting trade destructively.

In conclusion, neither rigid tariff walls nor passive import vulnerability serves impoverished consumers well; pairing open regional grain corridors with targeted rural infrastructure and direct household nutrition transfers builds durable food security.`
  }),

  cd_writing_p24: makeAcadTask2({
    id: 'cd_writing_p24',
    title: 'Academic Task 2: Fair-Trade Certification, Commodity Value Capture, and Agricultural Colonial Legacy',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

For luxury tropical commodities such as coffee, cocoa, and tea, consumer-facing roasting and retail conglomerates capture the overwhelming share of final retail profits while primary growers frequently remain near poverty despite decades of voluntary "fair-trade" labeling schemes.

Why do primary agricultural producers capture so little downstream value, and to what extent can regulatory supply-chain transparency or local processing overcome this imbalance?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Although specialty coffee and artisanal chocolate command record retail margins across wealthy metropolitan cafes, smallholders harvesting raw beans across equatorial producing regions routinely capture under ten percent of the final shelf price—even amid widespread adoption of voluntary ethical certification badges. Understanding these entrenched structural asymmetries explains why domestic value-added processing, producer cooperatives, and binding human-rights due-diligence laws offer far more transformative leverage than voluntary consumer labels alone.

Primary growers remain marginalized largely due to concentrated downstream buyer power and tariff escalation. Millions of fragmented farming families must sell perishable harvests immediately upon picking to avoid spoilage, facing tight oligopolies of multinational commodity traders and roasters who dictate contract grades and absorb volatile futures pricing. Compounding this bargaining imbalance, wealthy importing blocs historically levy zero import duties on raw green coffee beans or raw cocoa while imposing steep cascading tariffs on roasted beans or finished chocolate bars—systematically locking producing nations into low-margin raw extraction rather than domestic manufacturing. Voluntary fair-trade premiums deliver welcome localized clinic or school grants for participating cooperatives, yet strict auditing fees exclude the poorest growers while leaving broader global surplus pricing intact.

Overcoming this structural trap requires parallel institutional and industrial reforms. Mandatory corporate supply-chain due-diligence statutes—such as emerging European deforestation and living-income procurement rules—force large buyers to document transparent farm-gate prices rather than hiding behind selective charitable showcases. Simultaneously, eliminating rich-world tariff escalation alongside financing regional roasting, packaging, and direct-origin branding cooperatives enables producing economies to export high-margin finished goods directly to global consumers.

In conclusion, voluntary ethical labels soften the sharpest edges of commodity exploitation without altering bargaining power; lasting equity hinges on dismantling processed-good tariffs, enforcing binding price transparency, and scaling value-added domestic processing.`
  }),

  cd_writing_p26: makeAcadTask2({
    id: 'cd_writing_p26',
    title: 'Academic Task 2: Road-User Pricing vs Flat Fuel Taxation in Multi-Modal Cities',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

As electric vehicles replace petrol cars, governments face a sharp decline in fuel-tax revenues traditionally used to fund highways and transit systems. Planners increasingly propose replacing flat fuel duties with satellite-tracked distance-and-congestion road pricing calibrated by time of day and neighborhood air quality.

Evaluate the economic, privacy, and equity implications of transitioning from traditional fuel taxes to dynamic distance-based road pricing.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Rapid fleet electrification threatens to erode decades of municipal transport financing built upon volumetric petrol and diesel excise duties, confronting ministries with simultaneous maintenance deficits and persistently crowded urban corridors. Replacing eroding fuel duties with dynamic distance-and-congestion road pricing offers a sound long-term pricing signal to match true infrastructure wear and peak air congestion, provided strict cryptographic privacy architectures and fair rural and shift-worker exemptions accompany implementation.

Economically, traditional fuel taxes suffer fatal obsolescence and spatial blindness. Heavy battery-electric SUVs pay zero petrol excise despite inflicting substantial axle wear on municipal asphalt and occupying the exact peak rush-hour road footprint as combustion sedans. Moreover, flat fuel duties penalize an off-peak rural nurse driving along empty country lanes at the identical per-kilometer tax rate as an executive idling solo through gridlocked downtown avenues at 08:30. Well-calibrated dynamic congestion and weight pricing aligns user charges closely with actual marginal road wear and scarce rush-hour space, steadily nudging flexible solo motorists onto subways or carpools while sustaining predictable capital budgets for buses and bridges.

Nevertheless, careless rollouts invite severe civil-liberty and social-equity backlash. Continuous real-time GPS tracking of every citizen's private movements risks creating intrusive state surveillance logs vulnerable to mission creep or commercial leakage unless systems utilize privacy-preserving on-board billing tokens or simple anonymous gantry passes retaining zero location histories. Equally critical, levying steep flat peak charges without reliable suburban night buses or income-tested commuter credits would unfairly squeeze low-wage early-morning tradespeople who cannot telecommute.

In conclusion, transitioning from fading fuel excises toward privacy-protected, time-and-weight-calibrated road pricing provides fairer fiscal sustainability for modern cities—only when anchored by open transit alternatives and protective credits for vulnerable workers.`
  }),

  cd_writing_p28: makeAcadTask2({
    id: 'cd_writing_p28',
    title: 'Academic Task 2: Intercontinental Grid Interconnectors vs Domestic Renewable Overbuild',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Because wind and solar output fluctuates across seasons and weather systems, grid engineers debate two primary pathways to 100% clean electricity: building sprawling continent-wide high-voltage transmission interconnectors linking distant solar deserts and windy coastlines, or prioritizing decentralized local renewable overbuild paired with regional battery and hydrogen storage.

Analyze the engineering, geopolitical, and cost trade-offs of these two decarbonization architectures.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Achieving reliable, round-the-clock zero-carbon electricity across industrial seasons requires solving multi-day renewable droughts when winter cloud cover and stagnant high-pressure systems coincide simultaneously over dense metropolitan centers. Comparing continent-spanning high-voltage direct-current (HVDC) transmission interconnectors with localized generation overbuild paired with multi-duration storage suggests that a balanced hybrid topology—combining robust regional interconnects with distributed storage reserves—maximizes both economic efficiency and geopolitical resilience.

Proponents of continental supergrids highlight compelling meteorological and cost efficiencies. Because wind patterns across North Sea coastlines rarely subside at the exact hours Mediterranean solar fields dim, long-distance HVDC subsea and overland cables smoothly balance surplus clean megawatts across thousands of kilometers, sharply lowering the idle excess capacity and massive seasonal battery banks individual regions would otherwise have to construct independently. Economically, smoothing supply across diverse time zones and climates significantly trims overall system generation cost per kilowatt-hour.

Yet betting national energy sovereignty predominantly on fragile cross-border mega-corridors carries formidable political and permitting vulnerabilities. Multi-year rural land disputes routinely stall overland transmission pylons for over a decade, while deep-sea cable sabotage or diplomatic trade disputes along transit states can abruptly sever imported megawatts during winter peaks. Conversely, investing substantially in localized rooftop solar, urban heat pumps, iron-air multi-day batteries, and green-hydrogen seasonal peaking reserves inside domestic borders dramatically strengthens disaster resilience against storms or geopolitical blackmail—even if excess summer output entails higher upfront hardware redundancy.

In conclusion, neither isolated municipal autarky nor over-centralized continental megaprojects offers prudent grid security alone; coupling sturdy regional interconnects among trusted neighbors with substantial domestic storage safeguards reliable, affordable clean power.`
  }),

  cd_writing_p30: makeAcadTask2({
    id: 'cd_writing_p30',
    title: 'Academic Task 2: Ecotourism Certification, Carrying-Capacity Limits, and Coastal Ecosystem Degradation',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Across fragile island nations and coral archipelagos, "eco-resort" developments are routinely marketed as environmentally friendly drivers of local employment, yet rapid visitor growth often triggers coral bleaching, groundwater depletion, and coastal habitat loss regardless of green branding.

To what extent can strict ecological carrying-capacity regulations reconcile island tourism revenue with marine biodiversity preservation?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Tourism-dependent tropical archipelagos confront an acute structural paradox: pristine coral reefs and mangrove lagoons represent their foremost economic asset, yet unchecked coastal hospitality construction and mass visitor arrivals systematically erode those very ecosystems. While voluntary "eco-resort" marketing frequently masks damaging shoreline transformation, legally enforced ecological carrying-capacity limits paired with high-value, low-volume conservation governance can substantially reconcile local island livelihoods with marine preservation.

Unchecked resort expansion routinely degrades delicate island ecosystems beneath superficial green gestures. Even developments installing solar water heaters and banning plastic straws often dredge living coral flats for private yacht jetties, pump scarce freshwater lenses faster than monsoon rainfall recharges wells, and overwhelm outdated island sewage treatment during peak holiday months—triggering nutrient runoff that suffocates adjacent reef colonies. Because global hospitality operators fiercely undercut room rates to maximize seasonal occupancy, islands endure escalating ecological wear while seeing modest net value retained locally once imported food and overseas corporate dividends depart.

Science-based statutory carrying-capacity governance—modeled broadly along principles pioneered in marine sanctuaries like Palau and the Galápagos—breaks this destructive high-volume spiral. By capping daily island bed counts strictly to verified freshwater recharge and sewage-assimilation thresholds, requiring mandatory marine environmental bonds ahead of any coastal construction, and levying universal visitor conservation fees earmarked directly for reef restoration and local fisher cooperatives, archipelagos shift cleanly toward higher-yield, lower-footprint stewardship. Crucially, preserving coastal mangrove nurseries simultaneously shields island villages against intensifying tropical storm surges while sustaining artisanal reef fisheries beyond volatile global tourism cycles.

In conclusion, self-certified green branding cannot substitute for biological limits; enforceable visitor caps, marine restoration levies, and local economic ownership allow fragile islands to prosper sustainably without consuming their natural foundation.`
  }),
};
