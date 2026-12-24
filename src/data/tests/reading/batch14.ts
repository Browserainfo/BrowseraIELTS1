/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildAcademicReadingTest } from './helpers';

export const READING_BATCH_14: TestItem[] = [
  // =========================================================================
  // TEST 37 (ULTRA-HARD / BAND 8-9): cd_reading_p37
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p37',
    testNumber: 37,
    testType: 'practice',
    title: 'CD-IELTS Practice 37: International Monetary Architecture & Sovereign Debt',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on collective action clauses, emerging-market original sin, and lender-of-last-resort moral hazard.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Collective Action Clauses and Holdout Litigation',
        subtitle: 'Why restructuring sovereign bonds lacks the clean bankruptcy gavel available to corporations',
        text: `Paragraph A: When an insolvent airline or steelmaker exhausts liquidity, domestic bankruptcy courts freeze creditor lawsuits instantly, compel dissenting lenders into restructuring votes, and preserve operating assets for orderly reorganization. Sovereign nations enjoy no equivalent statutory courtroom. Because foreign-law government bonds issued in New York or London rely on contractual enforcement rather than global insolvency treaties, defaulting states negotiate face to face with thousands of dispersed pension funds, sovereign wealth managers, and opportunistic distressed-debt funds holding wildly incompatible incentives.

Paragraph B: That legal vacuum breeds the notorious holdout problem. If ninety-two per cent of creditors reluctantly accept a thirty-per-cent haircut so a crisis-hit country can restore fiscal solvency, an aggressive hedge fund purchasing defaulted bonds at pennies on the dollar can refuse participation, sue the sovereign inside sympathetic municipal courts, and demand full par value plus accrued compound interest. Successful legal injunctions—such as court orders blocking interest transfers through intermediary clearinghouses—can effectively hold an entire recovering economy hostage until dissenting holdouts extract outsized settlements.

Paragraph C: Reformers initially championed a treaty-based Sovereign Debt Restructuring Mechanism modeled loosely on domestic bankruptcy statutes. Financial capitals balked sharply, fearing political interference and elevated borrowing costs across emerging markets. Instead, policy consensus pivoted pragmatically toward market-based contractual remedies: embedding Collective Action Clauses (CACs) directly inside fresh bond prospectuses. Traditional single-series CACs empower a supermajority—commonly seventy-five per cent of holders inside one specific maturity—to bind dissenting minorities legally to revised repayment terms.

Paragraph D: Experience soon revealed an astute loophole in first-generation clauses. Holdout funds simply purchased a twenty-six-per-cent blocking stake inside a single small bond issue, vetoing restructuring of that individual tranche even while broad agreement swept across the nation’s overall debt stack. Legal drafters responded with enhanced "two-limb" and "single-limb" aggregated CACs, permitting supermajorities aggregated across multiple distinct bond series simultaneously to override isolated holdouts—raising the financial capital needed to assemble blocking minorities drastically.

Paragraph E: Nevertheless, contractual innovation cannot retroactively rewrite legacy bonds issued decades earlier, nor neatly coordinate non-bonded bilateral loans owed to rival foreign governments and state policy banks. During recent debt distress episodes across Africa and South Asia, securing comparability of treatment between private Eurobond holders, Paris Club creditors, and non-traditional bilateral lenders stalled urgent relief negotiations for years—prolonging austerity and shrinking fiscal space for health and education.

Paragraph F: Economists consequently observe that sovereign restructuring remains inherently half legal craft and half geopolitical diplomacy. Even bulletproof single-limb clauses lower litigation friction only after official creditors agree transparently upon debt-sustainability assumptions and realistic growth forecasts—an alignment tested repeatedly whenever global interest rates tighten abruptly.`,
        questions: [
          {
            id: 'cd_reading_p37_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Insolvent sovereign nations routinely resolve foreign-law bond defaults inside a binding global bankruptcy court.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states sovereign nations enjoy no equivalent statutory courtroom and rely on contractual enforcement.'
          },
          {
            id: 'cd_reading_p37_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Distressed-debt holdouts can leverage intermediary clearinghouse injunctions to demand full repayment.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph B states injunctions blocking clearinghouse interest transfers can hold economies hostage for outsized payouts.'
          },
          {
            id: 'cd_reading_p37_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Major financial capitals enthusiastically ratified a treaty-based Sovereign Debt Restructuring Mechanism.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C states financial capitals balked sharply and pivoted toward contractual CACs instead.'
          },
          {
            id: 'cd_reading_p37_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Acquiring just over one-quarter of a single small bond series could block first-generation single-series CACs.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D says funds bought a twenty-six-per-cent blocking stake against seventy-five-per-cent supermajority rules.'
          },
          {
            id: 'cd_reading_p37_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Aggregated single-limb CACs automatically amend legacy bonds signed thirty years previously.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph E notes contractual innovation cannot retroactively rewrite legacy bonds issued decades earlier.'
          },
          {
            id: 'cd_reading_p37_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'Paris Club lenders have already merged completely with all private Eurobond investor committees.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'Paragraph E describes stalled coordination among private Eurobond holders, Paris Club, and non-traditional lenders—not a merger.'
          },
          {
            id: 'cd_reading_p37_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: A typical single-series CAC binds dissenters when a __________ of seventy-five per cent approves.',
            correctAnswer: 'supermajority',
            explanation: 'Paragraph C: "empower a supermajority—commonly seventy-five per cent".'
          },
          {
            id: 'cd_reading_p37_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Enhanced __________ CACs combine votes across multiple bond series simultaneously.',
            correctAnswer: 'single-limb',
            explanation: 'Paragraph D: "enhanced \"two-limb\" and \"single-limb\" aggregated CACs".'
          },
          {
            id: 'cd_reading_p37_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Delays balancing private bonds and bilateral loans hinge on achieving __________ of treatment.',
            correctAnswer: 'comparability',
            explanation: 'Paragraph E: "securing comparability of treatment between private Eurobond holders, Paris Club creditors".'
          },
          {
            id: 'cd_reading_p37_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Holdout injunctions sometimes freeze payouts routing through intermediary __________.',
            correctAnswer: 'clearinghouses',
            explanation: 'Paragraph B: "blocking interest transfers through intermediary clearinghouses".'
          },
          {
            id: 'cd_reading_p37_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why did policymakers abandon the treaty-based Sovereign Debt Restructuring Mechanism?',
            options: [
              'A. Emerging markets already held exclusively local-currency debt.',
              'B. Financial capitals feared political meddling and steeper borrowing costs.',
              'C. Hedge funds volunteered to waive legal enforcement rights globally.',
              'D. Domestic courts already overruled foreign-law contracts automatically.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C states financial capitals balked, fearing political interference and elevated borrowing costs.'
          },
          {
            id: 'cd_reading_p37_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'What lingering obstacle continues slowing modern restructurings even when new bonds include aggregated CACs?',
            options: [
              'A. Prohibitions against sovereigns borrowing from commercial banks.',
              'B. Legacy bonds lacking CACs plus coordination friction with bilateral creditors.',
              'C. Mandatory abolition of pension-fund bond ownership.',
              'D. Excess liquidity across low-income public health budgets.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E highlights legacy bonds and coordinating private Eurobond holders with bilateral lenders and policy banks.'
          },
          {
            id: 'cd_reading_p37_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: On what common assumptions must official creditors align before CACs minimize friction?',
            correctAnswer: 'debt-sustainability assumptions',
            explanation: 'Paragraph F: "agree transparently upon debt-sustainability assumptions and realistic growth forecasts".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Original Sin and Local-Currency Bond Market Depth',
        subtitle: 'How currency mismatches destabilize emerging economies during global tightening cycles',
        text: `Paragraph A: Economists Barry Eichengreen and Ricardo Hausmann coined the provocative phrase "original sin" to describe a structural handicap plaguing developing nations: an inability to borrow abroad long-term in their own domestic currency. Unable to market peso-, lira-, or rupiah-denominated bonds globally at tolerable yields, sovereign treasuries and corporate utilities routinely borrow dollars or euros instead, trusting brisk export revenues to service principal payments seamlessly.

Paragraph B: That external financing model unravels violently whenever global monetary conditions tighten. When major reserve central banks hike policy rates sharply, international capital retreats toward safe-haven Treasury yields, driving emerging currencies precipitously lower. Overnight, domestic borrowers confront an unforgiving balance-sheet pincer: local tax receipts and domestic electricity tariffs remain frozen in depreciating local units while hard-currency debt repayments swell proportionally in domestic terms—turning previously solvent treasuries illiquid without any local fiscal profligacy.

Paragraph C: Over the past two decades, several middle-income economies—notably Brazil, Mexico, South Africa, and Indonesia—achieved impressive progress cultivating deep domestic-currency government bond markets. Bolstered by inflation-targeting central banks, mandatory funded pension schemes generating steady institutional demand, and standardized clearing custody, treasuries gradually extended domestic maturities past ten years, muting sudden currency-mismatch panics during external shocks.

Paragraph D: Yet deeper empirical scrutiny reveals that local-currency issuance does not magically banish external vulnerability—it merely transforms its transmission channel, a phenomenon economists term "original sin redux." Foreign asset managers holding substantial shares of domestic-currency sovereign bonds absorb exchange-rate risk directly on their own unhedged balance sheets. When global risk aversion spikes, those offshore funds liquidate local bonds simultaneously to protect dollar-measured returns, driving domestic yields violently upward and freezing credit for local mortgages and manufacturers.

Paragraph E: Building genuinely shock-absorbent domestic capital markets therefore depends heavily on cultivating sticky onshore savings pools—insurance firms, sovereign reserves, and household pensions—whose liabilities sit matched in local currency. Yet small, low-income economies confront daunting fixed-scale thresholds: illiquid trading desks, shallow secondary turnover, and thin derivative hedging markets deter long-term savers from locking wealth inside twenty-year domestic bonds without punitive inflation risk premiums.

Paragraph F: The stark policy lesson cautions against simplistic binary checklists praising "local debt" while condemning "hard currency." Macroeconomic resilience hinges equally upon who holds the bonds, central bank anti-inflation credibility, and counter-cyclical reserve buffers capable of absorbing abrupt foreign portfolio exits without triggering sovereign distress.`,
        questions: [
          {
            id: 'cd_reading_p37_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. How exchange-rate swings crush unhedged dollar borrowers',
              'ii. Replacing currency risk with offshore bond-selloff volatility',
              'iii. Defining the inability to borrow abroad in domestic currency',
              'iv. Why investor composition matters as much as currency choice',
              'v. Progress expanding long-term local bond markets',
              'vi. Scale obstacles blocking deep onshore savings pools',
              'vii. Eliminating sovereign debt through gold-standard treaties'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph A defines "original sin" as inability to borrow abroad long-term in domestic currency.'
          },
          {
            id: 'cd_reading_p37_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. How exchange-rate swings crush unhedged dollar borrowers',
              'ii. Replacing currency risk with offshore bond-selloff volatility',
              'iii. Defining the inability to borrow abroad in domestic currency',
              'iv. Why investor composition matters as much as currency choice',
              'v. Progress expanding long-term local bond markets',
              'vi. Scale obstacles blocking deep onshore savings pools',
              'vii. Eliminating sovereign debt through gold-standard treaties'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph B traces global rate hikes driving currency depreciation and ballooning hard-currency debt burdens.'
          },
          {
            id: 'cd_reading_p37_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. How exchange-rate swings crush unhedged dollar borrowers',
              'ii. Replacing currency risk with offshore bond-selloff volatility',
              'iii. Defining the inability to borrow abroad in domestic currency',
              'iv. Why investor composition matters as much as currency choice',
              'v. Progress expanding long-term local bond markets',
              'vi. Scale obstacles blocking deep onshore savings pools',
              'vii. Eliminating sovereign debt through gold-standard treaties'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph C notes middle-income progress extending local bond maturities past ten years.'
          },
          {
            id: 'cd_reading_p37_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. How exchange-rate swings crush unhedged dollar borrowers',
              'ii. Replacing currency risk with offshore bond-selloff volatility',
              'iii. Defining the inability to borrow abroad in domestic currency',
              'iv. Why investor composition matters as much as currency choice',
              'v. Progress expanding long-term local bond markets',
              'vi. Scale obstacles blocking deep onshore savings pools',
              'vii. Eliminating sovereign debt through gold-standard treaties'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph D introduces "original sin redux" where offshore funds dump local bonds during global risk-off shocks.'
          },
          {
            id: 'cd_reading_p37_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. How exchange-rate swings crush unhedged dollar borrowers',
              'ii. Replacing currency risk with offshore bond-selloff volatility',
              'iii. Defining the inability to borrow abroad in domestic currency',
              'iv. Why investor composition matters as much as currency choice',
              'v. Progress expanding long-term local bond markets',
              'vi. Scale obstacles blocking deep onshore savings pools',
              'vii. Eliminating sovereign debt through gold-standard treaties'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph E discusses sticky domestic savings pools and scale hurdles facing small low-income economies.'
          },
          {
            id: 'cd_reading_p37_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. How exchange-rate swings crush unhedged dollar borrowers',
              'ii. Replacing currency risk with offshore bond-selloff volatility',
              'iii. Defining the inability to borrow abroad in domestic currency',
              'iv. Why investor composition matters as much as currency choice',
              'v. Progress expanding long-term local bond markets',
              'vi. Scale obstacles blocking deep onshore savings pools',
              'vii. Eliminating sovereign debt through gold-standard treaties'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph F concludes resilience depends on holder identity, inflation credibility, and reserve buffers.'
          },
          {
            id: 'cd_reading_p37_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Local currency depreciation shrinks the domestic-currency cost of servicing unhedged foreign-dollar sovereign debt.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B explicitly says hard-currency repayments swell proportionally in domestic terms when local currency drops.'
          },
          {
            id: 'cd_reading_p37_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Issuing bonds in local currency guarantees complete immunity against abrupt foreign investor capital outflows.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D explains "original sin redux": offshore funds sell local bonds simultaneously during spikes in risk aversion.'
          },
          {
            id: 'cd_reading_p37_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Domestic pension funds helped middle-income countries deepen local-currency government debt markets.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C cites mandatory funded pension schemes generating steady institutional demand.'
          },
          {
            id: 'cd_reading_p37_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Small low-income nations typically command high secondary-market turnover for twenty-year local bonds.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E describes illiquid trading desks and shallow secondary turnover deterring long-term savers.'
          },
          {
            id: 'cd_reading_p37_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Sharp hikes in global interest rates pull investor funds toward __________ Treasury yields.',
            correctAnswer: 'safe-haven',
            explanation: 'Paragraph B: "retreats toward safe-haven Treasury yields".'
          },
          {
            id: 'cd_reading_p37_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Vulnerability transmitted via foreign sales of domestic bonds is dubbed __________ redux.',
            correctAnswer: 'original sin',
            explanation: 'Paragraph D: "a phenomenon economists term \"original sin redux.\""'
          },
          {
            id: 'cd_reading_p37_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Long-term savers demand steep __________ risk premiums inside shallow illiquid bond markets.',
            correctAnswer: 'inflation',
            explanation: 'Paragraph E: "without punitive inflation risk premiums".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Lender-of-Last-Resort Conditionality and Moral Hazard',
        subtitle: 'Balancing emergency crisis stabilization against long-term incentives for reckless borrowing',
        text: `Paragraph A: Nineteenth-century financial journalist Walter Bagehot distilled the classical doctrine for arresting banking panics into a crisp maxim: during acute liquidity freezes, central banks should lend freely, against good collateral, and at a penalty interest rate. Extending that domestic logic upward into global sovereign rescues—entrusted primarily to the International Monetary Fund—exposes a delicate ethical tightrope. Swift multilateral bailouts halt destructive contagion across interconnected banks, yet simultaneously cushion reckless finance ministers and under-priced foreign lenders against the full losses of miscalculation.

Paragraph B: Economists label that distorted incentive structure moral hazard. Debtor moral hazard emerges when governments defer painful tax modernization or subsidy reform assuming international rescue packages will materialize whenever reserves dry up. Equally potent is creditor moral hazard: yield-chasing global funds knowingly purchase risky sovereign debt paying generous spreads while quietly betting geopolitical alliances will guarantee timely multilateral repayment rather than forcing haircuts. Empirical event studies tracking historic rescue packages find persistent evidence of compressed risk spreads inside strategically prized borrowing nations following repeated bailout precedents.

Paragraph C: Conditionality—disbursing emergency tranches strictly alongside mandated fiscal consolidation, monetary tightening, or governance transparency milestones—attempts to neutralize moral hazard without abandoning distressed citizens. Yet conditionality routinely triggers fierce ideological backlash. Pro-cyclical spending cuts mandated during deep recessions frequently depress output further, shrinking tax bases and paradoxically pushing debt-to-GDP ratios higher rather than lower—a fiscal-multiplier miscalculation publicly acknowledged by multilateral staff following European sovereign crises.

Paragraph D: Defenders of strict conditionality counter that lending unconditionally against insolvent fiscal trajectories simply transfers taxpayer wealth from contributor states toward exiting private bondholders while postponing even harsher domestic adjustments. Separating temporary illiquidity—a solvent country battered by sudden global panic—from fundamental insolvency requiring upfront debt write-downs remains intellectually clear in seminar rooms yet agonizingly murky amid live market turmoil when sovereign spreads swing violently hourly.

Paragraph E: Recent institutional reforms seek calibrated middle ground. Precautionary credit lines—pre-qualifying disciplined economies meeting strict ex-ante transparency rules before crises strike—attempt to replace stigmatized post-collapse bailout negotiations with rapid insurance against innocent external contagion. Simultaneously, lending-into-arrears policies permit multilateral institutions to keep supporting essential humanitarian imports even when stalled holdout talks delay formal private-sector debt deals.

Paragraph F: Ultimately, Bagehot’s tidy domestic rule resists effortless planetary translation because sovereign crises fuse solvency math with democratic legitimacy. Sustainable rescues demand coupling transparent loss-sharing from private creditors with credible domestic social protections—ensuring stabilization protects ordinary households rather than insulating speculative capital from market risk.`,
        questions: [
          {
            id: 'cd_reading_p37_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Walter Bagehot recommended charging zero penalty interest during acute domestic liquidity panics.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states Bagehot advised lending freely, against good collateral, and at a penalty interest rate.'
          },
          {
            id: 'cd_reading_p37_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Creditor moral hazard encourages risky lending when investors expect bailouts to spare them from restructuring losses.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B explains funds buy risky spreads betting geopolitical alliances ensure multilateral repayment rather than haircuts.'
          },
          {
            id: 'cd_reading_p37_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Severe spending cuts mandated during deep recessions have always lowered sovereign debt-to-GDP ratios immediately.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C notes pro-cyclical cuts can depress output and shrink tax bases, paradoxically pushing debt-to-GDP ratios higher.'
          },
          {
            id: 'cd_reading_p37_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'During live market panics, economists easily and instantly distinguish temporary illiquidity from true insolvency.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D says that distinction is clear in seminars yet agonizingly murky amid live market turmoil.'
          },
          {
            id: 'cd_reading_p37_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Precautionary credit lines aim to offer rapid liquidity insurance to transparent economies before crises erupt.',
            correctAnswer: 'YES',
            explanation: 'Paragraph E describes precautionary credit lines pre-qualifying disciplined economies before crises strike.'
          },
          {
            id: 'cd_reading_p37_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph cites empirical studies showing narrower borrowing spreads in strategically important nations?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'B',
            explanation: 'Paragraph B mentions event studies finding compressed risk spreads in strategically prized nations.'
          },
          {
            id: 'cd_reading_p37_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph discusses allowing emergency lending even while private holdout talks remain unresolved?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'E',
            explanation: 'Paragraph E cites lending-into-arrears policies supporting essential imports despite stalled private deals.'
          },
          {
            id: 'cd_reading_p37_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph concludes rescues must pair private loss-sharing with protection for ordinary households?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F advocates transparent private loss-sharing coupled with credible domestic social protections.'
          },
          {
            id: 'cd_reading_p37_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'How does debtor moral hazard manifest inside sovereign fiscal policymaking?',
            options: [
              'A. Central banks raise collateral requirements too high before crises.',
              'B. Governments postpone difficult tax or subsidy reforms expecting external bailouts.',
              'C. Households refuse to hold domestic-currency pension accounts.',
              'D. Export industries reject foreign-currency payments.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph B defines debtor moral hazard as deferring painful tax modernization or subsidy reform assuming rescues will arrive.'
          },
          {
            id: 'cd_reading_p37_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What critique of strict austerity conditionality was acknowledged after European debt crises?',
            options: [
              'A. Fiscal multipliers were miscalculated, causing spending cuts to worsen debt ratios.',
              'B. Eliminating conditionality lowered bond yields permanently below zero.',
              'C. Precautionary credit lines prohibited central bank independence.',
              'D. Private investors never sold sovereign bonds during panics.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph C cites fiscal-multiplier miscalculation pushing debt-to-GDP ratios higher rather than lower.'
          },
          {
            id: 'cd_reading_p37_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'Why do advocates still defend attaching policy milestones to multilateral rescues?',
            options: [
              'A. Unconditional bailouts can merely let private bondholders exit at taxpayer expense.',
              'B. Conditionality guarantees complete elimination of democratic elections.',
              'C. Private banks refuse to buy Treasury securities without austerity.',
              'D. IMF charters forbid emergency imports under all conditions.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph D warns lending unconditionally transfers contributor-state wealth toward exiting private bondholders.'
          },
          {
            id: 'cd_reading_p37_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 3: Bagehot’s maxim requires lending freely against good __________ at penalty rates.',
            correctAnswer: 'collateral',
            explanation: 'Paragraph A: "lend freely, against good collateral, and at a penalty interest rate".'
          },
          {
            id: 'cd_reading_p37_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 3: Supporting vital imports despite unresolved private defaults operates via __________ policies.',
            correctAnswer: 'lending-into-arrears',
            explanation: 'Paragraph E: "lending-into-arrears policies".'
          },
          {
            id: 'cd_reading_p37_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: What miscalculation pushed European recessionary debt ratios unexpectedly higher?',
            correctAnswer: 'fiscal-multiplier miscalculation',
            explanation: 'Paragraph C: "a fiscal-multiplier miscalculation publicly acknowledged by multilateral staff".'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // TEST 38 (ULTRA-HARD / BAND 8-9): cd_reading_p38
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p38',
    testNumber: 38,
    testType: 'practice',
    title: 'CD-IELTS Practice 38: Paleoecology & Island Megafaunal Extinctions',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on trophic cascades, human-vs-climate extinction forensics, and taxon-substitute rewilding.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Silent Trophic Cascades After Megafaunal Disappearance',
        subtitle: 'Why losing giant herbivores and flightless birds still rearranges modern island forests',
        text: `Paragraph A: Modern conservationists strolling through temperate woodlands of New Zealand, Madagascar, or Mauritius routinely perceive apparently intact, primeval ecosystems. Paleoecology shatters that illusion of pristine permanence. Only centuries to millennia ago, these archipelagos sustained astonishing guilds of oversized browsers—three-metre moas, elephant birds, giant horned tortoises—that sheared tough shrubs, pulverized woody seeds, and churned mineral soils far more forcefully than any surviving songbird or introduced rabbit.

Paragraph B: Disappearance of those keystone ecosystem engineers initiated rippling trophic cascades still unfolding inside canopy demographics. Consider megafaunal seed dispersal: dozens of endemic trees bearing heavy, fleshy, low-hung fruits evolved expressly to survive grinding avian gizzards or tortoise intestines. Without giant dispersers transporting seeds hundreds of metres upslope and scarifying tough coats in digestive acid, recruitment collapsed abruptly—clustering seedlings beneath parent trunks where fungal pathogens and specialized insects decimate survival odds.

Paragraph C: Vegetation structure itself shifted markedly when heavy browsing pressure lifted. In pre-human New Zealand, divaricating shrubs—tangled woody bushes growing zig-zag outer lattices and microscopic inner leaves—evolved specifically to frustrate plucking moa bills. Released from giant herbivores, fast-growing broad-leaved competitors surged upward, while accumulated woody litter beneath closed canopies altered wildfire regimes fundamentally. Charcoal spikes trapped inside lake-core stratigraphy repeatedly track spikes in fungal spores called Sporormiella, which grow exclusively atop large-herbivore dung.

Paragraph D: Nutrient geometry likewise thinned quietly across upland ridges. Giant seabirds, flightless geese, and wide-ranging tortoises shuttled marine and lowland phosphorus uphill via daily foraging and concentrated nesting guano. Stripped of those biological conveyor belts, remote soils gradually leached limiting minerals seaward—forcing symbiotic mycorrhizal fungi and canopy chemistry to adjust downward toward slower, more conservative nutrient cycling across generations.

Paragraph E: Yet ecological caution curbs nostalgic exaggeration. Ecosystems rarely freeze mechanically following a single species loss; smaller survivors partially substitute discarded functions, compensating imperfectly through dietary expansion. Moreover, isolating ancient megafaunal absence from simultaneous post-settlement disruptions—deforestation, invasive rodents raiding eggs, and exotic pasture grasses—demands meticulous sedimentary detective work rather than sweeping romantic claims.

Paragraph F: Even with those caveats, recognizing evolutionary "ghosts" transforms practical restoration priorities. Seed orchards planted strictly from surviving common trees miss threatened large-fruited giants awaiting substitute dispersers—reminding managers that biodiversity counts living ecological interactions just as heavily as raw species headcounts.`,
        questions: [
          {
            id: 'cd_reading_p38_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Modern New Zealand forests retain exactly the same browser guild they hosted prior to human arrival.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states these islands once sustained oversized browsers like three-metre moas and elephant birds, shattering the illusion of pristine permanence.'
          },
          {
            id: 'cd_reading_p38_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Seedlings clustered directly under parent trees face elevated losses to pathogens and specialized insects.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph B states clustering seedlings beneath parent trunks exposes them to fungal pathogens and specialized insects.'
          },
          {
            id: 'cd_reading_p38_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Divaricating shrubs grew tangled outer lattices primarily to absorb intense tropical ultraviolet radiation.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C states they evolved specifically to frustrate plucking moa bills.'
          },
          {
            id: 'cd_reading_p38_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Sporormiella fungal spores serve as a sedimentary proxy linked exclusively to large-herbivore dung.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph C notes Sporormiella spores grow exclusively atop large-herbivore dung.'
          },
          {
            id: 'cd_reading_p38_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'All extinct island trees disappeared completely within five years of tortoise extinction.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'The passage describes collapsing recruitment and lingering ecological ghosts, never a five-year total extinction.'
          },
          {
            id: 'cd_reading_p38_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'Loss of giant animals eliminated upland biological transport of limiting phosphorus minerals.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D states giant animals acted as conveyor belts shuttling phosphorus uphill; without them, soils leached minerals seaward.'
          },
          {
            id: 'cd_reading_p38_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Thick seed coats were softened inside digestive __________ before germination.',
            correctAnswer: 'acid',
            explanation: 'Paragraph B: "scarifying tough coats in digestive acid".'
          },
          {
            id: 'cd_reading_p38_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Extra woody litter triggered elevated spikes of __________ inside lake cores.',
            correctAnswer: 'charcoal',
            explanation: 'Paragraph C: "Charcoal spikes trapped inside lake-core stratigraphy".'
          },
          {
            id: 'cd_reading_p38_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Uplands lost phosphorus once concentrated inside seabird nesting __________.',
            correctAnswer: 'guano',
            explanation: 'Paragraph D: "concentrated nesting guano".'
          },
          {
            id: 'cd_reading_p38_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Missing large browsers leave behind threatened ecological relationships dubbed evolutionary __________.',
            correctAnswer: 'ghosts',
            explanation: 'Paragraph F: "recognizing evolutionary \"ghosts\" transforms practical restoration priorities".'
          },
          {
            id: 'cd_reading_p38_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'What ecological consequence followed the disappearance of large fleshy-fruit dispersers?',
            options: [
              'A. Endemic trees immediately shifted toward windborne pine cones.',
              'B. Seeds failed to disperse upslope and decayed densely beneath parent trunks.',
              'C. Fungal pathogens vanished from island leaf litter permanently.',
              'D. Introduced rabbits transported heavy fruits identically to moas.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph B explains seeds clustered under parent trunks where pathogens and insects decimated recruitment.'
          },
          {
            id: 'cd_reading_p38_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'Why does Paragraph F argue biodiversity counts more than raw species headcounts?',
            options: [
              'A. Preserving functional interactions like seed dispersal sustains forest regeneration.',
              'B. Extinct species contribute zero scientific value to modern parks.',
              'C. Common wind-dispersed trees always outlive giant fruiting species.',
              'D. Counting living birds automatically measures soil phosphorus depth.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph F states restoration must account for living ecological interactions such as seed dispersal, not just species headcounts.'
          },
          {
            id: 'cd_reading_p38_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: Which tangled shrubs grew zig-zag lattices against moa browsing?',
            correctAnswer: 'divaricating shrubs',
            explanation: 'Paragraph C: "divaricating shrubs—tangled woody bushes growing zig-zag outer lattices".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Human Overkill Versus Abrupt Climatic Aridification',
        subtitle: 'Forensic statistical tools disentangling overlapping Quaternary extinction triggers',
        text: `Paragraph A: Across the Late Quaternary, roughly half of all terrestrial mammal genera weighing over forty-five kilograms vanished across continents and islands alike—yet Africa retained remarkably rich megafaunal guilds. Explaining that asymmetric extinction pulse polarized paleontology for half a century into two rival camps: proponents of rapid human "overkill" emphasizing naive island prey encountering skilled projectile hunters, and climate determinists pointing to violent Younger Dryas temperature whiplash reorganizing steppe-tundra grasslands.

Paragraph B: Early chronological comparisons routinely misfired because of the Signor-Lipps effect: fossilization is so statistically sparse that an animal’s youngest recovered bone inevitably predates its actual biological extinction by centuries or millennia. Relying naively on raw radiocarbon endpoints made gradual declines look sudden—or shifted apparent extinction dates artificially away from archaeological settlement layers. Modern Bayesian radiocarbon calibration paired with ancient environmental DNA (eDNA) extracted directly from frozen permafrost cores sharply narrowed those confidence intervals.

Paragraph C: Crucially, island timelines tilt dramatically toward human agency. Unlike Pleistocene continents enduring fluctuating ice ages synchronously, remote islands across the Mediterranean, Caribbean, and Pacific experienced dozens of earlier glacial-interglacial swings with zero megafaunal wipeouts—only collapsing sharply within centuries of earliest human landfall, regardless of whether arrival coincided with warming, cooling, or stable Holocene climates. Madagascar’s elephant birds, New Zealand’s moas, and Cyprus’s pygmy hippos perished out of sync with global climate shocks yet remarkably locked to canoe voyages.

Paragraph D: Yet pure "blitzkrieg" overkill stumbles across continental nuances. In Eurasia and Beringia, ancient DNA traces woolly mammoth survival persisting thousands of years past initial human contact inside isolated coastal refugia—only fading once rapidly warming humid peatlands replaced arid mammoth steppe grasses. Meanwhile, synergistic models demonstrate that even modest low-intensity hunting can push slow-reproducing giants below viable thresholds once habitat fragmentation halves carrying capacity simultaneously.

Paragraph E: Compounding direct predation, human settlers unleashed invisible ecological multipliers: domestic fires transforming scrub mosaics, commensal rats devastating ground-nesting chicks, and novel livestock pathogens crossing into immunologically naive endemic herbivores. Parsing bone collagen isotopes often exposes abrupt dietary narrowing immediately preceding collapse—an early stress signal invisible in raw bone-count tallies alone.

Paragraph F: Contemporary extinction forensics therefore moves beyond sterile either-or courtroom verdicts. Climatic instability weakened resilience across shifting biomes, while human arrival delivered irreversible demographic attrition—creating a synergistic double trap far deadlier than either stressor acting independently.`,
        questions: [
          {
            id: 'cd_reading_p38_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Why island extinction dates align tightly with human arrival',
              'ii. Fossil-sampling traps that distort apparent extinction dates',
              'iii. The enduring debate dividing overkill and climate camps',
              'iv. Synergistic continental collapses and isolated refugia',
              'v. Indirect human pressures accelerating ecological decline',
              'vi. Moving beyond simplistic single-cause extinction verdicts',
              'vii. Genetic cloning of extinct island tortoises'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph A frames the fifty-year overkill vs climate determinism debate.'
          },
          {
            id: 'cd_reading_p38_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Why island extinction dates align tightly with human arrival',
              'ii. Fossil-sampling traps that distort apparent extinction dates',
              'iii. The enduring debate dividing overkill and climate camps',
              'iv. Synergistic continental collapses and isolated refugia',
              'v. Indirect human pressures accelerating ecological decline',
              'vi. Moving beyond simplistic single-cause extinction verdicts',
              'vii. Genetic cloning of extinct island tortoises'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph B explains the Signor-Lipps effect and modern Bayesian/eDNA corrections.'
          },
          {
            id: 'cd_reading_p38_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Why island extinction dates align tightly with human arrival',
              'ii. Fossil-sampling traps that distort apparent extinction dates',
              'iii. The enduring debate dividing overkill and climate camps',
              'iv. Synergistic continental collapses and isolated refugia',
              'v. Indirect human pressures accelerating ecological decline',
              'vi. Moving beyond simplistic single-cause extinction verdicts',
              'vii. Genetic cloning of extinct island tortoises'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph C shows island megafauna survived prior climate swings and collapsed tightly after human landfall.'
          },
          {
            id: 'cd_reading_p38_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Why island extinction dates align tightly with human arrival',
              'ii. Fossil-sampling traps that distort apparent extinction dates',
              'iii. The enduring debate dividing overkill and climate camps',
              'iv. Synergistic continental collapses and isolated refugia',
              'v. Indirect human pressures accelerating ecological decline',
              'vi. Moving beyond simplistic single-cause extinction verdicts',
              'vii. Genetic cloning of extinct island tortoises'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph D covers Beringian mammoth refugia and combined hunting-plus-habitat fragmentation.'
          },
          {
            id: 'cd_reading_p38_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Why island extinction dates align tightly with human arrival',
              'ii. Fossil-sampling traps that distort apparent extinction dates',
              'iii. The enduring debate dividing overkill and climate camps',
              'iv. Synergistic continental collapses and isolated refugia',
              'v. Indirect human pressures accelerating ecological decline',
              'vi. Moving beyond simplistic single-cause extinction verdicts',
              'vii. Genetic cloning of extinct island tortoises'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph E discusses fire, commensal rats, livestock pathogens, and isotopic stress signals.'
          },
          {
            id: 'cd_reading_p38_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Why island extinction dates align tightly with human arrival',
              'ii. Fossil-sampling traps that distort apparent extinction dates',
              'iii. The enduring debate dividing overkill and climate camps',
              'iv. Synergistic continental collapses and isolated refugia',
              'v. Indirect human pressures accelerating ecological decline',
              'vi. Moving beyond simplistic single-cause extinction verdicts',
              'vii. Genetic cloning of extinct island tortoises'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph F rejects either-or verdicts in favour of a synergistic double trap.'
          },
          {
            id: 'cd_reading_p38_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Because fossil preservation is sparse, the youngest dated bone typically postdates a species’ true extinction.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B states the youngest recovered bone inevitably predates actual biological extinction.'
          },
          {
            id: 'cd_reading_p38_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Island megafauna survived numerous glacial-interglacial climate transitions before humans arrived.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C states remote islands endured dozens of earlier swings with zero megafaunal wipeouts.'
          },
          {
            id: 'cd_reading_p38_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Ancient DNA indicates every woolly mammoth population vanished within fifty years of first human contact.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D states mammoths persisted thousands of years past initial human contact inside isolated coastal refugia.'
          },
          {
            id: 'cd_reading_p38_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Bone collagen isotope data can uncover dietary narrowing shortly before a population collapses.',
            correctAnswer: 'YES',
            explanation: 'Paragraph E notes collagen isotopes often expose abrupt dietary narrowing immediately preceding collapse.'
          },
          {
            id: 'cd_reading_p38_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: The sampling artefact making extinctions look prematurely early is the __________ effect.',
            correctAnswer: 'Signor-Lipps',
            explanation: 'Paragraph B: "because of the Signor-Lipps effect".'
          },
          {
            id: 'cd_reading_p38_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Narrowing confidence bands combined Bayesian dating with frozen permafrost __________.',
            correctAnswer: 'environmental DNA',
            explanation: 'Paragraph B: "ancient environmental DNA (eDNA) extracted directly from frozen permafrost cores".'
          },
          {
            id: 'cd_reading_p38_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Mammoths vanished finally when humid __________ displaced dry steppe grasslands.',
            correctAnswer: 'peatlands',
            explanation: 'Paragraph D: "rapidly warming humid peatlands replaced arid mammoth steppe grasses".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Taxon Substitution and the Ethics of Rewilding',
        subtitle: 'Introducing living ecological analogues to restore lost island functions—and assessing unintended hazards',
        text: `Paragraph A: Once conservation biologists acknowledged that extinct island megafauna left gaping functional holes inside forests, an audacious remedy gained traction: taxon substitution. Rather than waiting passively for doomed fleshy-fruited palms to dwindle or spending fortunes pursuing speculative de-extinction cloning, managers intentionally release closely related living species capable of replicating missing grazing, trampling, or seed-dispersal roles—most famously ferrying Aldabra giant tortoises onto Indian Ocean islets stripped of endemic Cylindraspis tortoises centuries earlier.

Paragraph B: Early field experiments across Rodrigues and Île aux Aigrettes yielded undeniably encouraging ecological metrics. Within scarcely a decade of Aldabra tortoise releases, invasive exotic weed mats thinned substantially around coastal clearings, soil aeration improved along packed nesting trails, and critically endangered ebony trees finally exhibited surging distant seedling recruitment after seeds passed cleanly through tortoise guts. Crucially, slow-moving reptiles present negligible predation threat against ground-nesting seabirds and remain easy to fence, count, or retrieve should unforeseen complications arise.

Paragraph C: Skeptics nonetheless warn that ecological substitution differs fundamentally from reconstructing bygone Eden. No living tortoise, camel, or bison shares identical gut microbiomes, seasonal migration schedules, or browsing heights with an extinct endemic counterpart. Introducing exotic proxies risks co-introducing hidden parasites, altering delicate plant-herbivore co-evolution unpredictably, or accidentally favouring aggressive non-native grasses whose seeds hitchhike through substitute digestive tracts faster than native palms.

Paragraph D: Governance thresholds become sharply thornier when proposals jump from tiny uninhabited islets to continental plains inhabited by millions of farmers. Pleistocene rewilding blueprints advocating African elephants, lions, or wild horses across North American grasslands trigger formidable social backlash involving livestock predation, fence damage, zoonotic disease liability, and ethical disagreement over whether contemporary landscapes should chase arbitrary pre-Columbian "baselines."

Paragraph E: Defenders reply that clinging passively to degraded status-quo baselines carries steep hidden costs of its own. Non-intervention is itself a value-laden choice presiding silently over mounting bush encroachment, mega-wildfires, and collapsing biodiversity. Carefully phased, reversible pilot introductions—monitored continuously via drone vegetation mapping and DNA barcoding of herbivore dung—offer structured learning loops without reckless continental gambles.

Paragraph F: Pragmatic restoration ecology therefore treats taxon substitution neither as romantic resurrection nor reckless hubris, but as disciplined ecological engineering governed by strict risk-benefit triage—accepting novel hybrid ecosystems explicitly when functional survival outweighs taxonomic purity.`,
        questions: [
          {
            id: 'cd_reading_p38_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Taxon substitution relies on genetically cloning extinct species directly from ancient bone marrow.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A contrasts taxon substitution with speculative de-extinction cloning; it releases closely related living analogues.'
          },
          {
            id: 'cd_reading_p38_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Aldabra tortoises released on Île aux Aigrettes boosted seedling recruitment of endangered ebony trees.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B states critically endangered ebony trees exhibited surging distant seedling recruitment after gut passage.'
          },
          {
            id: 'cd_reading_p38_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Living substitute species invariably replicate the exact gut microbiome and browsing profile of extinct relatives.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C explicitly states no living analogue shares identical gut microbiomes, migrations, or browsing heights.'
          },
          {
            id: 'cd_reading_p38_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'North American ranchers widely endorse releasing African lions across populated agricultural grasslands.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D says continental rewilding triggers formidable social backlash over livestock predation and liability.'
          },
          {
            id: 'cd_reading_p38_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'All Indian Ocean nations have signed a binding treaty mandating Aldabra tortoise exports to Mauritius.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'No international treaty mandating exports is mentioned.'
          },
          {
            id: 'cd_reading_p38_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph outlines practical safety traits making tortoises manageable pilot substitutes?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'B',
            explanation: 'Paragraph B notes tortoises pose negligible threat to seabirds and are easy to fence, count, or retrieve.'
          },
          {
            id: 'cd_reading_p38_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph argues that doing nothing also imposes ecological consequences like megafires?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'E',
            explanation: 'Paragraph E notes non-intervention is a value-laden choice presiding over bush encroachment and mega-wildfires.'
          },
          {
            id: 'cd_reading_p38_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph frames pragmatic rewilding as choosing functional survival over strict taxonomic purity?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F concludes managers accept novel hybrid ecosystems when functional survival outweighs taxonomic purity.'
          },
          {
            id: 'cd_reading_p38_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'What ecological risk arises from releasing non-native tortoise analogues onto fragile islands?',
            options: [
              'A. Tortoises prey heavily upon soaring seabirds during night flights.',
              'B. Hidden parasites or faster dispersal of aggressive exotic grasses could spread inadvertently.',
              'C. Tortoise trails seal porous sandy soils permanently.',
              'D. Native ebony seeds lose viability immediately upon eating.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C warns of hidden parasites, unpredictable co-evolution, and dispersing aggressive non-native grasses.'
          },
          {
            id: 'cd_reading_p38_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'Why do continental rewilding proposals provoke sharper conflict than islet tortoise releases?',
            options: [
              'A. Continents lack any historical record of megafauna.',
              'B. Agricultural communities confront livestock loss, fence damage, and disease liability.',
              'C. Drone mapping cannot function across grassland terrain.',
              'D. Endemic palms only grow on oceanic volcanic rocks.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph D cites livestock predation, fence damage, zoonotic disease liability, and disputes over arbitrary baselines.'
          },
          {
            id: 'cd_reading_p38_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'Which monitoring method helps phased rewilding pilots verify ecological effects rigorously?',
            options: [
              'A. Ending all ecological oversight after year one.',
              'B. Pairing drone vegetation mapping with DNA barcoding of herbivore dung.',
              'C. Replacing fenced islets with open global livestock corridors.',
              'D. Relying exclusively on raw historical poetry descriptions.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E specifies drone vegetation mapping and DNA barcoding of herbivore dung.'
          },
          {
            id: 'cd_reading_p38_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Aldabra reptiles replaced extinct endemic __________ tortoises on Indian Ocean islets.',
            correctAnswer: 'Cylindraspis',
            explanation: 'Paragraph A: "stripped of endemic Cylindraspis tortoises".'
          },
          {
            id: 'cd_reading_p38_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Continental proposals raise disputes over choosing arbitrary pre-Columbian __________.',
            correctAnswer: 'baselines',
            explanation: 'Paragraph D: "arbitrary pre-Columbian \"baselines.\""'
          },
          {
            id: 'cd_reading_p38_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: What principle guides risk-benefit acceptance of novel hybrid ecosystems?',
            correctAnswer: 'functional survival',
            explanation: 'Paragraph F: "when functional survival outweighs taxonomic purity".'
          }
        ]
      }
    ]
  })
];
