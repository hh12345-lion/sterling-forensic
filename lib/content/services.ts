export type Service = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  shortDescription: string;
  sections: { heading: string; content: string[] }[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "forensic-accounting",
    title: "Forensic Accounting",
    // Previous metaTitle: "Forensic Accounting UK | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Forensic Accountant & Forensic Audit UK",
    // Previous metaDescription: "Independent forensic accounting for UK disputes and investigations: financial record analysis, fraud investigation, loss quantification, and expert witness support."
    metaDescription:
      "Forensic accountant for solicitors and businesses: forensic accounting and forensic audit, fraud investigation, loss quantification and expert witness reports.",
    shortDescription:
      "Independent forensic accounting analysis for UK litigation, disputes, and investigations.",
    sections: [
      {
        heading: "Forensic Accounting Services",
        content: [
          "Sterling Forensic provides independent forensic accounting services for solicitors, businesses, and insurers. Forensic accounting applies accounting, auditing, and investigative skills to disputes and investigations where financial evidence is required, from preliminary case assessment to CPR Part 35 expert witness reports.",
          "Our forensic accounting work spans commercial disputes, shareholder oppression claims, business valuations, loss and damages quantification, fraud investigation, construction quantum, family financial remedy, insolvency, and regulatory proceedings. Every instruction is led by a senior forensic accountant with direct court experience.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "Financial record review and analysis",
          "Dispute support and loss quantification",
          "Business and share valuations",
          "Shareholder dispute fair value analysis",
          "Fraud investigation under legal professional privilege",
          // Previous: "Expert witness report preparation (CPR Part 35, FPR Part 25, CrPR Part 33)",
          "Expert witness report preparation (CPR Part 35, FPR Part 25, Criminal Procedure Rules Part 19)",
          "Preliminary assessments and advisory memoranda",
          "Joint expert meetings and oral evidence",
        ],
      },
      {
        heading: "When to Instruct a Forensic Accountant",
        content: [
          "Instruct a forensic accountant when a dispute or investigation involves quantification of financial loss, business valuation, analysis of financial records, or specialist accounting evidence that cannot be addressed by a generalist accountant or auditor.",
          "Early instruction allows assessment of whether expert evidence is warranted, identifies the financial issues that will determine the outcome, and can prevent wasted costs where the numbers do not support the claim.",
        ],
      },
      // Added 2026-12-21 from Keyword Planner ("forensic accountant", "forensic audit", "forensic accountant cost").
      {
        heading: "What Does a Forensic Accountant Do?",
        content: [
          "A forensic accountant examines financial records to answer a specific question in a dispute or investigation: how much was lost, what a business or shareholding is worth, where money went, or whether the figures put forward by the other side stand up.",
          "The work usually moves through three stages: a preliminary review to identify the financial issues and the records needed, detailed analysis of those records, and a written report. Where proceedings are issued, the forensic accountant may act as an expert witness, giving independent evidence to the court.",
        ],
      },
      {
        heading: "Forensic Audit and Statutory Audit",
        content: [
          "A statutory audit gives an opinion on whether a company's financial statements as a whole show a true and fair view. It is planned around materiality and sampling, and it is not designed to find every irregularity.",
          "A forensic audit is a targeted examination of specific transactions, accounts or periods where something is suspected to be wrong. It looks at the underlying documents in detail, records how each conclusion was reached, and is prepared to a standard that can be relied on in legal proceedings.",
        ],
      },
      {
        heading: "How Forensic Accountant Fees Are Structured",
        content: [
          "Fees are usually charged at hourly rates that depend on the seniority of the people doing the work, or as a fixed fee for a defined stage such as a preliminary assessment. We give a fee estimate at the outset, based on the scope in the letter of instruction.",
          "The main cost drivers are the volume and condition of the records, the number of issues and periods to be analysed, the deadlines set by the court, and whether a joint expert meeting or oral evidence is needed. In civil proceedings the court can limit the amount of expert fees one party may recover from another, so agreeing scope and budget early matters.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between forensic accounting and audit?",
        answer:
          "An audit provides an opinion on whether financial statements present a true and fair view. Forensic accounting applies accounting expertise to specific disputed financial issues: quantifying loss, valuing businesses, investigating fraud, and preparing expert witness evidence for court proceedings under CPR Part 35.",
      },
      {
        question: "Does Sterling Forensic provide forensic accounting for shareholder disputes?",
        answer:
          "Yes. Shareholder disputes under s994 Companies Act 2006 are a core part of our practice. We provide fair value valuations, assess minority discount arguments, and accept party-appointed and Single Joint Expert appointments.",
      },
      {
        question: "What does a forensic accountant do?",
        answer:
          "A forensic accountant analyses financial records to answer specific questions in disputes and investigations, such as quantifying loss, valuing a business, tracing funds or investigating suspected fraud, and can give independent expert evidence to a court.",
      },
      {
        question: "What is a forensic audit?",
        answer:
          "A forensic audit is a detailed examination of specific transactions, accounts or periods where irregularities are suspected, carried out to a standard that can be relied on in legal proceedings. Unlike a statutory audit, it is not based on materiality and sampling across the whole financial statements.",
      },
      {
        question: "How much does a forensic accountant cost?",
        answer:
          "It depends on the scope: the volume of records, the number of issues, the deadlines and whether court attendance is needed. Work is usually charged at hourly rates or as a fixed fee for a defined stage, and we provide an estimate before starting.",
      },
      {
        question: "Can forensic accounting support be provided under legal professional privilege?",
        answer:
          "Yes. Fraud investigations and preliminary dispute assessments are frequently instructed via solicitors to preserve legal professional privilege over the analysis and resulting report.",
      },
    ],
  },
  {
    slug: "expert-witness",
    title: "Expert Witness Reports",
    // Previous metaTitle: "Forensic Accountant Expert Witness UK | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Forensic Accountant Expert Witness UK",
    // Previous metaDescription: "CPR Part 35, FPR Part 25, and CrPR Part 33 expert witness reports for UK civil, family, and criminal proceedings."
    metaDescription:
      "Forensic accountant and financial expert witness reports under CPR Part 35, FPR Part 25 and Criminal Procedure Rules Part 19 for civil, family and criminal cases.",
    shortDescription:
      "Court-ready expert witness reports for civil, family, and criminal proceedings.",
    sections: [
      {
        heading: "Expert Witness Services",
        content: [
          "Sterling Forensic provides expert witness reports designed for judges, not accountants. Our reports set out clear reasoning, transparent methodology, and findings that withstand cross-examination under CPR Part 35, FPR Part 25, or Part 19 of the Criminal Procedure Rules as appropriate.",
          // Previously cited "CrPR Part 33"; expert evidence is Part 19 of the Criminal Procedure Rules (Part 33 covers confiscation).
          "We accept party-appointed and Single Joint Expert (SJE) appointments across commercial litigation, family financial remedy proceedings, personal injury, construction quantum, and criminal matters.",
        ],
      },
      {
        heading: "Expert Witness in Disputes and Valuations",
        content: [
          "Sterling Forensic expert witnesses are instructed across the full range of forensic accounting disputes: commercial litigation, shareholder oppression proceedings, business valuation in financial remedy, loss and damages quantification, construction quantum, fraud and asset tracing, insolvency, and regulatory enforcement.",
          "Our expert evidence addresses the financial questions that determine outcome: fair value in shareholder disputes, maintainable earnings in business valuations, but-for loss in contractual claims, and overhead recovery in construction disputes.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "CPR Part 35 reports for High Court, County Court, and TCC proceedings",
          "FPR Part 25 reports for financial remedy and ancillary relief",
          // Previous: "CrPR Part 33 reports for criminal proceedings",
          "Criminal Procedure Rules Part 19 reports for criminal proceedings",
          "Expert evidence in commercial disputes, valuations, and loss quantification",
          "Shareholder dispute fair value reports (s994 Companies Act 2006)",
          "Joint expert meetings and written questions under CPR 35.6",
          "Oral evidence at trial, FDR, and arbitration",
        ],
      },
      // Added 2026-12-21
      {
        heading: "Choosing a Forensic Accountant Expert Witness",
        content: [
          "A financial expert witness should have practical experience of the specific issue in the case, such as valuation, loss of profits or fraud, as well as experience of writing reports for court. The expert must be independent of the parties and free of conflicts, and should be able to meet the court timetable.",
          "The expert's overriding duty is to the court. A good report explains its methodology in plain terms, sets out the assumptions it relies on, and deals openly with points that do not support the instructing party.",
        ],
      },
    ],
    faqs: [
      {
        question: "What court rules do Sterling Forensic expert reports comply with?",
        answer:
          // Previous: "...and CrPR Part 33 for criminal proceedings, as appropriate to the instruction.",
          "Our reports comply with CPR Part 35 for civil proceedings, FPR Part 25 for family proceedings, and Part 19 of the Criminal Procedure Rules for criminal proceedings, as appropriate to the instruction.",
      },
      {
        question: "Does Sterling Forensic accept Single Joint Expert appointments?",
        answer:
          "Yes. We accept SJE appointments in commercial disputes, family proceedings, and construction quantum matters. We confirm availability and realistic timelines at the outset.",
      },
      {
        question: "What is the difference between a party-appointed expert and a single joint expert?",
        answer:
          "A party-appointed expert is instructed by one side; each party may then have its own expert. A single joint expert is instructed by both parties together, often at the direction of the court, to give one opinion on an issue. Either way, the expert's duty is to the court.",
      },
      {
        question: "When should a solicitor instruct an expert witness?",
        answer:
          "Instruct as early as possible when financial quantification, business valuation, or specialist accounting analysis is required. Early instruction allows assessment of whether expert evidence is warranted before significant costs are incurred.",
      },
      {
        question: "Does Sterling Forensic provide expert witness evidence in shareholder disputes?",
        answer:
          "Yes. We provide party-appointed and Single Joint Expert evidence on fair value, minority discount, and loss quantification in s994 Companies Act 2006 proceedings and related commercial litigation.",
      },
      {
        question: "Does Sterling Forensic quantify loss and damages as an expert witness?",
        answer:
          "Yes. Loss and damages quantification, including loss of profits, consequential loss, and business interruption, is a core expert witness instruction. We prepare CPR Part 35 reports establishing a but-for baseline and applying appropriate methodology.",
      },
    ],
  },
  {
    slug: "fraud-investigation",
    title: "Fraud Investigation",
    // Previous metaTitle: "Fraud Investigation | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Fraud Investigation Services UK",
    // Previous metaDescription: "Independent fraud investigation services for solicitors and businesses, conducted under legal professional privilege."
    metaDescription:
      "Forensic fraud investigation services for solicitors and businesses: procurement, employee and commercial fraud, investigated under legal professional privilege.",
    shortDescription:
      "LPP-protected fraud investigations for solicitors and businesses.",
    sections: [
      {
        heading: "Fraud Investigation Services",
        content: [
          "Sterling Forensic conducts independent financial investigations for solicitors and businesses who suspect fraud, embezzlement, or financial irregularities. Investigations are typically instructed via solicitors to preserve legal professional privilege.",
          "We analyse financial records, identify patterns of irregular transactions, trace fund flows, and quantify total loss to provide the evidential foundation for civil recovery and freezing injunction applications.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "Procurement and expense fraud investigation",
          "Employee dishonesty and embezzlement",
          "Management override of controls",
          "Multi-site and multi-year loss reconstruction",
          "Reports for civil recovery proceedings",
        ],
      },
      // Added 2026-12-21 ("fraud investigation" search volume up sharply)
      {
        heading: "Types of Fraud We Investigate",
        content: [
          "Procurement fraud, including collusion with suppliers, fictitious suppliers, inflated invoices and kickbacks.",
          "Employee fraud, including payroll fraud, expense fraud and diversion of customer receipts.",
          "Management fraud, including manipulation of management accounts, override of controls and undisclosed related-party transactions.",
          "Commercial fraud between businesses, including misrepresentation in sales of businesses and false financial information given to lenders or investors.",
        ],
      },
      {
        heading: "How a Fraud Investigation Works",
        content: [
          "The investigation is usually scoped with the client's solicitors, so the work and the report are covered by legal professional privilege. The first steps are to secure the relevant records and data, and to agree the questions the investigation must answer.",
          "We then analyse the accounting records, bank data and supporting documents, testing transactions against what would be expected and identifying the pattern, period and amount of any loss. Interviews and decisions on legal action remain with the client and its lawyers; our role is to establish what the financial evidence shows.",
        ],
      },
      {
        heading: "From Investigation to Recovery",
        content: [
          "Findings can support a civil claim to recover the loss, an application for a freezing injunction, an insurance claim, or a decision to report the matter to the police. Where the funds have been moved on, the investigation often continues into asset tracing.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why instruct a forensic accountant via solicitors for fraud investigations?",
        answer:
          "Instructing via solicitors preserves legal professional privilege over the investigation and report, preventing premature disclosure and allowing assessment of case strength before proceedings are commenced.",
      },
      {
        question: "How long does a fraud investigation take?",
        answer:
          "It depends on the number of transactions, periods and entities involved and on how quickly records can be obtained. A preliminary review can often be completed quickly to show whether a fuller investigation is justified; we agree scope and a timetable at the outset.",
      },
      {
        question: "Should suspected fraud be reported to the police?",
        answer:
          "That is a decision for the business and its lawyers. A forensic investigation can run alongside or before a report, and helps establish the facts and the amount of any loss so the right course can be chosen.",
      },
      {
        question: "What records does a fraud investigation require?",
        answer:
          "We typically require bank statements, purchase and sales ledgers, expense records, payroll data, and vendor master files. The scope is defined in the letter of instruction based on the suspected fraud mechanism.",
      },
      {
        question: "Can investigation findings support a freezing injunction?",
        answer:
          "Yes. Our investigation reports are designed to provide the evidential basis for freezing injunction applications, identifying misappropriated funds and traceable assets.",
      },
    ],
  },
  {
    slug: "asset-tracing",
    title: "Asset Tracing",
    // Previous metaTitle: "Asset Tracing | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Asset Tracing & Recovery Services UK",
    // Previous metaDescription: "Forensic asset tracing services following misappropriated funds through corporate structures and bank accounts."
    metaDescription:
      "Forensic asset tracing and recovery support: following funds through bank accounts, companies and overseas structures, with reports for freezing and disclosure orders.",
    shortDescription:
      "Forensic tracing of funds and assets through corporate structures.",
    sections: [
      {
        heading: "Asset Tracing Services",
        content: [
          "Sterling Forensic traces misappropriated funds and assets through bank accounts, corporate structures, connected entities, and offshore arrangements. Asset tracing is typically undertaken as part of a fraud investigation instructed via solicitors under legal professional privilege.",
          "Our tracing reports identify where funds have been diverted, what assets may be available for recovery, and the corporate or individual recipients of misappropriated monies.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "Bank account and payment flow analysis",
          "Connected party and related entity tracing",
          "Corporate structure mapping",
          "Identification of recoverable assets",
          "Support for civil recovery and enforcement",
        ],
      },
      // Added 2026-12-21 ("asset tracing" ~100-1,000 searches/month; services/company/international terms)
      {
        heading: "How Asset Tracing Works",
        content: [
          "Asset tracing starts with a known loss: money that has been taken, diverted or not accounted for. Using bank statements, payment records and accounting data, we follow each payment from account to account and into the assets it was used to buy, recording the evidence for every step.",
          "Where misappropriated money has been mixed with other funds, English law applies tracing rules to decide what can be claimed. We can model the flows on more than one basis, such as first in, first out or the lowest intermediate balance, so that the legal team can see how each approach affects the amount that can be traced.",
        ],
      },
      {
        heading: "Asset Recovery and Court Orders",
        content: [
          "Tracing evidence is often used to support applications for freezing injunctions, which stop assets being moved before judgment, and for disclosure orders that require banks or other third parties to provide records. As new records are disclosed, the tracing analysis is updated.",
          "After judgment, the same analysis helps target enforcement at assets that can actually be recovered.",
        ],
      },
      {
        heading: "International and Offshore Asset Tracing",
        content: [
          "Funds are frequently moved through overseas bank accounts and companies. We map ownership and control using company registries and the documents obtained in the case, and work with the client's lawyers and, where needed, lawyers in other countries to obtain records from abroad.",
          "Public information about overseas companies and accounts varies widely between countries, so the report sets out clearly what has been established and what remains unknown.",
        ],
      },
      {
        heading: "What an Asset Tracing Report Contains",
        content: [
          "A tracing report usually includes a summary of the funds traced, flow diagrams and supporting schedules, the sources relied on, the assumptions and tracing basis used, and any gaps in the records. It is written so that it can be relied on in court.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between fraud investigation and asset tracing?",
        answer:
          "Fraud investigation establishes whether fraud occurred and quantifies the loss. Asset tracing follows the diverted funds to identify where they went and what assets may be recovered. The two are frequently undertaken together.",
      },
      {
        question: "What is asset tracing?",
        answer:
          "Asset tracing is the process of following misappropriated or hidden money through bank accounts, companies and transactions to identify where it went and what assets it was turned into, so that it can be recovered.",
      },
      {
        question: "Can assets be traced overseas?",
        answer:
          "Often, yes, although it depends on the records that can be obtained. We trace funds through overseas accounts and companies using disclosed records and public registries, working with lawyers in the relevant countries where needed.",
      },
      {
        question: "What records are needed for asset tracing?",
        answer:
          "Typically bank statements for the accounts involved, payment and accounting records, and company information for the entities that received funds. Further records are often obtained during the case through disclosure orders.",
      },
      {
        question: "Can Sterling Forensic trace funds through multiple corporate entities?",
        answer:
          "Yes. We map intercompany transactions, director loan accounts, and connected party payments to follow fund flows through complex corporate structures.",
      },
      {
        question: "How long does an asset tracing exercise take?",
        answer:
          "Timeline depends on the number of accounts, entities, and transaction volume. We provide a fee estimate and realistic timeline at the outset based on the scope defined in the letter of instruction.",
      },
    ],
  },
  {
    slug: "business-valuation",
    title: "Business Valuation",
    // Previous metaTitle: "Business Valuation | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Forensic Business Valuation Expert UK",
    // Previous metaDescription: "Independent business and share valuations for commercial disputes, family proceedings, and shareholder disputes."
    metaDescription:
      "Forensic business and share valuations for disputes: valuation methods, fair value in shareholder claims, minority discounts and family financial remedy valuations.",
    shortDescription:
      "Independent valuations for disputes, family proceedings, and shareholder claims.",
    sections: [
      {
        heading: "Business Valuation Services",
        content: [
          "Sterling Forensic provides independent business and share valuations for commercial disputes, family financial remedy proceedings, shareholder disputes under s994 Companies Act, and partnership dissolution.",
          "We apply maintainable earnings methodology, sector-specific multiples, and transparent discount reasoning adjusted for personal vs transferable goodwill where appropriate.",
        ],
      },
      {
        heading: "Valuations in Disputes",
        content: [
          "Business valuations are frequently the central financial issue in UK disputes. Sterling Forensic values businesses and shareholdings for shareholder oppression proceedings, financial remedy, partnership dissolution, M&A warranty claims, and general commercial litigation where the value of an interest determines quantum.",
          "We apply maintainable earnings methodology with transparent multiple and discount reasoning, adjusted for personal vs transferable goodwill, minority status, and lack of marketability where appropriate to the instruction.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "Shareholder dispute valuations (s994 fair value)",
          "Family financial remedy business valuations",
          "Partnership and LLP dissolution valuations",
          "Professional practice valuations",
          "Minority discount and lack of marketability analysis",
          "Valuations for M&A warranty and indemnity disputes",
          "Expert witness valuations under CPR Part 35 and FPR Part 25",
        ],
      },
      // Added 2026-12-21 ("forensic valuation methods", "business valuation disputes")
      {
        heading: "Forensic Valuation Methods",
        content: [
          "Income-based methods value a business on its future earnings or cash flows: maintainable earnings multiplied by an appropriate multiple, or a discounted cash flow model where reliable forecasts exist.",
          "Market-based methods compare the business with prices paid for similar businesses or shares. Asset-based methods value the net assets, and are more suited to property and investment companies or businesses that are not profitable.",
          "The basis of value matters as much as the method. In a shareholder dispute the court may order a buy-out at fair value, which often means a pro rata share without a minority discount; in other contexts a minority or marketability discount may be appropriate. We explain the method, the basis and every adjustment so that the court can follow the reasoning.",
        ],
      },
    ],
    faqs: [
      {
        question: "What valuation methodology does Sterling Forensic use?",
        answer:
          "We typically apply maintainable earnings methodology using EBITDA or EBIT multiples, adjusted for normalised earnings, with clear reasoning on the multiple applied and any discount for minority status or lack of marketability.",
      },
      {
        question: "What are the main forensic valuation methods?",
        answer:
          "Income-based methods (maintainable earnings or discounted cash flow), market-based methods (comparable transactions) and asset-based methods (net assets). The right method depends on the business and the purpose of the valuation, and the basis of value, such as fair value or market value, affects whether discounts apply.",
      },
      {
        question: "How is personal goodwill treated in a business valuation?",
        answer:
          "Personal goodwill attaches to the individual practitioner and is typically excluded from matrimonial or partnership assets. We assess the split based on client concentration, contractual arrangements, and sector-specific benchmarks.",
      },
      {
        question: "Does Sterling Forensic value professional practices?",
        answer:
          "Yes. We value dental practices, law firms, accountancy practices, and other professional partnerships using sector-specific multiples of recurring fee income.",
      },
      {
        question: "How are valuations used in shareholder disputes?",
        answer:
          "In s994 Companies Act 2006 proceedings, the court may order a fair value buy-out. The forensic accountant values the shareholding on a fair value basis, typically without minority discount, and provides expert evidence on maintainable earnings, multiples, and discount arguments.",
      },
    ],
  },
  {
    slug: "construction-quantum",
    title: "Construction Quantum",
    // Previous metaTitle: "Construction Quantum Forensic Accountant UK | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Construction Quantum Forensic Accountant",
    // Previous metaDescription: "Financial accounting expert evidence for construction disputes, TCC proceedings, and adjudication."
    metaDescription:
      "Forensic accountant for construction quantum: head office overhead recovery, loss of profit and prolongation costs for TCC proceedings and adjudication.",
    shortDescription:
      "Financial accounting expert evidence for construction quantum claims.",
    sections: [
      {
        heading: "Construction Quantum Services",
        content: [
          "Sterling Forensic provides forensic accounting support in construction disputes: overhead recovery analysis, loss of profit on contract, prolongation costs, and disruption cost assessment from a financial accounting perspective.",
          "We work alongside quantity surveyors and delay analysts where required, applying CPR Part 35 standards to financial accounting aspects of quantum claims in TCC proceedings and adjudication.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "Head office overhead recovery (Emden and Hudson formula analysis)",
          "Loss of profit on contract and remaining works",
          "Prolongation cost financial accounting review",
          "Disruption cost assessment",
          "Retention release and final account disputes",
        ],
      },
      // Added 2026-12-21 (page already ranks around position 17)
      {
        heading: "When to Involve a Forensic Accountant in a Construction Claim",
        content: [
          "A forensic accountant adds most where a claim depends on the contractor's own financial records: head office overheads, lost profit on other work, or the actual cost of delay and disruption. The quantity surveyor values the works; the forensic accountant tests whether the costs and losses claimed are supported by the accounts.",
          "Involving the forensic accountant before the claim is submitted, or early in an adjudication, helps make sure the records needed to prove the claim are identified and preserved.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the forensic accountant's role in a construction dispute?",
        answer:
          "The forensic accountant addresses financial accounting aspects of the claim: overhead recovery methodology, loss of profit calculations, treatment of costs in financial accounts, and whether claimed costs are supported by records.",
      },
      {
        question: "What is the Emden formula and why is it disputed?",
        answer:
          "The Emden formula calculates head office overhead recovery using actual company overhead and turnover data. It is frequently disputed because it can produce different results to the Hudson formula or contract rates. We assess which methodology is appropriate.",
      },
      {
        question: "Can Sterling Forensic assist with adjudication?",
        answer:
          "Yes. We provide financial accounting expert evidence for adjudication, including preliminary assessments within the 28-day adjudication timetable.",
      },
    ],
  },
  {
    slug: "loss-quantification",
    title: "Loss & Damages Quantification",
    // Previous metaTitle: "Loss and Damages Quantification UK | Sterling Forensic" (the layout adds the brand again)
    metaTitle: "Damages Quantification & Loss of Profits",
    // Previous metaDescription: "Quantification of loss and damages, loss of profits, and consequential loss for commercial and contractual disputes."
    metaDescription:
      "Damages quantification by forensic accountants: loss of profits, consequential loss and business interruption, with expert reports for commercial disputes.",
    shortDescription:
      "Loss and damages, loss of profits, and consequential loss quantification for UK commercial disputes.",
    sections: [
      {
        heading: "Loss & Damages Quantification",
        content: [
          "Sterling Forensic quantifies loss and damages in commercial and contractual disputes, including loss of profits, loss of opportunity, consequential loss, and business interruption. Our analysis establishes a robust but-for baseline and applies appropriate methodology to the specific facts.",
          "We provide CPR Part 35 expert witness reports for breach of contract claims, warranty disputes, supply agreement breaches, shareholder disputes, and franchise termination claims.",
        ],
      },
      {
        heading: "Loss and Damages in Disputes",
        content: [
          "Loss and damages quantification sits at the heart of most commercial disputes. Sterling Forensic establishes what the claimant's financial position would have been but for the breach, applies appropriate loss of profits or consequential loss methodology, and prepares expert evidence suitable for trial.",
          "Our loss quantification work supports breach of contract claims, warranty and indemnity disputes, supply agreement breaches, shareholder claims, franchise termination, business interruption, and construction quantum proceedings.",
        ],
      },
      {
        heading: "What We Cover",
        content: [
          "Loss of profits quantification",
          "Consequential and indirect loss assessment",
          "Business interruption loss analysis",
          "Damages quantification in commercial and contractual disputes",
          "Shareholder dispute loss and fair value analysis",
          "Earnings normalisation (including pandemic adjustments)",
          "Discounted cash flow and multiple-based loss models",
        ],
      },
      // Added 2026-12-21 ("damages quantification" ranks around position 33)
      {
        heading: "Damages Quantification in Practice",
        content: [
          "Damages quantification compares what actually happened with what would have happened without the breach. The forensic accountant builds that counterfactual from the business's historical records, contracts and market evidence, and calculates the difference for each head of loss.",
          "Typical heads of loss include lost profits, wasted expenditure, additional costs and loss of a chance. The analysis also considers mitigation, savings made because of the breach, and the treatment of tax and interest. Causation and the legal measure of damages are for the court; the expert quantifies the loss on the bases the lawyers identify.",
        ],
      },
    ],
    faqs: [
      {
        question: "How is loss and damages quantified in a commercial dispute?",
        answer:
          "Loss and damages are typically quantified as the difference between actual financial performance and the position that would have existed but for the breach, using historical financial records to establish a maintainable earnings baseline. Loss of profits, consequential loss, and business interruption are assessed using methodology appropriate to the facts.",
      },
      {
        question: "What is damages quantification?",
        answer:
          "Damages quantification is the calculation of the financial loss caused by a breach of contract or other wrong, by comparing the actual position with the position that would have existed but for the breach. Forensic accountants prepare these calculations as expert evidence.",
      },
      {
        question: "Does Sterling Forensic handle COVID-era loss calculations?",
        answer:
          "Yes. For disputes involving the pandemic period, we normalise earnings to establish a but-for baseline untainted by forced closures, furlough distortions, and subsequent recovery effects.",
      },
      {
        question: "What financial records are required for loss quantification?",
        answer:
          "We typically require audited accounts, management accounts, tax returns, and transaction-level data for the pre-breach and loss periods. The specific requirements depend on the nature of the claim.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
