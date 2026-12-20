export type InsuranceCategory =
  | "Life Insurance"
  | "Health Insurance"
  | "Term Insurance"
  | "General Insurance"
  | "Accident Insurance"
  | "Retirement / Pension Insurance";

export interface Review {
  id: string;
  userName: string;
  userRole?: string;
  rating: number;
  date: string;
  comment: string;
}

export interface InsuranceScheme {
  id: string;
  name: string;
  category: InsuranceCategory;
  provider: {
    name: string;
    type: "Public Sector Bank" | "Private Insurer" | "Government Undertaking" | "Specialized Insurer" | "Bank-Promoted Insurer";
    establishedYear: number;
    claimSettlementRatio: string;
    logoIcon: string;
  };
  shortDescription: string;
  fullDescription: string;
  whatIsThisScheme: string;
  highlights: string[];
  keyFeatures: {
    premium: string;
    premiumFrequency: string;
    sumAssured: string;
    waitingPeriod: string;
    duration: string;
    policyTermOptions: string;
  };
  eligibility: {
    minAge: number;
    maxAge: number;
    citizenship: string;
    incomeRequirement: string;
    medicalCheckup: string;
  };
  conditions: string[];
  coverageBenefits: string[];
  exclusions: string[];
  services: {
    cashlessNetworkHospitals?: string;
    digitalClaimsPortal: string;
    customerCare: string;
    averageClaimTurnaround: string;
  };
  reviews: Review[];
  rating: number;
  isPopular?: boolean;
}

export interface OrganisationPartner {
  name: string;
  category: string;
  claimSettlementRatio: string;
  description: string;
  icon: string;
}

export const partnerOrganisations: OrganisationPartner[] = [
  {
    name: "Life Insurance Corporation of India (LIC)",
    category: "Government Undertaking",
    claimSettlementRatio: "98.5%",
    description: "India's largest state-owned life insurer providing sovereign guarantee backing.",
    icon: "🏛️",
  },
  {
    name: "HDFC Life Insurance",
    category: "Private Life Insurer",
    claimSettlementRatio: "99.3%",
    description: "Leading digital-first insurer with flexible term and retirement options.",
    icon: "🏢",
  },
  {
    name: "SBI Life Insurance",
    category: "Bank-Promoted Insurer",
    claimSettlementRatio: "97.8%",
    description: "Joint venture with State Bank of India offering nationwide branch accessibility.",
    icon: "🏦",
  },
  {
    name: "ICICI Prudential Life",
    category: "Private Life Insurer",
    claimSettlementRatio: "98.9%",
    description: "Pioneer in comprehensive unit-linked, pure term, and health protection covers.",
    icon: "💎",
  },
  {
    name: "Star Health & Allied Insurance",
    category: "Standalone Health Insurer",
    claimSettlementRatio: "99.1%",
    description: "India's first standalone health insurer with extensive cashless hospital networks.",
    icon: "🏥",
  },
  {
    name: "New India Assurance Co.",
    category: "Public General Insurer",
    claimSettlementRatio: "96.4%",
    description: "Premier general insurance corporation covering property, vehicles, and accidents.",
    icon: "🛡️",
  },
];

export const insuranceSchemes: InsuranceScheme[] = [
  {
    id: "hdfc-click-2-protect-term",
    name: "Click 2 Protect Super Term Plan",
    category: "Term Insurance",
    provider: {
      name: "HDFC Life Insurance",
      type: "Private Insurer",
      establishedYear: 2000,
      claimSettlementRatio: "99.3%",
      logoIcon: "🛡️",
    },
    shortDescription: "Affordable pure term protection providing comprehensive financial security for your family.",
    fullDescription: "A flexible term life insurance plan that adapts to your changing life-stage requirements, offering options to increase cover at key life milestones like marriage or childbirth.",
    whatIsThisScheme: "Term insurance is the purest and most cost-effective form of life insurance. You pay a relatively small annual premium for a designated sum assured. If an unfortunate event occurs during the policy term, the entire sum assured is paid tax-free to your nominated family members.",
    highlights: [
      "High sum assured at nominal cost",
      "Accelerated terminal illness benefit included",
      "Tax deduction under Section 80C & 10(10D)",
      "Add-on critical illness and accidental death riders",
    ],
    keyFeatures: {
      premium: "₹6,400 / year",
      premiumFrequency: "Annually / Semi-Annually / Monthly",
      sumAssured: "₹1,00,00,000 (1 Crore)",
      waitingPeriod: "No waiting period (immediate risk coverage from day 1 for natural and accidental death)",
      duration: "10 to 40 Years",
      policyTermOptions: "Whole life option up to age 85 or fixed term",
    },
    eligibility: {
      minAge: 18,
      maxAge: 65,
      citizenship: "Resident Indian / NRI / OCI",
      incomeRequirement: "Minimum annual income of ₹3,00,000",
      medicalCheckup: "Tele-medical or physical checkup depending on age and sum assured",
    },
    conditions: [
      "Policyholder must disclose all known pre-existing medical conditions truthfully.",
      "Premiums must be paid within 30 days of the grace period to avoid policy lapse.",
      "Nominee must be an adult or represented by an appointed guardian.",
    ],
    coverageBenefits: [
      "Lump-sum payout of ₹1,00,00,000 to nominees upon claim approval.",
      "100% payout upon diagnosis of covered terminal illnesses.",
      "Waiver of future premiums in case of permanent disability.",
      "Tax-free proceeds under prevailing Indian Income Tax regulations.",
    ],
    exclusions: [
      "Suicide within 12 months from policy inception (only 80% premiums returned).",
      "Death resulting from active participation in warfare, nuclear radiation, or civil riots.",
      "Intentional participation in illicit criminal activities or extreme adventure sports not declared.",
    ],
    services: {
      cashlessNetworkHospitals: "N/A (Life Cover)",
      digitalClaimsPortal: "Instant 1-day electronic claim registration with dedicated claim relationship officer.",
      customerCare: "24x7 toll-free helpline + WhatsApp claim support",
      averageClaimTurnaround: "1 Working Day for eligible non-investigation claims",
    },
    reviews: [
      {
        id: "r1",
        userName: "Vikramaditya S.",
        userRole: "Software Architect",
        rating: 5,
        date: "October 14, 2026",
        comment: "Seamless digital application. Medical test was conducted comfortably at home, and policy was issued within 48 hours.",
      },
      {
        id: "r2",
        userName: "Ananya Deshmukh",
        userRole: "Financial Consultant",
        rating: 5,
        date: "September 28, 2026",
        comment: "Excellent claim settlement ratio (99.3%). Gives great peace of mind for long-term family security.",
      },
      {
        id: "r3",
        userName: "Rahul Verma",
        userRole: "Small Business Owner",
        rating: 4,
        date: "August 19, 2026",
        comment: "Affordable premium rates. The milestone cover increase option was the decisive factor for me.",
      },
    ],
    rating: 4.8,
    isPopular: true,
  },
  {
    id: "star-comprehensive-health-insurance",
    name: "Star Comprehensive Health Insurance Plan",
    category: "Health Insurance",
    provider: {
      name: "Star Health & Allied Insurance",
      type: "Specialized Insurer",
      establishedYear: 2006,
      claimSettlementRatio: "99.1%",
      logoIcon: "🏥",
    },
    shortDescription: "Complete hospitalization and medical expense cover with zero room-rent capping.",
    fullDescription: "A 360-degree family floater health shield covering pre- and post-hospitalization, daycare treatments, organ donor charges, and annual wellness checkups.",
    whatIsThisScheme: "Health insurance covers hospital and medical bills when illness or injury occurs. Instead of depleting your personal emergency savings, the insurer settles bills directly with network hospitals (cashless) or reimburses your verified healthcare bills.",
    highlights: [
      "No room rent or ICU capping",
      "Cashless hospitalization across 14,000+ hospitals",
      "Automatic restoration of sum assured up to 100%",
      "Covers AYUSH and modern robotics treatments",
    ],
    keyFeatures: {
      premium: "₹14,500 / year (Family Floater: 2 Adults)",
      premiumFrequency: "Annually / Half-Yearly / Quarterly installments",
      sumAssured: "₹15,00,000",
      waitingPeriod: "30 days initial waiting period; 24 months for specified pre-existing diseases",
      duration: "1 Year renewable annually (Lifelong renewability guaranteed)",
      policyTermOptions: "1, 2, or 3-year multi-year policy with discount",
    },
    eligibility: {
      minAge: 18,
      maxAge: 65,
      citizenship: "Resident Indian",
      incomeRequirement: "No minimum income threshold required",
      medicalCheckup: "Not mandatory up to age 50 without previous medical history",
    },
    conditions: [
      "Cashless claims must be pre-authorized at network hospitals 48 hours in advance for planned procedures.",
      "Emergency hospitalizations must be notified within 24 hours.",
      "Room rent is unlimited up to single private A/C room.",
    ],
    coverageBenefits: [
      "Pre-hospitalization expenses covered up to 60 days prior.",
      "Post-hospitalization expenses covered up to 90 days following discharge.",
      "Bariatric surgery and modern medical procedures covered.",
      "Air ambulance cover up to ₹5,00,000 per policy year.",
      "Tax deduction under Section 80D up to ₹25,000 (₹50,000 for senior citizens).",
    ],
    exclusions: [
      "Cosmetic, aesthetic, or gender reassignment surgery.",
      "Treatment related to substance abuse or self-inflicted wounds.",
      "First 30 days expenses except accidental emergency injury.",
    ],
    services: {
      cashlessNetworkHospitals: "Over 14,200 hospitals across India",
      digitalClaimsPortal: "Star Power cashless card + instant mobile app pre-authorization.",
      customerCare: "24-hour in-house toll-free medical advisory and claim desk",
      averageClaimTurnaround: "Under 2 Hours for cashless discharge approval",
    },
    reviews: [
      {
        id: "r4",
        userName: "Dr. Meenakshi Raman",
        userRole: "Pediatrician",
        rating: 5,
        date: "November 02, 2026",
        comment: "Had to use the cashless claim for my spouse's appendectomy. Discharge approval took just 80 minutes.",
      },
      {
        id: "r5",
        userName: "Karthik Nambiar",
        userRole: "Operations Manager",
        rating: 4,
        date: "October 10, 2026",
        comment: "The automatic recharge feature restored our sum assured after an unexpected illness. Highly recommended.",
      },
    ],
    rating: 4.9,
    isPopular: true,
  },
  {
    id: "lic-jeevan-labh-life-plan",
    name: "LIC Jeevan Labh Endowment Plan",
    category: "Life Insurance",
    provider: {
      name: "Life Insurance Corporation of India (LIC)",
      type: "Government Undertaking",
      establishedYear: 1956,
      claimSettlementRatio: "98.5%",
      logoIcon: "🏛️",
    },
    shortDescription: "Limited premium paying, non-linked endowment life insurance offering protection and savings.",
    fullDescription: "LIC Jeevan Labh combines death benefit protection with structured savings bonuses, backed by the sovereign financial guarantee of the Government of India under the LIC Act.",
    whatIsThisScheme: "An endowment life insurance policy serves dual purposes: it pays a lump sum benefit to your family if you pass away during the policy term, OR it pays you a maturity benefit with accumulated bonuses if you survive the term, helping you accumulate wealth for milestones.",
    highlights: [
      "Limited premium payment terms (pay for 10/15/16 years for longer cover)",
      "Simple reversionary bonuses declared annually",
      "Loan facility available against policy surrender value",
      "Sovereign guarantee backing under LIC Act 1956",
    ],
    keyFeatures: {
      premium: "₹38,000 / year",
      premiumFrequency: "Yearly, Half-yearly, Quarterly, or Monthly (NACH)",
      sumAssured: "₹10,00,000 + Accrued Bonuses",
      waitingPeriod: "No waiting period; immediate life cover upon first premium receipt",
      duration: "16, 21, or 25 Years policy terms",
      policyTermOptions: "Premium paying terms: 10 yrs (16-yr policy), 15 yrs (21-yr policy), 16 yrs (25-yr policy)",
    },
    eligibility: {
      minAge: 8,
      maxAge: 59,
      citizenship: "Resident Indian / Non-Resident Indian",
      incomeRequirement: "Appropriate financial underwriting based on proposal",
      medicalCheckup: "Required for higher sums assured or policyholders above 45",
    },
    conditions: [
      "Grace period of 30 days for yearly/half-yearly payment frequencies.",
      "Policy acquires paid-up value after at least two consecutive full years of premiums.",
      "Surrender allowed after completion of two full policy years.",
    ],
    coverageBenefits: [
      "Death Benefit: Sum Assured on Death + Vested Simple Reversionary Bonuses + Final Additional Bonus.",
      "Maturity Benefit: Basic Sum Assured along with all accumulated bonuses paid in lump sum.",
      "Optional Accidental Death and Disability Rider.",
      "Tax exemption on maturity proceeds under Section 10(10D).",
    ],
    exclusions: [
      "Suicide within 12 months of risk inception.",
      "Unpaid lapsed policies that have not attained guaranteed surrender status.",
    ],
    services: {
      digitalClaimsPortal: "LIC Customer Portal & Any-Branch settlement network across 2,000+ branches.",
      customerCare: "National SMS/Call support 1800-227717",
      averageClaimTurnaround: "3 to 5 business days for maturity and non-disputed death claims",
    },
    reviews: [
      {
        id: "r6",
        userName: "Suresh Chandra",
        userRole: "Senior School Principal",
        rating: 5,
        date: "September 15, 2026",
        comment: "LIC's trust factor is unmatched. I matured my earlier policy without any hitches, and invested in Jeevan Labh for my daughter's higher education.",
      },
      {
        id: "r7",
        userName: "Geeta Sen",
        userRole: "Accountant",
        rating: 4,
        date: "July 24, 2026",
        comment: "Limited premium paying period is great because you finish paying before retirement while cover continues.",
      },
    ],
    rating: 4.7,
  },
  {
    id: "new-india-general-insurance-shield",
    name: "New India Bharat Griha & Motor Comprehensive Cover",
    category: "General Insurance",
    provider: {
      name: "New India Assurance Co.",
      type: "Public Sector Bank",
      establishedYear: 1919,
      claimSettlementRatio: "96.4%",
      logoIcon: "🏡",
    },
    shortDescription: "Safeguard your valuable home structure, home contents, and motor assets against accidents and calamities.",
    fullDescription: "A bundled general insurance solution protecting physical properties and vehicles against flood, fire, burglary, earthquakes, and third-party liabilities.",
    whatIsThisScheme: "General insurance refers to non-life insurance contracts that protect your physical and financial assets—such as your house, apartment, car, or business equipment—from physical damage, natural disasters, theft, or unforeseen liabilities.",
    highlights: [
      "Covers home structure and interior appliances up to value",
      "Protection against floods, storms, earthquakes, and fires",
      "Zero depreciation motor rider option included",
      "Quick surveyor deputation within 24 hours of damage",
    ],
    keyFeatures: {
      premium: "₹4,200 / year",
      premiumFrequency: "Annual payment",
      sumAssured: "₹50,00,000 (Structure) + ₹10,00,000 (Contents)",
      waitingPeriod: "Immediate coverage upon policy issuance",
      duration: "1 to 5 Years options available",
      policyTermOptions: "Annual renewal or multi-year residential property discount",
    },
    eligibility: {
      minAge: 18,
      maxAge: 75,
      citizenship: "Property owner or tenant residing in India",
      incomeRequirement: "Proof of ownership or legal tenancy agreement",
      medicalCheckup: "Not applicable (asset insurance)",
    },
    conditions: [
      "Property must not be unoccupied for more than 30 consecutive days without prior insurer notice.",
      "Proper firefighting or basic safety locks must be maintained in functioning order.",
    ],
    coverageBenefits: [
      "Total rebuild compensation in case of natural catastrophe destruction.",
      "Valuable contents (electronics, furniture, jewelry) reimbursed against burglary.",
      "Alternative accommodation expenses paid up to ₹1,50,000 if home becomes uninhabitable.",
      "Third-party liability protection up to ₹10,00,000.",
    ],
    exclusions: [
      "Normal wear and tear, rust, gradual erosion, or faulty architectural design.",
      "Willful destruction or negligence by the insured.",
      "Loss of bullion, cash beyond specified modest thresholds unless separately scheduled.",
    ],
    services: {
      digitalClaimsPortal: "Quick video-based damage survey via New India Customer App.",
      customerCare: "Pan-India regional customer support desks",
      averageClaimTurnaround: "4 to 7 business days following surveyor final valuation report",
    },
    reviews: [
      {
        id: "r8",
        userName: "Ramesh P. Kulkarni",
        userRole: "Civil Engineer",
        rating: 4,
        date: "October 05, 2026",
        comment: "Received fair settlement for roofing damage after the monsoon storms. Surveyor was very courteous and practical.",
      },
      {
        id: "r9",
        userName: "Sunita Agarwal",
        userRole: "Homeowner",
        rating: 5,
        date: "August 30, 2026",
        comment: "Very easy policy purchase online. Low premium gives total mental relief against unexpected fire or water leaks.",
      },
    ],
    rating: 4.6,
  },
  {
    id: "icici-pru-accidental-protection",
    name: "ICICI Pru Accidental Death & Dismemberment Shield",
    category: "Accident Insurance",
    provider: {
      name: "ICICI Prudential Life",
      type: "Private Insurer",
      establishedYear: 2001,
      claimSettlementRatio: "98.9%",
      logoIcon: "⚡",
    },
    shortDescription: "Specialized safety protection against accidental injuries, disability, and loss of livelihood.",
    fullDescription: "A focused personal accident policy engineered to replace income and cover emergency rehabilitation costs in the event of severe accidental trauma or impairment.",
    whatIsThisScheme: "Personal accident insurance provides targeted financial compensation if an unexpected accident results in bodily injury, temporary or permanent total disability, loss of limbs, or accidental demise. It supplements standard health and life insurance by directly addressing disability-driven income disruption.",
    highlights: [
      "200% payout for accidental death on public transport",
      "Weekly living allowance during temporary total disability",
      "Worldwide 24x7 accidental injury coverage",
      "Child education support grant in case of fatal accident",
    ],
    keyFeatures: {
      premium: "₹2,800 / year",
      premiumFrequency: "Annually",
      sumAssured: "₹50,00,000",
      waitingPeriod: "Zero waiting period; starts the moment policy is issued",
      duration: "1 Year renewable annually",
      policyTermOptions: "Long-term 3-year plan available with fixed premium guarantee",
    },
    eligibility: {
      minAge: 18,
      maxAge: 65,
      citizenship: "Indian Resident / Salaried or Self-Employed",
      incomeRequirement: "Sum assured capped at 10x to 15x gross annual earnings",
      medicalCheckup: "No medical examination required across all age tiers",
    },
    conditions: [
      "Police First Information Report (FIR) and medical incident certificates must accompany claims.",
      "Accidental injury must be the direct and independent cause of disability or death.",
    ],
    coverageBenefits: [
      "100% Sum Assured paid on accidental death or permanent total disability.",
      "50% to 100% scheduled payout for permanent partial disability (loss of eye/limb).",
      "Weekly income benefit of ₹10,000 for up to 100 weeks during recovery.",
      "Child education benefit of ₹2,00,000 per child (up to two children).",
    ],
    exclusions: [
      "Accidents occurring while under the influence of alcohol, narcotics, or hallucinogens.",
      "Injuries arising from participation in motor racing, bungee jumping, or scuba diving without declaration.",
      "Pregnancy-related complications or pre-existing physical defects.",
    ],
    services: {
      digitalClaimsPortal: "Instant digital upload of hospital discharge summary and FIR documents.",
      customerCare: "Priority trauma and emergency claim hotline",
      averageClaimTurnaround: "48 Hours after receipt of required investigation documentation",
    },
    reviews: [
      {
        id: "r10",
        userName: "Aditya Hegde",
        userRole: "Field Sales Director",
        rating: 5,
        date: "October 18, 2026",
        comment: "Traveling frequently on state highways makes this plan mandatory for my peace of mind. Excellent pricing.",
      },
    ],
    rating: 4.8,
  },
  {
    id: "sbi-life-retire-smart-pension",
    name: "SBI Life Retire Smart Pension Plan",
    category: "Retirement / Pension Insurance",
    provider: {
      name: "SBI Life Insurance",
      type: "Bank-Promoted Insurer",
      establishedYear: 2001,
      claimSettlementRatio: "97.8%",
      logoIcon: "🏦",
    },
    shortDescription: "Unit-linked retirement solution building a substantial corpus with guaranteed minimum pension returns.",
    fullDescription: "A strategic annuity and pension fund designed to counter inflation, grow retirement wealth, and generate guaranteed lifetime pension cashflows for your post-work years.",
    whatIsThisScheme: "A retirement or pension insurance scheme enables you to accumulate money during your working years and convert the corpus upon retirement into an 'annuity'—a regular, reliable monthly or quarterly income stream for the rest of your life so you remain financially independent.",
    highlights: [
      "Guaranteed minimum addition at maturity (up to 101% of total premiums paid)",
      "Advantage Plan with systematic fund allocation across debt and equity",
      "Option to commute up to 60% of corpus tax-free upon vesting",
      "Lifetime immediate annuity purchase with joint survivor options",
    ],
    keyFeatures: {
      premium: "₹50,000 / year",
      premiumFrequency: "Yearly, Half-yearly, or Monthly",
      sumAssured: "Corpus Value + Minimum 105% of Total Premiums Paid",
      waitingPeriod: "Vesting age begins minimum at 40 years of age",
      duration: "Accumulation period of 10 to 35 Years",
      policyTermOptions: "Vesting age choice from 40 up to 70 years",
    },
    eligibility: {
      minAge: 18,
      maxAge: 60,
      citizenship: "Resident Indian",
      incomeRequirement: "Appropriate financial profile for retirement accumulation",
      medicalCheckup: "Generally not required (pure investment-linked pension)",
    },
    conditions: [
      "At least 40% of the maturity corpus must be converted into a life annuity.",
      "Lock-in period of 5 years prior to any partial surrender according to IRDAI norms.",
    ],
    coverageBenefits: [
      "Assured terminal additions at regular milestones enhance compounding.",
      "Life cover included: higher of fund value or 105% of total premiums paid in case of death before vesting.",
      "Choice of multiple annuity options: lifetime annuity, increasing annuity, or return of purchase price to heirs.",
      "Tax deduction on investment under Section 80CCC.",
    ],
    exclusions: [
      "Suicide clause during first policy year restricts payout to fund value as on date of death.",
    ],
    services: {
      digitalClaimsPortal: "SBI Yono + SBI Life Portal for tracking NAV, switching funds, and pension annuity drawdown.",
      customerCare: "Dedicated Senior Citizen and Retirement Services Support Desk",
      averageClaimTurnaround: "Direct electronic credit of pension every month on chosen date",
    },
    reviews: [
      {
        id: "r11",
        userName: "Pradeep Joshi",
        userRole: "Retired Banking Officer",
        rating: 5,
        date: "September 09, 2026",
        comment: "Structured my retirement with this plan 15 years ago. The annuity transfers into my SBI account like clockwork on the 1st of every month.",
      },
      {
        id: "r12",
        userName: "Kavita Nair",
        userRole: "Corporate HR Head",
        rating: 4,
        date: "August 12, 2026",
        comment: "Great fund allocation options between safe government securities and balanced equity.",
      },
    ],
    rating: 4.8,
    isPopular: true,
  },
];
