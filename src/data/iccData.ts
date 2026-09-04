import { Course, FacultyMember, GalleryItem, ResultItem, ReviewItem } from '../types';

export const ICC_ASSETS = {
  headerLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeULqb113Q70q7TVp3tCYbLucE-kbXf16P0b6ba_71olyO9LvpFfDm8bu0Q20z7mOG1Z1wc50tOVrSYHMbCBxS8FVhf_k9_UMsLPY4i28qs-s6DAB65-RhT_kvg12Z3ST8Gi8PXSAVlzpo_d-sSGNGfdbLaXPF01cnLILQxwpl_VT6Y3xgH2Bf5zZ0G3zT2VrkueDUmGKpauPkvyooIIxUY8VoyXT5b2aSfeBPuWGndaVxfG7NrP3lFYn8DE6H5_0YbWp5KDtAlXE8',
  heroClassroom: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAZJ6ga-vJywv6hMLsMFZD9pqdqtmr6-attSTiKFIFl_UOuRjucA_TQL_p3pw6ultH1X3lCBmn1beO6II5lJr9A6u5ulan950jpDZJr0rRbTY3q37H-jyxIoSnEI9A9y9z6LM0U-6IeJnDBGna5I7DogfZkjQj7r51crXJzbIQYRIoJP6ft0xw28ysSZGgeOsGQowLC-2NqaK1WGNC-HchsDi6B7jP8bRhL0U1WLXE69-43aGf947IVqG9vSL8J9NjQwQDVlxd4fE3',
  officialCrest: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4XVeLmqdQaenvl3qtkYLExmsQf4QzHIBPTJD5cSTybmLO6GWLoi4sbcgqkfin5Fh2XVS-OuQycyobCBSxgLrO--zn64y6xUrQI8QPQ09otE2w5XO0z7GgQ6OUO1ZZ6cwCs3hYtEoTwMdJTBrKt-1FvpZPO2sh-NKlLMpvJF6NoLpYEr6oe4fivdPW7xr1z8A_LsB6gL2xzWD9A_n5_kNdsrEZS7Ch1B3vl0cW-JEpEP4ffOAYAEl4f6Ieb5TdAliZBgeoAHyvCZsY',
  aboutClassroom: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKwMO8QFniKZBg6yzNrer8dh6CayvbWWzpE6HUX-T1KKZMG4H3j9SSvIOAMJJGVQcGQRTJpyOaww3ynG4Jot91BfFxdt4O-oGPQvPieFjnmqWJ9tN9CmQIrBiBQjds8sxQQFAI5wK-OzpstnDJzcfXWFFxwWyKwYTkTNcXNIteW81oqfq39Kv_wL8oxgh7iOzJVmfwohltt-U0jEyt2gKb19x6WGkQ32DeMmn2IUrGjZy0KLKulXWyaM8IBXxj8TMTKhJ3DRREgxf0',
  footerLogo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1yEVUy4H9MLeAwybw0_ul_HrPIKEdFKK-WP2TEkRhvZUEJaDxhFWwO7bOVItMoYWT-C35Atv_HiRYZ7xIT50ZY5jOQcPHb8AXsya0r2hARc1MxrJF_WzS2TxA_OSO6alZ8xEJjltJTp9jvEX7Ot2em1JIXAgPY2vo9m8_qayMSi1FM56f_hGcyJehCsRQsPuIA44j1rpgOOm8f-5OvhjFt2fKJAsDUWDDoRREQO68xkkPQLDzJ1EP6yVWs7gRcGcknkmZkG3mBwL4'
};

export const COURSES_DATA: Course[] = [
  {
    id: 'iit-jee',
    wing: 'Engineering Wing',
    title: 'IIT-JEE (Main & Adv.)',
    description: 'Main and Advanced conceptual foundation, multi-step problem solving in Physics, Chemistry, and Mathematics with rigorous weekly testing.',
    icon: 'architecture',
    eligibility: 'Class 11th, 12th & Droppers (PCM)',
    duration: '1 Year / 2 Years Comprehensive Program',
    batchTimings: 'Morning & Evening Batches Available',
    highlights: [
      'NCERT line-by-line decoding + Advanced problem archives',
      'Regular full-length Computer Based Test (CBT) simulations',
      'Personalized error analysis and percentile tracker',
      'Daily Practice Problem (DPP) sessions with faculty guidance'
    ]
  },
  {
    id: 'neet-ug',
    wing: 'Medical Wing',
    title: 'NEET-UG',
    description: 'Medical entrance excellence featuring NCERT line-by-line decoding, extensive Botany, Zoology, Physics, and targeted Chemistry drill series.',
    icon: 'health_and_safety',
    eligibility: 'Class 11th, 12th & Droppers (PCB)',
    duration: '1 Year / 2 Years Intensive Medical Batches',
    batchTimings: 'Early Morning & Regular Afternoons',
    highlights: [
      'Complete mastery of NCERT Biology with diagrammatic drill modules',
      'Conceptual numerical workshops for NEET Physics',
      'Speed and accuracy calibration to minimize negative marking',
      'Fortnightly All-India pattern mock tests'
    ]
  },
  {
    id: 'commerce',
    wing: 'Finance & Economics',
    title: 'Commerce Wing',
    description: 'Analytical depth in Accountancy, Micro/Macro Economics, and Business Studies tailored for board distinctions and competitive university readiness.',
    icon: 'query_stats',
    eligibility: 'Class 11th & 12th Commerce Stream',
    duration: 'Full Academic Year',
    batchTimings: 'Evening Specialized Batches',
    highlights: [
      'Step-by-step balance sheet and partnership accounts mastery',
      'Case study decoding workshops for Business Studies',
      'Mathematical problem sets in Economics & Statistics',
      'Dual orientation for CBSE board scoring & CUET Commerce'
    ]
  },
  {
    id: 'cuet-ug',
    wing: 'Central Universities',
    title: 'CUET-UG',
    description: 'Comprehensive university entrance preparation covering domain subjects, English verbal proficiency, and Section III General Test logic.',
    icon: 'school',
    eligibility: 'Class 12th Appearing or Passed',
    duration: '4-Month Crash Course / 1-Year Integrated',
    batchTimings: 'Flexible Hybrid & Classroom Slots',
    highlights: [
      'Targeted prep for Delhi University, BHU, JNU, and top central universities',
      'General Test mastery: Quantitative aptitude, logical reasoning, and current affairs',
      'Domain subjects alignment with latest NTA syllabus',
      'CBT portal practice simulating actual exam interface'
    ]
  },
  {
    id: 'clat',
    wing: 'Legal Studies',
    title: 'CLAT',
    description: 'Constitutional basics, legal reasoning passages, critical reading speed, and current affairs analysis for admission to National Law Universities.',
    icon: 'gavel',
    eligibility: 'Class 11th, 12th & Law Aspirants',
    duration: '1 Year Target / 2 Year Foundation',
    batchTimings: 'Weekdays & Weekend Batches',
    highlights: [
      'Intensive passage-based legal reasoning drills',
      'Comprehensive monthly GK & Legal Current Affairs compilations',
      'Speed-reading and analytical deduction techniques',
      'National Law School alumni mentor sessions'
    ]
  },
  {
    id: 'ihm',
    wing: 'Hospitality Entrance',
    title: 'NCHMCT JEE / IHM',
    description: 'Specialized coaching in service sector aptitude, general knowledge, numerical ability, and logical reasoning for premier hotel management colleges.',
    icon: 'restaurant_menu',
    eligibility: 'Class 12th Students (Any Stream)',
    duration: '3 to 6 Months Focused Course',
    batchTimings: 'Afternoon & Weekend Slots',
    highlights: [
      'Service sector aptitude training with case studies',
      'General English comprehension and vocabulary development',
      'Numerical aptitude and data interpretation practice',
      'Previous 10 years solved papers and simulated mocks'
    ]
  },
  {
    id: 'nda',
    wing: 'Defence Forces',
    title: 'NDA (Written)',
    description: 'Rigorous mathematics formulation, General Ability Test (GAT) masterclasses, and disciplined test-taking practice under strict timed conditions.',
    icon: 'military_tech',
    eligibility: '10+2 with Physics & Math / 12th Appearing',
    duration: '6 Months to 1 Year Defense Batch',
    batchTimings: 'Early Morning & Regular Sessions',
    highlights: [
      'UPSC NDA Mathematics shortcut techniques and theorems',
      'Comprehensive GAT: English, Physics, Chemistry, History, Geography, and Polity',
      'Physical fitness guidance and mental agility drills',
      'Strict timed testing mirroring UPSC exam conditions'
    ]
  },
  {
    id: 'cds',
    wing: 'Graduate Defence',
    title: 'CDS Examination',
    description: 'Combined Defence Services strategic curriculum covering advanced English, elementary mathematics, and comprehensive general studies.',
    icon: 'shield',
    eligibility: 'Graduates / Final Year Students',
    duration: '6 Months Strategic Course',
    batchTimings: 'Evening & Weekend Batches',
    highlights: [
      'In-depth General Knowledge and Defense affairs coverage',
      'Advanced English grammar, vocabulary, and comprehension',
      'Elementary mathematics shortcuts for IMA/INA/AFA aspirants',
      'Officer-like qualities (OLQ) orientation sessions'
    ]
  },
  {
    id: 'ipmat',
    wing: 'IIM Integrated Wing',
    title: 'IPMAT / JIPMAT',
    description: 'Intensive training for 5-Year Integrated Management programs at IIM Indore, Rohtak, Ranchi, Bodh Gaya, and Jammu.',
    icon: 'trending_up',
    eligibility: 'Class 11th & 12th Students (Any Stream)',
    duration: '1 Year / 2 Years Integrated Batch',
    batchTimings: 'Flexible Weekday & Weekend Slots',
    highlights: [
      'Higher mathematics and Quantitative Ability (MCQ + Short Answer)',
      'Verbal ability and critical reading comprehension mastery',
      'Data Interpretation and Logical Reasoning caselets',
      'Personal Interview (PI) & Written Ability Test (WAT) mentoring'
    ]
  },
  {
    id: 'foundation',
    wing: 'Foundational & Senior Secondary',
    title: 'Classes 10th • 11th • 12th (CBSE / State Boards)',
    description: 'Rigorous NCERT textbook analysis, concept-building workshops, and descriptive exam presentation techniques. Designed to secure 95%+ marks in board examinations while seamlessly establishing foundation pillars for national competitive entries.',
    icon: 'menu_book',
    span: 'md:col-span-2 lg:col-span-3 xl:col-span-3',
    eligibility: 'Secondary & Higher Secondary Students',
    duration: 'Complete Academic Session (April to March)',
    batchTimings: 'Morning & Evening Sessions Available',
    highlights: [
      'Exhaustive coverage of CBSE / MP Board syllabus with NCERT line-by-line review',
      'Step-marking and answer-writing presentation masterclasses',
      'Weekly chapter tests followed by detailed parent-teacher performance reports',
      'Integrated pre-foundation classes for Olympiads, NTSE, and competitive entries'
    ]
  }
];

export const TRUST_METRICS = [
  { value: '4.7★', label: 'Google Rating', icon: 'star', color: 'secondary' },
  { value: '141+', label: 'Google Reviews', icon: 'reviews', color: 'primary' },
  { value: '2015', label: 'Established', icon: 'history_edu', color: 'secondary' },
  { value: '10+', label: 'Exam Wings', icon: 'auto_stories', color: 'primary' }
];

export const WHY_ICC_FEATURES = [
  {
    step: '01 / PEDAGOGY',
    title: 'Experienced Faculty',
    description: 'Subject matter experts with deep knowledge of exam patterns and scoring trends, dedicated full-time to student academic mentorship.'
  },
  {
    step: '02 / MASTERY',
    title: 'Concept-Focused Learning',
    description: 'Prioritizing deep fundamental logic and application techniques over mechanical rote memorization to tackle novel question variants.'
  },
  {
    step: '03 / EVALUATION',
    title: 'Regular Practice & Tests',
    description: 'Systematic weekly chapter drills, monthly full-length simulated tests, and analytical score breakdowns tracking incremental growth.'
  },
  {
    step: '04 / ATTENTION',
    title: 'Personalised Guidance',
    description: 'Maintained batch sizes ensure every student receives individual attention catering to their distinct learning speed and weak points.'
  },
  {
    step: '05 / RESOLUTION',
    title: 'Doubt Resolution',
    description: 'Dedicated post-lecture consultation hours and one-on-one doubt clearing sessions guaranteeing zero backlog in concept retention.'
  },
  {
    step: '06 / CULTURE',
    title: 'Positive Learning Environment',
    description: 'A disciplined, supportive, and motivating academic atmosphere where peer collaboration and personal integrity inspire peak performance.'
  }
];

export const ROADMAP_STEPS = [
  {
    phase: 'PHASE 01',
    icon: 'lightbulb',
    title: 'Build Strong Concepts',
    description: 'Deep first-principles understanding through interactive classroom instruction and real-world models.'
  },
  {
    phase: 'PHASE 02',
    icon: 'edit_note',
    title: 'Practice Regularly',
    description: 'Curated daily practice problems (DPPs) graded by conceptual difficulty levels to consolidate mastery.'
  },
  {
    phase: 'PHASE 03',
    icon: 'help_center',
    title: 'Clear Your Doubts',
    description: 'Direct faculty access resolving uncertainties immediately, preventing accumulated learning deficits.'
  },
  {
    phase: 'PHASE 04',
    icon: 'timer',
    title: 'Test Your Prep',
    description: 'Simulated exam environments with strict time limits, negative marking audits, and speed calibration.'
  },
  {
    phase: 'PHASE 05',
    icon: 'military_tech',
    title: 'Improve & Achieve',
    description: 'Data-backed error analysis and personalized intervention plans turning weak topics into scoring pillars.'
  }
];

export const RESULTS_DATA: ResultItem[] = [
  {
    id: 'res-1',
    category: 'JEE',
    examLabel: 'Exam: JEE Advanced / Main',
    studentName: 'Aryan Sharma (ICC Aspirant)',
    scoreRank: '99.42 Percentile • AIR 824',
    batchYear: 'Batch Year: 2024 - 2025'
  },
  {
    id: 'res-2',
    category: 'NEET',
    examLabel: 'Exam: NEET-UG Medical',
    studentName: 'Priya Patidar (ICC Aspirant)',
    scoreRank: '685 / 720 • AIR 1150',
    batchYear: 'Batch Year: 2024 - 2025'
  },
  {
    id: 'res-3',
    category: 'CUET',
    examLabel: 'Exam: CUET / Central Uni',
    studentName: 'Rohan Mehra (ICC Aspirant)',
    scoreRank: '100th Percentile in Accounts & Eco',
    batchYear: 'Batch Year: 2024 - 2025'
  },
  {
    id: 'res-4',
    category: 'School Results',
    examLabel: 'Exam: CBSE Class 12th Board',
    studentName: 'Ananya Verma (ICC Aspirant)',
    scoreRank: '98.4% Aggregate (Bhopal Topper)',
    batchYear: 'Batch Year: 2024 - 2025'
  },
  {
    id: 'res-5',
    category: 'CLAT',
    examLabel: 'Exam: CLAT National Law',
    studentName: 'Divyansh Singh (ICC Aspirant)',
    scoreRank: 'AIR 312 • Admitted to NLIU Bhopal',
    batchYear: 'Batch Year: 2024 - 2025'
  },
  {
    id: 'res-6',
    category: 'NDA',
    examLabel: 'Exam: UPSC NDA Written & SSB',
    studentName: 'Saurabh Chouhan (ICC Aspirant)',
    scoreRank: 'Recommended for NDA 153 Course',
    batchYear: 'Batch Year: 2024 - 2025'
  }
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'fac-1',
    department: 'Physics Department',
    name: 'Senior Physics Mentor',
    qualification: 'M.Tech / Ex-IIT Faculty',
    experience: '12+ Years Mentoring JEE/NEET',
    specialization: 'Mechanics, Electrodynamics & Wave Optics'
  },
  {
    id: 'fac-2',
    department: 'Chemistry Department',
    name: 'Senior Chemistry Faculty',
    qualification: 'Ph.D / M.Sc Chemistry',
    experience: '10+ Years Mentoring',
    specialization: 'Organic Synthesis, Physical & Inorganic Chemistry'
  },
  {
    id: 'fac-3',
    department: 'Mathematics Department',
    name: 'Lead Mathematics Specialist',
    qualification: 'B.Tech / M.Sc Applied Math',
    experience: '14+ Years Mentoring JEE & NDA',
    specialization: 'Calculus, Vectors & Analytical Geometry'
  },
  {
    id: 'fac-4',
    department: 'Biology & Life Sciences',
    name: 'Lead Medical Faculty',
    qualification: 'M.Sc Life Sciences / MBBS Mentor',
    experience: '9+ Years NEET Guidance',
    specialization: 'Human Physiology, Genetics & Plant Anatomy'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Classrooms',
    title: 'Interactive Learning',
    subtitle: 'Smart Digital Board Lecture & Problem Solving',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2HLul4KhlBcCLofUDxtIYPcViDTFsIHjeoOuC4LvGmF9xdFR7gx_6KKDYaPTSWQm46pjIzZ9am4ZgnIdcSgxWmmedfVIb2lvQbVWzhgD87bgPWENfXGCl7E1jcnVvK8FF0o-nnyRtO866rWYc3uhCUsqU41JI52zNELz6IciN0ejDZV850uUHOeYVIt-4e_cnzynYAR7NRlUtOcJP9sXUHPCEpclAsuMlwo6iblR8NOm4miEvysg'
  },
  {
    id: 'gal-2',
    category: 'Students',
    title: 'Deep Concentration',
    subtitle: 'Individual Study Hours & Problem Practice',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfQ_BdTMQyyd9FRuQOdeO5zHrI5uVHITbGHU65hn4Fs90PEg0qSwSgVN9Oyk2mKYo2O05pD7uGbhCGV7WajVw06e-5YAFaqOJgMkSC1GcKN7PGtlellBiIxfIDTZ-EjscTRqWqosirtgEMVxD3BGlizgHBK63j10B6gwx8UgV9Pjs4fjLAZSyXz0ADEY3G_gwAbIIWdS0q7U7H2ZFFWnXoRoi5EI4_B-lx-Y8hyaXpKBUhrzmLZYk'
  },
  {
    id: 'gal-3',
    category: 'Faculty',
    title: 'Mentorship',
    subtitle: 'Dedicated One-on-One Concept Resolution',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDaBly8rbYYqIh3fwWmH2AMm0nlq3x_A4R5g9Q-L-E6znHAYTJYb1duLb25GLscLJ9C9CLuhKdVElmux_YH4jpWbg2omeibNZtpMhln9ZzaGq9fulKT2HacDimTH9hEKSBVwp-luldhcW6htcq6gDdmi4pwdhGHCBel3WQ_xdFn0e5RAZQHpiUP-2BMtHA6M7IOOSMyMpoyvNc4HUQUDJ1ZMk7lXq4LpwCMQng7UCnoZkehIUvee0'
  },
  {
    id: 'gal-4',
    category: 'Test Sessions',
    title: 'Evaluation',
    subtitle: 'Weekend Simulated Mock Test Series',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuiPWs7KCMWOtfYfSTb9zibX2zu6fZST5a95_GKbtAQh78AuM-73RMAiCmcKlFBho4TevSHvHWBVWRukoum8k3fhfPZuCMc5jmlJq7hbPiBH3UZ_PhUSVt7n5EfUY_h3YWqHA_1Xe74V4tnX0M2YOziF24iONZybQ5Bt9kdaExclqZZQj-OFmR176BTV5fhjHDZ2Z0Q4nKyTGUaDPlSeI7_VvmGQ15uZ1h2FdmhaZpxbEPy5k-5Ik'
  },
  {
    id: 'gal-5',
    category: 'Students',
    title: 'Collaboration',
    subtitle: 'Peer Group Analytical Discussions',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmZwl4TOCyXiXvkJFG8qFmlidASwuZe0r-RVWOz8WGWOKTSOH_3fnZXI-8WqbvVzVhEyITbuOuSUh1ZZW_3Lwwe9fpifiBvNsUY1p7AMqSbmo4R-2sL9dcngJz6vg-SE6egLmBKBeLJAldkJoP75IFEHoixE5_yKGpSUBJDPSUNrZL29m2CU6BJSBY3Lakwjw79egM6LjhrtC1x_sS3FDnrS7sE3OeOlI1Ob3LIVILEl2jgPVx4PM'
  },
  {
    id: 'gal-6',
    category: 'Institute',
    title: 'Bhopal Campus',
    subtitle: 'Danish Nagar & Narmadapuram Rd Facilities',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwq6aBKRgud_DsEAN-yz-CVaTLU2Ip7zjk0bJ8paeil69kGE9lun8oiK0NzCCCEUcKzDaEXze3DZ3Wcj0xRUtfdOKZVphmZ_NkOIwuRllNasznmvCQMk2RLx69olIS3A7YlvlFrqHeJXB7w85U_CmwOcoOMaVIIihQVtaRgQ2Z6d254ZbOEnt-ontv2VZ6dFNaqpz852BOokCw46wLtE4T9o-Kz-wvUtfPTeepruwKH1s3RSkHkck2vaE1XaeQUXEO5BbsPViE88fL'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Kunal Thakur',
    initial: 'K',
    initialBg: 'bg-[#fece57] text-[#251a00]',
    comment: '“Amazing guidance, regular practice, and a positive atmosphere.”',
    rating: 5
  },
  {
    id: 'rev-2',
    author: 'Shashwat Yadav',
    initial: 'S',
    initialBg: 'bg-[#d6e3ff] text-[#0d1c32]',
    comment: '“It\'s a good place for studying and good environment for concentrate for study.”',
    rating: 5
  },
  {
    id: 'rev-3',
    author: 'Ashish Sharma',
    initial: 'A',
    initialBg: 'bg-[#ffdf98] text-[#251a00]',
    comment: '“All facilities are there in school and the teachers and staff is also great.”',
    rating: 5
  }
];

export const CONTACT_INFO = {
  phone: '8982086282',
  phoneAlt: '07697086282',
  address: 'Plot B-14, Narmadapuram Road, Behind Surendra Landmark, Near Ashima Mall, Ganesh Nagar, Bagmugaliya, Bhopal, Madhya Pradesh – 462026',
  instagram: '@iccbhopal2015',
  facebook: 'Illuminati Coaching Classes',
  established: '2015',
  email: 'admissions@iccbhopal.org'
};
