/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WritingTask } from '../../../types';

type GtTask2Seed = {
  id: string;
  title: string;
  prompt: string;
  modelAnswer: string;
};

function makeGtTask2(seed: GtTask2Seed): WritingTask {
  return {
    id: `${seed.id}_t2`,
    taskNumber: 2,
    title: seed.title,
    courseType: 'ielts_general',
    prompt: seed.prompt,
    minWords: 250,
    suggestedMinutes: 40,
    modelAnswer: seed.modelAnswer,
  };
}

export const GT_COMPANION_TASK2_MAP: Record<string, WritingTask> = {
  // === PRACTICE: EASY (p1, p3, p5) ===
  cd_gt_writing_p1: makeGtTask2({
    id: 'cd_gt_writing_p1',
    title: 'GT Task 2: Renting vs Buying a Home in Modern Cities',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

In many cities, young adults debate whether it is better to rent an apartment flexibly or save for years to buy a house of their own.

Discuss the advantages and disadvantages of renting compared with buying a home.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Deciding whether to rent long-term or commit savings toward purchasing a house is one of the biggest financial choices modern households face. While owning a property builds valuable equity and personal freedom, renting offers essential flexibility and predictable repair bills, making the best option depend heavily on a person's career stability and local housing prices.

Buying a home carries clear long-term advantages. Paying off a monthly mortgage gradually converts housing costs into lasting family wealth rather than handing rent to a landlord indefinitely. Homeowners can also remodel kitchens, paint living-room walls, or adopt pets without requesting landlord permission, while enjoying deep peace of mind knowing no unexpected lease termination will disrupt their children's local schooling. Once retired, owning an outright home sharply lowers monthly living expenses.

On the other hand, renting offers compelling practical benefits, especially during early career years. Renters avoid tying up huge cash deposits and paying legal closing taxes, freeing savings for business startups or diversified investments. When a tenant accepts a better promotion in another city, moving out at lease expiry takes days rather than enduring slow property sales. Equally helpful, major boiler breakdowns, roof leaks, or electrical rewiring remain the landlord's financial duty rather than sudden budget emergencies. Conversely, heavy mortgage debt can leave overstretched buyers vulnerable if interest rates rise abruptly.

In conclusion, purchasing a home excels for settled families planning to stay in one community for a decade or longer, whereas renting remains smarter for mobile professionals or households prioritizing liquid savings over fixed property debt.`
  }),

  cd_gt_writing_p3: makeGtTask2({
    id: 'cd_gt_writing_p3',
    title: 'GT Task 2: Lifetime Career Learning vs One-Time Youth Qualification',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

In the past, people often learned a single trade or earned one university qualification in their twenties and kept the same occupation until retirement. Nowadays, adults frequently retrain for entirely new careers in midlife.

Why is lifelong job retraining becoming more common, and is this trend mostly positive or negative for workers?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Staying with one employer using skills learned at age twenty-one has largely disappeared across modern economies, replaced by frequent mid-career retraining and skill upgrades. Rapid workplace automation and longer working lives explain this major shift; overall, I view lifelong adult learning as predominantly positive, provided companies and governments share training costs fairly rather than shifting every burden onto workers.

Two main forces drive continuous career retraining. First, digital tools, cloud logistics, and specialized software transform clerical, banking, and manufacturing jobs every few years, quickly making outdated office routines obsolete. Second, rising life expectancy means adults often work for forty-five years or longer, giving many midlife workers both the desire and the need to leave physically tiring roles or stagnant industries for healthier, growing fields such as renewable-energy maintenance or healthcare coordination.

For adaptable employees, this shift brings rewarding opportunities. Refreshing technical certificates helps workers command higher wages, avoid prolonged redundancy, and discover fulfilling second careers matching adult priorities rather than choices made nervously at eighteen. Mature learners returning to evening classes also bring valuable workplace teamwork and calm judgment that enrich classrooms. Granted, juggling study fees alongside family mortgages can feel exhausting for lower-income adults when employers refuse paid study leave—highlighting why subsidized evening college grants and company training sponsorships matter greatly.

In conclusion, technological automation and longer working careers make lifelong learning unavoidable; when backed by supportive paid study leave, tax-deductible tuition, and accessible neighborhood adult training centers, mid-career retraining empowers ordinary workers with lasting economic resilience and renewed professional purpose.`
  }),

  cd_gt_writing_p5: makeGtTask2({
    id: 'cd_gt_writing_p5',
    title: 'GT Task 2: Living in a Big City vs Moving to a Quiet Regional Town',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

With flexible jobs making relocation easier, many adults are choosing whether to live in bustling metropolitan cities or move to smaller regional towns.

What are the main benefits and drawbacks of living in a big city compared with a smaller town?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Choosing between a fast-paced metropolis and a peaceful regional town involves weighing exciting career variety and nightlife against spacious homes and tight-knit neighborhood calm. Understanding these everyday lifestyle trade-offs helps families select environments suited to each stage of life.

Major cities attract ambitious professionals and young graduates for obvious reasons. Capital centers concentrate headquarters across finance, technology, medicine, and media, enabling rapid job mobility without relocating households. Commuters enjoy seamless metro trains, late-night grocery deliveries, world-class museums, and vibrant multicultural restaurants serving authentic cuisines from every continent. However, urban living imposes steep financial and emotional strain: cramped apartments consume half of monthly paychecks, street traffic sirens rarely fade, and hurried neighbors often live beside each other for years without learning one another's names.

By contrast, smaller regional towns reward residents with remarkable breathing room and community warmth. Affordable family homes come with sunny gardens, shorter stress-free drives, clean country air, and safer neighborhood parks where children play freely after school. Local shopkeepers and clinic doctors recognize families by name, fostering genuine mutual care during busy weeks or winter storms. Still, small towns present real limitations: specialized university hospitals and high-paying niche industries may sit hours away, while quiet evening streets and sparse weekend buses can feel isolating for single young adults seeking lively social circles.

In conclusion, metropolitan cities excel for early-career networking, diverse entertainment, and specialized amenities, whereas smaller regional towns deliver superior housing affordability, quieter green streets, and close neighborly ties—making them increasingly attractive as flexible hybrid employment reduces daily physical commuting pressure.`
  }),

  // === PRACTICE: MODERATE (p6, p8, p10, p12, p14) ===
  cd_gt_writing_p6: makeGtTask2({
    id: 'cd_gt_writing_p6',
    title: 'GT Task 2: Public Parks vs Commercial Shopping Developments in Growing Suburbs',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

As suburbs expand, local councils often face pressure to sell open green parks and playing fields to private developers for new retail stores and apartment blocks.

To what extent do you agree that local authorities should strictly protect urban green parks even when housing and tax revenue are needed?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Rapid suburban population growth places enormous pressure on municipal councils to expand housing supply and retail tax bases, tempting cash-strapped planners to sell off neighborhood parks and playing fields. While thoughtfully denser residential building remains necessary near transit corridors, I strongly agree that public green parks must remain strictly protected from commercial sell-offs because destroyed urban nature can almost never be reclaimed.

Councils considering land sales cite pressing fiscal and housing needs. Selling an under-maintained sports field raises instant capital to repair aging school roofs or widen clogged intersections, while constructing multi-storey apartments and grocery stores brings new residents closer to local jobs. In neighborhoods suffering acute housing shortages, planners understandably seek flat, already-serviced municipal land for rapid construction.

Nevertheless, paving over neighborhood green spaces inflicts lasting public-health and ecological harm far exceeding short-term budget relief. Leafy parks function as indispensable shared living rooms where apartment-dwelling families exercise freely, seniors stroll along shaded paths to combat loneliness, and children play outdoors safely away from traffic. During intensifying summer heatwaves, mature park trees cool surrounding streets noticeably while permeable grassy soil absorbs heavy cloudbursts that otherwise flood concrete basement flats. Rather than cannibalizing scarce parks, municipalities can unlock abundant housing capacity by redeveloping vacant asphalt car parks, abandoned strip malls, and low-rise commercial corridors near rail stations—raising density gracefully while upgrading remaining green parks cleanly.

In conclusion, short-sighted park sell-offs erode neighborhood health, flood resilience, and community livability permanently; municipal planners should prioritize brownfield commercial infill housing near existing rail corridors while firmly safeguarding urban green parks as irreplaceable civic infrastructure.`
  }),

  cd_gt_writing_p8: makeGtTask2({
    id: 'cd_gt_writing_p8',
    title: 'GT Task 2: Subscription Pricing Models vs One-Time Product Ownership',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

From fitness apps and car seat warmers to office software, businesses increasingly charge ongoing monthly subscriptions instead of letting customers buy products once outright.

Is the spread of everyday consumer subscriptions beneficial or harmful for ordinary households?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Monthly subscription billing—once reserved mainly for newspapers, electricity, and gym memberships—now covers word-processing software, cloud doorbell video storage, coffee deliveries, and even heated seats already bolted inside purchased cars. Although ongoing subscriptions suit continuously updated digital services cleanly, forcing permanent monthly fees onto physical consumer hardware represents a predominantly harmful shift that inflates household living costs quietly.

Genuine digital services often justify subscription pricing transparently. Music streaming libraries, cybersecurity suites, and collaborative cloud backups rely on continuous server uptime, licensing royalties, and weekly vulnerability patches that one-off retail box purchases could never sustain indefinitely. Lower upfront monthly fees also let freelance graphic designers or casual home users test costly professional software for two project months instead of spending hundreds of pounds upfront.

However, extending subscription locks into durable physical goods abuses consumer ownership expectations. Paying recurring monthly fees merely to unlock remote engine start, washing-machine stain cycles, or printer ink cartridges already sitting inside a household appliance extracts endless rent without delivering new value. Worse still, dozens of auto-renewing micro-subscriptions buried across bank statements quietly drain hundreds of pounds annually from busy families who overlook forgotten free trials or cumbersome multi-step cancellation portals.

Governments should protect households by banning ongoing paywalls on already-installed hardware functions and requiring simple one-click online cancellation notices before trial renewals bill automatically.

In conclusion, while recurring subscriptions work fairly for continuously maintained cloud services and media libraries, extending compulsory monthly paywalls over built-in physical product hardware undermines fair consumer ownership and places an unfair recurring strain on ordinary household budgets.`
  }),

  cd_gt_writing_p10: makeGtTask2({
    id: 'cd_gt_writing_p10',
    title: 'GT Task 2: Individual Consumer Habits vs Corporate Accountability in Cutting Household Plastic',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Many environmental campaigns urge individual shoppers to carry canvas bags and refuse plastic straws, yet supermarkets continue wrapping virtually every fruit, vegetable, and household staple in disposable plastic.

To what extent can personal consumer choices reduce plastic waste without strict regulations forcing supermarkets to redesign packaging?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Shoppers committed to reducing household garbage often carry reusable cotton totes, refill steel water bottles, and sort domestic bins diligently, yet still return from routine grocery runs with kitchen counters buried under sealed plastic film. While conscientious consumer habits build public awareness and modest local demand for refill stores, personal willpower alone remains wholly insufficient unless strict government regulations compel supermarkets and manufacturers to eliminate unnecessary single-use wrapping.

Individual lifestyle shifts still perform a valuable catalytic role. Carrying durable shopping bags and avoiding single-use coffee cups noticeably cuts visible street litter along coastal parks and neighborhood pavements. Equally important, shoppers patronizing zero-waste bulk grocers signal genuine commercial appetite for unpackaged grains and refillable detergents, demonstrating to skeptical retail executives that buyers welcome cleaner alternatives.

Yet placing primary blame upon busy ordinary shoppers ignores glaring market realities inside major supermarkets. A nurse finishing a twelve-hour shift rarely has time or extra money to visit three separate specialty shops just to locate loose cucumbers, paper-wrapped pasta, or glass-bottled juice when mainstream chains wrap single bananas in non-recyclable film. Only binding packaging regulations—such as banning pointless plastic shrink-wrap on whole produce, taxing virgin polymer trays, and mandating uniform deposit-return bottle schemes—level the playing field across retail chains so sustainable packaging becomes the automatic, affordable default rather than an exhausting luxury chore.

In conclusion, personal eco-conscious habits cultivate welcome civic responsibility and encourage local refill shops, yet lasting large-scale reductions in household plastic pollution depend overwhelmingly on enforceable national regulations reshaping supermarket packaging supply chains upstream.`
  }),

  cd_gt_writing_p12: makeGtTask2({
    id: 'cd_gt_writing_p12',
    title: 'GT Task 2: Paid Overtime Culture vs Strict End-of-Day Digital Disconnect Laws',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Smartphone messaging keeps many employees answering work emails late into evenings and weekends without extra pay. Several countries have passed "right-to-disconnect" laws barring managers from contacting staff outside contracted hours except in genuine emergencies.

Discuss the benefits and potential practical drawbacks of right-to-disconnect workplace legislation.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Instant mobile messaging has blurred boundaries between paid working hours and private family rest, leaving countless office and technical staff checking emails anxiously at the dinner table. Enacting statutory "right-to-disconnect" protections delivers vital health and productivity benefits, provided practical carve-outs accommodate cross-time-zone coordination and genuine operational emergencies cleanly.

Strong legal boundaries protect employees from silent unpaid overtime and chronic burnout. When managers send routine spreadsheet requests at 21:30, junior staff frequently feel pressured to reply immediately lest they appear uncommitted during annual promotions—creating a toxic culture of performative availability that steals children's bedtime hours, disrupts sleep, and elevates anxiety-related sick leave. Evidence from France, Australia, and Ireland suggests explicit after-hours disconnect policies force teams to plan tasks clearly before 17:00, sharpening daytime focus without reducing weekly output.

Admittedly, overly rigid blanket bans on sending messages could cause genuine friction in flexible and globalized workplaces. Working parents who prefer logging off early at 15:30 for school pickups and sending two quiet follow-up emails at 20:00 might accidentally trigger complaints unless "delayed-send" email tools hold delivery until morning. Similarly, hospital IT engineers, international customer desks spanning Tokyo and London, or crisis PR coordinators require clearly rostered on-call rotations backed by fair overtime stipends rather than unrealistic total silence.

Legislation works best by protecting employees specifically from punitive retaliation for ignoring non-urgent off-duty messages while requiring scheduled out-of-hours email queues and paid on-call rosters where continuous operations apply.

In conclusion, well-crafted right-to-disconnect laws restore healthy evening rest and clearer daytime organization without sacrificing legitimate workplace flexibility.`
  }),

  cd_gt_writing_p14: makeGtTask2({
    id: 'cd_gt_writing_p14',
    title: 'GT Task 2: Mandatory Customer Transparency Over AI-Generated Support Chatbots',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Banks, airlines, and delivery firms increasingly replace telephone customer-service staff with automated chatbots that sometimes imitate human names without telling callers they are speaking with software.

Do the advantages of automated customer-service systems outweigh the frustrations for everyday consumers, and should companies always provide rapid access to a human representative?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Automated digital assistants now greet shoppers, airline passengers, and utility customers across nearly every major website and helpline. While instantaneous AI chat tools efficiently resolve straightforward routine inquiries round the clock, masking bots behind human aliases and burying telephone numbers traps stressed consumers in frustrating loops—making clear software disclosure and fast human escalation essential.

Well-engineered automated assistants bring genuine convenience for simple tasks. Checking when a parcel lorry arrives, resetting a forgotten online banking password, or confirming weekend pharmacy opening times at midnight takes seconds via automated chat rather than waiting thirty minutes on hold listening to recorded hold music. By absorbing predictable high-volume FAQs automatically, firms theoretically free trained staff to concentrate quietly on delicate disputes.

Unfortunately, many companies exploit poorly trained chatbots primarily to slash customer-service payroll regardless of consumer distress. When a stranded passenger faces a cancelled flight, an elderly homeowner discovers an unauthorized bank deduction, or a disabled caller navigates complex accessibility refunds, scripted chatbots repeatedly recite irrelevant links while hiding every pathway to an empowered human agent. Pretending automated text stems from "Sarah in Support" deepens distrust once canned apologies fail to fix real billing errors. Consumer protection standards should require immediate upfront disclosure whenever customers interact with automated software, paired with a prominent one-click escalation button connecting unresolved or urgent cases straight to accountable human staff.

In conclusion, automated customer tools offer welcome 24-hour speed for routine lookups, yet their advantages hold only when paired with honest bot labeling and effortless access to skilled human representatives.`
  }),

  // === PRACTICE: VERY DIFFICULT (p16, p18, p20) ===
  cd_gt_writing_p16: makeGtTask2({
    id: 'cd_gt_writing_p16',
    title: 'GT Task 2: Mandatory Home Flood & Climate Risk Disclosure vs Property Value Concerns',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

As extreme weather intensifies, insurers increasingly withdraw coverage or spike premiums for flood- and wildfire-prone homes. Some governments require sellers and landlords to disclose detailed official climate-hazard ratings before leases or sales close, while property groups warn this unfairly depresses homeowners' equity.

Should full climate-risk and insurance-cost disclosures be legally mandatory for all residential home sales and rentals?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Escalating river floods, coastal erosion, and wildfire hazards have quietly turned household property insurance from a trivial closing formality into an unaffordable crisis across vulnerable suburbs. Although homeowners fear sudden downward repricing when historical hazard maps surface, mandating comprehensive climate-risk and insurance-history disclosures ahead of every home sale and tenancy agreement is overwhelmingly justified on consumer fairness, public-safety, and fiscal stability grounds.

Opponents from real-estate associations raise understandable anxiety among longtime working-class homeowners. When regulators attach high-hazard flood badges to neighborhoods built decades before modern climate modeling, current owners—many nearing retirement with most household wealth anchored in home equity—may face shrinking buyer pools, steeper mortgage scrutiny, or painful value declines through no personal fault. Some critics argue buyers already possess public access to environmental websites if they choose to investigate independently.

In practice, however, obscuring severe physical and insurance risks behind opaque caveats traps uninformed first-time buyers and low-income renters in devastating financial ruins. Purchasing a modest family townhouse only to discover six months later that annual flood premiums have quadrupled from £500 to £4,000—or that basement mould voids mortgage renewals—inflicts catastrophic household bankruptcy far crueler than transparent upfront pricing. Crucially, clear mandatory hazard scores shift long-term incentives healthily: deterring reckless new construction across floodplains while motivating councils and sellers to invest in verifiable floodgates, sump pumps, and wildfire-resilient roofing backed by targeted public adaptation grants for vulnerable existing owners.

In conclusion, withholding foreseeable climate liabilities merely delays financial shocks onto unsuspecting families; pairing mandatory transparent risk disclosures with fair municipal adaptation grants protects buyers, renters, and long-term community resilience alike.`
  }),

  cd_gt_writing_p18: makeGtTask2({
    id: 'cd_gt_writing_p18',
    title: 'GT Task 2: Residential Mixed-Use Zoning vs Preserving Quiet Single-Family Suburbs',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

To ease severe housing shortages and cut car dependence, several cities have abolished single-family-only zoning, permitting small apartment buildings, corner grocers, and offices on formerly quiet suburban streets. Longtime homeowners worry this erodes neighborhood peace, privacy, and street parking.

Evaluate whether reforming single-family suburban zoning creates stronger, fairer communities despite neighborhood growing pains.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Acute urban housing affordability crises have sparked fierce civic clashes across sprawling suburbs historically reserved strictly for detached single-family homes. Weighing longtime residents' desires for quiet leafy predictability against urgent housing equity and local retail vitality reveals that allowing gentle "missing-middle" apartments and modest neighborhood shops strengthens communities sustainably—provided infrastructure upgrades and nuisance protections accompany zoning reform.

Homeowners opposing mixed-use upzoning articulate legitimate quality-of-life worries. Buying a suburban house expecting dappled afternoon sunlight, reliable curb space for visiting grandparents, and low street noise makes sudden three-storey infill apartments or bustling evening cafes beside one's fence genuinely unsettling. Without parallel investments in school classroom capacity, sewer mains, and frequent local bus feeders, dense incremental growth can indeed overwhelm cramped residential street parking and aged utility pipes.

Yet preserving rigid single-family exclusion around job-rich metropolitan stations perpetuates severe generational and economic inequality. Locking seventy percent of buildable city land solely for expensive detached houses forces young teachers, hospital technicians, and retirees downsizing locally into punishing two-hour exurban highway commutes—ironically multiplying regional traffic congestion and carbon emissions. When neighborhoods welcome well-proportioned three-storey duplexes, corner bakeries, and quiet co-working studios paired with modest height limits and metered resident street permits—as progressive zoning reforms in Minneapolis, Auckland, and Tokyo illustrate—elderly neighbors age safely near walkable groceries while essential workers live close to schools and clinics.

In conclusion, rigid single-family exclusionary zoning freezes growing suburbs inside severe housing inequality and unnecessary car dependency; gradual mixed-use density paired with proportionate transit, parking, and school infrastructure investment creates noticeably livelier, fairer, and more walkable everyday neighborhoods.`
  }),

  cd_gt_writing_p20: makeGtTask2({
    id: 'cd_gt_writing_p20',
    title: 'GT Task 2: Strict Residency Rights for Long-Term Immigrant Essential Workers vs Flexible Temporary Visas',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Many prosperous countries rely heavily on overseas nurses, care aides, builders, and farm workers via strict "temporary work visas" tied to a single employer without allowing permanent settlement or family accompaniment. Supporters say temporary visas match shifting labor needs cleanly, whereas critics warn employer-tied permits invite exploitation and social fragmentation.

Compare both migration models and discuss how governments should balance workforce needs with fair settlement pathways for essential workers.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Facing aging populations and acute shortages across nursing homes, construction trades, and commercial agriculture, wealthy economies rely substantially upon international labor. Comparing employer-tied temporary guest-worker permits with clear, merit-based pathways toward permanent settlement demonstrates that treating long-term essential workers purely as disposable temporary labor harms worker dignity and public service continuity alike, making portable visas with earned permanent residency far more equitable and sustainable.

Advocates of strictly temporary visa schemes emphasize administrative agility and public-service fiscal caution. Tying foreign recruitment closely to cyclical construction booms or seasonal harvests allows ministries to scale arrivals down smoothly during recessions without creating permanent welfare obligations. Some policymakers likewise worry that sudden large family reunification inflows could strain local suburban housing and school budgets faster than municipalities build capacity.

Yet structural dependence on permanently "temporary" workers tied to single sponsoring employers creates severe ethical and economic distortions. When an overseas care-home nurse or tradesperson knows walking away from unsafe overtime or withheld wages triggers instant visa revocation and deportation, unscrupulous employers enjoy unchecked leverage that depresses working conditions for domestic staff as well. Worse still, forcing long-serving hospital and construction workers to endure five or more years separated from spouses and young children erodes mental wellbeing and drives experienced personnel toward competing welcoming nations once contracts expire. Offering sector-portable work visas from day one alongside predictable five-year earned permanent settlement rewards genuine community contribution cleanly while allowing nations to plan regional infrastructure transparently.

In conclusion, temporary employer-locked permits fit brief seasonal harvests only; economies relying year-round on overseas nurses, builders, and caregivers owe those essential workers portable labor protections and a clear, earned bridge to permanent home life.`
  }),

  // === MOCK: EASY (m1, m3, m5) ===
  cd_gt_writing_m1: makeGtTask2({
    id: 'cd_gt_writing_m1',
    title: 'GT Mock 1 Task 2: Individual Action vs Government Laws in Environmental Conservation',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Some people believe that protecting the environment is primarily the responsibility of national governments and large corporations, while others argue that ordinary citizens make the biggest difference through everyday lifestyle choices.

Discuss both views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Environmental pollution and climate warming threaten clean water, wildlife, and stable weather across every continent. While daily consumer habits—such as recycling bottles and choosing buses over cars—cultivate indispensable civic care, I firmly believe that national governments and major industries carry the primary responsibility for large-scale ecological protection.

On the one hand, ordinary citizens possess meaningful power through routine household choices. Turning off unused lights, repairing torn clothing rather than chasing fast fashion, composting vegetable scraps, and walking short local errands shrink individual waste considerably when practiced by millions. Furthermore, vocal consumer boycotts and community neighborhood cleanups send unmistakable public signals prompting local shops and councils to take environmental concerns seriously.

On the other hand, individual restraint alone cannot solve industrial emissions or polluted energy grids. An ordinary office worker cannot switch their entire region's coal power station to offshore wind turbines, force shipping companies to stop burning dirty marine diesel, or compel food conglomerates to replace layered non-recyclable plastic wrappers with biodegradable packaging. Only elected governments hold the legal authority to ban toxic factory dumping, finance dependable electric rail networks, and impose pollution taxes that make clean manufacturing profitable for large corporations.

In reality, both sides reinforce one another cleanly: strong government regulations unlock clean infrastructure and safer retail packaging, while informed citizens accelerate reform by supporting sustainable policies and practicing mindful daily habits.

In conclusion, personal eco-friendly habits remain admirable and indispensable for shaping public awareness, yet binding government laws, clean energy subsidies, and strict corporate accountability remain decisive for achieving lasting environmental preservation across national economies.`
  }),

  cd_gt_writing_m3: makeGtTask2({
    id: 'cd_gt_writing_m3',
    title: 'GT Mock 3 Task 2: Staying at One Company for Life vs Changing Jobs Frequently',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Decades ago, employees often spent their entire careers working for a single company. Today, workers frequently switch jobs every two or three years to grow their income and learn new skills.

Is changing employers regularly more beneficial for workers than staying loyal to one company long term?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Loyalty to one lifelong employer has steadily given way to modern "job hopping," with many young professionals changing workplaces every two to four years. Although switching roles regularly generally brings faster salary progression and broader practical experience, building deeper multi-year tenure within strong organizations still offers irreplaceable leadership trust and retirement security when companies reward loyalty fairly.

Regularly exploring new workplaces delivers undeniable career momentum, especially during early working years. Internal annual raises rarely exceed three percent, whereas accepting an external role often yields substantial salary jumps, fresh managerial responsibilities, and exposure to diverse software tools or international clients. Moving across different teams also stops employees from feeling trapped in stale routines, broadening personal professional networks across entire industries.

Conversely, changing companies too frequently carries quiet long-term drawbacks for mid-career professionals. Hiring managers sometimes hesitate to shortlist applicants whose resumes show six successive eighteen-month stints, fearing they leave before seeing demanding multi-year infrastructure projects succeed or fail to build durable colleague trust across departments. Moreover, switching workplaces repeatedly disrupts employer-matched pension vesting schedules, paid parental-leave eligibility, and the deep institutional respect earned by dependable employees who stay long enough to mentor junior recruits, shape company culture, and step reliably into senior departmental leadership roles.

In conclusion, shifting thoughtfully across two or three supportive employers during early career years builds sharp adaptability and fair market compensation, yet settling into a principled, growth-oriented company once core technical skills mature delivers deeper domain mastery, workplace influence, long-term pension security, and lasting career stability.`
  }),

  cd_gt_writing_m5: makeGtTask2({
    id: 'cd_gt_writing_m5',
    title: 'GT Mock 5 Task 2: Convenience Ready-Meals vs Cooking Fresh Food at Home',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Nowadays, busy families buy packaged microwave meals and fast-food deliveries far more often than cooking fresh ingredients from scratch at home.

What are the causes of this shift away from home cooking, and what consequences does it have for family health and budgets?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Supermarket freezer aisles brimming with ready-made dinners and instant smartphone food-delivery apps have dramatically reduced time spent chopping fresh vegetables in domestic kitchens. Long commuting hours and aggressive retail marketing drive this dietary habit; left unchecked, relying heavily on processed convenience meals harms both household nutrition and monthly budgets.

Several clear modern pressures push busy workers away from cooking from scratch. With dual-income households juggling late office hours, evening traffic commutes, and children's homework schedules, spending forty-five minutes peeling potatoes and washing pans on a Tuesday night feels exhausting. Simultaneously, food corporations invest heavily in appetizing advertisements and instant one-tap delivery discounts that make hot takeout burgers or chilled pasta trays arrive faster and seemingly cheaper than buying unfamiliar fresh herbs that might wilt unused in the fridge.

Nevertheless, outsourcing everyday kitchen cooking carries serious long-term costs. Commercial ready-meals routinely pack excessive hidden salt, refined sugars, palm oils, and chemical preservatives to stretch shelf life and enhance flavor—fueling rising rates of high blood pressure, obesity, and fatigue across adults and schoolchildren alike. Financially, paying continual restaurant markups and delivery fees drains hundreds of pounds each month compared with simple batch-cooked stews, beans, and seasonal vegetables. Moreover, families miss the warm shared ritual of teaching children practical nutrition and preparing dinner together.

Encouraging practical twenty-minute one-pan recipes alongside teaching basic cooking skills in schools helps households reclaim healthier, economical home meals effortlessly.

In conclusion, demanding work schedules explain why families lean toward convenience foods, yet restoring modest home cooking habits protects long-term family health and finances considerably.`
  }),

  // === MOCK: MODERATE (m7, m9, m12, m14) ===
  cd_gt_writing_m7: makeGtTask2({
    id: 'cd_gt_writing_m7',
    title: 'GT Mock 7 Task 2: Subsidized Childcare vs Stay-at-Home Parenting Stipends',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

To support working families with young children, some governments invest heavily in subsidized public daycare nurseries, while others pay direct monthly stipends to parents who stay home to care for toddlers themselves.

Which policy better supports family wellbeing and economic fairness, or should governments fund both options?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Steep nursery fees frequently force one parent—disproportionately mothers—to pause full-time careers until children reach primary school age, sparking debate over whether public budgets should expand affordable daycare places or pay direct home-care allowances. While direct stipends honor parental preference respectfully, funding universal high-quality affordable childcare paired with balanced parental leave offers superior long-term gender equity and early educational inclusion, with modest stipends serving best as a complementary bridge during infancy.

Supporters of direct home-care allowances stress parental freedom and intimate early bonding. Toddlers develop at diverse emotional paces, and many families feel happier raising infants quietly at home with parents or grandparents rather than navigating rigid nursery drop-offs at 07:30. Direct cash support avoids dictating family routines from government ministries and holds real appeal in rural villages where certified childcare centers sit miles away.

Yet relying predominantly on home-care stipends carries serious long-term traps. Modest monthly allowances rarely match lost professional wages, quietly nudging lower-paid partners—almost always women—out of workplaces for years, eroding pension savings and career progression permanently. By contrast, accessible, low-fee public nurseries empower both parents to sustain employment cleanly, stabilize hospital and school staffing across the wider economy, and provide disadvantaged toddlers enriching early socialization, warm meals, and speech support alongside peers.

Combining twelve months of generous shared paid parental leave immediately after birth with universal affordable toddler nurseries—supplemented by flexible home-care credits where rural centers remain unavailable—gives every household dignified real choice.

In conclusion, high-quality subsidized childcare delivers broader economic fairness and childhood socialization than home-care stipends alone, though blending paid infancy leave with flexible rural support meets diverse family needs best.`
  }),

  cd_gt_writing_m9: makeGtTask2({
    id: 'cd_gt_writing_m9',
    title: 'GT Mock 9 Task 2: Urban Rent Controls vs Expanding Public Social Housing Supply',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

In expensive metropolitan cities where rents climb far faster than wages, tenant advocates call for strict legal caps on annual rent increases, whereas many economists warn rent controls shrink rental maintenance and reduce new housing construction.

Evaluate both arguments and discuss what mix of policies best protects ordinary urban renters sustainably.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Exploding urban apartment rents have pushed essential workers—nurses, bus drivers, and teachers—out of major cities, reviving intense debate between strict statutory rent caps and market-driven housing supply expansion. Examining real-world urban evidence shows that temporary anti-gouging rent stabilization guards existing tenants against sudden eviction shocks, yet lasting affordability depends decisively on pairing balanced protections with vigorous non-profit and public social housing construction.

Advocates of strict rent freezes highlight urgent human stability. When speculative landlords hike leases thirty percent overnight simply because a neighborhood gains a new subway stop, elderly pensioners and working families face sudden traumatic displacement, disrupting children's schooling and tearing fragile support networks apart. Capping annual increases moderately near inflation gives families predictable multi-year security.

However, harsh blanket rent ceilings enacted in total isolation carry well-documented unintended costs. Capped well below rising plumbing, roofing, and property-tax inflation, private landlords frequently defer boiler upgrades, convert apartments into owner-occupied sales, or decline building new rentals—deepening long-term apartment scarcity for young newcomers searching unsuccessfully for an empty lease. Conversely, purely laissez-faire deregulation fails lower-income households because private developers rarely build affordable family-sized rentals without public subsidies when luxury units command higher margins.

Proven European cities like Vienna solve this tension constructively: pairing gentle anti-gouging notice protections for private leases with massive long-term public and cooperative social housing construction that keeps supply abundant and sets a fair neighborhood price benchmark naturally.

In conclusion, moderate lease stabilization prevents abusive sudden rent spikes, yet only sustained investment in public and cooperative housing supply makes cities durably affordable for ordinary residents.`
  }),

  cd_gt_writing_m12: makeGtTask2({
    id: 'cd_gt_writing_m12',
    title: 'GT Mock 12 Task 2: Public Recognition of Everyday Civic Volunteers vs Celebrity Culture',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Modern media channels shower vast attention and wealth upon entertainment celebrities and online influencers, whereas quiet community volunteers—such as youth mentors, blood donors, and food-bank organizers—rarely receive public recognition.

Why does society celebrate celebrity culture more visibly than everyday civic service, and what benefits arise from honoring grassroots volunteers more prominently?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Scrolling modern news feeds and award broadcasts creates an unbalanced portrait of human achievement, elevating viral influencers and pop stars far above quiet neighborhood volunteers who run weekend youth clubs, cook community shelter meals, or tutor newcomers. Commercial entertainment economics explain this visibility gap, yet spotlighting everyday civic service yields powerful dividends for neighborhood trust and youth role models.

Media platforms amplify celebrity spectacle primarily because dramatic novelty sells instant advertising. Glitzy red-carpet gowns, luxury brand sponsorships, and explosive social-media controversies capture millions of clicks within minutes—sustaining multi-billion-dollar algorithms built on emotional stimulation. By comparison, dependable civic work—organizing weekly library literacy circles or clearing park trails every rainy Saturday—unfolds patiently out of frame, generating quiet social stability rather than sensational headlines.

Deliberately raising public recognition for local community heroes counteracts widespread cynicism and fosters shared civic pride meaningfully. When city newspapers, regional business chambers, and municipal broadcasters highlight practical human stories of young apprentices mentored into permanent trades or isolated elderly neighbors cared for during harsh winter freezes, citizens witness inspiring, achievable paths toward genuine social respect requiring neither vast wealth nor viral fame. Honoring grassroots volunteers through regional civic awards, public transit gratitude campaigns, and modest non-profit equipment grants simultaneously legitimizes everyday care work and encourages hesitant bystanders to contribute two Saturday hours monthly.

In conclusion, commercial media naturally prioritizes sensational entertainment over patient community service; intentionally celebrating ordinary civic volunteers through regional journalism, local honors, and non-profit backing strengthens neighborhood cohesion and nurtures healthier aspirations for younger generations.`
  }),

  cd_gt_writing_m14: makeGtTask2({
    id: 'cd_gt_writing_m14',
    title: 'GT Mock 14 Task 2: Mandatory Step-Free Accessibility Upgrades Across Heritage Public Buildings',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Many historic railway stations, town halls, and libraries have narrow stone stairs and protected architecture that exclude wheelchair users and frail elderly citizens. Preservation groups worry modern elevators spoil historic heritage, while disability advocates insist equal public access must always come first.

Should historic public buildings and transit stations be legally required to add modern step-free access despite architectural heritage concerns?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Balancing architectural preservation against universal physical accessibility poses recurring civic friction across historic towns filled with Victorian rail bridges, cobblestone town halls, and stone-stepped libraries. While genuine craftsmanship deserves respectful architectural care, equal citizen access to essential public buildings and transport stations must take clear legal priority—especially since imaginative modern engineering almost always integrates step-free lifts sensitively.

Preservationists raise thoughtful aesthetic arguments when resisting crude structural alterations. Cutting wide brutalist concrete shafts carelessly through fragile medieval stonework or ornate stained-glass facades can irreversibly scar irreplaceable civic monuments cherished across centuries. For tiny private heritage cottages lacking load-bearing walls, structural limits also create genuine practical challenges.

Yet excluding disabled citizens, parents pushing young strollers, and frail aging seniors from taxpayer-funded railway platforms, municipal voting halls, and neighborhood public libraries purely in the name of visual nostalgia is fundamentally unjust. When a busy regional commuter station denies step-free platform access, regular taxpayers using wheelchairs are literally barred from daily employment, university classes, and essential hospital travel funded equally by their own public fares and taxes. Fortunately, historic conservation and modern universal access rarely conflict irreparably when skilled heritage architects collaborate early: sleek glass-and-bronze external lifts, discreet side-courtyard stone ramps, and reversible timber stair-glides seamlessly respect historic brickwork across London, Rome, and Kyoto alike, demonstrating practical civic inclusion everywhere.

In conclusion, public heritage buildings belong equally to every living citizen rather than functioning merely as static museum facades; binding statutory step-free accessibility standards paired with sympathetic architectural conservation honor both historical craftsmanship and fundamental human dignity.`
  }),

  // === MOCK: VERY DIFFICULT (m17, m19) ===
  cd_gt_writing_m17: makeGtTask2({
    id: 'cd_gt_writing_m17',
    title: 'GT Mock 17 Task 2: Mandatory Cooling-Off Protections & Plain-Language Consumer Contracts',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

When buying cars, home solar systems, or mobile plans, consumers routinely click "I agree" on thirty-page legal contracts packed with obscure arbitration clauses and hidden auto-renewal fees. Legal reformers urge banning fine-print traps in favor of short mandatory plain-language summaries and universal 14-day cooling-off rights.

To what extent do consumer markets require strict standardized contract simplification rather than expecting individuals to read dense legal terms?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Modern consumer commerce routinely disguises sharp financial risks inside sprawling twenty-page legal agreements written in dense legalese that virtually no ordinary shopper can realistically parse during routine retail checkouts. Expecting busy individuals to interpret complex unilateral arbitration waivers or buried penalty triggers is wholly unrealistic; binding regulatory standards mandating short plain-language key-fact summaries and universal statutory cooling-off rights are indispensable to restore fair market trust.

Corporate counsel argue that lengthy contract schedules protect honest businesses against frivolous litigation and ensure uniform global compliance across technical warranties. From this classical legal perspective, buyers remain free to walk away or hire solicitors if terms appear unfamiliar, while mandatory cooling-off windows could let impulsive buyers abuse custom-ordered goods and return used electronics carelessly.

In daily practice, however, exploiting human cognitive limits through deliberate textual obscurity distorts healthy market competition. When every telecom carrier, auto finance dealer, and home-renovation contractor embeds virtually identical boilerplate waivers—barring independent court disputes, locking silent multi-year auto-renewals, or waiving implied fitness guarantees—shoppers enjoy no genuine bargaining power even when reading carefully. Requiring standardized one-page top-sheet nutrition-style summary boxes highlighting total cost, exit penalties, warranty exclusions, and mandatory fourteen-day cancellation rights—with modest fair restocking deductions strictly for damaged or bespoke items—empowers consumers to compare true offers cleanly in seconds while rewarding honest firms with straightforward pricing.

In conclusion, obscured fine-print legalese serves mainly to insulate deceptive contract clauses from ordinary public scrutiny; enforceable plain-language top-sheet disclosures and mandatory statutory cooling-off periods safeguard ordinary household budgets while strengthening honest, transparent market competition.`
  }),

  cd_gt_writing_m19: makeGtTask2({
    id: 'cd_gt_writing_m19',
    title: 'GT Mock 19 Task 2: Algorithmic Employee Productivity Surveillance vs Workplace Trust and Privacy',
    prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

To manage remote and office staff alike, a growing share of employers deploy automated monitoring software tracking keystrokes, idle mouse intervals, webcam snapshots, and exact bathroom-break minutes. Management supporters call this objective performance measurement, while workplace psychologists warn pervasive digital surveillance destroys trust and fuels anxiety.

Evaluate the ethical and operational impacts of algorithmic workplace surveillance and discuss clear limits employers should respect.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.
Write at least 250 words.`,
    modelAnswer: `Expanding remote and warehouse logistics operations have fueled rapid adoption of automated workplace monitoring tools—capturing continuous keystroke cadences, intermittent laptop webcam photos, and wrist-scanner idle timers. While employers cite legitimate billing transparency and data-security oversight, invasive minute-by-minute algorithmic surveillance erodes psychological safety, distorts genuine productivity metrics, and corrodes mutual workplace loyalty unless bounded by strict necessity and transparent output-based management.

Supporters of digital activity tracking point to real operational risks across distributed teams and regulated sectors. Law firms billing clients hourly, financial call centers handling sensitive credit numbers, and automated fulfilment warehouses synchronizing rapid conveyor shipments require reliable workflow logging to prevent fraud, verify client invoices honestly, and spot sudden queue bottlenecks before shipments miss freight cutoffs.

Yet equating relentless keystroke velocity and mouse-jiggling software with genuine professional value reveals profound managerial myopia. Creative problem-solving, patient client empathy, reading dense technical specifications, and thoughtful peer mentoring leave zero mouse-click footprints—yet invasive idle alarms punish thinkers for stepping back from screens, pressuring staff toward frantic busywork rather than careful quality. Worse still, timing human bathroom breaks and deploying covert living-room webcams strips workers of adult dignity, driving spiked stress biomarkers, quiet disengagement, and steep turnover among seasoned high performers who easily secure trust-based roles elsewhere. Clear labor rules should ban covert webcam capture and off-task keystroke telemetry outright, restricting workplace logging strictly to transparent security audits and measurable deliverable milestones negotiated openly with staff.

In conclusion, evaluating employees by meaningful finished outputs rather than digital micromanagement builds higher trust, healthier wellbeing, and far stronger long-term organizational performance.`
  }),
};
