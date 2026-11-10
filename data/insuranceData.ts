export type InsuranceScheme = {
  id: string;
  name: string;
  provider: string;
  description: string;
  overview: string;
  features: string[];
  audience: string;
  premium: string;
  sumAssured: string;
  waitingPeriod: string;
  policyDuration: string;
  eligibility: string[];
  conditions: string[];
  benefits: string[];
  exclusions: string[];
  reviews: { author: string; rating: number; quote: string }[];
};

export const insuranceSchemes: InsuranceScheme[] = [
  {
    id: 'life-secure',
    name: 'Life Secure Plan',
    provider: 'Apex Life Insurance',
    description: 'A balanced life insurance policy designed for long-term financial protection and family planning.',
    overview:
      'Life Secure Plan combines life coverage with disciplined savings, helping families manage future goals and unexpected events with greater confidence.',
    features: ['Flexible premium options', 'Tax-efficient benefits', 'Maturity and death cover'],
    audience: 'Young professionals and growing families',
    premium: '₹1,200 / month',
    sumAssured: '₹25 Lakh',
    waitingPeriod: '30 days',
    policyDuration: '15 years',
    eligibility: ['Age 18–50', 'Indian resident', 'Income proof available'],
    conditions: ['Premiums paid regularly', 'Policyholder must disclose medical history'],
    benefits: ['Family income protection', 'Loan protection cover', 'Goal-based savings'],
    exclusions: ['Suicide in first year', 'High-risk adventure activities', 'Non-disclosed pre-existing illness'],
    reviews: [
      { author: 'Meera S.', rating: 5, quote: 'Clear benefits and a very transparent process.' },
      { author: 'Rahul P.', rating: 4, quote: 'Good long-term cover for my family planning goals.' }
    ]
  },
  {
    id: 'health-guardian',
    name: 'Health Guardian',
    provider: 'Medora Health Care',
    description: 'Comprehensive medical cover with cashless hospitalization and wellness-focused support.',
    overview:
      'Health Guardian is built for households needing strong protection against rising medical costs while keeping day-to-day healthcare affordable.',
    features: ['Cashless network hospitals', 'Annual health checkups', 'Critical illness add-on'],
    audience: 'Families and salaried individuals',
    premium: '₹2,400 / month',
    sumAssured: '₹10 Lakh',
    waitingPeriod: '90 days',
    policyDuration: '1 year renewable',
    eligibility: ['Age 18–65', 'Valid ID and address proof', 'No active hospitalization claim'],
    conditions: ['Renewal on time', 'Claims require documented treatment history'],
    benefits: ['Hospitalization support', 'OPD and wellness benefits', 'Family floater option'],
    exclusions: ['Cosmetic treatment', 'Injuries from illegal acts', 'Pre-existing conditions during waiting period'],
    reviews: [
      { author: 'Anita K.', rating: 5, quote: 'The hospital network is excellent and the claim process is simple.' },
      { author: 'Vikram D.', rating: 4, quote: 'Strong value for families with regular medical needs.' }
    ]
  },
  {
    id: 'term-clarity',
    name: 'Term Clarity Pro',
    provider: 'NorthStar Insurance',
    description: 'High-cover term insurance for individuals looking for affordable risk protection.',
    overview:
      'This scheme focuses on protecting dependents from financial stress by offering a strong safety net at a manageable premium.',
    features: ['High sum assured', 'Affordable premiums', 'Digital policy management'],
    audience: 'First-time earners and parents',
    premium: '₹850 / month',
    sumAssured: '₹50 Lakh',
    waitingPeriod: '30 days',
    policyDuration: '20 years',
    eligibility: ['Age 21–55', 'Stable income source', 'KYC completed'],
    conditions: ['Tobacco and lifestyle disclosure required', 'Proof of income may be requested'],
    benefits: ['Income replacement', 'Coverage for dependent family members', 'Quick issue process'],
    exclusions: ['Death from unlawful activities', 'Non-disclosed health risks', 'Excluded hazardous occupations'],
    reviews: [
      { author: 'Neha T.', rating: 5, quote: 'Simple and affordable. It feels like real protection without the overhead.' },
      { author: 'Samir J.', rating: 4, quote: 'Great option for anyone setting up family coverage early.' }
    ]
  },
  {
    id: 'general-guard',
    name: 'General Guard Plus',
    provider: 'Urban Shield',
    description: 'General insurance for home, valuables, and everyday unexpected events.',
    overview:
      'Designed for asset protection and small-business resilience, this cover helps reduce financial shocks from accidents, theft, and damage.',
    features: ['Home and gadget cover', '24/7 claim support', 'Customizable add-ons'],
    audience: 'Homeowners, renters, and entrepreneurs',
    premium: '₹1,800 / month',
    sumAssured: '₹15 Lakh',
    waitingPeriod: '15 days',
    policyDuration: '1 year',
    eligibility: ['Age 18–70', 'Owned or rented property eligible', 'Valid claim documentation'],
    conditions: ['Coverage subject to asset valuation', 'Theft and fire claims must provide evidence'],
    benefits: ['Asset protection', 'Lower out-of-pocket risk', 'Quick replacement support'],
    exclusions: ['Intentional damage', 'Wear-and-tear losses', 'Unauthorized use of insured items'],
    reviews: [
      { author: 'Farah R.', rating: 5, quote: 'The coverage is detailed and easy to understand.' },
      { author: 'Amit B.', rating: 4, quote: 'Useful for both home and office protection.' }
    ]
  },
  {
    id: 'accident-safe',
    name: 'Accident Safe',
    provider: 'RapidCover',
    description: 'Personal accident cover that offers support in the event of disability or accidental death.',
    overview:
      'Accident Safe focuses on providing essential financial support when life changes unexpectedly due to an accident.',
    features: ['Accidental death cover', 'Permanent disability payout', 'Emergency assistance'],
    audience: 'Travelers, drivers, and active professionals',
    premium: '₹600 / month',
    sumAssured: '₹20 Lakh',
    waitingPeriod: '7 days',
    policyDuration: '1 year renewable',
    eligibility: ['Age 18–60', 'Valid ID proof', 'No existing permanent disability claim'],
    conditions: ['Accident must be documented by authorities', 'Claims require police or hospital records'],
    benefits: ['Income support after injury', 'Family emergency assistance', 'Affordable protection'],
    exclusions: ['Self-inflicted harm', 'Alcohol-related incidents', 'Disability from sports without disclosure'],
    reviews: [
      { author: 'Nandini S.', rating: 5, quote: 'Very reassuring for daily travel and commuting.' },
      { author: 'Karan V.', rating: 4, quote: 'Affordable and easy to maintain.' }
    ]
  },
  {
    id: 'retire-wealth',
    name: 'Retire Wealth Legacy',
    provider: 'Golden Horizon',
    description: 'Retirement-focused policy that builds a steady income stream for senior years.',
    overview:
      'This plan is designed to help individuals prepare for retirement with a steady, long-term savings structure and post-retirement support.',
    features: ['Pension-like payouts', 'Retirement corpus growth', 'Flexible withdrawals'],
    audience: 'Professionals aged 30–55 planning for retirement',
    premium: '₹3,200 / month',
    sumAssured: '₹40 Lakh',
    waitingPeriod: '60 days',
    policyDuration: '20 years',
    eligibility: ['Age 30–55', 'Regular income proof', 'KYC compliance'],
    conditions: ['Premiums to be maintained for policy term', 'Nominee details must be updated'],
    benefits: ['Retirement income support', 'Legacy planning', 'Long-term savings discipline'],
    exclusions: ['Early withdrawal penalties', 'Non-disclosed financial risks', 'Misrepresentation in application'],
    reviews: [
      { author: 'Rohit M.', rating: 5, quote: 'This gives me confidence that retirement planning is on track.' },
      { author: 'Sunita L.', rating: 4, quote: 'Good mix of secure growth and disciplined saving.' }
    ]
  }
];

export const insuranceProviders = [
  'Apex Life Insurance',
  'Medora Health Care',
  'NorthStar Insurance',
  'Urban Shield',
  'RapidCover',
  'Golden Horizon'
];
