/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WritingTask } from '../../../types';

type GtTask1Seed = {
  id: string;
  title: string;
  letterTone: 'formal' | 'semi_formal' | 'informal';
  prompt: string;
  modelAnswer: string;
};

function makeGtTask1(seed: GtTask1Seed): WritingTask {
  return {
    id: `${seed.id}_t1`,
    taskNumber: 1,
    title: seed.title,
    courseType: 'ielts_general',
    letterTone: seed.letterTone,
    prompt: seed.prompt,
    minWords: 150,
    suggestedMinutes: 20,
    modelAnswer: seed.modelAnswer,
  };
}

export const GT_COMPANION_TASK1_MAP: Record<string, WritingTask> = {
  // === PRACTICE: EASY (p2, p4) ===
  cd_gt_writing_p2: makeGtTask1({
    id: 'cd_gt_writing_p2',
    title: 'GT Task 1: Semi-Formal Letter Thanking a Neighbor Who Watered Your Plants While Away',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

You recently returned from a two-week family trip and your neighbor kindly cared for your apartment plants and collected your mail.

Write a letter to your neighbor. In your letter:
• Thank them warmly for looking after your home while you were away
• Mention how happy you were to return to healthy plants and safe parcels
• Invite them over for tea or a homemade meal to express your appreciation

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Mrs. Wilson,`,
    modelAnswer: `Dear Mrs. Wilson,

I am writing to thank you so much for taking wonderful care of my balcony plants and collecting my post while my family and I were away in Cornwall for the past fortnight.

When we unlocked the front door late last night, everything looked spotless and welcoming. My tomato seedlings and indoor ferns were thriving—in fact, the balcony hibiscus looks even greener than before we left! Keeping those three online delivery parcels safely inside your hallway also saved us a long trip to the sorting depot this morning.

We brought back a tin of traditional Cornish shortbread biscuits and some local apple chutney from a village farm shop, which I would love to drop round later this afternoon. Even better, if you and Mr. Wilson are free this Saturday evening around 6:30 PM, my wife and I would be delighted to host you both for homemade pasta and dessert to say a proper thank you.

Warm regards,
Arjun Mehta`
  }),

  cd_gt_writing_p4: makeGtTask1({
    id: 'cd_gt_writing_p4',
    title: 'GT Task 1: Informal Letter Borrowing Camping Gear and Planning a Weekend Hike with a Friend',
    letterTone: 'informal',
    prompt: `You should spend about 20 minutes on this task.

You are planning a short weekend camping trip with colleagues next month and want to borrow a friend's two-person tent and portable stove.

Write a letter to your friend. In your letter:
• Explain where and when you are going camping
• Say specifically which camping items you would like to borrow and promise to care for them
• Offer a small favor or treat in return when you bring the equipment back

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Sam,`,
    modelAnswer: `Dear Sam,

I hope your new photography project is going well! I am writing to ask a small favor ahead of next month. A few coworkers and I are heading up to Pine Ridge Lakeside for a quiet two-night hiking and camping weekend from Friday, 14th November to Sunday afternoon.

Since I only camp once or twice a year, I was hoping I might borrow your lightweight green two-person tent and that compact gas camp stove you showed me last summer. I promise to brush off every bit of pine needles, air the canvas dry on Monday morning, and pack fresh fuel canisters with it before handing everything back.

If that works for you, I can swing by your place Thursday evening after work to pick them up—and when I drop them off next Tuesday, dinner at that Thai noodle spot near your flat is definitely on me! Let me know if they are free that weekend.

All the best,
Chloe`
  }),

  // === PRACTICE: MODERATE (p7, p9, p11, p13, p15) ===
  cd_gt_writing_p7: makeGtTask1({
    id: 'cd_gt_writing_p7',
    title: 'GT Task 1: Formal Complaint Regarding Late-Night Noise from Roadworks Outside Your Home',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

A private utility contractor has been operating pneumatic drills outside your residential street past midnight without advance household notice.

Write a formal letter to the Municipal Streetworks Commissioner. In your letter:
• Identify your street and describe the unannounced overnight construction disturbances
• Explain how the noise and blocked driveways affect residents in your block
• Request specific scheduling limits and advance resident notifications going forward

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Commissioner,`,
    modelAnswer: `Dear Commissioner,

I am writing as a resident of 42 Maplewood Crescent to lodge a formal complaint regarding unannounced overnight utility excavation performed outside our residential row between Monday and Wednesday this week.

Without prior leafleting or street signage, contractors under Permit #UT-441 commenced jackhammering tarmac and running floodlit diesel generators directly outside our bedroom windows from 23:15 until 03:40 for three consecutive nights. Simultaneously, temporary metal barriers blocked shared driveway aprons without warning, forcing shift-working nurses and families to scramble for parking several blocks away before dawn.

Aside from obvious sleep deprivation among schoolchildren and elderly neighbors, conducting non-emergency trenching after midnight directly contravenes Municipal Residential Acoustic Guidelines barring heavy percussive equipment past 21:00 unless verified emergency mains bursts occur.

I respectfully request that your office inspect the site permit immediately, restrict noisy pneumatic breaking strictly to 08:00–18:00 weekdays, and require written forty-eight-hour doorstep notices whenever temporary driveway access plates are needed.

Please confirm what corrective instructions have been issued to the contractor.

Yours faithfully,
Claire Gallagher`
  }),

  cd_gt_writing_p9: makeGtTask1({
    id: 'cd_gt_writing_p9',
    title: 'GT Task 1: Semi-Formal Letter Reporting Broken Heating & Poor Study Conditions at Evening College',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

You attend an evening adult language course at a local community college, where the classroom heating has been broken for two weeks and projector bulbs remain dim.

Write a letter to the Adult Education Coordinator. In your letter:
• Identify your evening class and room number and explain the maintenance issues
• Describe how these conditions are affecting student concentration and coursework
• Suggest practical temporary remedies while repairs are completed

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Mr. Banerjee,`,
    modelAnswer: `Dear Mr. Banerjee,

I am writing on behalf of students enrolled in Tuesday and Thursday Evening Business Spanish (Room B-204, 18:30–20:30) to draw your attention to two persistent classroom facility problems over the past fortnight.

First, the wall radiator thermostat in Room B-204 appears locked on cool mode, leaving the room uncomfortably chilly after 18:00 so most learners have to keep heavy winter coats on while taking written notes. Second, the ceiling ceiling-mounted projector bulb has dimmed so severely that grammar tables and listening transcripts displayed on the front whiteboard are nearly unreadable from the back two rows.

Although our tutor Ana brings printed handouts whenever possible, students are losing concentration and several older classmates skipped Thursday's session due to the cold draft.

Could facilities maintenance inspect the B-204 heating valve and swap the projector lamp before next Tuesday's class? If parts take longer to arrive, relocating our twelve-person group temporarily into vacant Seminar Room A-108 on the heated ground floor would resolve both issues immediately.

Thank you for your prompt assistance.

Yours sincerely,
Laura Jennings`
  }),

  cd_gt_writing_p11: makeGtTask1({
    id: 'cd_gt_writing_p11',
    title: 'GT Task 1: Formal Letter Requesting a Reference Letter from a Former Department Head',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

You have applied for a senior logistics position at an international hospital network and need an employment reference from a former department head you worked under three years ago.

Write a letter to your former manager. In your letter:
• Remind them briefly of when you worked together and key projects you handled
• Explain details about the new role you are applying for and why you are a strong fit
• Provide the submission deadline and offer to send your updated CV for convenience

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Dr. Lawson,`,
    modelAnswer: `Dear Dr. Lawson,

I hope this letter finds you in good health and spirits. I am writing to kindly ask whether you would be willing to provide a professional employment reference following my final-stage interview for the Senior Supply Operations Coordinator role at St. Jude Regional Health Network.

Between 2021 and 2023, I served directly under your supervision in the Central Medical Procurement Unit, where I coordinated cold-chain pharmaceutical deliveries across six district clinics and helped implement our automated inventory barcode transition—work on which you generously awarded my annual commendation.

The new hospital position expands closely upon that foundation, overseeing surgical supply resilience and supplier compliance across twelve regional wards. Given our successful track record streamlining clinic stockouts together, your endorsement of my operational reliability and team coordination would carry tremendous weight with the selection panel.

If you are able to assist, their HR portal link closes on Friday, 24th November, requiring only a brief ten-minute online questionnaire. I would gladly email my updated curriculum vitae and a summary bullet list of our shared projects right away for easy reference.

Thank you sincerely for considering this request.

Yours sincerely,
Benjamin Mensah`
  }),

  cd_gt_writing_p13: makeGtTask1({
    id: 'cd_gt_writing_p13',
    title: 'GT Task 1: Semi-Formal Letter Suggesting Improvements to Local Public Library Services',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

Your neighborhood public library recently ran a community feedback drive asking regulars for ideas to modernize quiet study zones and weekend events.

Write a letter to the Head Librarian. In your letter:
• Express appreciation for what you currently value most at the library
• Suggest two practical service or workspace improvements for adult learners and commuters
• Offer to volunteer occasionally if community sessions are launched

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Ms. Carter,`,
    modelAnswer: `Dear Ms. Carter,

Thank you for inviting library members to share practical suggestions during Oakfield Central Library's autumn feedback week. As a weekly patron for the past five years, I greatly value our friendly staff, spotless children's reading corner, and generous e-book lending catalogue.

Two modest adjustments would make the second floor even more useful for remote workers and adult exam candidates. First, installing power-strip sockets along the central oak reading tables and designating the north alcove strictly as a whisper-quiet study zone would relieve frequent laptop-charging congestion near the window bays. Second, extending closing time from 17:30 to 20:00 on just one weekday evening—perhaps Wednesdays—would allow full-time commuters to borrow books and access reference databases after work.

Additionally, if the library launches weekend community workshops next spring, I work as a certified Excel data analyst and would gladly volunteer two hours one Saturday morning each month to teach free beginner spreadsheet sessions for local jobseekers.

Warm thanks again to your entire team for keeping our branch thriving.

Yours sincerely,
farah Rahman`
  }),

  cd_gt_writing_p15: makeGtTask1({
    id: 'cd_gt_writing_p15',
    title: 'GT Task 1: Informal Letter Explaining Why You Must Miss a Close Friend’s Housewarming Party',
    letterTone: 'informal',
    prompt: `You should spend about 20 minutes on this task.

A close friend invited you to their housewarming dinner next Saturday, but an unexpected family commitment means you can no longer attend.

Write a letter to your friend. In your letter:
• Apologize warmly and explain the unexpected reason you cannot attend
• Ask all about their new neighborhood and how unpacking is going
• Suggest another date soon to visit their new place and bring a housewarming gift

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Maya,`,
    modelAnswer: `Dear Maya,

I am so sorry to drop this disappointing note, but I won't be able to make it to your housewarming dinner next Saturday evening after all! My younger brother just called from Bristol because his car broke down before his university move-in weekend, and my parents asked if I could drive down Saturday morning to help haul his boxes and sort his flat keys.

I was genuinely looking forward to seeing your new place after hearing how bright that garden kitchen is. How are you finding the Riverside neighborhood so far, and have you finally conquered the mountain of cardboard boxes in the hallway? Make sure everyone snaps plenty of photos around the dinner table!

Rather than missing out completely, could I swing by on Sunday afternoon the following week (November 19th) with fresh pastries from your favorite bakery and the olive-tree potted plant I picked out for your patio? Let me know if 3:00 PM works for a quiet catch-up tour!

Lots of love,
Hannah`
  }),

  // === PRACTICE: VERY DIFFICULT (p17, p19) ===
  cd_gt_writing_p17: makeGtTask1({
    id: 'cd_gt_writing_p17',
    title: 'GT Task 1: Formal Complaint to Telecommunications Regulator Over Mis-Sold Broadband Contract & Exit Penalties',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

A broadband provider locked you into a 24-month fiber contract after promising guaranteed 500 Mbps upload speeds during phone sales, yet actual speeds never exceed 35 Mbps and the company demanded a £290 cancellation fee.

Write a formal complaint to the Telecommunications Ombudsman. In your letter:
• Summarize your contract details, sales assurances, and verified speed-test logs
• Explain why the provider's refusal to waive early termination fees breaches consumer rules
• Specify the exact financial redress and contract release you expect the regulator to enforce

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Telecommunications Ombudsman,`,
    modelAnswer: `Dear Telecommunications Ombudsman,

I am writing to escalate an unresolved mis-selling and breach-of-contract dispute against Horizon Fiber Ltd. (Account #HF-774021; Deadlock Letter dated 11th November enclosed).

On 4th September, Horizon's outbound sales advisor assured me verbally—recorded on Call Reference #SC-1192—that their "UltraSync 500" residential plan delivered a guaranteed minimum 400 Mbps symmetrical speed essential for my home clinical radiology uploads. However, since line activation on 18th September, fourteen daily wired Ethernet speed diagnostics verified peak download speeds averaging 41 Mbps and upload speeds capped below 32 Mbps due to un-upgraded copper cabinet wiring outside our street.

Despite conceding the copper infrastructure bottleneck in writing on 3rd October, Horizon refused penalty-free cancellation under Minimum Speed Guarantee Clause 8.3, instead issuing a £290 early-exit surcharge and threatening credit-bureau default notices. Imposing exit penalties for undeliverable contracted bandwidth violates statutory Misleading Sales and Service Fitness Obligations.

Accordingly, I respectfully request that your office direct Horizon Fiber to terminate Account #HF-774021 immediately without exit penalty, refund £114 in overcharged September–November monthly fees, and remove any adverse credit markers.

Yours faithfully,
Dr. Kenneth Osei`
  }),

  cd_gt_writing_p19: makeGtTask1({
    id: 'cd_gt_writing_p19',
    title: 'GT Task 1: Formal Representation Challenging an Erroneous Automated Traffic Fine via Dashcam & Toll Evidence',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

You received a £160 municipal bus-lane penalty notice by post for a time and location where you never drove, suggesting either a camera plate-misread or cloned license plates.

Write a formal representation to the City Traffic Enforcement Tribunal. In your letter:
• Quote the penalty notice reference and detail the factual impossibility proven by your records
• Present corroborating workplace parking, toll-tag, and vehicle photo evidence
• Request immediate cancellation of the penalty and flagging against cloned-plate fraud

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Adjudications Officer,`,
    modelAnswer: `Dear Adjudications Officer,

I am writing to submit a formal statutory representation contesting Penalty Charge Notice #PCN-9048212 dated 8th November, which alleges my vehicle (Registration: VX22 KLP) entered the Eastgate Bus Corridor at 14:18 on 2nd November.

Respectfully, this enforcement notice relies upon an obvious optical plate-recognition misread or unlawful number-plate cloning. At precisely 14:18 on 2nd November, my silver hatchback was parked securely inside my employer's barrier-controlled underground garage forty kilometers south in Guildford, where it remained continuously from 08:14 until 17:46. Furthermore, the low-resolution enforcement still attached to the notice depicts a dark grey utility van with roof racks—markedly different in body profile and trim from my factory five-door hatchback.

Enclosed to substantiate this factual impossibility are three timestamped records: automated ANPR barrier entry/exit logs from Riverside Tech Park Gate 2 (#LOG-8842), my Highway M25 electronic toll statement showing no northbound transit that afternoon, and dated vehicle registration photographs illustrating distinguishing bumper decals absent from the offending van.

I request immediate annulment of PCN #PCN-9048212, written confirmation of zero liability, and database cross-flagging of VX22 KLP for potential plate cloning.

Yours faithfully,
Simon Radcliffe`
  }),

  // === MOCK: EASY (m2, m4) ===
  cd_gt_writing_m2: makeGtTask1({
    id: 'cd_gt_writing_m2',
    title: 'GT Mock 2 Task 1: Informal Letter Giving Travel Advice to a Friend Visiting Your Hometown',
    letterTone: 'informal',
    prompt: `You should spend about 20 minutes on this task.

A friend from abroad is visiting your hometown for four days next month while you are away on a work trip, and asked for local tips.

Write a letter to your friend. In your letter:
• Apologize that you will miss seeing them in person and suggest where they should stay
• Recommend two local sights, food markets, or day trips worth visiting
• Explain how to use public buses or trains smoothly from the airport

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Elena,`,
    modelAnswer: `Dear Elena,

I was thrilled to hear you finally booked flights to visit Edinburgh next month! I'm really gutted that my company scheduled a regional audit conference in Amsterdam that exact week, so I won't be around to show you around myself.

For accommodation, look for a small guesthouse around Stockbridge or Morningside—both neighborhoods feel super cozy, safe to walk at night, and only ten minutes from the Old Town by bus. While you're there, don't miss climbing Arthur's Seat early on a clear morning for panoramic views over the castle, and definitely grab lunch at the Stockbridge Sunday street food market—their freshly baked pistachio pastries and smoked salmon bagels are unbeatable.

Getting into town from the airport couldn't be easier: just hop on the blue Airlink 100 express bus right outside Terminal Gate 2, or tap your contactless bank card straight onto the airport tram line all the way to Princes Street. Let me know if you want restaurant names!

Safe travels,
Sophie`
  }),

  cd_gt_writing_m4: makeGtTask1({
    id: 'cd_gt_writing_m4',
    title: 'GT Mock 4 Task 1: Semi-Formal Letter Applying to Join a Weekend Community Sports League',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

You recently moved to a new town and saw a flyer inviting adults to join a friendly weekend badminton and tennis club.

Write a letter to the Sports Club Secretary. In your letter:
• Introduce yourself and explain which sports and skill level interest you
• Ask about weekend court schedules, membership fees, and guest policies
• Mention when you could drop by for an introductory trial session

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Mr. Cooper,`,
    modelAnswer: `Dear Mr. Cooper,

I noticed your club poster on the community noticeboard at Greenbank Leisure Centre yesterday and am writing to inquire about joining the Ashgrove Weekend Racket Club.

I relocated to Ashgrove last month for a teaching role and would love to stay active while meeting neighbors locally. Over the past four years, I have played recreational badminton twice weekly at an intermediate doubles level and occasionally enjoy casual social tennis during warmer months.

Could you please let me know the Saturday and Sunday morning court timings for social mixed doubles, along with current annual or monthly membership dues? I would also appreciate knowing whether rackets can be borrowed for an initial tryout and if non-member visitors may join occasionally as paid guests.

If your club hosts an open social morning this Saturday between 09:00 and 12:00, I would be delighted to drop by for a short trial game and complete any registration forms in person.

Thank you for your help.

Yours sincerely,
Vikram Nair`
  }),

  // === MOCK: MODERATE (m6, m8, m10, m11, m13, m15) ===
  cd_gt_writing_m6: makeGtTask1({
    id: 'cd_gt_writing_m6',
    title: 'GT Mock 6 Task 1: Formal Inquiry to a Hotel Regarding Forgotten Personal Valuables After Checkout',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

After checking out of a hotel during a business conference three days ago, you realized you left a wrapped birthday gift and wrist watch inside the bedroom safe.

Write a letter to the Hotel Guest Relations Manager. In your letter:
• Provide your booking confirmation details, room number, and checkout date
• Describe the forgotten items and exactly where they were stored
• Explain how you can pay for insured courier delivery or arrange pickup

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Guest Relations Manager,`,
    modelAnswer: `Dear Guest Relations Manager,

I am writing to inquire about two personal belongings inadvertently left behind in Room 614 following my three-night stay at the Grand Meridian Hotel (Booking Confirmation #GM-55091; checked out Monday, 6th November at 09:45).

Upon unpacking at home yesterday evening, I realized I forgot to empty the bedside electronic wardrobe safe before heading to my morning flight. Left inside were a silver Tissot analog wristwatch with a navy leather strap and a small cream gift box wrapped in gold ribbon containing silver cufflinks purchased for my father's birthday.

I kindly ask if your housekeeping team could inspect Room 614's safe logs and confirm whether both items were placed into hotel lost property. Because my home city is four hours away by rail, I am more than happy to cover full insured next-day express courier postage by card over the telephone, or authorize my local colleague, James Holloway, to collect them from reception with written signed authorization and photo ID.

Please reach me at 07700 900612 at your earliest convenience.

Yours faithfully,
Thomas Lindqvist`
  }),

  cd_gt_writing_m8: makeGtTask1({
    id: 'cd_gt_writing_m8',
    title: 'GT Mock 8 Task 1: Semi-Formal Letter Proposing an Apprenticeship Mentoring Partnership with Local High School',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

You manage a mid-sized regional electrical engineering workshop and want to launch unpaid half-day career shadowing sessions for local high-school students considering skilled trades.

Write a letter to the High School Careers Advisor. In your letter:
• Introduce your company and describe the practical trade skills students would observe
• Propose how safety briefings, supervision, and monthly dates could work cleanly
• Suggest a brief meeting or phone call to finalize details before next term

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Ms. Reynolds,`,
    modelAnswer: `Dear Ms. Reynolds,

I am writing as Operations Lead at Kelvin Regional Electrical Engineering, located three blocks from Oakwood High School, to propose an employer shadowing partnership giving final-year students realistic insight into paid technical apprenticeships.

Many capable teenagers overlook lucrative clean-energy and precision electrical careers simply because classrooms rarely showcase modern workshop environments. Under our proposed "Trade Discovery Mornings," small supervised cohorts of six students could visit our facility on the first Wednesday morning of each month to observe solar inverter wiring, fault-testing diagnostics, and CAD circuit drafting alongside qualified apprentices.

Student safety comes first: every visitor will receive insulated safety glasses, a thirty-minute workshop induction briefing, and continuous line-of-sight supervision within clean low-voltage demonstration bays covered under our public liability insurance policy. We can also hold a twenty-minute Q&A detailing entry wages and vocational college study progression.

If this aligns with your upcoming Spring Careers Calendar, I would gladly meet you at Oakwood High next Thursday afternoon to finalize parent consent forms and scheduling.

Yours sincerely,
Gareth Evans`
  }),

  cd_gt_writing_m10: makeGtTask1({
    id: 'cd_gt_writing_m10',
    title: 'GT Mock 10 Task 1: Formal Complaint About Overflowing Recycling Bins and Missed Waste Collections on Your Street',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

Over the past three weeks, municipal crews have skipped scheduled kitchen food-waste and recycling collections on your street, causing foul odors and stray litter.

Write a formal letter to the Municipal Waste Services Director. In your letter:
• Identify your street and describe the repeated missed collection dates
• Explain the sanitation and pest problems affecting neighbors as a result
• Request an immediate catch-up pickup and reliable confirmation of future schedules

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Waste Services Director,`,
    modelAnswer: `Dear Waste Services Director,

I am writing on behalf of households along Birchwood Terrace (Zone 4) to report three consecutive missed Tuesday morning collections of both green kitchen food-waste caddies and blue co-mingled recycling bins since 24th October.

Each Tuesday, residents placed bins along the curb cleanly before 06:30 in compliance with council instructions, yet collection lorries bypassed our cul-de-sac without leaving missed-access tags. Although two neighbors logged online portal tickets (#WM-3310 and #WM-3394), no catch-up vehicle arrived within the promised forty-eight-hour window.

With unseasonably mild autumn weather, three weeks of uncollected kitchen scraps have created noxious odors around ground-floor doorways, while nocturnal foxes and crows have torn open overflowing bags, scattering plastic cartons and food debris across shared pavements.

We kindly request an emergency catch-up clearance lorry within forty-eight hours, crew route verification confirming Birchwood Terrace remains listed on Zone 4 maps despite recent side-street road repairs, and clear advance SMS alerts whenever staffing delays alter scheduled pickups.

Yours faithfully,
Beatrice Morales`
  }),

  cd_gt_writing_m11: makeGtTask1({
    id: 'cd_gt_writing_m11',
    title: 'GT Mock 11 Task 1: Semi-Formal Letter Asking Your Employer for Paid Community Volunteering Leave',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

Your company allows staff two paid volunteer days annually, and you wish to use one day next month to help refurbish a neighborhood youth center.

Write a letter to your Line Manager. In your letter:
• Describe the community volunteering project and the exact date requested
• Confirm how your regular project tasks and meetings will be covered
• Explain how participation aligns positively with the company's community values

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Mr. Stevens,`,
    modelAnswer: `Dear Mr. Stevens,

I am writing to request one day of paid volunteer leave under our Employee Community Outreach Allowance for Friday, 1st December, to assist with winter renovations at the Westside Youth & Homework Club.

As part of a ten-person volunteer crew coordinated through our neighborhood residents' trust, I will be helping repaint the main after-school study room, assemble donated library bookshelves, and test refurbished desktop monitors so local primary children have a warm, bright homework space before winter exams.

I have already checked our quarterly team calendar to verify no client deadlines fall on that Friday. I will finalize and circulate the weekly logistics summary on Thursday afternoon, and my teammate Clara has kindly agreed to monitor shared inbox requests while I am off-site, though I can answer urgent calls during lunch if needed.

Participating directly supports our branch's annual youth literacy pledge, and I would be happy to share a brief write-up and photos for the company intranet newsletter afterward.

Thank you for considering my request.

Yours sincerely,
karen O'Sullivan`
  }),

  cd_gt_writing_m13: makeGtTask1({
    id: 'cd_gt_writing_m13',
    title: 'GT Mock 13 Task 1: Semi-Formal Letter Offering Constructive Feedback on a New Office Relocation Plan',
    letterTone: 'semi_formal',
    prompt: `You should spend about 20 minutes on this task.

Your company recently announced plans to relocate its branch office from a central transit hub to an out-of-town business park next year, and invited employee feedback.

Write a letter to the Workplace Transition Committee. In your letter:
• Highlight practical commuting challenges the suburban site creates for non-driving staff
• Raise concerns about losing nearby lunch, childcare, and wellness facilities
• Suggest workable commuter shuttles and hybrid scheduling solutions before the lease closes

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Transition Committee,`,
    modelAnswer: `Dear Transition Committee,

Thank you for inviting open employee feedback regarding the proposed relocation of our regional office from Market Square to Northgate Business Park next autumn. While modern open floorplans and lower lease overheads are understandable priorities, several operational hurdles merit careful resolution before contracts are signed.

Roughly half of our customer-support and junior analytical staff do not own private cars and currently rely on direct subway and rail lines terminating at Market Square. Northgate Business Park sits four kilometers beyond the nearest suburban rail stop, served only by hourly single-bus routes ending at 18:15—which would double daily commute times for non-drivers and risk pushing talented colleagues toward central competitors. Additionally, unlike our current street surrounded by affordable cafes, pharmacies, and daycares, the isolated business park lacks walkable lunch options.

To keep transition friction minimal, I respectfully urge the committee to negotiate dedicated peak-hour electric shuttle minibuses linking Northgate Station to the office, install subsidized healthy cafeteria vending on site, and formalize a three-day hybrid attendance guarantee for affected non-driving staff.

Yours sincerely,
Raymond Chu`
  }),

  cd_gt_writing_m15: makeGtTask1({
    id: 'cd_gt_writing_m15',
    title: 'GT Mock 15 Task 1: Formal Letter Requesting Correction of an Inaccurate Personal Credit File Entry',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

While applying for a home rental, you discovered a consumer credit agency report mistakenly shows an unpaid £420 mobile phone debt under your name that actually belongs to someone else or was settled years ago.

Write a formal dispute letter to the Credit Reporting Bureau. In your letter:
• Provide your reference details and pinpoint the erroneous default record clearly
• Summarize supporting bank settlement or identity verification documents attached
• Demand prompt statutory correction and notification to affected landlords or lenders

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Dispute Resolution Team,`,
    modelAnswer: `Dear Dispute Resolution Team,

I am writing under Section 15 of the Credit Data Accuracy Regulations to lodge a formal dispute regarding an erroneous £420 telecom default entry appearing on my personal credit file (Report Reference #CR-884012, generated 7th November).

Specifically, Account Entry #VF-10938 lists an unpaid "Vodacom Direct Mobile Default" opened in June 2024 at an address in Leeds where I have never resided. I have maintained uninterrupted residential tenancy in Bristol since 2020 and have held my sole mobile service continuously with Orange Mobile since 2019 in flawless standing.

This inaccurate negative marker has already stalled a pending residential tenancy check unfairly. Attached alongside this formal notice are three verified supporting records: certified council-tax residency statements spanning 2020–present, six years of clean mobile billing statements, and written email confirmation from Vodacom Fraud Operations acknowledging mismatched identity particulars (#VF-CASE-412).

Accordingly, please suppress and delete Account Entry #VF-10938 permanently within fourteen working days, provide updated written clearance confirmation, and transmit corrected notices to all credit inquiries logged over the past thirty days.

Yours faithfully,
Anishka Rao`
  }),

  // === MOCK: VERY DIFFICULT (m16, m18, m20) ===
  cd_gt_writing_m16: makeGtTask1({
    id: 'cd_gt_writing_m16',
    title: 'GT Mock 16 Task 1: Formal Submission Advocating Mandatory Rider Accident Insurance for Delivery Couriers',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

A parliamentary labor inquiry is collecting public evidence from delivery workers and customers regarding injury coverage and transparent pay deductions on app-based courier platforms.

Write a formal submission to the Parliamentary Labor Committee Chair. In your letter:
• Explain your connection to gig courier work and summarize key occupational risks faced daily
• Detail why current "independent contractor" insurance exclusions leave injured riders unprotected
• Propose two binding statutory reforms balancing rider safety with flexible shift access

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Committee Chair,`,
    modelAnswer: `Dear Committee Chair,

I am writing as a part-time bicycle courier with four years' experience across two metropolitan meal-delivery platforms to submit firsthand testimony to your Inquiry into Platform Gig-Work Safety and Compensation.

Nightly app couriers routinely cycle through heavy rain, congested tram rails, and blind-spot loading zones under intense algorithmic timer pressure—where rejecting unfavorable orders during downpours silently lowers dispatch priority. Yet because platforms classify couriers strictly as independent micro-contractors, riders struck by careless motorists while wearing branded insulated backpacks typically discover zero statutory sick pay, uncompensated bike-repair downtime, and restrictive third-party accident policies triggered only during narrow minutes between restaurant pickup and customer drop-off.

Protecting vulnerable riders requires neither abolishing flexible log-on autonomy nor crushing small cafes. Parliament should legislate two clear baseline safeguards: first, mandatory platform-funded comprehensive occupational injury insurance covering every logged-in rider continuously from first app check-in until final log-off; second, standardized pro-rata portable sick-leave and pension accounts contributed per active order across competing apps.

I would welcome testifying briefly during your public hearings next month.

Yours faithfully,
Mateo Alvarez`
  }),

  cd_gt_writing_m18: makeGtTask1({
    id: 'cd_gt_writing_m18',
    title: 'GT Mock 18 Task 1: Formal Petition Opposing Planned Closure of Rural Evening Bus Route 42',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

The regional transport authority has proposed cancelling Rural Bus Route 42 after 17:00 due to low off-peak ticket revenue, leaving villagers without evening access to hospital visits or shift work.

Write a formal letter to the Regional Transport Board Chair. In your letter:
• Detail who depends on Route 42 and why simple passenger counts misrepresent social value
• Explain concrete hardship elderly residents, students, and shift workers will face if cut
• Propose cost-effective service alternatives such as on-demand minibuses rather than outright abolition

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Board Chair,`,
    modelAnswer: `Dear Board Chair,

I am writing as Secretary of the Thornton Village Parish Council to lodge a formal objection against Proposal #TR-2026-42, which threatens to terminate Rural Bus Route 42 services daily after 17:00 commencing next spring.

Judging Route 42 purely by mid-evening commercial farebox margins seriously underestimates its vital civic function. While a 19:30 coach naturally carries fewer passengers than morning urban shuttles, those twelve to fifteen evening riders comprise almost exclusively non-driving hospital care assistants returning from St. Mary's District Hospital, college apprentices attending evening trade workshops, and elderly spouses visiting hospitalized partners. Terminating evening buses isolates non-motorists in rural parishes completely, forcing costly £35 taxi fares or driving qualified nursing staff out of regional care homes altogether.

Rather than eliminating evening mobility wholesale, we urge the board to replace oversized forty-seat diesel coaches after 17:00 with a lower-cost sixteen-seat demand-responsive electric minibus booked via free telephone dispatch or smartcard tap—cutting fuel and driver overheads substantially while preserving lifeline regional access.

Please confirm when community representatives may address the Transport Board review session.

Yours faithfully,
Eleanor Whitaker`
  }),

  cd_gt_writing_m20: makeGtTask1({
    id: 'cd_gt_writing_m20',
    title: 'GT Mock 20 Task 1: Formal Inquiry Exercising Patient Rights to Restrict Secondary Sharing of Digital Medical Records',
    letterTone: 'formal',
    prompt: `You should spend about 20 minutes on this task.

You recently learned your regional health clinic automatically enrolled all patients into a new centralized digital health exchange sharing full consultation notes with external analytics contractors unless written opt-outs are filed.

Write a formal letter to the Clinic Data Protection Officer. In your letter:
• Specify your patient registration details and assert your statutory data consent preferences
• Distinguish clearly between welcome emergency clinical access and restricted secondary contractor sharing
• Request written confirmation of updated privacy flags and full audit-log transparency

Write at least 150 words.
You do NOT need to write any addresses.
Begin your letter as follows:
Dear Data Protection Officer,`,
    modelAnswer: `Dear Data Protection Officer,

I am writing under Section 18 of the Health Information Privacy Act regarding Patient Record #NHS-492018 at Oakridge Family Medical Practice, following last week's notice concerning automatic enrollment into the Regional Unified Medical Data Exchange.

To clarify my medical consent instructions unequivocally: I strongly welcome secure emergency hospital access to my core medication profile, vaccination log, and penicillin allergy alerts should acute trauma care ever require rapid triage. However, I formally decline consent for transferring full historic GP consultation transcripts, mental-health counseling notes, or identifiable diagnostic histories into centralized secondary analytics lakes accessible to third-party commercial software vendors.

In accordance with statutory patient compartmentalization rights, please apply an immediate "Emergency Summary Only / Secondary Analytics Opt-Out" restriction flag across my patient file within ten working days. Kindly also dispatch written confirmation verifying this updated privacy lock alongside instructions explaining how registered patients can inspect quarterly external access audit logs.

Thank you for safeguarding candid, confidential clinical trust.

Yours faithfully,
Dr. Miriam Al-Khatib`
  }),
};
