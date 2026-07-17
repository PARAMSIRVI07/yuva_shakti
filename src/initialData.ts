import { VoicePost, Petition, TimelineEvent, ProtestSite, CitizenReport, Poll, SupportResource, Representative, ExamScandal, WhistleblowerReport } from './types';

export const INITIAL_VOICE_POSTS: VoicePost[] = [
  {
    id: 'post-1',
    author: 'Aarav Sharma',
    college: 'Delhi University',
    city: 'New Delhi',
    state: 'Delhi',
    text: 'It is incredibly draining to study 14 hours a day for two years, only to find out the exam paper was leaked on Telegram the night before. We need institutional overhaul, not just temporary cancellations. Our mental health is not a joke.',
    timestamp: Date.now() - 3 * 3600 * 1000,
    reactions: { upvotes: 245, support: 180, angry: 92 },
    tags: ['Paper Leaks', 'Mental Health', 'Accountability'],
    isAnonymous: false,
    status: 'approved'
  },
  {
    id: 'post-youth-2',
    author: 'Rohit Deshmukh',
    college: 'Government Polytechnic',
    city: 'Pune',
    state: 'Maharashtra',
    text: 'I passed my recruitment exams in 2024, but two years later, I am still waiting for my official joining letter. Every week the website says "results pending administrative audit." We are losing our prime working years. Parents think we are lying about clearing the exam.',
    timestamp: Date.now() - 5 * 3600 * 1000,
    reactions: { upvotes: 388, support: 290, angry: 140 },
    tags: ['Unemployment', 'Systemic Delays', 'Student Rights'],
    isAnonymous: false,
    status: 'approved'
  },
  {
    id: 'post-2',
    author: 'Ananya Iyer',
    college: 'Anna University',
    city: 'Chennai',
    state: 'Tamil Nadu',
    text: 'A common national exam has completely sidelined regional language students. On top of that, center-level rigging in private colleges makes a mockery of our merit. When will the Education Ministry take liability?',
    timestamp: Date.now() - 8 * 3600 * 1000,
    reactions: { upvotes: 189, support: 112, angry: 40 },
    tags: ['Exam Reform', 'Student Rights'],
    isAnonymous: false,
    status: 'approved'
  },
  {
    id: 'post-youth-3',
    author: 'Anonymous Student',
    city: 'Kota',
    state: 'Rajasthan',
    text: 'Staying in a windowless 6x8 PG room in Kota. The landlord increased my rent from ₹12,000 to ₹16,000 without notice and refused to return my security deposit when I requested a fan repair. On top of that, the mess food is barely edible. We are treated as cash cows with absolutely zero rights.',
    timestamp: Date.now() - 12 * 3600 * 1000,
    reactions: { upvotes: 512, support: 420, angry: 310 },
    tags: ['Hostel & PG Issues', 'Mental Health', 'Cost of Coaching'],
    isAnonymous: true,
    status: 'approved'
  },
  {
    id: 'post-3',
    author: 'Anonymous Student',
    city: 'Patna',
    state: 'Bihar',
    text: 'In Bihar, paper leaks are almost an annual tradition now. Renting rooms, paying heavy coaching fees, staying away from family in tiny blocks – all wasted because some solvers mafia bought the answer keys. I feel hopeless.',
    timestamp: Date.now() - 24 * 3600 * 1000,
    reactions: { upvotes: 412, support: 320, angry: 198 },
    tags: ['Paper Leaks', 'Unemployment', 'Accountability'],
    isAnonymous: true,
    status: 'approved'
  },
  {
    id: 'post-youth-4',
    author: 'Sneha Kumari',
    college: 'Ranchi University',
    city: 'Ranchi',
    state: 'Jharkhand',
    text: 'Daily local trains are so heavily overcrowded that students literally risk their lives hanging off the footboard just to reach morning lectures. Why is there no dedicated student coach or concession pass scheme that actually works? Simple daily civic transit should not be a mortal struggle.',
    timestamp: Date.now() - 30 * 3600 * 1000,
    reactions: { upvotes: 198, support: 175, angry: 55 },
    tags: ['Civic Safety', 'Student Rights'],
    isAnonymous: false,
    status: 'approved'
  },
  {
    id: 'post-4',
    author: 'Rahul Verma',
    college: 'Lucknow University',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    text: 'We must demand an independent student union representation in exam planning committees. Bureaucrats sitting in AC offices cannot understand what a rural student undergoes to reach an exam center.',
    timestamp: Date.now() - 36 * 3600 * 1000,
    reactions: { upvotes: 156, support: 95, angry: 12 },
    tags: ['Exam Reform', 'Student Rights'],
    isAnonymous: false,
    status: 'approved'
  }
];

export const INITIAL_PETITIONS: Petition[] = [
  {
    id: 'pet-1',
    title: 'Enact Strict Non-Bailable Laws Against Exam Solvers Mafia & Paper Leakers',
    description: 'Establish a dedicated National Exam Security Wing and categorize paper leaks as organized crime under Indian law, prescribing minimum 10-year rigorous imprisonment and complete asset confiscation of culprit coaching centers and officials.',
    demands: [
      'Classify paper leaks as non-bailable, organized economic offenses.',
      'Establish a fast-track special court for education sector frauds.',
      'Blacklist and confiscate assets of any institution or coaching center involved.'
    ],
    creator: 'All India Student Coalition (AISC)',
    category: 'Exam Integrity',
    currentSignatures: 87432,
    targetSignatures: 100000,
    createdAt: Date.now() - 15 * 24 * 3600 * 1000,
    signaturesByState: {
      'Uttar Pradesh': 24500,
      'Bihar': 18200,
      'Delhi': 12100,
      'Rajasthan': 9400,
      'Maharashtra': 8100,
      'Tamil Nadu': 6200,
      'Karnataka': 4900,
      'Others': 4032
    },
    comments: [
      { id: 'c1', author: 'Vikram Singh', state: 'Rajasthan', comment: 'RPSC papers leaked 4 times in a row. It is time for zero tolerance.', timestamp: Date.now() - 2 * 3600 * 1000 },
      { id: 'c2', author: 'Meera Menon', state: 'Kerala', comment: 'We support this from Kerala. The central agencies must be made fully independent.', timestamp: Date.now() - 5 * 3600 * 1000 }
    ]
  },
  {
    id: 'pet-youth-2',
    title: 'Regulate Student PGs & Hostels: Enact Rent Cap & Safety Charter',
    description: 'Establish local Rent Control Tribunals and safety councils in academic hubs (Mukherjee Nagar, Kota, Katraj, Salt Lake, etc.) to mandate standard rent caps, safe ventilation, clean mess standards, and guarantee full refund of security deposits within 7 days.',
    demands: [
      'Cap annual PG/Hostel rent hikes to a maximum of 5% in declared student-dense zones.',
      'Mandatory double-exit fire safety audits and maximum occupancy caps per room.',
      'Establish a fast grievance cell where student tenants can register uncooperative landlords.'
    ],
    creator: 'National Union for Safe Housing & Hostels',
    category: 'Campus Housing',
    currentSignatures: 64220,
    targetSignatures: 75000,
    createdAt: Date.now() - 8 * 24 * 3600 * 1000,
    signaturesByState: {
      'Delhi': 22400,
      'Rajasthan': 15100,
      'Maharashtra': 9800,
      'Karnataka': 8400,
      'Bihar': 5600,
      'Others': 2920
    },
    comments: [
      { id: 'c-y1', author: 'Aman Deep', state: 'Delhi', comment: 'Landlords exploit us because they know we have no alternative. Security deposits are almost never returned without a fight.', timestamp: Date.now() - 1 * 3600 * 1000 },
      { id: 'c-y2', author: 'Divya R.', state: 'Rajasthan', comment: 'Ventilation is a joke in these tiny basement rooms. Fire safety is non-existent. Support this fully!', timestamp: Date.now() - 4 * 3600 * 1000 }
    ]
  },
  {
    id: 'pet-youth-3',
    title: 'Youth Employment Charter: Legislate 45-Day Result & Appointment Rule',
    description: 'Enact national legislation to bind all government and state recruitment boards (UPSC, SSC, State PSCs, RRB) to declare final results within 45 days of written exams and complete mandatory joining appointments within 90 days, preventing career stagnation.',
    demands: [
      'Legally limit recruitments to a maximum 6-month cycle from initial advertisement to final joining.',
      'State unemployment support allowance for aspirants if recruitment gets delayed beyond 1 year through board faults.',
      'Automated notifications and digital logs tracking vacancy filling in real-time.'
    ],
    creator: 'Aspirants United Forum India',
    category: 'Policy Reform',
    currentSignatures: 95400,
    targetSignatures: 100000,
    createdAt: Date.now() - 12 * 24 * 3600 * 1000,
    signaturesByState: {
      'Uttar Pradesh': 31200,
      'Bihar': 24500,
      'Maharashtra': 12300,
      'Madhya Pradesh': 11400,
      'Rajasthan': 9100,
      'Others': 6900
    },
    comments: [
      { id: 'c-y3', author: 'Vikram Phalke', state: 'Maharashtra', comment: 'Our prime youth years are wasted in legal court stays of recruitment boards. We need this law urgently.', timestamp: Date.now() - 10 * 3600 * 1000 }
    ]
  },
  {
    id: 'pet-2',
    title: 'Complete Decentralization & Digital Audit of National Testing Exams',
    description: 'Replace the single-window opaque testing model with decentralized, state-vetted testing infrastructures, protected by cryptographic blockchain logs for question papers and live-audited CCTV inside all centers.',
    demands: [
      'Mandatory double-blind auditing of exam software platforms.',
      'CCTV live-streams accessible to independent observers in real-time.',
      'Return control to state universities to prevent national single-point failures.'
    ],
    creator: 'Youth for Education Forum',
    category: 'Exam Integrity',
    currentSignatures: 48910,
    targetSignatures: 50000,
    createdAt: Date.now() - 10 * 24 * 3600 * 1000,
    signaturesByState: {
      'Tamil Nadu': 14200,
      'Kerala': 9800,
      'West Bengal': 8100,
      'Maharashtra': 6500,
      'Delhi': 5100,
      'Uttar Pradesh': 3200,
      'Others': 2010
    },
    comments: [
      { id: 'c3', author: 'Dinesh K.', state: 'Tamil Nadu', comment: 'Oversentralization has wrecked regional-medium students. Decentralize now!', timestamp: Date.now() - 12 * 3600 * 1000 }
    ]
  },
  {
    id: 'pet-fee-disputes-1',
    title: 'Mandate Standard Fee Caps & Refund Rules in Private Coaching Centers',
    description: 'Demand central regulation to stop arbitrary, exorbitant pricing by coaching institutes and guarantee immediate pro-rata refunds for students opting out due to stress or poor teaching quality.',
    demands: [
      'Establish an Independent Education Fee Regulatory Board for coaching hubs.',
      'Mandatory pro-rata refunds within 15 days of student leaving a course.',
      'Ban the practice of demanding 100% advance fees for multi-year courses.'
    ],
    creator: 'Student Consumer Forum (SCF)',
    category: 'Fee Disputes',
    currentSignatures: 41250,
    targetSignatures: 50000,
    createdAt: Date.now() - 5 * 24 * 3600 * 1000,
    signaturesByState: {
      'Rajasthan': 12500,
      'Uttar Pradesh': 8900,
      'Delhi': 7100,
      'Bihar': 6200,
      'Maharashtra': 4200,
      'Others': 2350
    },
    comments: [
      { id: 'c-f1', author: 'Raghav Aggarwal', state: 'Rajasthan', comment: 'Paid 1.5 lakhs in advance. Left after 1 month due to extreme pressure, but they refused to refund even 1 rupee.', timestamp: Date.now() - 6 * 3600 * 1000 }
    ]
  }
];

export const INITIAL_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't-1',
    date: 'May 05, 2026',
    title: 'Major Leak Reported in NEET-UG Exam',
    description: 'Allegations of question paper distribution via encrypted Telegram groups surface in Bihar and Gujarat, hours before the nationwide exam commences.',
    source: 'The Hindu Reporting',
    factCheckBadge: 'Verified',
    category: 'leak'
  },
  {
    id: 't-2',
    date: 'May 12, 2026',
    title: 'Mass Student Protests Break Out in Delhi & Patna',
    description: 'Students gather at Jantar Mantar (Delhi) and Gandhi Maidan (Patna) demanding immediate cancellation of the test and a high-level CBI inquiry.',
    source: 'Independent Citizen Reports',
    factCheckBadge: 'Verified',
    category: 'protest'
  },
  {
    id: 't-y1',
    date: 'June 05, 2026',
    title: 'Student Housing Rallies in Katraj & Rajinder Nagar',
    description: 'Protests intensify against predatory PG landlords, demanding emergency guidelines on refundable security deposits and local rent control commissions.',
    source: 'Local Resident Welfare reports',
    factCheckBadge: 'Verified',
    category: 'protest'
  },
  {
    id: 't-3',
    date: 'May 20, 2026',
    title: 'Government Admits "Integrity Compromise" in UGC-NET',
    description: 'Ministry of Education abruptly cancels the UGC-NET exam, citing inputs from cybercrime coordination centers indicating compromised paper integrity.',
    source: 'Official Press Information Bureau (PIB)',
    factCheckBadge: 'Verified',
    category: 'statement'
  },
  {
    id: 't-4',
    date: 'June 01, 2026',
    title: 'Supreme Court Issues Notice to Testing Agency',
    description: 'The Hon’ble Supreme Court issues strict directions to the testing authority, warning that "even 0.001% negligence must be dealt with severely."',
    source: 'LiveLaw India',
    factCheckBadge: 'Verified',
    category: 'statement'
  },
  {
    id: 't-5',
    date: 'June 18, 2026',
    title: 'Anti-Paper Leak Bill Draft Tabled',
    description: 'An emergency student-backed draft for the Exam Fraud & Solvers Syndicate (Prevention) Act is presented to Parliament members by a joint-university coalition.',
    source: 'Yuva Shakti Advocacy News',
    factCheckBadge: 'Developing',
    category: 'reform'
  }
];

export const INITIAL_PROTEST_SITES: ProtestSite[] = [
  {
    id: 'p-1',
    city: 'New Delhi',
    state: 'Delhi',
    location: 'Jantar Mantar protest area',
    description: 'Students holding sit-ins and peaceful candlelight marches. Demonstrating for exam decentralization, independent oversight, and resignation of key accountability officers.',
    liveStatus: 'Active',
    digitalSolidarityCount: 14530,
    updates: [
      { id: 'u1', text: 'Over 500 students gathered for the evening peaceful candlelight vigil.', time: '06:30 PM Today' },
      { id: 'u2', text: 'Representatives from 5 major Delhi universities met to draft a joint charter.', time: '02:00 PM Today' }
    ]
  },
  {
    id: 'p-2',
    city: 'Patna',
    state: 'Bihar',
    location: 'Outside Bihar School Examination Board (BSEB)',
    description: 'Indefinite hunger strike by a core group of 12 students representing affected aspirants from 24 rural districts of Bihar.',
    liveStatus: 'Active',
    digitalSolidarityCount: 9422,
    updates: [
      { id: 'u3', text: 'Medical team checked vitals of the hunger strikers; spirits remain high.', time: '04:15 PM Today' },
      { id: 'u4', text: 'Local citizens organized a support rally, distributing hydration packets.', time: '11:00 AM Today' }
    ]
  },
  {
    id: 'p-3',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    location: 'Lucknow University Main Gate',
    description: 'Mass signature drive and awareness desk regarding RTI filing strategies to trace exam paper logistics.',
    liveStatus: 'Planned',
    digitalSolidarityCount: 3810,
    updates: [
      { id: 'u5', text: 'Permissions finalized. Setting up information desks tomorrow morning.', time: 'Yesterday' }
    ]
  }
];

export const INITIAL_CITIZEN_REPORTS: CitizenReport[] = [
  {
    id: 'r-1',
    author: 'Samarth Kulkarni',
    college: 'Indian Institute of Journalism (IIJ)',
    city: 'New Delhi',
    title: 'On-Ground: The Faces of Aspirants at Delhi Protest Camps',
    content: 'For the last 15 days, Suresh (21) has slept on a thin tarpaulin sheet at Jantar Mantar. He traveled from a village in Churu, Rajasthan. He sold his family cow to afford coaching in Kota. "If this exam is canceled again," Suresh tells me, "I don\'t have the money to pay next month\'s lodge rent." The mental breakdown of these aspirants is not captured in administrative spreadsheets.',
    timestamp: Date.now() - 5 * 3600 * 1000,
    upvotes: 184,
    isVerified: true
  },
  {
    id: 'r-2',
    author: 'Priyanka Das',
    college: 'Patna University',
    city: 'Patna',
    title: 'How Telegram Syndicates Operate Exam Leaks: An Explainer',
    content: 'My ground investigation reveals that leaked question keys are rarely distributed openly. Sophisticated networks utilize VIP Telegram channels, demanding fees ranging from ₹50,000 to ₹5,00,000. Aspirants are pooled into physical "secure houses" the night before, where they memorize answers under armed supervision. The chain is deeply institutionalized, involving local printing press employees, exam custodians, and center supervisors.',
    timestamp: Date.now() - 15 * 3600 * 1000,
    upvotes: 312,
    isVerified: true
  }
];

export const INITIAL_POLLS: Poll[] = [
  {
    id: 'poll-1',
    question: 'Do you support reverting from centralized computer-based national testing back to state-vetted paper exams?',
    options: [
      { id: 'o1', text: 'Yes, decentralization stops single-point leaks.', votes: 5430 },
      { id: 'o2', text: 'No, computer tests are cleaner if audited.', votes: 3120 },
      { id: 'o3', text: 'A hybrid model controlled by state universities.', votes: 4180 }
    ],
    totalVotes: 12730,
    category: 'Exam Infrastructure',
    createdAt: Date.now() - 3 * 24 * 3600 * 1000
  },
  {
    id: 'poll-y1',
    question: 'What is the most pressing daily life challenge you face in your student city or coaching hub?',
    options: [
      { id: 'oy-1', text: 'Exorbitant PG/Hostel rent & unreturned security deposits', votes: 8940 },
      { id: 'oy-2', text: 'Chronic recruitment result delays (leading to age limits expiring)', votes: 7120 },
      { id: 'oy-3', text: 'High academic/career stress with zero access to free therapy', votes: 6240 },
      { id: 'oy-4', text: 'Extremely unsafe public transport & crowded travel routes', votes: 4110 }
    ],
    totalVotes: 26410,
    category: 'Youth Daily Challenges',
    createdAt: Date.now() - 2 * 24 * 3600 * 1000
  },
  {
    id: 'poll-2',
    question: 'Which sector needs the most urgent legislative regulation in the anti-leak bill?',
    options: [
      { id: 'o4', text: 'Private coaching mafia & solvers gangs', votes: 8210 },
      { id: 'o5', text: 'Incompetent/corrupt exam board officials', votes: 6140 },
      { id: 'o6', text: 'Security standards in printing and logistics', votes: 4890 }
    ],
    totalVotes: 19240,
    category: 'Policy & Law',
    createdAt: Date.now() - 5 * 24 * 3600 * 1000
  }
];

export const SUPPORT_RESOURCES: SupportResource[] = [
  {
    id: 'res-1',
    title: 'Student Mental Health Support & Counseling',
    description: 'Feeling overwhelmed, anxious, or hopeless? Academic stress is real, and you do not have to carry it alone. Speak to professional, empathetic counselors for free, fully confidentially.',
    category: 'Mental Health',
    contactInfo: 'iCall helpline: +91 9152987821 (Mon-Sat 10 AM-8 PM) | Tele-MANAS government counseling: 14416 (24/7 Toll-Free)'
  },
  {
    id: 'res-youth-rent',
    title: 'Student Rent Protection Guide: Handling Illegal Hikes & Deposit Refusals',
    description: 'Learn your legal rights as student tenants in PGs, hostels, and flatshares. Know how to protect your hard-earned security deposit from unfair deduction or withholding by predatory landlords.',
    category: 'Hostel & Rent Guide',
    steps: [
      'Demand a written Rent Agreement explicitly state lock-in periods, notice periods, and exact terms for security deposit return.',
      'Document everything: Take photos/videos of the room condition when moving in to prove you did not cause preexisting damage.',
      'Under the Model Tenancy Act, landlords cannot hike rent without three months written notice or disconnect power/water supply over petty arguments.',
      'If a landlord refuses to return a deposit, issue a standard formal legal grievance template or report to the local Student Welfare Association cell.'
    ]
  },
  {
    id: 'res-youth-joining',
    title: 'Recruitment Delays Protocol: Filing Active Grievances & Legal RTIs',
    description: 'Are you waiting months or years for a cleared exam result or recruitment letter? Here is how to legally demand answers on job allocations from recruitment boards.',
    category: 'Job Aspirant Guide',
    steps: [
      'File an online grievance via CPGRAMS (pgportal.gov.in) under the Ministry of Personnel, Public Grievances and Pensions.',
      'File a targeted RTI demanding the specific count of unfilled vacancies and the exact legal reason or status of joining delays for your merit rank.',
      'Form a collective cohort with other candidates to file a Joint Writ Petition in your state High Court or Central Administrative Tribunal (CAT) to fast-track stayed recruitment processes.'
    ]
  },
  {
    id: 'res-2',
    title: 'RTI Filing Guide: Demand Your Answer Sheets & Marks Ledger',
    description: 'A complete step-by-step swipe guide detailing how to file an Right to Information (RTI) application to retrieve exam carbon copies, center evaluation logs, and answer keys.',
    category: 'RTI Guide',
    steps: [
      'Write down your specific query (e.g., "Provide the OMR sheet carbon copy for Roll No X...").',
      'Log into the RTI Online portal (rtionline.gov.in) or buy an Rs. 10 postal order for offline filing.',
      'Address to the Public Information Officer (PIO) of the concerned department (e.g. Ministry of Education/NTA).',
      'The board is legally mandated to respond within 30 days. If denied, file an appeal.'
    ]
  },
  {
    id: 'res-3',
    title: 'Legal Defense Handbook for Peaceful Gatherings',
    description: 'Know your constitutional protections under Article 19 of the Indian Constitution regarding organizing peaceful, non-violent assembly and holding silent demonstrations.',
    category: 'Legal Aid',
    steps: [
      'Article 19(1)(b) grants the right to assemble peaceably and without arms.',
      'Always secure written local police permission in designated public protest zones (like Jantar Mantar or Azad Maidan).',
      'Under Indian law, a female student can only be detained/arrested by a female officer, and only between sunrise and sunset.',
      'Keep legal contact numbers handy. If detained, you have a right to legal counsel immediately.'
    ]
  }
];

export const REPRESENTATIVES_DB: Representative[] = [
  { pincode: '110001', mpName: 'Smt. Bansuri Swaraj', constituency: 'New Delhi', state: 'Delhi', email: 'bansuri.swaraj@sansad.nic.in' },
  { pincode: '226001', mpName: 'Shri Rajnath Singh', constituency: 'Lucknow', state: 'Uttar Pradesh', email: 'rajnath.singh@sansad.nic.in' },
  { pincode: '800001', mpName: 'Shri Ravi Shankar Prasad', constituency: 'Patna Sahib', state: 'Bihar', email: 'rs.prasad@sansad.nic.in' },
  { pincode: '400001', mpName: 'Shri Arvind Sawant', constituency: 'Mumbai South', state: 'Maharashtra', email: 'arvind.sawant@sansad.nic.in' },
  { pincode: '302001', mpName: 'Shri Ramcharan Bohra', constituency: 'Jaipur', state: 'Rajasthan', email: 'rc.bohra@sansad.nic.in' },
  { pincode: '600001', mpName: 'Shri Dayanidhi Maran', constituency: 'Chennai Central', state: 'Tamil Nadu', email: 'dayanidhi.maran@sansad.nic.in' },
  { pincode: '560001', mpName: 'Shri Tejasvi Surya', constituency: 'Bangalore South', state: 'Karnataka', email: 'tejasvi.surya@sansad.nic.in' },
  { pincode: '700001', mpName: 'Shri Sudip Bandyopadhyay', constituency: 'Kolkata Uttar', state: 'West Bengal', email: 'sudip.bandyopadhyay@sansad.nic.in' }
];

export const INITIAL_SCANDALS: ExamScandal[] = [
  {
    id: 'scand-2024-bpsc',
    title: 'BPSC TRE 3.0 Hazaribagh Lodge Leak',
    examName: 'BPSC Teacher Recruitment Exam (TRE) 3.0',
    year: 2024,
    boardName: 'Bihar Public Service Commission (BPSC)',
    affectedAspirants: 375000,
    state: 'Bihar',
    severity: 'Critical',
    status: 'Exam Cancelled & Retest Conducted Under High Surveillance',
    scamType: 'Organized Lodge Solvers & Printed Master Key Leak',
    description: 'Over 270 candidates were detained by law enforcement at multiple private lodges and hotels in Hazaribagh, Jharkhand, where they were forced to memorize leaked question keys overnight.',
    keyDetails: [
      'Economic Offences Unit (EOU) arrested key syndicate operators who supplied printed master keys for ₹10-15 Lakhs.',
      'The source was traced back to a secure printing press employee who leaked raw copies before transport.',
      'BPSC cancelled both sittings of the primary and middle school teacher recruitment exams due to comprehensive compromise.'
    ],
    investigatingAgency: 'Economic Offences Unit (EOU) Bihar Police',
    outcome: 'BPSC instituted multi-layer dynamic QR codes on envelopes; rescheduled examinations held with strict biometric logging.',
    verificationUrl: 'https://bpsc.bih.nic.in/',
    verificationSource: 'Bihar BPSC Administrative Advisories'
  },
  {
    id: 'scand-2023-tspsc',
    title: 'TSPSC Internal IT Credentials Hacking',
    examName: 'TSPSC Assistant Engineer & Group-I Services Exams',
    year: 2023,
    boardName: 'Telangana State Public Service Commission (TSPSC)',
    affectedAspirants: 300000,
    state: 'Telangana',
    severity: 'Critical',
    status: 'Exams Cancelled & Multiple Officers Arrested',
    scamType: 'Internal IT Admin Database Credential Theft',
    description: 'An assistant section officer in collusion with a system technician hacked TSPSC servers, stole confidential administrative passwords, and downloaded several papers to sell to private coaching centers.',
    keyDetails: [
      'The leak led to the cancellation of 15 prestigious civil and technical state-level recruitment exams.',
      'Massive student and opposition protests disrupted Hyderabad, demanding complete board accountability.',
      'Special Investigation Team (SIT) uncovered transactions worth Crores and arrested over 100 individuals.'
    ],
    investigatingAgency: 'SIT Hyderabad Police & Cyber Crime Cell',
    outcome: 'TSPSC completely overhauled its IT security system and biometric logs; fresh recruitments rescheduled in phases.',
    verificationUrl: 'https://websitenew.tspsc.gov.in/',
    verificationSource: 'Telangana TSPSC Public Press Statements'
  },
  {
    id: 'scand-2026-1',
    title: 'NMFAT AI-Proctoring Bypass Syndicate',
    examName: 'National Management & Finance Aptitude Test (NMFAT)',
    year: 2026,
    boardName: 'National Board of Management Education',
    affectedAspirants: 180000,
    state: 'All India (Online Home-Proctored Centers)',
    severity: 'Severe',
    status: 'Full Investigation & Technical Vendor Blacklisted',
    scamType: 'AI Proctor Screen-Sharing & Dummy Solvers',
    description: 'During the proctored computer-based test, specialized remote access virtualization software bypassed the Safe Exam Browser overlay, allowing professional solvers to live-stream and answer papers on behalf of candidates.',
    keyDetails: [
      'Organizers charged candidates up to ₹4 Lakhs for guaranteed 99th percentile scores.',
      'Software operated below the secure kernel level, rendering standard AI proctoring camera tracking completely blind.',
      'Over 220 high-scoring sessions were retroactively flagged and cancelled due to matching cursor timeline overlays.'
    ],
    investigatingAgency: 'Special Task Force & Central Cyber Crime Unit',
    outcome: 'Indefinite suspension of home-proctored testing formats; mandatory physical CBT test centers reinstated.',
    verificationUrl: 'https://www.cbi.gov.in/',
    verificationSource: 'Central Cyber Investigation Wing Registry'
  },
  {
    id: 'scand-2025-1',
    title: 'State PSC Technical Services Paper Leak',
    examName: 'State Engineering & Technical Services recruitment exam',
    year: 2025,
    boardName: 'State Public Service Commission',
    affectedAspirants: 350000,
    state: 'Maharashtra (Centers in Pune & Mumbai)',
    severity: 'Critical',
    status: 'Judicial Inquiry Ordered; Exam Suspended',
    scamType: 'Internal Database Insider Hacking',
    description: 'A state-wide racket penetrated the double-encrypted database servers of the commission’s technology partner, extracting Master Key answer logs and distributing them on messaging platforms 6 hours prior to exam kickoff.',
    keyDetails: [
      'Internal credentials trace leak source to an administrator at the third-party server hosting center.',
      'Multiple private training and coaching institutions in Pune were raided, revealing candidate keys.',
      'Judiciary ordered an absolute audit of the security parameters of the database architecture.'
    ],
    investigatingAgency: 'Cyber Crime Cell & State CID',
    outcome: 'Suspension of current technology partner; servers migrated directly to NIC hosting infrastructure.',
    verificationUrl: 'https://mahacet.org/',
    verificationSource: 'State PSC Public Notices'
  },
  {
    id: 'scand-1',
    title: 'NEET-UG 2024 Integrity Collapse',
    examName: 'NEET-UG (National Eligibility cum Entrance Test)',
    year: 2024,
    boardName: 'National Testing Agency (NTA)',
    affectedAspirants: 2400000,
    state: 'All India (Hubs in Bihar, Gujarat, Haryana)',
    severity: 'Critical',
    status: 'CBI Investigation & Retest Organized',
    scamType: 'Solvers Mafia & Telegram Leak',
    description: 'Widespread public outrage erupted over inflated perfect scores (67 candidates scoring 720/720), suspicious grace marks, and leaked papers on Telegram hours before the exam in Patna.',
    keyDetails: [
      'Patna Police arrested suspects who confessed to receiving papers for ₹30-40 Lakhs.',
      'CCTV evidence & Couriers traced paper-box breaches to private exam sub-contractors.',
      'Supreme Court ordered a retest for 1,563 students who received arbitrary grace marks.'
    ],
    investigatingAgency: 'CBI (Central Bureau of Investigation)',
    outcome: 'Director General of NTA replaced; High-level committee formed for reforms.',
    verificationUrl: 'https://www.cbi.gov.in/',
    verificationSource: 'CBI Press Releases'
  },
  {
    id: 'scand-2',
    title: 'Vyapam Scam (The Ultimate Admissions Mafia)',
    examName: 'MP Professional Examination Board Exams',
    year: 2013,
    boardName: 'MPPEB (Vyapam)',
    affectedAspirants: 1200000,
    state: 'Madhya Pradesh',
    severity: 'Critical',
    status: 'Supreme Court Trials & Convictions Ongoing',
    scamType: 'OMR sheet tampering, Dummy candidates, Bribery',
    description: 'An unprecedented web of collusion involving politicians, senior bureaucrats, and middle-men who manipulated OMR sheets and seated "expert solvers" to write medical and teacher recruitment papers for bribes.',
    keyDetails: [
      'The engine involved systemic "engine-bogie" sitting arrangements where brilliant candidates sat ahead of bribers to let them copy.',
      'Dozens of whistleblowers, witnesses, and suspects died under mysterious circumstances during the probe.',
      'In 2019, CBI Special Courts convicted 31 culprits in a single judgment.'
    ],
    investigatingAgency: 'CBI & Special Task Force (STF)',
    outcome: 'Entire board revamped; multiple top-level bureaucrats and ministers jailed.',
    verificationUrl: 'https://main.sci.gov.in/',
    verificationSource: 'Supreme Court of India Archives'
  },
  {
    id: 'scand-3',
    title: 'UP Police Constable Recruitment Paper Leak',
    examName: 'Uttar Pradesh Police Constable Exam',
    year: 2024,
    boardName: 'UPPRPB (UP Police Recruitment Board)',
    affectedAspirants: 4800000,
    state: 'Uttar Pradesh',
    severity: 'Critical',
    status: 'Exam Cancelled & Re-exam Announced',
    scamType: 'Printing Press Collusion & Solvers Syndicate',
    description: 'Question papers with handwritten answers were circulated on WhatsApp and Telegram groups 12 hours before the mega-recruitment exam which had nearly 5 Million applicants.',
    keyDetails: [
      'Over 390 suspects, including solvers and solvers mafia mastermind, were arrested across multiple districts.',
      'UP Chief Minister Yogi Adityanath announced cancellation and promised strict action under the new anti-leak laws.',
      'Investigation traced the leak source to a logistics employee at a warehouse in Ahmedabad.'
    ],
    investigatingAgency: 'STF (Special Task Force) Uttar Pradesh',
    outcome: 'Complete cancellation of exam; full transport subsidies announced for the subsequent retest.',
    verificationUrl: 'https://uppbpb.gov.in/',
    verificationSource: 'UPPRPB Official Communiqué'
  },
  {
    id: 'scand-4',
    title: 'REET 2021 Bluetooth Slipper Incident',
    examName: 'REET (Rajasthan Eligibility Exam for Teachers)',
    year: 2021,
    boardName: 'BSER (Board of Secondary Education, Rajasthan)',
    affectedAspirants: 1600000,
    state: 'Rajasthan',
    severity: 'Severe',
    status: 'Level-2 Cancelled & Key Officials Sacked',
    scamType: 'High-tech Bluetooth Slippers & Strongroom Leak',
    description: 'Candidates purchased custom-engineered electronic slippers costing ₹6 Lakhs. The slippers contained hidden microchips and Bluetooth receivers that connected to SIM cards, relaying answers from external solvers.',
    keyDetails: [
      'Police intercepted multiple candidates wearing the tech-infused footwear outside exam centers.',
      'Simultaneously, a strongroom assistant coordinator leaked the physical papers before distribution.',
      'The government introduced a bill prescribing life imprisonment for paper leaks.'
    ],
    investigatingAgency: 'SOG (Special Operations Group) Rajasthan',
    outcome: 'REET Level-2 exam cancelled; BSER Chairman DP Jaroli sacked.',
    verificationUrl: 'https://police.rajasthan.gov.in/',
    verificationSource: 'Rajasthan Police SOG Bulletins'
  },
  {
    id: 'scand-5',
    title: 'UGC-NET June 2024 Darknet Leak',
    examName: 'UGC-NET (National Eligibility Test)',
    year: 2024,
    boardName: 'National Testing Agency (NTA)',
    affectedAspirants: 1100000,
    state: 'All India',
    severity: 'Severe',
    status: 'Exam Cancelled Within 24 Hours',
    scamType: 'Darknet / Encrypted Messenger Leak',
    description: 'Just a day after the national eligibility exam was completed, the Ministry of Education cancelled it outright after cybersecurity services flagged matching questions circulating on darknet groups.',
    keyDetails: [
      'NTA returned the exam to a computer-based test (CBT) format to prevent physical printing leaks.',
      'Traced to leak syndicates seeking up to ₹5 Lakhs per paper key from assistant professor aspirants.'
    ],
    investigatingAgency: 'CBI & Indian Cyber Crime Coordination Centre (I4C)',
    outcome: 'Rescheduled to online-based CBT mode; CBI arrested prime solvers in Bihar.',
    verificationUrl: 'https://www.cbi.gov.in/',
    verificationSource: 'Ministry of Education Alerts'
  },
  {
    id: 'scand-6',
    title: 'SSC CGL 2017 Remote Access Scandal',
    examName: 'SSC CGL Tier-II Recruitment Exam',
    year: 2017,
    boardName: 'Staff Selection Commission (SSC)',
    affectedAspirants: 150000,
    state: 'All India',
    severity: 'Severe',
    status: 'Supreme Court Monitoring & Reform Commission',
    scamType: 'Remote Desktop Hijacking & Keylogger Rigging',
    description: 'Severe rigging at designated private test venues where coaching facilitators installed remote desktop software (like TeamViewer) to allow outsourced expert solvers to take the exam for the candidates.',
    keyDetails: [
      'Massive student protest held for weeks outside CGO Complex in New Delhi (Lodhi Road).',
      'Supreme Court commented that the entire system was "tainted" and ordered a full audit of SSC systems.'
    ],
    investigatingAgency: 'CBI (Central Bureau of Investigation)',
    outcome: 'SSC transitioned its technology vendor to Tata Consultancy Services (TCS) to strengthen CBT firewalls.',
    verificationUrl: 'https://ssc.gov.in/',
    verificationSource: 'SSC Compliance Reports'
  },
  {
    id: 'scand-7',
    title: 'Bihar Board Toppers Scam (Ganesh & Ruby Rai)',
    examName: 'BSEB Class 12 Boards',
    year: 2016,
    boardName: 'BSEB (Bihar School Examination Board)',
    affectedAspirants: 1400000,
    state: 'Bihar',
    severity: 'Severe',
    status: 'Board President & College Director Arrested',
    scamType: 'Answer sheet swapping, Bribery, Evaluation manipulation',
    description: 'A national embarrassment occurred when state toppers on live television failed to answer basic questions about their subjects, calling political science "prodigal science" and describing it as "cooking instruction."',
    keyDetails: [
      'Investigation found that answer sheets were written by hired teachers and smuggled into evaluation hubs.',
      'VR College director Bachcha Roy charged with charging lakhs to manufacture state toppers.'
    ],
    investigatingAgency: 'Special Investigation Team (SIT) Bihar',
    outcome: 'BSEB Chairman Lalkeshwar Prasad Singh resigned and was arrested; massive digital evaluation systems instituted.',
    verificationUrl: 'http://biharboardonline.bihar.gov.in/',
    verificationSource: 'SIT Bihar Judicial Press Releases'
  }
];

export const INITIAL_WHISTLEBLOWER_REPORTS: WhistleblowerReport[] = [
  {
    id: 'whistle-1',
    examName: 'State PSC Veterinary Officer Exam',
    year: 2025,
    location: 'Patiala Center 3A',
    state: 'Punjab',
    description: 'I saw two candidates being allowed to use mobile phones inside the washroom during the 15-minute exam interval. The center invigilators turned a blind eye even when complained.',
    proofType: 'Witness Testimony / Logbook Match',
    timestamp: Date.now() - 2 * 24 * 3600 * 1000,
    upvotes: 84,
    status: 'Verifying'
  },
  {
    id: 'whistle-2',
    examName: 'Technical Assistant Grade III recruitment',
    year: 2026,
    location: 'Lucknow Private College Hub',
    state: 'Uttar Pradesh',
    description: 'A local Telegram group (Aspirants_Help_Zone) was offering answer keys for ₹15,000 at 5:00 AM on the day of the exam. The screenshots of the questions match the actual paper perfectly.',
    proofType: 'Screenshots of Chat Logs & Questions',
    timestamp: Date.now() - 1 * 24 * 3600 * 1000,
    upvotes: 142,
    status: 'Sent to Press'
  }
];
