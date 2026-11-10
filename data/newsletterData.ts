export type NewsletterItem = {
  id: string;
  title: string;
  date: string;
  category: 'Beginner' | 'Markets' | 'Retirement' | 'Insurance' | 'Budgeting';
  description: string;
  summary: string;
  content: string[];
};

export const newsletterItems: NewsletterItem[] = [
  {
    id: 'first-investor-guide',
    title: 'A First Investor’s Guide to Building Confidence',
    date: '2026-08-15',
    category: 'Beginner',
    description: 'Start simple, understand risk, and make your first investing habits stick.',
    summary:
      'This edition breaks down the basics of diversification, patience, and setting realistic financial goals for beginners.',
    content: [
      'Many first-time investors feel overwhelmed by stock markets and insurance jargon. The key is to begin with a basic plan and keep goals measurable.',
      'Start by identifying your time horizon, emergency reserve, and comfort with volatility. A steady, consistent approach often outperforms panic-driven decisions.',
      'Remember that investing is a long game. Diversifying across asset classes and reviewing progress periodically helps manage uncertainty.'
    ]
  },
  {
    id: 'market-lesson-portfolio',
    title: 'Market Lessons: Portfolio Discipline Over Hype',
    date: '2026-09-05',
    category: 'Markets',
    description: 'Why long-term planning beats chasing trends during volatile market cycles.',
    summary:
      'Markets fluctuate, but a disciplined portfolio built around your goals usually performs better than speculation.',
    content: [
      'Trend-driven investing often leads to emotional decisions. Markets can rise quickly, but sudden swings create uncertainty for new investors.',
      'A balanced approach that aligns with your timeline and risk tolerance can reduce stress while preserving growth potential.',
      'The best habit is reviewing your plan, not reacting to every headline.'
    ]
  },
  {
    id: 'retirement-steps',
    title: 'Retirement Planning in Your 30s: Smart Early Steps',
    date: '2026-10-11',
    category: 'Retirement',
    description: 'How to build a retirement plan without feeling behind or overburdened.',
    summary:
      'Retirement includes more than a pension. Early decisions around savings and risk posture can protect future stability.',
    content: [
      'Planning for retirement in your 30s gives you time to build a stronger base. Even modest, consistent contributions can create meaningful long-term value.',
      'Focus on balancing short-term commitments with long-term goals, and consider insurance coverage as a complement to savings.',
      'The earlier you understand your retirement target, the less pressure you feel later.'
    ]
  },
  {
    id: 'insurance-without-confusion',
    title: 'Insurance Without the Confusion',
    date: '2026-11-02',
    category: 'Insurance',
    description: 'A beginner-friendly overview of what insurance protects and what it does not.',
    summary:
      'Insurance is most useful when it matches real risks, needs, and family responsibilities.',
    content: [
      'Insurance should not be treated as a generic purchase. The best policy depends on what could go wrong and how much financial support your household would need.',
      'Life, health, health, and accident covers protect different risk categories. Understanding the gap each policy addresses helps you choose more consciously.',
      'A clean policy mix and a simple review schedule can make insurance far easier to manage.'
    ]
  },
  {
    id: 'budgeting-basics',
    title: 'Budgeting Basics for Better Investing',
    date: '2026-11-15',
    category: 'Budgeting',
    description: 'Learn how a stable budget creates space for both savings and investments.',
    summary:
      'A realistic budget is the foundation for investing well. It helps you save consistently without burnout.',
    content: [
      'The first step in investing is building a budget that covers essentials, debt, and future goals. This reduces the temptation to invest money you cannot afford to lose.',
      'Keep your emergency reserve in place, then direct surplus toward savings or investments with a clear objective.',
      'Good budget habits create a healthier financial rhythm and make long-term wealth creation more sustainable.'
    ]
  }
];

export const newsletterCategories = ['All', 'Beginner', 'Markets', 'Retirement', 'Insurance', 'Budgeting'] as const;
