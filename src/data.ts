import { Scheme, Certificate, ApplicationRecord } from "./types";

export const SCHEMES: Scheme[] = [
  {
    id: "ysr-talliki-vandanam",
    name: "Talliki Vandanam (Mother's Salute)",
    category: "Education",
    description: "Financial support program replacing Ammavodi to incentivize school registration, offering annual direct funds to eligible mothers of school-going children in AP.",
    eligibility: [
      "Beneficiary mother or guardian must hold a valid AP Rice Card / BPL Proof.",
      "The student must be enrolled in Class 1 to 12 in any recognized Government or Private schools in AP.",
      "Minimum 75% classroom attendance registered during the continuous academic year."
    ],
    benefits: "Direct Benefit Transfer (DBT) of ₹15,000 annually into the mother's verified Aadhaar-seeded bank account.",
    requiredDocuments: [
      "Mother's Aadhaar Card",
      "Child's verified Aadhaar Card",
      "School Bonafide Study Certificate / Student ID",
      "Valid AP Rice Card (Ration Card)",
      "Mother's Active NPCI Aadhaar-linked Bank Passbook"
    ],
    officialMinister: "Department of School Education, GoAP",
    budget: "₹6,800 Crores Allocated",
    lastUpdatedDate: "2026-06-01",
    officialWebsiteLink: "https://schooledu.ap.gov.in/",
    isLatest: true,
    popularity: 98,
    type: "State",
    fullDescription: "The Talliki Vandanam Scheme is an initiative designed under CM N. Chandrababu Naidu to empower mothers from economically backward backgrounds in supporting their children's elementary and secondary education. By guaranteeing direct financial aid, it cuts dropout rates and enables underprivileged students to pursue complete schooling across public and private institutes.",
    applicationSteps: [
      "Enroll the student in an accredited school in AP and confirm details are updated in school's student info system.",
      "The school headmaster uploads study details and attendance registers onto the state education portal.",
      "Submit the mother's bank passbook and Aadhaar mapping confirmation to your local Village/Ward Volunteer.",
      "The local secretariat Education Assistant verifies the uploaded details and forwards the file for MRO endorsement."
    ]
  },
  {
    id: "central-samagra-shiksha",
    name: "Samagra Shiksha Abhiyan",
    category: "Education",
    description: "An integrated central sector school education initiative spanning preschool to Senior Secondary levels to ensure equitable and inclusive education.",
    eligibility: [
      "All active government and government-aided school infrastructures.",
      "Special emphasis on rural educational blocks, socio-economically weaker community schools.",
      "Eligible students studying in any standard under the program purview."
    ],
    benefits: "Dedicated school infrastructure development grants, free textbooks, uniform allowances, educational technology aids, and remedial classes support.",
    requiredDocuments: [
      "School Registration Proof / UDISE Code Info",
      "Student Enrollment Registers",
      "School Management Committee (SMC) Resolution Letter"
    ],
    officialMinister: "Ministry of Education, Government of India",
    budget: "₹37,500 Crores Budget Core",
    lastUpdatedDate: "2026-05-18",
    officialWebsiteLink: "https://samagra.education.gov.in/",
    isLatest: false,
    popularity: 82,
    type: "Central",
    fullDescription: "Samagra Shiksha is a flagship program of the Ministry of Education, Government of India, merging Sarva Shiksha Abhiyan (SSA), Rashtriya Madhyamik Shiksha Abhiyan (RMSA), and Teacher Education (TE). It treats school education holistically as a continuum from pre-school to class 12.",
    applicationSteps: [
      "Schools register online on the national Samagra portal with their active UDISE credentials.",
      "Annual School Development plans are prepared and approved by the Local bodies or Panchayat.",
      "Grants are disbursed by the State Implementation Society (SIS) directly to school Bank accounts.",
      "Subsequent audits are conducted to assess classroom digitization and facility improvements."
    ]
  },
  {
    id: "ysr-annadata-sukhibhava",
    name: "Annadata Sukhibhava Farmer Support",
    category: "Farmers Welfare",
    description: "Integrated direct financial assistance program for farmers and tenant cultivators of Andhra Pradesh covering crop inputs, sowing, and fertilizer expenses.",
    eligibility: [
      "Farmer family holding valid cultivated agricultural land in AP with Pattadar Passbook.",
      "Registered Tenant/ROFR cultivators on crop-booking systems with Crop Cultivator Rights Cards (CCRC).",
      "Applicant must be registered on the e-Karshak / e-Crop portal."
    ],
    benefits: "Direct cash subsidy support of ₹20,000 annually per farmer family (including integrated elements of PM-KISAN database).",
    requiredDocuments: [
      "Land Pattadar Passbook (Adangal & 1B copies)",
      "Aadhaar Card of the farmer",
      "Valid NPCI Seeded Bank Account Passbook",
      "Tenant agreement / CCRC Card (for tenant farmers only)"
    ],
    officialMinister: "Department of Agriculture, GoAP",
    budget: "₹8,400 Crores Allocated",
    lastUpdatedDate: "2026-06-03",
    officialWebsiteLink: "https://annadathasukhibhava.ap.gov.in/",
    isLatest: true,
    popularity: 95,
    type: "State",
    fullDescription: "The Annadata Sukhibhava program is a cornerstone agricultural model executed by the Department of Agriculture, Government of Andhra Pradesh. It ensures timely credit and capital support before sowing seasons, helping farmers procure inputs such as high-yield seeds, fertilizers, and basic tools without high-interest debt.",
    applicationSteps: [
      "Ensure land record registration is correctly mapped on Webland AP portal and check your e-Crop booking.",
      "Submit land documents or land lease agreement copies to the Village Agriculture Assistant (VAA) at your local Sachivalayam.",
      "The VAA conducts biometrical field inspections and authenticates land possession.",
      "Funds are systematically released directly to the farmer's linked bank account during May, October, and January."
    ]
  },
  {
    id: "central-pm-kisan",
    name: "PM Kisan Samman Nidhi",
    category: "Farmers Welfare",
    description: "Central sector direct benefit scheme facilitating small and marginal farming families to acquire agricultural supplements and domestic necessities.",
    eligibility: [
      "All landholder farming families with cultivable land in India under their name.",
      "Must not hold regulatory constitutional posts or be high-income taxpayers.",
      "Retired institutional pensioners with monthly pension exceeding ₹10,000 are excluded."
    ],
    benefits: "Annual income support of ₹6,000, distributed in three equal quad-monthly installments of ₹2,000 directly via DBT.",
    requiredDocuments: [
      "Aadhaar Card copy",
      "Land Revenue documents (RoR 1B / Adangal / Mutation copy)",
      "Bank Account Passbook Details",
      "Active Mobile number linked to Aadhaar"
    ],
    officialMinister: "Ministry of Agriculture and Farmers Welfare, GoI",
    budget: "₹60,000 Crores Centrally",
    lastUpdatedDate: "2026-05-15",
    officialWebsiteLink: "https://pmkisan.gov.in/",
    isLatest: false,
    popularity: 90,
    type: "Central",
    fullDescription: "PM Kisan is a revolutionary pan-India welfare initiative fully funded by the Central Government. It acts as an absolute safety net for over 11 crore small and marginal farmers, complementing seasonal agricultural investment cycles and protecting them from loan shark trap loops.",
    applicationSteps: [
      "Visit the official PM-Kisan portal and click on 'New Farmer Registration' or visit the nearest Common Service Centre (CSC).",
      "Enter land holding records, Aadhaar details, and fill in the online application form.",
      "Verify records through state land administration units and revenue inspectors.",
      "Check active Aadhaar-banking compliance to smoothly receive direct credit releases."
    ]
  },
  {
    id: "ysr-mahila-shakthi",
    name: "NTR Bharosa Mahila Shakthi",
    category: "Women Empowerment",
    description: "Empowerment and livelihood enablement program providing credit capital, self-reliance grants, and corporate retail partnerships to female SHGs (DWCRA groups) in AP.",
    eligibility: [
      "Applicant must be a permanent woman resident of Andhra Pradesh.",
      "Belong to an active, registered DWCRA Self-Help Group (SHG) in AP.",
      "SHG must be bank-linked with clean loan repayment records."
    ],
    benefits: "Capital grant funds, interest-free revolving credit corpus, and professional self-employment guidance to launch local grocery, handicraft, or poultry units.",
    requiredDocuments: [
      "Individual Aadhaar Card",
      "DWCRA Group Member Identity Card / Passbook",
      "Rice Card / Ration Card copy",
      "Joint SHG Bank Account Passbook details"
    ],
    officialMinister: "Society for Elimination of Rural Poverty (SERP), AP",
    budget: "₹4,500 Crores Allocated",
    lastUpdatedDate: "2026-06-02",
    officialWebsiteLink: "https://serp.ap.gov.in/",
    isLatest: true,
    popularity: 94,
    type: "State",
    fullDescription: "Under NTR Bharosa Mahila Shakthi, the AP government scales up the micro-entrepreneurial potential of women. By tying up with giant retail and consumer brands (like Amul, ITC, P&G), the program extends training, supply chains, and low-interest credit to rural women, fostering standard stable monthly incomes.",
    applicationSteps: [
      "The SHG group passes a official resolution requesting seed capital / enterprise support on their group portal.",
      "Submit the application along with group ledger records to the local Sachivalayam Welfare and Education Assistant (WEA).",
      "WEA forwards records to the Mandal Samakhya / SERP office for credit appraisal.",
      "Upon approval, revolving funds are credited to the group's joint account, and training workshops are scheduled."
    ]
  },
  {
    id: "central-lakhpati-didi",
    name: "Lakhpati Didi Scheme",
    category: "Women Empowerment",
    description: "National economic movement empowering rural women SHG members to start small businesses and systematically earn a sustainable household income of at least ₹1 Lakh per year.",
    eligibility: [
      "Must be an Indian woman, resident of any rural/suburban belt.",
      "Active member of a verified National Rural Livelihoods Mission (NRLM) Self-Help Group.",
      "Committed to undergoing vocational/skill incubation development programs."
    ],
    benefits: "Intensive training in high-tech fields like drone maintenance, LED manufacturing, plumbing, tailoring, coupled with interest-subsidized credit lines up to ₹5 Lakhs.",
    requiredDocuments: [
      "Aadhaar Card",
      "NRLM SHG Membership Register Copy",
      "Group Recommendation Letter",
      "Annual Income Certificate"
    ],
    officialMinister: "Ministry of Rural Development, Government of India",
    budget: "₹12,000 Crores National Core",
    lastUpdatedDate: "2026-05-20",
    officialWebsiteLink: "https://lakhpatididi.gov.in/",
    isLatest: true,
    popularity: 89,
    type: "Central",
    fullDescription: "Lakhpati Didi is a flagship central scheme aimed at building economic agency among 3 crore rural women. Under this scheme, women are trained in modern technologies, allowing them to provide paid technical services (such as drone-based pesticide spraying in agriculture) or run sustainable local cottage industries.",
    applicationSteps: [
      "Draft a micro-enterprise business plan through your local SHG leader.",
      "Enroll in the desired skill development course (e.g., Drone Didi pilot, solar technician) at a designated development camp.",
      "Submit the business proposal and loan application to the district NRLM office through the SHG federation.",
      "Receive interest-subsidized business loans and toolkit kits to execute the enterprise model."
    ]
  },
  {
    id: "ysr-aarogyasri-health",
    name: "NTR Aarogyasri Health Scheme",
    category: "Health",
    description: "Universal cashless health protection scheme of AP offering extensive high-end super-specialty surgical and medical treatments up to ₹25 Lakhs per family.",
    eligibility: [
      "Families residing in AP with valid Rice Cards (BPL) or annual household income under ₹5 Lakhs.",
      "Holders of less than 35 acres of dry land or 12 acres of wet agricultural land are eligible.",
      "All general citizens of AP seeking emergency life-saving health care standard surgeries."
    ],
    benefits: "100% cashless medical care and clinical surgeries up to ₹25 Lakhs per family annually, covering over 3,255 medical procedures across state and private corporate hospitals.",
    requiredDocuments: [
      "Aarogyasri Health Card / Rice Card (Ration Card)",
      "Patient's Aadhaar Card",
      "Diagnostic/medical test reviews",
      "Referral sheet from government doctor (not mandatory for emergencies)"
    ],
    officialMinister: "Dr. YSR Aarogyasri Health Care Trust, GoAP",
    budget: "₹3,800 Crores Dedicated",
    lastUpdatedDate: "2026-05-25",
    officialWebsiteLink: "https://aarogyasri.ap.gov.in/",
    isLatest: false,
    popularity: 97,
    type: "State",
    fullDescription: "NTR Aarogyasri is the flagship cashless health insurance trust run by the Government of Andhra Pradesh. It shields poor families from exhausting life savings during catastrophic health emergencies by paying standard procedural tariffs directly to network-empanelled healthcare providers.",
    applicationSteps: [
      "Visit your nearest local government hospital or PHC for preliminary screening.",
      "If referred, approach the Aarogyasri desk (Aarogya Mithra) at any empanelled corporate corporate hospital.",
      "The Aarogya Mithra uploads the diagnostic case sheet and submits a pre-authorization claim.",
      "Upon automated trust approval, the patient undergoes cashless treatment, surgeries, and post-discharge follow-ups representing free medicines."
    ]
  },
  {
    id: "central-pmjay-health",
    name: "Ayushman Bharat PM-JAY",
    category: "Health",
    description: "The national health assurance scheme securing secondary and tertiary hospital coverage for vulnerable, low-income families identified in the SECC database.",
    eligibility: [
      "Families identified in the Socio-Economic Caste Census (SECC 2011) records.",
      "Families living in temporary single-room thatched mud houses.",
      "Landless households relying on manual casual labor."
    ],
    benefits: "Free cashless diagnostic and hospitalization cover of up to ₹5 Lakhs per family per year, functional across all empanelled public and private hospitals nationwide.",
    requiredDocuments: [
      "Ayushman Golden Card ID / PMJAY Letter",
      "Aadhaar Card copy",
      "Ration / BPL Identity Card"
    ],
    officialMinister: "National Health Authority, Government of India",
    budget: "₹7,200 Crores Budget Allocation",
    lastUpdatedDate: "2026-05-12",
    officialWebsiteLink: "https://pmjay.gov.in/",
    isLatest: false,
    popularity: 91,
    type: "Central",
    fullDescription: "Ayushman Bharat PM-JAY is the world's largest government-funded healthcare program. It provides robust protection for nearly 50 crore underprivileged citizens, covering medical examinations, treatment, pre-hospitalization care, non-intensive nursing, and diagnostic testing charges.",
    applicationSteps: [
      "Check your family eligibility online on the official PMJAY portal using Aadhaar or Ration registration.",
      "If eligible, visit any PM-JAY empanelled hospital or CSC to generate your Ayushman Golden Card.",
      "Complete local biometric fingerprint verification with Ayushman Mitra staff.",
      "Present the Golden Card at the hospital reception to receive completely cashless consultation and surgical care."
    ]
  },
  {
    id: "ysr-pension-kanuka-pension",
    name: "NTR Bharosa Pension Kanuka",
    category: "Pension",
    description: "Enhanced state pension scheme providing respectful doorstep cash delivery to senior citizens, widows, and physically challenged individuals, raised under current AP governance.",
    eligibility: [
      "Applicant must be a permanent resident of Andhra Pradesh holding a Rice Card.",
      "Old Age Pension (OAP): Age must be 60+ years.",
      "Widow Pension: Deceased spouse record holder with verified certificate.",
      "Disabled Pension: SLA certified 40%+ physical disability (certified via SADAREM certificate)."
    ],
    benefits: "Monthly pension of ₹4,000 for Old Age, Widows, Weavers, and Toddy Tappers; and ₹6,000 for citizens with disability, hand-delivered directly to the doorstep on the 1st of every month.",
    requiredDocuments: [
      "Aadhaar Card",
      "Age Proof support (Birth Certificate, Voter ID, or School study records)",
      "Authorized Widow Pension death certificates (for Widows)",
      "SADAREM Disability Certificate (for Disabled category)"
    ],
    officialMinister: "Society for Elimination of Rural Poverty (SERP), GoAP",
    budget: "₹24,000 Crores Capital",
    lastUpdatedDate: "2026-06-04",
    officialWebsiteLink: "https://sspensions.ap.gov.in/",
    isLatest: true,
    popularity: 99,
    type: "State",
    fullDescription: "NTR Bharosa Pension Kanuka is Andhra Pradesh's stellar social security program. Moving away from complex banking queues, the state leverages its Village/Ward Volunteer system to deliver dry cash pensions straight to the hands of senior citizens and vulnerable individuals on the morning of the 1st of every month, protecting them from exploitation.",
    applicationSteps: [
      "Retrieve the Pension Application registration form from your closest Sachivalayam office.",
      "Submit the completed application alongside supporting Aadhaar, AGE and SADAREM/Widow certificates to the Welfare Assistant.",
      "The local Village volunteer completes doorstep geography verification and biometrical screening.",
      "Approved credentials are signed off by the Municipal Commissioner or Janmabhoomi/SERP boards to receive systematic cash disbursement."
    ]
  },
  {
    id: "central-atal-pension",
    name: "Atal Pension Yojana",
    category: "Pension",
    description: "Co-contributory central pension system targeted at workers of the unorganized service sectors to safeguard post-60 post-retirement income.",
    eligibility: [
      "Indian Citizen aged between 18 to 40 years old.",
      "Must hold an active savings bank account linked with Aadhaar.",
      "Applicant must not be an active taxpayer as of the contribution start date."
    ],
    benefits: "Guaranteed minimum monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 after the age of 60, based on monthly contribution choices.",
    requiredDocuments: [
      "Aadhaar Card copy",
      "Atal Pension Enrollment Proposal request",
      "Aadhaar Linked Saving Bank Account Details",
      "Consent letter for auto-debit payments"
    ],
    officialMinister: "Pension Fund Regulatory and Development Authority (PFRDA), GoI",
    budget: "₹2,500 Crores Corpus Support",
    lastUpdatedDate: "2026-05-10",
    officialWebsiteLink: "https://www.npscra.nsdl.co.in/",
    isLatest: false,
    popularity: 85,
    type: "Central",
    fullDescription: "Atal Pension Yojana (APY) was introduced to cultivate savings habits and address longevity risks among workers of the informal/unorganized sectors. The pension amount is guaranteed, and in case of premature demise, the corpus is fully transferred to the nominee.",
    applicationSteps: [
      "Approach your existing bank branch holding your active savings account.",
      "Fill up the APY application form specifying your preferred monthly pension target (₹1000 - ₹5000).",
      "Authorize the bank to auto-debit the required contribution premium from your savings balance periodically (monthly/quarterly).",
      "An APY account PRAN number is generated, allowing you to track accumulation status annual summaries."
    ]
  },
  {
    id: "central-pm-vishwakarma",
    name: "PM Vishwakarma Yojana",
    category: "Employment",
    description: "Livelihood support scheme providing end-to-end skill incubation, modern toolkit incentives, and low-interest collateral-free loans for traditional artisans and craftspersons.",
    eligibility: [
      "An artisan or craftsperson working in one of the 18 traditional trades (barber, potter, blacksmith, weaver, cobbler, tailor, etc.).",
      "Minimum age of 18 years at the time of online application registration.",
      "Not more than one family member should be a beneficiary of the program."
    ],
    benefits: "Skill upgrade training with ₹500/day stipend, free premium toolkit incentive of ₹15,000, and collateral-free enterprise development credit loans up to ₹3 Lakhs at a subsidized 5% interest rate.",
    requiredDocuments: [
      "Aadhaar Card copy",
      "Active bank passbook account",
      "Artisan Verification ID (supplied locally)",
      "Category Certificate (OBC/SC/ST, if applicable)",
      "Working mobile number"
    ],
    officialMinister: "Ministry of Micro, Small and Medium Enterprises, GoI",
    budget: "₹13,000 Crores Allocated",
    lastUpdatedDate: "2026-06-01",
    officialWebsiteLink: "https://pmvishwakarma.gov.in/",
    isLatest: true,
    popularity: 92,
    type: "Central",
    fullDescription: "PM Vishwakarma is an ambitious central sector program to preserve and promote the traditional arts and crafts of India and support the financial independence of local self-employed craftspeople. The scheme includes quality certification, brand branding, and digital transaction training.",
    applicationSteps: [
      "Register your profile on the PM Vishwakarma portal at any nearest CSC center with biometric authentication.",
      "Undergo a 3-level verification: Gram Panchayat/ULB level, District Committee level, and Screening Committee level.",
      "Complete the basic 5-7 days of skill enhancement training and receive your PM Vishwakarma certificate.",
      "Apply for the ₹15,000 toolkit digital voucher and collateral-free loans for enterprise setup."
    ]
  },
  {
    id: "ysr-ntr-housing",
    name: "NTR Affordable Housing Scheme",
    category: "Housing",
    description: "State integrated affordable housing program facilitating construction of sustainable concrete (pucca) houses and land plot registrations for homeless/poor families.",
    eligibility: [
      "Beneficiary must be a verified resident of Andhra Pradesh holding a valid Rice Card.",
      "Should not own any existing pucca house in the country.",
      "Must be landless or owning kutcha/hut mud dwellings."
    ],
    benefits: "Free concrete housing plot distribution in master-planned layouts with financial building support subsidies of ₹1.80 Lakhs, basic road access, piped water, and electricity.",
    requiredDocuments: [
      "Aadhaar Card",
      "Rice/Ration Card copy",
      "Residential / Domicile Certificate",
      "Landless declaration certificate (issued by VRO)"
    ],
    officialMinister: "Andhra Pradesh State Housing Corporation Ltd, GoAP",
    budget: "₹5,200 Crores State Budget",
    lastUpdatedDate: "2026-06-02",
    officialWebsiteLink: "https://aphousing.apgov.org/",
    isLatest: true,
    popularity: 93,
    type: "State",
    fullDescription: "The NTR Housing Scheme, working in tandem with Pradhan Mantri Awas Yojana, focuses on transforming urban slums and rural mud settlements into modern pucca communities. Beneficiaries receive absolute registration papers for housing plots and systematic financial installments linked to structural building stages.",
    applicationSteps: [
      "Submit an application for a housing layout plot or construction grant at your nearest Village/Ward Sachivalayam.",
      "The Revenue Inspector (RI) and VRO carry out local ground status checking and verify landless status.",
      "Eligible nominees are added to the NTR Housing Master List approved by the AP Housing Corporation.",
      "Disbursements are credited directly to bank accounts across 4 core construction stages (basement, lintel, roof, and finishing)."
    ]
  },
  {
    id: "ysr-vidya-deevena-scholarships",
    name: "Vidya Deevena Fee Reimbursement",
    category: "Scholarships",
    description: "Post-matric scholarship initiative of AP refunding 100% of college tuition fees for technical, professional, and higher educational programs.",
    eligibility: [
      "AP students pursuing Polytechnic, ITI, Degree, B.Tech, MCA, MBA or post-graduate options.",
      "Family annual household income must be below ₹2.5 Lakhs.",
      "Student must belong to low-income BC, EBC, SC, ST, Kapu or Minority groups with BPL Rice Card."
    ],
    benefits: "100% reimbursement of semester college tuition fees directly credited quarterly to the mother's bank account.",
    requiredDocuments: [
      "College Admission Receipt & Hall ticket number",
      "Student Council verified Aadhaar Card",
      "Income Certificate issued by Secretariat",
      "Caste Certificate",
      "Mother's Aadhaar and bank details"
    ],
    officialMinister: "Department of Social Welfare, GoAP",
    budget: "₹3,200 Crores Allocated",
    lastUpdatedDate: "2026-05-30",
    officialWebsiteLink: "https://jvd.ap.gov.in/",
    isLatest: false,
    popularity: 96,
    type: "State",
    fullDescription: "Vidya Deevena (RTF) removes deep financial barriers, enabling students of backward and poor sections to opt for higher professional courses without burdening families with collateral educational loans. The fees are periodically released back to mothers' accounts.",
    applicationSteps: [
      "Get college admission and submit your JVD application during physical admission processing.",
      "The college registrar verifies your college credentials and registers your profile on the state scholarship hub.",
      "Provide mother's bank details and biometrical verification at your regional Sachivalayam.",
      "Receive tuition fee transfers credited in multiple quarterly phases base on active institutional verification checks."
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-income",
    name: "Income Certificate",
    description: "Official government document certifying the annual household income of a family, useful for academic scholarships and fee reimbursement.",
    requiredDocuments: [
      "Application Form signed by applicant",
      "Aadhaar Card copy",
      "Rice Card / Ration Card",
      "Employer Salary Certificate / Form 16 (for salaried persons) OR Self-Declaration of Income on ₹10 Stamp paper"
    ],
    processingTime: "7 Working Days",
    fee: "₹45 (Statutory secretariat application fee)",
    validity: "1 Year from issuance date"
  },
  {
    id: "cert-caste",
    name: "Caste / Integrated Certificate",
    description: "Critical document certifying social class (SC, ST, BC, OBC) for education admissions, competitive exam reserves, and scheme quotas.",
    requiredDocuments: [
      "Application Form duly filled",
      "Aadhaar Card",
      "Pre-existing caste proof of family members (Father's or Sibling's caste certificate)",
      "Registered land documents showing caste entry, or local verification statement"
    ],
    processingTime: "15 to 30 Working Days",
    fee: "₹45",
    validity: "Permanent / Lifetime unless canceled"
  },
  {
    id: "cert-residence",
    name: "Residence Certificate",
    description: "Verification proof establishing local dwelling period in Andhra Pradesh, commonly needed for state-wide study allocations and local jobs.",
    requiredDocuments: [
      "Application Form",
      "Voter ID, Aadhaar ID, or Ration Card showing residence address",
      "Electricity Bill / Water Connection reference num",
      "Academic study certificates or certified homeowner declaration"
    ],
    processingTime: "7 Working Days",
    fee: "₹45",
    validity: "Usually valid for 6 months to 1 year depending on usage"
  },
  {
    id: "cert-birth",
    name: "Birth Certificate",
    description: "Official registration of a child's birth in the local municipal register, serving as standard proof of age and lineage.",
    requiredDocuments: [
      "Hospital Birth Slip or Delivery discharged summary",
      "Aadhaar Cards of both Parents",
      "Local Village Panchayat / Municipal birth registration number",
      "Affidavit for late registration (if applied after 21 days)"
    ],
    processingTime: "21 Days (Immediately issued if registered in system within 21 days of birth, late registration takes more time)",
    fee: "Free if applied within 21 days, otherwise ₹100 penalty fee applies",
    validity: "Permanent / Lifetime"
  }
];

export const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    id: "AP-SCH-RYTHU-7264",
    type: "Scheme",
    itemName: "YSR Rythu Bharosa",
    applicantName: "Narasimha Rao Mandapati",
    applicantPhone: "9848022312",
    dateApplied: "2026-05-10",
    status: "Approved",
    remarks: "Installment of ₹7,500 successfully released and credited under Transaction Ref ID tx_821389",
    timeline: [
      { status: "Pending", date: "2026-05-10", description: "Application successfully submitted through Village Secretariat" },
      { status: "Under Verification", date: "2026-05-12", description: "Field verification completed by Agriculture Assistant" },
      { status: "Approved", date: "2026-05-18", description: "Approved by Mandal Revenue Officer (MRO). First installment released." }
    ]
  },
  {
    id: "AP-CERT-CASTE-9102",
    type: "Certificate",
    itemName: "Caste / Integrated Certificate",
    applicantName: "Durga Bhavani Katchala",
    applicantPhone: "6300918231",
    dateApplied: "2026-05-24",
    status: "Under Verification",
    remarks: "Local inquiry schedule has been assigned to Ward Volunteer. Waiting for report submission.",
    timeline: [
      { status: "Pending", date: "2026-05-24", description: "Certificate application registered and nominal fee paid online" },
      { status: "Under Verification", date: "2026-05-27", description: "Documents scrutinised by VRO. Assigned to Ward Volunteer for local residence/caste check." }
    ]
  },
  {
    id: "AP-SCH-AMMA-1083",
    type: "Scheme",
    itemName: "Jagananna Ammavodi",
    applicantName: "Sitamma Kurra",
    applicantPhone: "7013892341",
    dateApplied: "2026-06-01",
    status: "Pending",
    remarks: "Verification will commence once school attendance metrics are synchronised from child study records.",
    timeline: [
      { status: "Pending", date: "2026-06-01", description: "Application registered. Linked to child school enrollment database." }
    ]
  },
  {
    id: "AP-SCH-VASA-4912",
    type: "Scheme",
    itemName: "Talliki Vandanam (Mother's Salute)",
    applicantName: "Lakshmi Narayana Gooty",
    applicantPhone: "9102839213",
    dateApplied: "2026-05-15",
    status: "Rejected",
    remarks: "Rejected due to income limit threshold breach or tax-filer detection in standard volunteer check.",
    timeline: [
      { status: "Pending", date: "2026-05-15", description: "Application registered at Village Secretariat" },
      { status: "Rejected", date: "2026-05-20", description: "Verification rejected. Household monthly income exceeds statutory welfare limit." }
    ]
  }
];
