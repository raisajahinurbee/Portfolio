export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface NextgenRole {
  id: string;
  title: string;
  description: string;
  icon: 'trending' | 'calendar' | 'presentation';
}

export interface ExpertisePillar {
  id: string;
  title: string;
  icon: 'users' | 'megaphone' | 'message' | 'pen';
  skills: string[];
  mobileSummary: string;
}

export interface PortfolioCategory {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  mobileDescription: string;
  imageUrl: string;
  imageAlt: string;
  focusAreas: string[];
  deliverables: string[];
  tools: string[];
  outcomeNote: string;
}

export interface VisionPillar {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'mic' | 'trending';
}

export const PROFILE = {
  monogram: 'RJ',
  fullName: 'Raisa Jahin Urbee',
  kicker: 'DIGITAL MARKETING • MANAGEMENT • LEADERSHIP',
  headline: 'Turning Ideas Into Impact.',
  subheadline: 'Where strategy, creativity, and leadership come together.',
  intro:
    "Hello, I'm Raisa Jahin Urbee — an Assistant Manager, digital marketing professional, and English language student passionate about leadership, strategic communication, and continuous growth.",
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrB8zDeubXAfdOsy7M87uZTpQ2upXU06OmuEp85g9sO_9zTqANB9Z9GTigcDFQG1Zlh54HzqbL7wdJPdMUTM4yXgeTGn5Wn68Kx1lmrsRRaTW97ihTMZf3RS8eXAP4hI90hP1DBY1oyM7Ty0BIFB8R8mYtgmTYyKcJc_BKWpZaR1e986NpFN2PTEkG1wbKmci0glnANsHKU6kvu4xxMVrnbA1VetbraKy2nuVbN-1EVjUca2I59-dldsqQ',
  portraitAlt: 'Raisa Jahin Urbee — Professional Portrait',
  portraitCaptionLeft: 'Executive Profile',
  portraitCaptionRight: 'Since 2021',
  highlights: [
    {
      id: 'work',
      icon: 'work' as const,
      text: 'Assistant Manager at Nextgen Technical Institute.',
    },
    {
      id: 'education',
      icon: 'school' as const,
      text: 'BA (Hons.) English | Notre Dame University Bangladesh.',
    },
  ],
  email: 'raisajahinurbee@gmail.com',
  phoneDisplay: '+880 1XXX-XXXXXX',
  phoneNote: 'Available on CV & direct inquiry',
  footerTagline: 'Digital Marketing | Management | Communication',
  footerPhilosophy: 'Building with purpose. Growing with intention.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_CONTENT = {
  kicker: 'About Me',
  title: 'Beyond the Professional Title.',
  leadParagraph:
    'I believe growth comes from knowledge, adaptability, and action. My professional journey across digital marketing, freelancing, sales, and management has shaped my approach to leadership and collaboration.',
  secondaryParagraph:
    'Currently pursuing my BA (Hons.) in English, I am passionate about strategic communication, critical thinking, and creating meaningful impact.',
};

export const EXPERIENCE_CONTENT = {
  kicker: 'Professional Experience',
  title: 'Experience That Shapes My Perspective.',
  currentIdentity: {
    badge: 'Current Identity',
    label: 'Independent Professional',
    title: 'Digital Marketing, Management, Sales & Communication',
    description:
      'Independent professional with a multidisciplinary background in digital marketing, management, sales, and strategic communication.',
    mobileDescription:
      'Background in digital marketing, management, sales, and communication since 2021.',
  },
  previousOrg: {
    kicker: 'Previous Organization',
    name: 'Nextgen Technical Institute',
    period: 'Employment ended April 2026',
    roles: [
      {
        id: 'assistant-sales-manager',
        title: 'Assistant Sales Manager',
        description:
          'Client communication, admissions outreach, and consultative sales support.',
        icon: 'trending',
      },
      {
        id: 'course-coordinator',
        title: 'Freelancing & Digital Marketing Course Coordinator',
        description:
          'Program scheduling, learner coordination, and operational alignment.',
        icon: 'calendar',
      },
      {
        id: 'platform-instructor',
        title: 'Digital Marketing Platform Instructor',
        description:
          'Guiding learners on digital marketing platforms and practical execution.',
        icon: 'presentation',
      },
    ] as NextgenRole[],
  },
  foundation: {
    kicker: 'Foundation',
    title: 'Professional Background Since 2021',
    description:
      'Experience in digital marketing and freelancing since 2021, alongside management, course coordination, sales, promotional activities, and professional communication.',
    strengthsLabel: 'Core Strengths',
    strengths: 'Promotional Activities • Event Coordination • Team Collaboration',
  },
};

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: 'management',
    title: 'Management & Leadership',
    icon: 'users',
    skills: [
      'Management Skills',
      'Team Coordination',
      'Leadership',
      'Organizational Support',
    ],
    mobileSummary:
      'Management Skills • Team Coordination • Leadership • Organizational Support',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: 'megaphone',
    skills: [
      'Digital Marketing',
      'Social Media Marketing',
      'Facebook Marketing',
      'SEO Fundamentals',
    ],
    mobileSummary:
      'Digital Marketing • Social Media Marketing • Facebook Marketing • SEO Fundamentals',
  },
  {
    id: 'business-communication',
    title: 'Business & Communication',
    icon: 'message',
    skills: [
      'Sales & Client Communication',
      'Professional Communication',
      'Course Coordination',
      'Event Communication & Hosting',
    ],
    mobileSummary:
      'Sales & Client Communication • Professional Communication • Course Coordination • Event Hosting',
  },
  {
    id: 'creative-technical',
    title: 'Creative & Technical',
    icon: 'pen',
    skills: [
      'Canva',
      'Promotional Video Editing',
      'Microsoft Office',
      'Content Creation',
    ],
    mobileSummary:
      'Canva • Promotional Video Editing • Microsoft Office • Content Creation',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: 'digital-marketing-campaigns',
    indexLabel: '01 • Category',
    title: 'Digital Marketing Campaigns',
    description:
      'Structured campaign planning, Facebook marketing initiatives, and audience outreach. Editable placeholder for upcoming case studies.',
    mobileDescription: 'Campaign planning and Facebook marketing initiatives.',
    imageUrl: '/src/assets/images/portfolio_campaigns_cover_1796969818334.jpg',
    imageAlt: 'Digital Marketing Campaigns abstract glassmorphic analytics composition in lavender and deep indigo',
    focusAreas: [
      'Audience segmentation and Facebook ad campaign structure',
      'Conversion-focused messaging for admissions and technical courses',
      'Campaign performance tracking and iterative optimization',
    ],
    deliverables: [
      'Campaign strategy briefs',
      'Ad copy & creative variations',
      'Lead outreach funnels',
    ],
    tools: ['Meta Ads Manager', 'SEO Fundamentals', 'Google Workspace'],
    outcomeNote:
      'Structured to house upcoming campaign case studies, audience insights, and conversion metrics.',
  },
  {
    id: 'social-media-content',
    indexLabel: '02 • Category',
    title: 'Social Media Content & Strategy',
    description:
      'Editorial calendars, visual storytelling in Canva, and consistent brand voice across social platforms.',
    mobileDescription: 'Editorial calendars and visual storytelling in Canva.',
    imageUrl: '/src/assets/images/portfolio_social_strategy_cover_1796969819013.jpg',
    imageAlt: 'Social Media Content and Strategy layered editorial grid composition in lilac and violet',
    focusAreas: [
      'Monthly content calendars aligned with institutional milestones',
      'Consistent visual identity and typography systems in Canva',
      'Engagement-driven copywriting in English and Bangla',
    ],
    deliverables: [
      'Social media content calendars',
      'Branded graphic templates',
      'Platform engagement posts',
    ],
    tools: ['Canva', 'Facebook Marketing', 'Content Planning'],
    outcomeNote:
      'Ready to showcase curated post series, visual branding grids, and engagement growth highlights.',
  },
  {
    id: 'promotional-video',
    indexLabel: '03 • Category',
    title: 'Promotional Video Production',
    description:
      'Concept scripting, pacing, and promotional video editing tailored for educational and brand announcements.',
    mobileDescription:
      'Promotional video editing for educational and brand outreach.',
    imageUrl: '/src/assets/images/portfolio_video_production_cover_1796969819603.jpg',
    imageAlt: 'Promotional Video Production translucent timeline and storyboard composition in deep purple',
    focusAreas: [
      'Short-form promotional scripts and hook structure',
      'Clean visual pacing, captions, and brand overlays',
      'Educational program highlights and student story reels',
    ],
    deliverables: [
      'Campaign teaser reels',
      'Course announcement videos',
      'Event recap highlights',
    ],
    tools: ['Promotional Video Editing', 'Canva', 'Scriptwriting'],
    outcomeNote:
      'Designed to highlight promotional video reels, storyboards, and announcement edits.',
  },
  {
    id: 'course-promotion',
    indexLabel: '04 • Category',
    title: 'Course Promotion & Communication',
    description:
      'Program outreach, prospective learner communication, and coordinated enrollment support for technical courses.',
    mobileDescription: 'Program outreach and learner coordination.',
    imageUrl: '/src/assets/images/portfolio_course_promotion_cover_1796969819084.jpg',
    imageAlt: 'Course Promotion and Communication editorial brochure and academic branding composition in lavender and off-white',
    focusAreas: [
      'Consultative admissions communication with prospective learners',
      'Coordinating course schedules, orientations, and faculty touchpoints',
      'Bridging marketing outreach with real-time student onboarding',
    ],
    deliverables: [
      'Program information collateral',
      'Learner onboarding workflows',
      'Enrollment follow-up sequences',
    ],
    tools: ['Microsoft Office', 'Course Coordination', 'Client Communication'],
    outcomeNote:
      'Captures hands-on leadership across admissions communication and technical course coordination.',
  },
  {
    id: 'events-hosting',
    indexLabel: '05 • Category',
    title: 'Professional Events & Hosting',
    description:
      'Event coordination, audience engagement, and articulate hosting for institutional programs and seminars.',
    mobileDescription: 'Event coordination and articulate hosting.',
    imageUrl: '/src/assets/images/portfolio_events_hosting_cover_1796969821801.jpg',
    imageAlt: 'Professional Events and Hosting minimal architectural stage and microphone silhouette in purple lighting',
    focusAreas: [
      'End-to-end seminar and institutional event coordination',
      'Stage presence, program anchoring, and speaker introductions',
      'Cross-team alignment before, during, and after live sessions',
    ],
    deliverables: [
      'Event run-of-show scripts',
      'Stage hosting & moderation',
      'Post-event coordination summaries',
    ],
    tools: ['Public Speaking', 'Team Coordination', 'Event Management'],
    outcomeNote:
      'Dedicated space for seminar photography, hosting highlights, and institutional event programs.',
  },
];

export const EDUCATION_CONTENT = {
  kicker: 'Education & Qualifications',
  title: 'Academic Journey.',
  undergraduate: {
    badge: 'Current Education',
    period: '2023–2027',
    degree: 'BA (Hons.) in English',
    institution: 'Notre Dame University Bangladesh',
    status: 'Honours 3rd Year, 2nd Semester',
  },
  secondary: [
    {
      id: 'hsc',
      period: '2021–2022',
      title: 'Higher Secondary Certificate (HSC)',
      institution: 'Siddheswari Girls College',
      result: 'GPA 5.00',
    },
    {
      id: 'ssc',
      period: '2013–2020',
      title: 'Secondary School Certificate (SSC)',
      institution: 'Tikatuly Kamrunnesa Government Girls High School',
      result: 'GPA 5.00',
    },
  ],
  certifications: [
    'Digital Marketing Level 1 Certification',
    'Digital Marketing Level 2 Certification',
  ],
};

export const LANGUAGES_CONTENT = {
  kicker: 'Languages',
  title: 'Communication Across Languages.',
  items: [
    {
      id: 'english',
      name: 'English',
      context: 'Academic & Professional',
      icon: 'translate' as const,
    },
    {
      id: 'bangla',
      name: 'Bangla',
      context: 'Core Communication',
      icon: 'voice' as const,
    },
  ],
};

export const VISION_CONTENT = {
  kicker: 'Personal Professional Vision',
  title: 'Always Learning. Always Evolving.',
  quote:
    '"Growth is not limited to a professional title. It is about expanding perspectives, developing capabilities, and having the courage to take on greater responsibilities."',
  statement:
    'Looking ahead, I am committed to advancing in professional speaking, executive presentations, leadership roles, and international opportunities where strategic communication drives meaningful progress.',
  pillars: [
    {
      id: 'strategic-leadership',
      title: 'Strategic Leadership',
      description:
        'Guiding teams and initiatives with clarity, accountability, and shared purpose.',
      icon: 'compass',
    },
    {
      id: 'effective-communication',
      title: 'Effective Communication',
      description:
        'Developing poise in public speaking, presentations, and cross-cultural dialogue.',
      icon: 'mic',
    },
    {
      id: 'continuous-learning',
      title: 'Continuous Learning',
      description:
        'Pursuing international perspectives and deeper mastery across marketing and management.',
      icon: 'trending',
    },
  ] as VisionPillar[],
};
