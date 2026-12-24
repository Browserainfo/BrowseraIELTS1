/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestItem } from '../../../types';
import { buildAcademicReadingTest } from './helpers';

export const READING_BATCH_15: TestItem[] = [
  // =========================================================================
  // TEST 39 (ULTRA-HARD / BAND 8-9): cd_reading_p39
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p39',
    testNumber: 39,
    testType: 'practice',
    title: 'CD-IELTS Practice 39: Bioethics of Germline Editing & Clinical Governance',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on CRISPR-Cas9 embryonic mosaicism, precautionary vs rare-disease urgency, and cross-border regulatory arbitrage.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Off-Target Mosaicism in CRISPR-Cas9 Embryonic Assays',
        subtitle: 'Why cellular DNA repair pathways undermine deterministic predictions inside early human embryos',
        text: `Paragraph A: Public commentary frequently compares CRISPR-Cas9 gene editing to a word processor slicing typos neatly out of a manuscript. Inside living human zygotes, however, molecular reality behaves far less tidily than digital cursor edits. While guide RNAs direct the Cas9 endonuclease toward specific twenty-nucleotide DNA addresses with remarkable precision, the decisive sequence outcome hinges not upon the enzyme’s scissors—which merely snip double-stranded helices—but upon unruly endogenous cellular repair machinery rushing inward afterward.

Paragraph B: Mammalian cells deploy two competing repair pathways whenever chromosomes break. Error-prone non-homologous end joining (NHEJ) rapidly stitches severed ends together, commonly inserting or deleting unpredictable base pairs that disrupt target genes effectively when silencing is desired. Correcting point mutations faithfully, conversely, requires homology-directed repair (HDR) guided by an exogenous template—yet inside early human embryos, HDR operates sluggishly, leaving competing repair errors dominant and generating unintended micro-deletions, chromosomal inversions, or loss of heterozygosity spanning thousands of kilobases.

Paragraph C: Compounding repair unpredictability is embryonic mosaicism. If Cas9 remains active past the single-cell zygote stage into two-cell or four-cell cleavage divisions, one blastomere may acquire the intended edit while its neighbouring sister cells retain original unedited alleles—or acquire entirely different collateral scars. Standard pre-implantation genetic testing (PGT) biopsies scarcely five to ten trophectoderm cells destined to form the placenta; it cannot guarantee that deeper inner-cell-mass lineages forming future heart, liver, or brain tissues share identical genetic profiles.

Paragraph D: Next-generation editing architectures—notably base editors and prime editors—aim to bypass perilous double-strand breaks altogether. Base editors chemically deaminate single cytosine or adenine letters directly on intact strands, while prime editors stitch reverse-transcribed templates gently without snapping both backbones simultaneously. Even so, single-cell sequencing across experimental primate and discarded human embryos continues detecting subtle bystander edits affecting neighbouring letters and sporadic off-target RNA modifications demanding prolonged preclinical scrutiny.

Paragraph E: Defenders of continued basic embryonic research distinguish sharply between laboratory curiosity and reproductive implantation. Studying discarded in-vitro embryos strictly up to statutory developmental limits—never transferred for gestation—illuminates fundamental causes of early miscarriage, placental failure, and lineage specification unattainable purely inside murine models whose early genetic switches diverge sharply from human embryogenesis.

Paragraph F: The scientific baseline therefore tempers utopian timelines sharply. Until genome-wide single-cell validation consistently verifies freedom from large structural rearrangements, mosaic divergence, and heritable bystander mutations, clinical claims promising flawless germline correction remain scientifically premature rather than merely ethically contested.`,
        questions: [
          {
            id: 'cd_reading_p39_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'In CRISPR-Cas9 editing, the final sequence change depends solely on the cutting enzyme rather than cellular repair mechanisms.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states the decisive outcome hinges not upon the enzyme’s scissors, but upon unruly endogenous cellular repair machinery.'
          },
          {
            id: 'cd_reading_p39_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'Homology-directed repair runs more sluggishly than non-homologous end joining inside early human embryos.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph B states HDR operates sluggishly inside early human embryos, leaving competing repair errors dominant.'
          },
          {
            id: 'cd_reading_p39_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Testing a handful of trophectoderm cells reliably proves every inner-cell-mass organ cell holds the exact same edit.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C explicitly states PGT biopsies cannot guarantee deeper inner-cell-mass lineages share identical genetic profiles.'
          },
          {
            id: 'cd_reading_p39_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Prime editors avoid snapping both DNA strands simultaneously by inserting reverse-transcribed templates.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D states prime editors stitch reverse-transcribed templates gently without snapping both backbones simultaneously.'
          },
          {
            id: 'cd_reading_p39_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Base editors have permanently eradicated all unintended modifications to nearby DNA and RNA letters.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph D notes single-cell sequencing still detects subtle bystander edits and sporadic off-target RNA modifications.'
          },
          {
            id: 'cd_reading_p39_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'All mouse embryonic genetic switches mirror human early embryogenesis identically.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph E notes murine models’ early genetic switches diverge sharply from human embryogenesis.'
          },
          {
            id: 'cd_reading_p39_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Error-prone __________ rapidly rejoins snapped chromosome ends.',
            correctAnswer: 'end joining',
            explanation: 'Paragraph B: "Error-prone non-homologous end joining (NHEJ) rapidly stitches severed ends together".'
          },
          {
            id: 'cd_reading_p39_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Mixed edited and unedited cells inside one embryo constitute embryonic __________.',
            correctAnswer: 'mosaicism',
            explanation: 'Paragraph C: "Compounding repair unpredictability is embryonic mosaicism".'
          },
          {
            id: 'cd_reading_p39_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Standard PGT biopsies sample outer __________ cells destined to become placenta.',
            correctAnswer: 'trophectoderm',
            explanation: 'Paragraph C: "biopsies scarcely five to ten trophectoderm cells destined to form the placenta".'
          },
          {
            id: 'cd_reading_p39_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Single-letter base editors occasionally trigger unwanted __________ edits on adjacent letters.',
            correctAnswer: 'bystander',
            explanation: 'Paragraph D: "subtle bystander edits affecting neighbouring letters".'
          },
          {
            id: 'cd_reading_p39_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why do researchers still study discarded human embryos in vitro despite opposing reproductive implantation?',
            options: [
              'A. Mouse models replicate human developmental switches with zero error.',
              'B. Non-implanted human embryos reveal mechanisms behind miscarriage and placental failure unique to humans.',
              'C. Implantation trials are mandatory before checking enzyme biochemistry.',
              'D. Statutory limits abolish all requirements for laboratory ethics review.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E explains it illuminates early miscarriage, placental failure, and lineage specification unattainable purely in murine models.'
          },
          {
            id: 'cd_reading_p39_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'What overarching conclusion does Paragraph F draw about germline editing clinics?',
            options: [
              'A. Safety is fully validated, leaving purely philosophical objections.',
              'B. Unresolved structural rearrangements and mosaicism make clinical claims premature.',
              'C. Base editors require zero validation prior to human pregnancy.',
              'D. Pre-implantation biopsies already capture every fetal brain cell.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F calls claims promising flawless germline correction scientifically premature rather than merely ethically contested.'
          },
          {
            id: 'cd_reading_p39_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: How many nucleotides long are typical CRISPR guide-RNA target addresses?',
            correctAnswer: 'twenty-nucleotide',
            explanation: 'Paragraph A: "toward specific twenty-nucleotide DNA addresses".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Precautionary Governance Versus Rare-Disease Urgency',
        subtitle: 'Weighing irreversible intergenerational consent against parental pleas to eliminate lethal conditions',
        text: `Paragraph A: Bioethical debate surrounding heritable germline modification pivots along an unusually tense moral axis: reconciling the precautionary principle—which demands extraordinary proof of safety before altering the shared human gene pool—against compassionate urgency voiced by families watching children perish from devastating single-gene disorders like Tay-Sachs, Huntington’s disease, or spinal muscular atrophy.

Paragraph B: Policy panels frequently remind hopeful parents that germline editing is rarely the sole clinical pathway to genetically unaffected offspring. Where one or both prospective parents carry a known pathogenic allele, conventional in-vitro fertilization coupled with pre-implantation genetic testing (PGT) already identifies unaffected embryos cleanly in the vast majority of cycles. Germline intervention becomes strictly irreplaceable solely for exceedingly rare couples in whom both partners are homozygous for recessive diseases or one carries a dominant condition leaving zero unaffected natural gametes.

Paragraph C: Even in those narrow exceptional circumstances, critics underscore an asymmetric consent dilemma unique to heritable editing. Unlike somatic gene therapies—modifying lung or liver cells strictly inside one consenting living patient without affecting descendants—germline changes propagate irreversibly into future unborn generations who never granted permission to participate in an experimental clinical trial. Long-term safety follow-up would require multi-decade surveillance across children and grandchildren, raising acute autonomy concerns over lifelong medical monitoring.

Paragraph D: Disability-rights scholars advance an equally piercing critique challenging the implicit medical boundary separating "therapy" from "enhancement." Framing chromosomal variation uniformly as biological defect risks eroding societal tolerance for human neurodiversity and physical difference while redirecting finite public health budgets away from accessible wheelchairs, assistive software, and inclusive schooling toward ultra-expensive high-tech embryo engineering accessible initially only to affluent elites.

Paragraph E: Conversely, pragmatic bioethicists caution that blanket permanent prohibitions ignore suffering where no alternative exists and risk conflating reckless enhancement schemes with narrow therapeutic prevention. Should safety standards eventually mature across decades of somatic breakthroughs, strictly ring-fenced translational pathways—limiting eligibility solely to severe monogenic lethality lacking PGT alternatives—would honour proportionality without endorsing cosmetic trait selection.

Paragraph F: Navigating that moral terrain demands deliberative forums extending far beyond elite molecular laboratories. Technical mastery answers strictly whether an edit can execute reliably; only broad civic participation across clinicians, ethicists, disability advocates, and patient coalitions can decide whether—and under which ironclad conditions—society judges heritable alteration legitimate.`,
        questions: [
          {
            id: 'cd_reading_p39_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. Why existing embryo screening already covers most at-risk couples',
              'ii. Consent burdens imposed across unborn future generations',
              'iii. Broad civic deliberation beyond pure laboratory expertise',
              'iv. Clashing duties of extreme caution and acute patient suffering',
              'v. Narrow therapeutic pathways distinct from cosmetic enhancement',
              'vi. Concerns over redefining disability and widening inequality',
              'vii. Patent disputes dominating agricultural crop genetics'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph A frames the tension between precaution and families facing lethal single-gene diseases.'
          },
          {
            id: 'cd_reading_p39_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. Why existing embryo screening already covers most at-risk couples',
              'ii. Consent burdens imposed across unborn future generations',
              'iii. Broad civic deliberation beyond pure laboratory expertise',
              'iv. Clashing duties of extreme caution and acute patient suffering',
              'v. Narrow therapeutic pathways distinct from cosmetic enhancement',
              'vi. Concerns over redefining disability and widening inequality',
              'vii. Patent disputes dominating agricultural crop genetics'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph B explains PGT already selects unaffected embryos except for rare homozygous/dominant cases.'
          },
          {
            id: 'cd_reading_p39_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. Why existing embryo screening already covers most at-risk couples',
              'ii. Consent burdens imposed across unborn future generations',
              'iii. Broad civic deliberation beyond pure laboratory expertise',
              'iv. Clashing duties of extreme caution and acute patient suffering',
              'v. Narrow therapeutic pathways distinct from cosmetic enhancement',
              'vi. Concerns over redefining disability and widening inequality',
              'vii. Patent disputes dominating agricultural crop genetics'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph C contrasts somatic therapy with heritable edits affecting unconsenting descendants.'
          },
          {
            id: 'cd_reading_p39_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. Why existing embryo screening already covers most at-risk couples',
              'ii. Consent burdens imposed across unborn future generations',
              'iii. Broad civic deliberation beyond pure laboratory expertise',
              'iv. Clashing duties of extreme caution and acute patient suffering',
              'v. Narrow therapeutic pathways distinct from cosmetic enhancement',
              'vi. Concerns over redefining disability and widening inequality',
              'vii. Patent disputes dominating agricultural crop genetics'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph D covers disability-rights critiques, assistive budgets, and affluent-elite inequality.'
          },
          {
            id: 'cd_reading_p39_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. Why existing embryo screening already covers most at-risk couples',
              'ii. Consent burdens imposed across unborn future generations',
              'iii. Broad civic deliberation beyond pure laboratory expertise',
              'iv. Clashing duties of extreme caution and acute patient suffering',
              'v. Narrow therapeutic pathways distinct from cosmetic enhancement',
              'vi. Concerns over redefining disability and widening inequality',
              'vii. Patent disputes dominating agricultural crop genetics'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph E argues narrow ring-fenced therapeutic exceptions differ from cosmetic trait selection.'
          },
          {
            id: 'cd_reading_p39_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. Why existing embryo screening already covers most at-risk couples',
              'ii. Consent burdens imposed across unborn future generations',
              'iii. Broad civic deliberation beyond pure laboratory expertise',
              'iv. Clashing duties of extreme caution and acute patient suffering',
              'v. Narrow therapeutic pathways distinct from cosmetic enhancement',
              'vi. Concerns over redefining disability and widening inequality',
              'vii. Patent disputes dominating agricultural crop genetics'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph F calls for broad civic participation beyond molecular laboratories.'
          },
          {
            id: 'cd_reading_p39_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Germline editing is the only method available for most heterozygous carrier couples to avoid passing on genetic illness.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B notes IVF plus PGT already identifies unaffected embryos cleanly in the vast majority of cycles.'
          },
          {
            id: 'cd_reading_p39_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Somatic gene editing alters reproductive DNA inherited automatically by grandchildren.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C defines somatic therapies as modifying cells strictly inside one consenting living patient without affecting descendants.'
          },
          {
            id: 'cd_reading_p39_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Disability-rights scholars worry genetic intervention could siphon funding away from inclusive infrastructure and assistive tools.',
            correctAnswer: 'YES',
            explanation: 'Paragraph D warns of redirecting finite health budgets away from wheelchairs, assistive software, and inclusive schooling.'
          },
          {
            id: 'cd_reading_p39_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Public health ministries in every continent currently fund free germline editing for rare disorders.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'No universal public funding of germline editing is mentioned.'
          },
          {
            id: 'cd_reading_p39_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Germline editing becomes irreplaceable mainly when both partners are __________ for recessive disorders.',
            correctAnswer: 'homozygous',
            explanation: 'Paragraph B: "both partners are homozygous for recessive diseases".'
          },
          {
            id: 'cd_reading_p39_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Multi-decade follow-up of descendants raises delicate personal __________ concerns.',
            correctAnswer: 'autonomy',
            explanation: 'Paragraph C: "raising acute autonomy concerns over lifelong medical monitoring".'
          },
          {
            id: 'cd_reading_p39_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Pragmatic ethicists distinguish lethal prevention from cosmetic __________ selection.',
            correctAnswer: 'trait',
            explanation: 'Paragraph E: "without endorsing cosmetic trait selection".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Global Harmonization and Regulatory Arbitrage',
        subtitle: 'Why uneven national statutes fail to contain rogue reproductive clinics across borders',
        text: `Paragraph A: Modern biomedical science operates inside a borderless marketplace of air travel, cloud protocols, and private venture clinics, yet legal authority over human reproduction stops abruptly at national customs desks. That sharp mismatch exposes global governance to regulatory arbitrage: entrepreneurs denied permits inside tightly monitored democracies simply relocate laboratory hardware to permissive jurisdictions offering lighter licensing oversight, eager foreign-capital inflows, and lucrative "fertility tourism."

Paragraph B: The 2018 disclosure of edited live births exposed the fragility of informal scientific self-regulation. Long before that breach, elite international academies repeatedly issued consensus statements branding reproductive germline editing irresponsible—relying largely on peer reputation, grant suspensions, and journal rejections to deter renegade work. Yet self-appointed scientific norms hold negligible legal bite over private clinics operating entirely outside public funding streams and insulated from traditional academic tenure incentives.

Paragraph C: Proposals to seal those gaps via a binding global moratorium treaty modelled on chemical-weapons conventions confront daunting diplomatic friction. Nations diverge profoundly over moral status of early embryos—shaped by distinct religious traditions, constitutional histories, and demographic anxieties—making unanimous ratification of sweeping criminal bans practically unattainable. Worse still, rigid prohibition risks driving compliant researchers underground while rewarding opaque jurisdictions unwilling to sign transparent inspection protocols.

Paragraph D: Governance theorists increasingly advocate multi-layered soft-law coordination combining international registries, scientific journal gatekeeping, and liability levers. A mandatory World Health Organization-hosted public trial registry requiring transparent protocol uploads prior to reagent procurement empowers whistleblowers, insurers, and peer clinicians to flag suspect experiments before clinical transfers occur. Simultaneously, medical-malpractice insurers and reagent suppliers can insert enforceable end-user clauses denying CRISPR vectors to clinics lacking independent accredited ethics review.

Paragraph E: Domestic cross-border enforcement offers complementary deterrence without awaiting universal treaties. Extraterritorial criminal statutes—already deployed by several nations against illicit organ trafficking or exploitative foreign trials—enable home jurisdictions to prosecute resident physicians and corporate brokers who finance prohibited reproductive procedures overseas, eliminating safe-harbour incentives inside lax tourist hubs.

Paragraph F: Ultimately, global bio-governance cannot achieve airtight perfection any more than aviation safety or banking oversight eliminates every infraction. Yet weaving supply-chain auditing, whistleblower protection, and mandatory transparency together raises operational barriers substantially—converting isolated peer pressure into verifiable institutional accountability across an interconnected world.`,
        questions: [
          {
            id: 'cd_reading_p39_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'National reproductive laws automatically remain enforceable inside foreign countries where clinics relocate.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A states legal authority stops abruptly at national customs desks, creating regulatory arbitrage.'
          },
          {
            id: 'cd_reading_p39_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Grant suspensions effectively deter privately funded clinics that ignore public academic funding streams.',
            correctAnswer: 'NO',
            explanation: 'Paragraph B notes peer norms hold negligible legal bite over private clinics outside public funding streams.'
          },
          {
            id: 'cd_reading_p39_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Cultural and religious disagreements about embryo moral status hinder unanimous global treaty bans.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C states nations diverge profoundly over early embryos’ moral status, making unanimous bans unattainable.'
          },
          {
            id: 'cd_reading_p39_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'Biotechnology reagent suppliers can help block rogue clinics via enforceable end-user licensing clauses.',
            correctAnswer: 'YES',
            explanation: 'Paragraph D mentions reagent suppliers inserting end-user clauses denying CRISPR vectors lacking accredited ethics review.'
          },
          {
            id: 'cd_reading_p39_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Extraterritorial criminal laws are already used by some nations to deter illicit overseas organ trafficking.',
            correctAnswer: 'YES',
            explanation: 'Paragraph E notes extraterritorial statutes are already deployed against illicit organ trafficking.'
          },
          {
            id: 'cd_reading_p39_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph notes that journal rejections and peer reputation lacked binding power over private clinics?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'B',
            explanation: 'Paragraph B highlights how informal consensus statements, grant suspensions, and journal rejections missed private clinics.'
          },
          {
            id: 'cd_reading_p39_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph suggests pairing public trial registries with insurers and reagent suppliers?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D details registries, malpractice insurers, and reagent supplier end-user clauses.'
          },
          {
            id: 'cd_reading_p39_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph compares imperfect bio-governance realistically to aviation safety and banking oversight?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F notes global bio-governance cannot achieve perfection any more than aviation safety or banking oversight.'
          },
          {
            id: 'cd_reading_p39_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'What is meant by "regulatory arbitrage" in Paragraph A?',
            options: [
              'A. Scientists harmonizing clinical definitions across UN agencies.',
              'B. Relocating restricted procedures to permissive countries with weaker oversight.',
              'C. Paying hospitals higher rates to conduct peer-reviewed trials locally.',
              'D. Banning commercial air travel for expectant parents.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph A defines entrepreneurs denied permits moving hardware to permissive jurisdictions offering lighter licensing oversight.'
          },
          {
            id: 'cd_reading_p39_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'Why might a rigid global criminal moratorium treaty inadvertently backfire?',
            options: [
              'A. It would force all universities to publish raw patient names openly.',
              'B. It could drive compliant science underground while opaque nations refuse inspections.',
              'C. It would cut global demand for fertility insurance immediately.',
              'D. It forbids using CRISPR inside ordinary plant agriculture.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C warns rigid prohibition risks driving compliant researchers underground while rewarding opaque non-signatories.'
          },
          {
            id: 'cd_reading_p39_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'How do extraterritorial domestic statutes strengthen oversight without a global treaty?',
            options: [
              'A. They allow home states to prosecute citizens who arrange barred procedures abroad.',
              'B. They eliminate national sovereignty over local hospitals.',
              'C. They force foreign banks to dissolve private biotechnology startups.',
              'D. They replace scientific peer review with anonymous voting.'
            ],
            correctAnswer: 'A',
            explanation: 'Paragraph E explains home jurisdictions can prosecute resident physicians and brokers financing barred foreign procedures.'
          },
          {
            id: 'cd_reading_p39_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Relocating clinics to lax jurisdictions feeds profitable __________ tourism.',
            correctAnswer: 'fertility',
            explanation: 'Paragraph A: "lucrative \"fertility tourism.\""'
          },
          {
            id: 'cd_reading_p39_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Soft-law proposals advocate mandatory public trial uploading inside a WHO-hosted __________.',
            correctAnswer: 'registry',
            explanation: 'Paragraph D: "World Health Organization-hosted public trial registry".'
          },
          {
            id: 'cd_reading_p39_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: What protection empowers laboratory insiders to expose illicit experiments early?',
            correctAnswer: 'whistleblower protection',
            explanation: 'Paragraph F: "weaving supply-chain auditing, whistleblower protection, and mandatory transparency together".'
          }
        ]
      }
    ]
  }),

  // =========================================================================
  // TEST 40 (ULTRA-HARD / BAND 8-9): cd_reading_p40
  // =========================================================================
  buildAcademicReadingTest({
    id: 'cd_reading_p40',
    testNumber: 40,
    testType: 'practice',
    title: 'CD-IELTS Practice 40: Tidal Bore Dynamics & Estuarine Morphodynamics',
    description:
      'Ultra-Hard (Band 8–9) CD-IELTS Academic Reading practice test: 40 analytical questions across three original academic passages on funnel-shaped bore physics, intertidal salt-marsh sediment trapping, and tidal barrage ecology.',
    passages: [
      {
        passageNumber: 1,
        title: 'Passage 1: Funnel-Shaped Bathymetry and Tidal Bore Physics',
        subtitle: 'How converging shallow estuaries compress ordinary ocean tides into roaring upstream walls of water',
        text: `Paragraph A: Twice daily along most coastlines, rising tides glide imperceptibly inward across wide continental shelves as gentle, hours-long swells. Yet inside scarcely a few dozen specialized estuaries worldwide—most dramatically China’s Qiantang River, Britain’s Severn, and Brazil’s Amazon—incoming tides steepen dramatically into roaring, solitary advancing waves termed tidal bores. Triggered only during peak spring-tide ranges where narrowing coastal channels funnel vast water volumes into progressively shallower beds, these travelling hydraulic jumps surge tens of kilometres inland against prevailing freshwater currents.

Paragraph B: Fluid mechanists classify bore geometry primarily using the dimensionless Froude number, comparing bore propagation speed against natural shallow-water wave velocity determined by water depth. When incoming tidal amplitude remains modest—yielding Froude numbers roughly between 1.0 and 1.3—the leading front forms a smooth, unbroken "undular bore" trailed gracefully by trains of glistening secondary ripples resembling surfing swells. Once steep funnel narrowing and brisk spring tides push Froude ratios past 1.5, crests curl furiously forward and collapse inside frothy turbulence as a violent "breaking bore."

Paragraph C: Steepening hinges upon nonlinear shallow-water physics: because wave celerity scales with the square root of local depth, the slightly deeper crest of an incoming flood tide races steadily faster than the shallower trough ahead of it. Over several kilometres of sandy friction, the lagging front gets overtaken ruthlessly by rising rear water—bunching gentle slopes into a near-vertical advancing wall, exactly analogous to acoustic shockwaves forming ahead of supersonic aircraft.

Paragraph D: Counterintuitively, river channel engineering frequently destroys famous bores unintentionally—or unexpectedly intensifies them. Dredging shipping channels deeper lowers wave steepness by increasing water depth, often erasing delicate undular ripples permanently. Conversely, erecting rigid concrete embankments that strip away wide absorbing mudflats funnels tidal energy tightly inward, boosting bore height dramatically while eroding bridge piers and overturning moored barges previously spared by gently dissipating foreshores.

Paragraph E: Field instrumentation across roaring breaking bores poses formidable logistical hurdles. Acoustic Doppler current profilers anchored mid-channel routinely suffer violent burial beneath shifting dune ripples or impact damage from drifting logs tumbling along turbulent fronts. Researchers increasingly deploy moored stereo-camera rigs alongside airborne LiDAR swathes to chart three-dimensional free-surface turbulence non-invasively as surges thunder beneath elevated viaducts.

Paragraph F: Beyond captivating surfers and coastal tourists, tidal bores exemplify nature’s acute sensitivity to geometric feedback. Adjusting estuarine width, sandbar elevation, or freshwater discharge by modest margins flips quiet rivers across sharp hydrodynamic thresholds—reminding coastal engineers that tidal energy cannot be squeezed without transferring mechanical work violently upstream.`,
        questions: [
          {
            id: 'cd_reading_p40_q1',
            number: 1,
            type: 'true_false_not_given',
            questionText: 'Tidal bores typically appear inside wide, deep open bays experiencing weak neap tides.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph A states they are triggered during peak spring-tide ranges where narrowing channels funnel water into progressively shallower beds.'
          },
          {
            id: 'cd_reading_p40_q2',
            number: 2,
            type: 'true_false_not_given',
            questionText: 'An undular bore displays a smooth unbroken front followed by trailing secondary ripples.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph B describes an undular bore as a smooth unbroken front trailed by trains of secondary ripples.'
          },
          {
            id: 'cd_reading_p40_q3',
            number: 3,
            type: 'true_false_not_given',
            questionText: 'Wave troughs travel markedly faster than deeper flood-tide crests across shallow estuaries.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph C states the deeper crest races steadily faster than the shallower trough ahead of it.'
          },
          {
            id: 'cd_reading_p40_q4',
            number: 4,
            type: 'true_false_not_given',
            questionText: 'Deepening an estuary channel by dredging generally intensifies undular bore steepness.',
            correctAnswer: 'FALSE',
            explanation: 'Paragraph D states dredging deeper lowers wave steepness and often erases delicate undular ripples permanently.'
          },
          {
            id: 'cd_reading_p40_q5',
            number: 5,
            type: 'true_false_not_given',
            questionText: 'Replacing wide mudflats with rigid concrete walls can raise bore height and threaten river structures.',
            correctAnswer: 'TRUE',
            explanation: 'Paragraph D notes rigid embankments funnel energy tightly, boosting bore height and eroding bridge piers.'
          },
          {
            id: 'cd_reading_p40_q6',
            number: 6,
            type: 'true_false_not_given',
            questionText: 'Every Qiantang River bore crest has exceeded fifteen metres in recorded history.',
            correctAnswer: 'NOT GIVEN',
            explanation: 'No specific maximum height figure for Qiantang is given in the passage.'
          },
          {
            id: 'cd_reading_p40_q7',
            number: 7,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Engineers classify bore shapes using the dimensionless __________ number.',
            correctAnswer: 'Froude',
            explanation: 'Paragraph B: "using the dimensionless Froude number".'
          },
          {
            id: 'cd_reading_p40_q8',
            number: 8,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Above ratios of 1.5, collapsing crests form a turbulent __________ bore.',
            correctAnswer: 'breaking',
            explanation: 'Paragraph B: "as a violent \"breaking bore.\""'
          },
          {
            id: 'cd_reading_p40_q9',
            number: 9,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Tide crests overtaking shallow troughs resemble acoustic shockwaves ahead of __________ aircraft.',
            correctAnswer: 'supersonic',
            explanation: 'Paragraph C: "acoustic shockwaves forming ahead of supersonic aircraft".'
          },
          {
            id: 'cd_reading_p40_q10',
            number: 10,
            type: 'fill_blank',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 1: Scientists increasingly map turbulent bore surfaces non-invasively with airborne __________ swathes.',
            correctAnswer: 'LiDAR',
            explanation: 'Paragraph E: "alongside airborne LiDAR swathes".'
          },
          {
            id: 'cd_reading_p40_q11',
            number: 11,
            type: 'multiple_choice',
            questionText: 'Why do submerged acoustic Doppler profilers frequently fail inside breaking bores?',
            options: [
              'A. Salt water dissolves bronze brackets instantaneously.',
              'B. Shifting sand dunes bury instruments and tumbling logs smash them.',
              'C. Sound waves cannot propagate inside shallow river water.',
              'D. Overhead viaducts block GPS satellite transmissions completely.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E cites violent burial beneath shifting dune ripples and impact damage from drifting logs.'
          },
          {
            id: 'cd_reading_p40_q12',
            number: 12,
            type: 'multiple_choice',
            questionText: 'What broader engineering caution closes Paragraph F?',
            options: [
              'A. Tidal bores pose zero hazard to bridges or barges.',
              'B. Compressing estuarine geometry shifts mechanical energy forcefully upstream.',
              'C. Increasing sandbar height invariably stops spring tides completely.',
              'D. Surfers should manage municipal embankment licensing.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F reminds engineers tidal energy cannot be squeezed without transferring mechanical work violently upstream.'
          },
          {
            id: 'cd_reading_p40_q13',
            number: 13,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 1: Between which Froude values does a smooth undular bore typically occur?',
            correctAnswer: '1.0 and 1.3',
            explanation: 'Paragraph B: "yielding Froude numbers roughly between 1.0 and 1.3".'
          }
        ]
      },
      {
        passageNumber: 2,
        title: 'Passage 2: Bore-Driven Sediment Resuspension and Salt-Marsh Stability',
        subtitle: 'Why ferocious periodic turbulence paradoxically nourishes protective intertidal wetlands',
        text: `Paragraph A: Casual observers watching a frothy tidal bore chew at muddy banks instinctively brand the wave a purely destructive agent of coastal erosion. Yet long-term estuarine morphodynamics unveils a far subtler ecological paradox: inside sediment-starved macro-tidal valleys, energetic bores function as indispensable conveyor belts importing suspended marine silt far inland—feeding intertidal salt marshes so they accrete vertically alongside rising sea levels.

Paragraph B: Measuring suspended-sediment concentration before and after bore passage reveals astonishing transient spikes. As intense bed shear stress sweeps beneath the turbulent roller, consolidated clay beds liquefy momentarily, kicking concentrations tenfold to hundredfold higher within seconds. Crucial velocity asymmetry then governs net transport: flood currents immediately trailing the bore race swiftly inland, carrying fine mud high atop elevated marsh platforms where sluggish slack-tide pauses allow particles to settle gently amid dense cordgrass stems before gentler ebb drainage retreats seaward.

Paragraph C: Halophytic marsh vegetation accelerates that vertical accretion cycle through biomechanical trapping. Stiff stems of Spartina and glasswort dampen fluid drag inside canopy interiors, forcing entrained silt out of suspension while subterranean root mats bind fresh ooze tightly against subsequent winter storms. Remarkably, global radiocarbon dating across salt-marsh cores indicates healthy sediment-rich estuaries keep pace comfortably with moderate sea-level rise—storing disproportionate quantities of "blue carbon" locked safely inside oxygen-poor peat sediments.

Paragraph D: Upstream river dams frequently shatter that delicate balance silently. Trapping continental sand behind concrete hydroelectric reservoirs halves fluvial sediment budgets arriving at estuarine mouths. Denied offsetting mineral supply—even as bores continue carving outer marsh fringes—previously self-sustaining mudflats cross critical drowning thresholds, submerging rapidly beneath expanding open-water lagoons and stripping coastal towns of priceless wave-buffering buffers.

Paragraph E: Water-quality specialists simultaneously track dark geochemical side effects tied to violent mixing. Where industrial tanneries, metal smelters, or agro-chemical basins discharged decades of persistent contaminants into quiescent estuarine beds, bore-induced resuspension periodically exhumes buried heavy metals and legacy pesticides back into sunlit water columns—exposing filter-feeding shellfish and migratory shorebirds to episodic toxicity spikes invisible during calm-water compliance sampling.

Paragraph F: Sustainable estuary management therefore abandons tidy static shoreline maps. Preserving dynamic space for periodic turbidity, managing upstream reservoir sediment bypasses, and recognizing marshes as living self-raising seawalls proves vastly cheaper—and ecologically sounder—than pouring ever-taller rigid riprap embankments destined to starve wetlands from behind.`,
        questions: [
          {
            id: 'cd_reading_p40_q14',
            number: 14,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph A from the list below.',
            options: [
              'i. How halophyte plants lock silt and bury blue carbon',
              'ii. The paradox of destructive waves nourishing inland marshes',
              'iii. Re-exposing buried industrial pollutants through mixing',
              'iv. Upstream dams starving downstream wetlands of mineral supply',
              'v. Flood-ebb asymmetry lifting mud onto high marsh platforms',
              'vi. Dynamic sediment planning versus rigid shoreline walls',
              'vii. Eliminating tidal cycles to protect shellfish aquaculture'
            ],
            correctAnswer: 'ii',
            explanation: 'Paragraph A frames the paradox that energetic bores import silt sustaining salt marshes against rising seas.'
          },
          {
            id: 'cd_reading_p40_q15',
            number: 15,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph B from the list below.',
            options: [
              'i. How halophyte plants lock silt and bury blue carbon',
              'ii. The paradox of destructive waves nourishing inland marshes',
              'iii. Re-exposing buried industrial pollutants through mixing',
              'iv. Upstream dams starving downstream wetlands of mineral supply',
              'v. Flood-ebb asymmetry lifting mud onto high marsh platforms',
              'vi. Dynamic sediment planning versus rigid shoreline walls',
              'vii. Eliminating tidal cycles to protect shellfish aquaculture'
            ],
            correctAnswer: 'v',
            explanation: 'Paragraph B explains intense spikes, velocity asymmetry, and slack-tide settling onto marsh platforms.'
          },
          {
            id: 'cd_reading_p40_q16',
            number: 16,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph C from the list below.',
            options: [
              'i. How halophyte plants lock silt and bury blue carbon',
              'ii. The paradox of destructive waves nourishing inland marshes',
              'iii. Re-exposing buried industrial pollutants through mixing',
              'iv. Upstream dams starving downstream wetlands of mineral supply',
              'v. Flood-ebb asymmetry lifting mud onto high marsh platforms',
              'vi. Dynamic sediment planning versus rigid shoreline walls',
              'vii. Eliminating tidal cycles to protect shellfish aquaculture'
            ],
            correctAnswer: 'i',
            explanation: 'Paragraph C describes Spartina stems damping drag, root mats binding ooze, and blue carbon storage.'
          },
          {
            id: 'cd_reading_p40_q17',
            number: 17,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph D from the list below.',
            options: [
              'i. How halophyte plants lock silt and bury blue carbon',
              'ii. The paradox of destructive waves nourishing inland marshes',
              'iii. Re-exposing buried industrial pollutants through mixing',
              'iv. Upstream dams starving downstream wetlands of mineral supply',
              'v. Flood-ebb asymmetry lifting mud onto high marsh platforms',
              'vi. Dynamic sediment planning versus rigid shoreline walls',
              'vii. Eliminating tidal cycles to protect shellfish aquaculture'
            ],
            correctAnswer: 'iv',
            explanation: 'Paragraph D explains hydroelectric dams trapping sediment behind concrete reservoirs, drowning mudflats.'
          },
          {
            id: 'cd_reading_p40_q18',
            number: 18,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph E from the list below.',
            options: [
              'i. How halophyte plants lock silt and bury blue carbon',
              'ii. The paradox of destructive waves nourishing inland marshes',
              'iii. Re-exposing buried industrial pollutants through mixing',
              'iv. Upstream dams starving downstream wetlands of mineral supply',
              'v. Flood-ebb asymmetry lifting mud onto high marsh platforms',
              'vi. Dynamic sediment planning versus rigid shoreline walls',
              'vii. Eliminating tidal cycles to protect shellfish aquaculture'
            ],
            correctAnswer: 'iii',
            explanation: 'Paragraph E warns turbulent resuspension exhumes buried heavy metals and legacy pesticides.'
          },
          {
            id: 'cd_reading_p40_q19',
            number: 19,
            type: 'matching_headings',
            questionText: 'Choose the correct heading for Paragraph F from the list below.',
            options: [
              'i. How halophyte plants lock silt and bury blue carbon',
              'ii. The paradox of destructive waves nourishing inland marshes',
              'iii. Re-exposing buried industrial pollutants through mixing',
              'iv. Upstream dams starving downstream wetlands of mineral supply',
              'v. Flood-ebb asymmetry lifting mud onto high marsh platforms',
              'vi. Dynamic sediment planning versus rigid shoreline walls',
              'vii. Eliminating tidal cycles to protect shellfish aquaculture'
            ],
            correctAnswer: 'vi',
            explanation: 'Paragraph F champions dynamic sediment bypasses and living marshes over rigid riprap embankments.'
          },
          {
            id: 'cd_reading_p40_q20',
            number: 20,
            type: 'yes_no_not_given',
            questionText: 'Tidal bore passage can raise suspended-sediment concentration more than tenfold within seconds.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B states bed shear stress kicks concentrations tenfold to hundredfold higher within seconds.'
          },
          {
            id: 'cd_reading_p40_q21',
            number: 21,
            type: 'yes_no_not_given',
            questionText: 'Blue carbon decomposes rapidly inside oxygen-rich salt-marsh peat layers.',
            correctAnswer: 'NO',
            explanation: 'Paragraph C describes blue carbon locked safely inside oxygen-poor peat sediments.'
          },
          {
            id: 'cd_reading_p40_q22',
            number: 22,
            type: 'yes_no_not_given',
            questionText: 'Upstream concrete reservoirs increase the natural sand supply arriving at estuarine mouths.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D states reservoirs halve fluvial sediment budgets arriving at estuarine mouths.'
          },
          {
            id: 'cd_reading_p40_q23',
            number: 23,
            type: 'yes_no_not_given',
            questionText: 'Routine calm-water compliance sampling always detects legacy toxins exhumed during bore events.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E notes episodic toxicity spikes are invisible during calm-water compliance sampling.'
          },
          {
            id: 'cd_reading_p40_q24',
            number: 24,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Mud settles gently onto elevated platforms during sluggish __________ pauses.',
            correctAnswer: 'slack-tide',
            explanation: 'Paragraph B: "sluggish slack-tide pauses allow particles to settle gently".'
          },
          {
            id: 'cd_reading_p40_q25',
            number: 25,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Dense __________ and glasswort stems slow water inside marsh canopies.',
            correctAnswer: 'Spartina',
            explanation: 'Paragraph C: "Stiff stems of Spartina and glasswort dampen fluid drag".'
          },
          {
            id: 'cd_reading_p40_q26',
            number: 26,
            type: 'summary_completion',
            questionText: 'Complete the note using NO MORE THAN TWO WORDS from Passage 2: Rigid coastal __________ defences risk starving living salt marshes behind them.',
            correctAnswer: 'riprap embankments',
            explanation: 'Paragraph F: "ever-taller rigid riprap embankments destined to starve wetlands from behind".'
          }
        ]
      },
      {
        passageNumber: 3,
        title: 'Passage 3: Tidal Barrages Versus Migratory Fish Acoustics',
        subtitle: 'Evaluating ultra-predictable zero-carbon electricity against severe estuarine biodiversity trade-offs',
        text: `Paragraph A: Unlike intermittent wind gusts or cloud-shaded solar arrays, tidal energy follows celestial lunar gravity with mathematical certainty centuries ahead. Proponents of colossal concrete tidal barrages—spanning whole macro-tidal estuaries with sluice gates and low-head bulb turbines—champion gigawatt-scale, zero-carbon baseload output lasting well over a century. Yet virtually every major barrage blueprint triggers fierce collision between climate decarbonization targets and statutory estuarine wetland protection.

Paragraph B: Blocking an estuary cross-section radically truncates natural intertidal range. Operating in classic ebb-generation mode—impounding high tide inside an upstream basin before releasing water seaward through turbines—permanently halves vertical tidal excursions behind the wall. Mudflats previously exposed twice daily for hours stay chronically submerged or waterlogged, wiping out rich benthic invertebrate carpets feeding hundreds of thousands of migrating wading birds along international flyways.

Paragraph C: Migratory fish confront equally treacherous mechanical and sensory gauntlets. Diadromous salmon, shad, and European eels moving between freshwater spawning gravels and open ocean must traverse roaring turbine intakes where spinning runner blades and sudden barometric pressure drops rupture delicate swim bladders. Even newer "fish-friendly" helical runners leave survivors disoriented inside roaring acoustic plumes exceeding background estuarine soundscapes by thirty decibels—masking vital navigational cues guiding juvenile fry upstream.

Paragraph D: Acoustic deterrent arrays attempt to steer fish gently clear of turbine drafts using high-frequency sonar pulses or illuminated bubble curtains. Empirical telemetry reveals mixed fidelity: hearing-specialist shad recoil reliably from modulated tonal curtains, whereas benthic eels—nearly deaf to upper frequencies—glide straight into intake chutes unless slowed physically by fine bar screens whose narrow gaps clog rapidly with estuarine seaweed debris.

Paragraph E: Seeking clean power without walling off living rivers, marine engineers increasingly champion unimpounded tidal lagoons and submerged free-stream kinetic arrays. Off-shore coastal lagoons enclose only a modest semicircular crescent rather than severing entire salmon estuaries, while seabed-mounted axial turbines harvest kinetic currents openly without altering water levels or trapping sediment—sacrificing peak energy density yet preserving uninterrupted ecological corridors.

Paragraph F: The policy choice crystallizes a mature sustainability dilemma: even genuinely low-carbon electricity carries localized irreversible ecological prices. Evaluating gigawatt barrages honestly requires accounting side by side for avoided atmospheric carbon alongside vanished flyways, altered bore heritage, and migrating fish mortality—treating zero-carbon status as a crucial input rather than an unconditional exemption from environmental scrutiny.`,
        questions: [
          {
            id: 'cd_reading_p40_q27',
            number: 27,
            type: 'yes_no_not_given',
            questionText: 'Tidal energy output is inherently less predictable centuries ahead than wind power.',
            correctAnswer: 'NO',
            explanation: 'Paragraph A contrasts intermittent wind/solar with tidal energy following lunar gravity with mathematical certainty centuries ahead.'
          },
          {
            id: 'cd_reading_p40_q28',
            number: 28,
            type: 'yes_no_not_given',
            questionText: 'Ebb-generation tidal barrages permanently cut vertical tidal range inside upstream basins roughly in half.',
            correctAnswer: 'YES',
            explanation: 'Paragraph B states ebb-generation mode permanently halves vertical tidal excursions behind the wall.'
          },
          {
            id: 'cd_reading_p40_q29',
            number: 29,
            type: 'yes_no_not_given',
            questionText: 'Sudden barometric pressure drops inside turbine intakes pose hazards to fish swim bladders.',
            correctAnswer: 'YES',
            explanation: 'Paragraph C notes sudden barometric pressure drops rupture delicate swim bladders.'
          },
          {
            id: 'cd_reading_p40_q30',
            number: 30,
            type: 'yes_no_not_given',
            questionText: 'High-frequency acoustic deterrents steer European eels safely away from turbines just as effectively as shad.',
            correctAnswer: 'NO',
            explanation: 'Paragraph D says shad recoil reliably whereas nearly deaf benthic eels glide straight into intake chutes.'
          },
          {
            id: 'cd_reading_p40_q31',
            number: 31,
            type: 'yes_no_not_given',
            questionText: 'Free-stream kinetic turbines deliver higher peak energy density per kilometre than full-estuary barrages.',
            correctAnswer: 'NO',
            explanation: 'Paragraph E notes free-stream arrays preserve corridors while "sacrificing peak energy density".'
          },
          {
            id: 'cd_reading_p40_q32',
            number: 32,
            type: 'matching_information',
            questionText: 'Which paragraph explains why mudflat submergence harms migrating wading birds?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'B',
            explanation: 'Paragraph B notes chronically submerged mudflats wipe out benthic invertebrates feeding migrating wading birds.'
          },
          {
            id: 'cd_reading_p40_q33',
            number: 33,
            type: 'matching_information',
            questionText: 'Which paragraph highlights practical seaweed-clogging limits on physical fish bar screens?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'D',
            explanation: 'Paragraph D states narrow bar screens guiding eels clog rapidly with estuarine seaweed debris.'
          },
          {
            id: 'cd_reading_p40_q34',
            number: 34,
            type: 'matching_information',
            questionText: 'Which paragraph rejects treating low-carbon status as an automatic bypass of ecological scrutiny?',
            options: ['A', 'B', 'C', 'D', 'E', 'F'],
            correctAnswer: 'F',
            explanation: 'Paragraph F concludes zero-carbon status is a crucial input rather than an unconditional exemption from environmental scrutiny.'
          },
          {
            id: 'cd_reading_p40_q35',
            number: 35,
            type: 'multiple_choice',
            questionText: 'Beyond blade strikes, how do "fish-friendly" helical runners still impair juvenile fish?',
            options: [
              'A. They freeze surface mudflats throughout summer.',
              'B. Roaring acoustic plumes drown out vital upstream navigation cues.',
              'C. They lower water salinity permanently inside freshwater rivers.',
              'D. They illuminate deep sediment with ultraviolet radiation.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph C states acoustic plumes thirty decibels above background mask navigational cues guiding juvenile fry upstream.'
          },
          {
            id: 'cd_reading_p40_q36',
            number: 36,
            type: 'multiple_choice',
            questionText: 'What principal ecological advantage do coastal lagoons and kinetic turbines hold over estuary barrages?',
            options: [
              'A. They eliminate all turbine blades completely.',
              'B. They preserve open estuarine water levels, sediment flow, and migratory corridors.',
              'C. They generate tenfold greater electricity during neap tides.',
              'D. They deepen tidal bores artificially inland.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph E explains lagoons avoid severing whole estuaries and kinetic turbines avoid altering water levels or trapping sediment.'
          },
          {
            id: 'cd_reading_p40_q37',
            number: 37,
            type: 'multiple_choice',
            questionText: 'According to Paragraph F, how should policymakers weigh giant tidal barrages honestly?',
            options: [
              'A. Approve every zero-carbon project regardless of local species loss.',
              'B. Balance avoided carbon directly against lost flyways, bore heritage, and fish mortality.',
              'C. Ban lunar gravity modeling inside public environmental assessments.',
              'D. Prioritize tourist surfing waves over global electricity grids.'
            ],
            correctAnswer: 'B',
            explanation: 'Paragraph F says evaluate avoided atmospheric carbon alongside vanished flyways, altered bore heritage, and fish mortality.'
          },
          {
            id: 'cd_reading_p40_q38',
            number: 38,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Barrages typically operate in __________ mode, holding high tide behind concrete walls.',
            correctAnswer: 'ebb-generation',
            explanation: 'Paragraph B: "Operating in classic ebb-generation mode".'
          },
          {
            id: 'cd_reading_p40_q39',
            number: 39,
            type: 'fill_blank',
            questionText: 'Complete the summary using NO MORE THAN TWO WORDS from Passage 3: Engineers pair sonar pulses with illuminated __________ to deter fish from turbine drafts.',
            correctAnswer: 'bubble curtains',
            explanation: 'Paragraph D: "high-frequency sonar pulses or illuminated bubble curtains".'
          },
          {
            id: 'cd_reading_p40_q40',
            number: 40,
            type: 'short_answer',
            questionText: 'Answer using NO MORE THAN THREE WORDS from Passage 3: By how many decibels can turbine noise exceed natural estuarine soundscapes?',
            correctAnswer: 'thirty decibels',
            explanation: 'Paragraph C: "exceeding background estuarine soundscapes by thirty decibels".'
          }
        ]
      }
    ]
  })
];
