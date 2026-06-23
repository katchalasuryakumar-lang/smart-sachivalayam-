import { Scheme, Certificate } from "./types";
import { SachivalayamServiceDetail } from "./sachivalayamServicesData";

export interface TranslationDictionary {
  appName: string;
  appSubtitle: string;
  officialPortal: string;
  govAp: string;
  tollFree: string;
  portalTime: string;
  instantAiSupport: string;
  viewAllServices: string;
  servicesTeaserTitle: string;
  servicesTeaserSub: string;
  learnMore: string;
  askBotDept: string;
  departmentsHeader: string;
  departmentsSub: string;
  jumpToDept: string;
  statsHeader: string;
  statsTitle: string;
  statsDesc: string;
  statsRegVolunteer: string;
  statsRegVolunteerVal: string;
  statsCardPension: string;
  statsCardPensionVal: string;
  statsGrievancesResolved: string;
  statsGrievancesResolvedVal: string;
  dashboardSearchPlaceholder: string;
  recentApplicationStatus: string;
  searchBtn: string;
  allCategories: string;
  searchGrievancePlaceholder: string;
  grievanceNotFound: string;
  viewDetails: string;
  close: string;
  submit: string;
  submitting: string;
  requiredField: string;
  backToHome: string;

  // Tabs
  dashboardTab: string;
  servicesTab: string;
  schemesTab: string;
  certsTab: string;
  myApplicationsTab: string;
  trackingTab: string;
  grievancesTab: string;
  aiTab: string;
  contactsTab: string;

  // Schemes Tab
  welfareSchemesHeader: string;
  welfareSchemesSub: string;
  eligibleCriteria: string;
  schemeBenefits: string;
  documentsHeading: string;
  departmentScope: string;
  applyForScheme: string;
  applyNow: string;
  allocatedBudget: string;
  schemeSuccessfulTitle: string;
  schemeSuccessfulDesc: string;

  // Certs Tab
  certHeader: string;
  certSub: string;
  certDescription: string;
  certProcessingTime: string;
  certFee: string;
  certValidity: string;
  applyForCert: string;
  certSuccessfulTitle: string;
  certSuccessfulDesc: string;

  // Tracking Tab
  trackingHeader: string;
  trackingSub: string;
  enterAppIdPlaceholder: string;
  trackButton: string;
  applicationTimeline: string;
  noApplicationFound: string;
  noApplicationFoundDesc: string;
  appDetails: string;
  applicant: string;
  phone: string;
  statusLabel: string;
  dateAppliedLabel: string;
  remarksLabel: string;

  // Grievances Tab
  grievanceHeader: string;
  grievanceSub: string;
  lodgeGrievanceTitle: string;
  formApplicantName: string;
  formApplicantPhone: string;
  formGrievanceCategory: string;
  formGrievanceDescription: string;
  formSelectCategory: string;
  uploadImage: string;
  dragDropText: string;
  previewImage: string;
  registerGrievanceBtn: string;
  activeGrievanceHistory: string;
  grievanceStatusLabel: string;
  grievanceRemarksLabel: string;
  grievanceDeleteBtn: string;
  grievanceSuccessTitle: string;
  grievanceSuccessDesc: string;
  noGrievanceYet: string;
  noGrievanceYetDesc: string;

  // AI Assistant Tab
  aiHeader: string;
  aiSub: string;
  aiGreeting: string;
  aiGreetingSub: string;
  suggestedQuestions: string;
  askPlaceholder: string;
  sendBtn: string;
  aiDisclaimer: string;

  // Contacts Tab
  contactsHeader: string;
  contactsSub: string;
  searchContactsPlaceholder: string;
  assignedVolunteer: string;
  officeAddress: string;
  contactNumber: string;
  emailAddress: string;
  timingsLabel: string;
  ratingLabel: string;
  estimatedWait: string;
  liveStatusOpen: string;
  liveStatusClosed: string;

  // Footer
  footerCopyright: string;
  footerAbout: string;
  footerLinks: string;
  privacyPolicy: string;
  termsOfService: string;

  // Notification Banner & Dialogs
  officialMessage: string;
  darkModeLabel: string;
  lightModeLabel: string;
  [key: string]: any;
}

export const TRANSLATIONS: Record<"en" | "te", TranslationDictionary> = {
  en: {
    appName: "Smart Sachivalayam",
    appSubtitle: "Digital Service & Citizen Empowerment Platform, Andhra Pradesh",
    officialPortal: "Official Portal",
    govAp: "Government of Andhra Pradesh • Grama Ward Sachivalayam Portal",
    tollFree: "Spandana Toll-Free: 1902",
    portalTime: "Portal Time:",
    instantAiSupport: "Instant AI Support",
    viewAllServices: "View All Detailed Services",
    servicesTeaserTitle: "Village & Ward Sachivalayam Core Departments",
    servicesTeaserSub: "Explore the major public domains and specialized services administered by local secretariats.",
    learnMore: "Learn More",
    askBotDept: "Ask Chatbot about this Department",
    departmentsHeader: "Village & Ward Sachivalayam Services",
    departmentsSub: "Explore the 5 core administrative divisions structured to provide over 540 public services directly to town and village doorsteps.",
    jumpToDept: "Jump to Department:",
    statsHeader: "Real-Time Impact Metrics",
    statsTitle: "Measuring Sachivalayam Governance & Direct Deliveries",
    statsDesc: "Since its pioneering inception, the decentralized Secretariat system facilitates seamless public schemes, document issuances, and grievance resolution at 100% door-scale.",
    statsRegVolunteer: "Volunteer Strength",
    statsRegVolunteerVal: "2.6 Lakhs+",
    statsCardPension: "Active Pensions Distributed",
    statsCardPensionVal: "65.5 Lakhs+",
    statsGrievancesResolved: "Grievances Resolved",
    statsGrievancesResolvedVal: "98.4%",
    dashboardSearchPlaceholder: "Search for welfare schemes, certificates, or local information...",
    recentApplicationStatus: "Track Recent Applications",
    searchBtn: "Search",
    allCategories: "All Departments",
    searchGrievancePlaceholder: "Enter Your Grievance Application ID (e.g. AP-GRV-3829)",
    grievanceNotFound: "No corresponding grievance found with this reference ID. Please try again.",
    viewDetails: "View Details",
    close: "Close",
    submit: "Submit Application",
    submitting: "Submitting...",
    requiredField: "This field is required",
    backToHome: "Return to Dashboard",

    // Tabs
    dashboardTab: "Dashboard",
    servicesTab: "Sachivalayam Services",
    schemesTab: "Social Welfare Schemes",
    certsTab: "Grama & Ward Certificate Issuances",
    myApplicationsTab: "My Applications",
    trackingTab: "Application Tracking",
    grievancesTab: "Spandana Citizen Grievance Desk",
    aiTab: "AI Citizen Helpdesk Chatbot",
    contactsTab: "Mandal Contact & Helpline Directory",

    // Schemes Tab
    welfareSchemesHeader: "Social Welfare Schemes",
    welfareSchemesSub: "Explore the benchmark state welfare initiatives supporting education, farming, health coverage, pension, and women empowerment.",
    eligibleCriteria: "Eligibility Criteria:",
    schemeBenefits: "Financial Benefaction & Supports:",
    documentsHeading: "Standard Mandate Documents Checklists:",
    departmentScope: "Governance Department:",
    applyForScheme: "Lodge Scheme Registration",
    applyNow: "Apply Online Now",
    allocatedBudget: "Budget Allocation:",
    schemeSuccessfulTitle: "Application Successfully Registered!",
    schemeSuccessfulDesc: "Your application has been logged and queued. A custom volunteer will trace your household for physical checklist checkup soon. Application reference identifier ID is:",

    // Certs Tab
    certHeader: "Grama & Ward Certificate Issuances",
    certSub: "Request civic proof certificates directly. Avoid long waiting lines with completely transparent online verification queues.",
    certDescription: "Service Scope Details:",
    certProcessingTime: "Official Processing SLA:",
    certFee: "Statutory Application Fee:",
    certValidity: "Official Validity Period:",
    applyForCert: "Initiate Certificate Application",
    certSuccessfulTitle: "Certificate Request Received!",
    certSuccessfulDesc: "Nominal fee paid successfully. Your application has been logged for Digital Scrutiny verification. Track online using the tracking id below:",

    // Tracking Tab
    trackingHeader: "Real-Time Application Tracking Center",
    trackingSub: "Directly monitor the digital verification pipeline and Volunteer survey logs using your application referential identifier ID.",
    enterAppIdPlaceholder: "Enter Application ID (e.g., AP-SCH-RYTHU-7264)",
    trackButton: "Track",
    applicationTimeline: "Application Progress Timeline",
    noApplicationFound: "No Application Found",
    noApplicationFoundDesc: "We could not find any active schemes or certificate registrations matching this ID. Double-check your reference ID and search again.",
    appDetails: "Application Summary Details",
    applicant: "Applicant Name:",
    phone: "Mobile Phone:",
    statusLabel: "Workflow Status:",
    dateAppliedLabel: "Date Applied:",
    remarksLabel: "Portal Update Remarks:",

    // Grievances Tab
    grievanceHeader: "Public Spandana Grievance Redressal Portal",
    grievanceSub: "Report local pipeline leakages, electricity bugs, delays in pensions or certificates. Every complaint is tracked with strict resolution timelines.",
    lodgeGrievanceTitle: "File a New Civic Grievance Complaint",
    formApplicantName: "Citizen Name",
    formApplicantPhone: "Contact Mobile",
    formGrievanceCategory: "Grievance Broad Category",
    formGrievanceDescription: "Detailed Problem Description",
    formSelectCategory: "Select Category",
    uploadImage: "Attach Supporting Proof Image (Optional)",
    dragDropText: "Drag and drop local photo proof, or click to browse",
    previewImage: "Attached Proof Image Preview:",
    registerGrievanceBtn: "Register Grievance & System Log",
    activeGrievanceHistory: "Current Grievances Status & Log History",
    grievanceStatusLabel: "Grievance Status:",
    grievanceRemarksLabel: "Staff Review Remarks:",
    grievanceDeleteBtn: "Withdraw",
    grievanceSuccessTitle: "Grievance Complaint successfully registered!",
    grievanceSuccessDesc: "Our automated dispatch engine has routed this ticket to the respective Sachivalayam Division. Your tracking ID is:",
    noGrievanceYet: "No Active Registered Grievances",
    noGrievanceYetDesc: "Have a local complaint or issues? Use the form above to lodge a formal petition.",

    // AI Assistant Tab
    aiHeader: "Grama Ward Sachivalayam AI Assistant",
    aiSub: "Meet your intelligent citizen portal helper. Translate queries, search steps, verify document checklists, or understand scheme rules in realtime.",
    aiGreeting: "Namaskaram! I am your Smart Sachivalayam AI Guardian.",
    aiGreetingSub: "I can instantly advise you on over 540 Andhra Pradesh civic services, welfare criteria, necessary documents, MRO approvals, and local grievance status. How can I assist your family today?",
    suggestedQuestions: "Quick Support Suggestions & Queries:",
    askPlaceholder: "Ask me anything about Ammavodi, Rythu Bharosa, Pension delays...",
    sendBtn: "Send",
    aiDisclaimer: "Disclaimer: This AI Assistant serves as an advisory helpdesk using verified Government directives. All formal legal decisions are governed by official departmental orders.",

    // Contacts Tab
    contactsHeader: "Interactive Sachivalayam Directory & Contacts",
    contactsSub: "Discover nearby Ward & Village secretariats. Reach out to dedicated Welfare Volunteers, Administrative Officers, and specialized helpers.",
    searchContactsPlaceholder: "Search by office name, pincode, or locational landmark...",
    assignedVolunteer: "Administrative Head / Coordinator Officer",
    officeAddress: "Official Secretariat Base Address",
    contactNumber: "Enquiry Telephone",
    emailAddress: "Official Administrative Email",
    timingsLabel: "Office Operational Hours",
    ratingLabel: "Citizen Rating Index",
    estimatedWait: "Est. Queue Wait Time",
    liveStatusOpen: "OPEN NOW",
    liveStatusClosed: "CLOSED TEMPORARILY",

    // Footer
    footerCopyright: "© 2026 Government of Andhra Pradesh. Grama Ward Sachivalayam citizen portal assistance framework.",
    footerAbout: "Empowering every locality with zero waiting lines, fully decentralized digital services, and robust volunteer delivery structures.",
    footerLinks: "Department Quick Links",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",

    // Notification Banner & Dialogs
    officialMessage: "Citizens are advised that YSR Pension Kanuka distribution always commences on the 1st of every month at sunrise.",
    darkModeLabel: "Dark Theme On",
    lightModeLabel: "Light Theme On"
  },
  te: {
    appName: "స్మార్ట్ సచివాలయం",
    appSubtitle: "ఆంధ్రప్రదేశ్ గ్రామ వార్డు సచివాలయం డిజిటల్ పౌర సేవల పోర్టల్",
    officialPortal: "అధికారిక పోర్టల్",
    govAp: "ఆంధ్రప్రదేశ్ ప్రభుత్వం • గ్రామ వార్డు సచివాలయాల అధికారిక పౌర సహాయ వేదిక",
    tollFree: "స్పందన టోల్-ఫ్రీ నంబర్: 1902",
    portalTime: "పోర్టల్ సమయం:",
    instantAiSupport: "తక్షణ AI సాయం",
    viewAllServices: "అన్ని వివరణాత్మక సేవలను చూడండి",
    servicesTeaserTitle: "గ్రామ & వార్డు సచివాలయ ప్రధాన విభాగాలు",
    servicesTeaserSub: "స్థానిక సచివాలయాల ద్వారా పౌరులకు అందించే ముఖ్యమైన ప్రజా పరిపాలనా విభాగాలు మరియు సేవలను ఇక్కడ పరిశీలించండి.",
    learnMore: "పూర్తి వివరాలు",
    askBotDept: "ఈ విభాగం గురించి AI చాట్‌బాట్‌ను అడగండి",
    departmentsHeader: "గ్రామ & వార్డు సచివాలయ కోర్ సేవలు",
    departmentsSub: "ప్రజా సేవలను నేరుగా మీ గడప వద్దకే పారదర్శకంగా, జవాబుదారీతనంతో అందించేందుకు ఏర్పాటు చేయబడిన 5 ప్రధాన పరిపాలనా విభాగాలు ఇక్కడ ఉన్నాయి.",
    jumpToDept: "ఈ విభాగానికి వెళ్ళండి:",
    statsHeader: "నిజ-సమయ పురోగతి గణాంకాలు",
    statsTitle: "సచివాలయ పరిపాలన & విజయవంతమైన సేవల వివరాలు",
    statsDesc: "వికేంద్రీకృత సచివాలయ వ్యవస్థ మరియు వాలంటీర్ నెట్‌వర్క్ ద్వారా రాష్ట్రవ్యాప్తంగా నూటికి నూరు శాతం ప్రజా పథకాలు, పత్రాల జారీ మరియు ఫిర్యాదుల పరిష్కారం సులభతరం చేయబడింది.",
    statsRegVolunteer: "యాక్టివ్ వాలంటీర్స్",
    statsRegVolunteerVal: "2.6 లక్షలకు పైగా",
    statsCardPension: "పంపిణీ చేయబడిన సామాజిక పెన్షన్లు",
    statsCardPensionVal: "65.5 లక్షలకు పైగా",
    statsGrievancesResolved: "పరిష్కరించబడిన సమస్యలు",
    statsGrievancesResolvedVal: "98.4% విజయవంతం",
    dashboardSearchPlaceholder: "సంక్షేమ పథకాలు, ధృవీకరణ పత్రాలు లేదా స్థానిక కార్యాలయాల కోసం వెతకండి...",
    recentApplicationStatus: "దరఖాస్తుల పురోగతిని పర్యవేక్షించండి",
    searchBtn: "శోధించండి",
    allCategories: "అన్ని విభాగాలు",
    searchGrievancePlaceholder: "మీ ఫిర్యాదు దరఖాస్తు ఐడీని నమోదు చేయండి (ఉదా: AP-GRV-3829)",
    grievanceNotFound: "ఈ ఐడీకి సంబంధించి ఎటువంటి ఫిర్యాదు లభించలేదు. దయచేసి వివరాలు సరిచూసుకోండి.",
    viewDetails: "వివరాలు చూడు",
    close: "మూసివేయి",
    submit: "దరఖాస్తును సమర్పించండి",
    submitting: "సమర్పిస్తున్నాము...",
    requiredField: "ఈ వివరాలు తప్పనిసరి",
    backToHome: "తిరిగి డ్యాష్‌బోర్డుకు వెళ్ళు",

    // Tabs
    dashboardTab: "డ్యాష్‌బోర్డ్",
    servicesTab: "సచివాలయ సేవలు",
    schemesTab: "సామాజిక సంక్షేమ పథకాలు",
    certsTab: "గ్రామ & వార్డు అధికారిక ధృవీకరణ పత్రాలు",
    myApplicationsTab: "నా అప్లికేషన్లు",
    trackingTab: "అప్లికేషన్ ట్రాకింగ్",
    grievancesTab: "స్పందన పౌర ఫిర్యాదుల డెస్క్",
    aiTab: "AI పౌర సహాయక చాట్‌బాట్",
    contactsTab: "మండల సంప్రదింపులు & హెల్ప్‌లైన్ డైరెక్టరీ",

    // Schemes Tab
    welfareSchemesHeader: "సామాజిక సంక్షేమ పథకాలు",
    welfareSchemesSub: "విద్య, వ్యవసాయం, వైద్యం, పెన్షన్ మరియు మహిళా సాధికారతకు భరోసా కల్పించే ప్రభుత్వ ప్రతిష్టాత్మక నవరత్నాల పథకాలను సులభంగా ఇక్కడే తెలుసుకోండి.",
    eligibleCriteria: "అర్హత ప్రమాణాలు:",
    schemeBenefits: "పథకం ద్వారా లభించే ప్రయోజనాలు:",
    documentsHeading: "కావలసిన ముఖ్యమైన పత్రాల చెక్‌లిస్ట్:",
    departmentScope: "పరిపాలనా శాఖ:",
    applyForScheme: "పథకం కొరకు ఆన్‌లైన్ రిజిస్ట్రేషన్",
    applyNow: "ఆన్‌లైన్‌లో ఇప్పుడే దరఖాస్తు చేయండి",
    allocatedBudget: "బడ్జెట్ కేటాయింపు:",
    schemeSuccessfulTitle: "దరఖాస్తు విజయవంతంగా నమోదైనది!",
    schemeSuccessfulDesc: "మీ దరఖాస్తు విజయవంతంగా నమోదు చేయబడింది. త్వరలోనే మీ వార్డు/గ్రామ వాలంటీర్ మీ గృహాన్ని సంప్రదించి అవసరమైన పత్రాలను క్షేత్రస్థాయిలో వెరిఫై చేస్తారు. మీ దరఖాస్తు ఐడీ:",

    // Certs Tab
    certHeader: "గ్రామ & వార్డు అధికారిక ధృవీకరణ పత్రాలు",
    certSub: "మీకు అవసరమైన వివిధ ప్రభుత్వ సర్టిఫికేట్ల కోసం ఈ పోర్టల్ ద్వారా దరఖాస్తు చేసుకోండి. త్వరితగతిన పారదర్శక పద్ధతిలో మీ పత్రాలను పొందండి.",
    certDescription: "సేవా పరిధి వివరాలు:",
    certProcessingTime: "గరిష్ట సేవా కాలపరిమితి (SLA):",
    certFee: "నిర్దేశిత సేవా రుసుము (ఫీజు):",
    certValidity: "ధృవీకరణ పత్ర కాలపరిమితి:",
    applyForCert: "ధృవీకరణ పత్రానికి దరఖాస్తు చేసుకోండి",
    certSuccessfulTitle: "సర్టిఫికేట్ అభ్యర్థన విజయవంతంగా చేరింది!",
    certSuccessfulDesc: "నిర్ణీత రుసుము చెల్లింపు పూర్తయింది. మీ దరఖాస్తును డిజిటల్ పరిశీలన కోసం పంపాము. ఈ కింద ఉన్న అప్లికేషన్ ఐడీతో పురోగతిని ట్రాక్ చేయండి:",

    // Tracking Tab
    trackingHeader: "నిజ-సమయ దరఖాస్తు ట్రాకింగ్ కేంద్రం",
    trackingSub: "మీ దరఖాస్తు ఐడీని నమోదు చేయడం ద్వారా డిజిటల్ ధృవీకరణ ప్రక్రియ మరియు వాలంటీర్ సర్వే లాగ్‌లను నేరుగా పర్యవేక్షించండి.",
    enterAppIdPlaceholder: "దరఖాస్తు ఐడీని నమోదు చేయండి (ఉదా: AP-SCH-RYTHU-7264)",
    trackButton: "ట్రాక్ చేయండి",
    applicationTimeline: "దరఖాస్తు పురోగతి టైమ్‌లైన్",
    noApplicationFound: "ఎటువంటి దరఖాస్తు కనుగొనబడలేదు",
    noApplicationFoundDesc: "ఈ ఐడీకి సరిపోయే ఎటువంటి యాక్టివ్ పథకాలు లేదా ధృవీకరణ పత్రాల అభ్యర్థనలు లభించలేదు. దయచేసి ఐడీని సరిచూసుకుని మళ్లీ ప్రయత్నించండి.",
    appDetails: "దరఖాస్తు సారాంశ వివరాలు",
    applicant: "దరఖాస్తుదారు పేరు:",
    phone: "మొబైల్ ఫోన్:",
    statusLabel: "వర్క్‌ఫ్లో స్థితి:",
    dateAppliedLabel: "దరఖాస్తు చేసిన తేదీ:",
    remarksLabel: "పోర్టల్ అప్‌డేట్ రిమార్కులు:",

    // Grievances Tab
    grievanceHeader: "ప్రజా స్పందన సమస్యల పరిష్కార పోర్టల్",
    grievanceSub: "స్థానిక త్రాగునీటి పైప్‌లైన్ లీకులు, విద్యుత్ లోపాలు, పెన్షన్లు లేదా దరఖాస్తుల జాప్యం వంటి సమస్యలపై ఇక్కడే నేరుగా ఫిర్యాదు నమోదు చేయండి. ప్రతి సమస్య నిర్దేశిత గడువులోగా పరిష్కరించబడుతుంది.",
    lodgeGrievanceTitle: "కొత్త పౌర సమస్య/ఫిర్యాదు నమోదు చేయుట",
    formApplicantName: "పౌరుడి పేరు",
    formApplicantPhone: "సంప్రదించవలసిన మొబైల్",
    formGrievanceCategory: "సమస్య యొక్క ప్రధాన విభాగం",
    formGrievanceDescription: "సమస్య గురించిన వివరణాత్మక సమాచారం",
    formSelectCategory: "విభాగాన్ని ఎంచుకోండి",
    uploadImage: "మద్దతు ఇచ్చే ఫోటో ప్రూఫ్ జత చేయండి (ఐచ్ఛికం)",
    dragDropText: "ఫోటో ప్రూఫ్‌ను ఇక్కడకు లాగి వదలండి, లేదా క్లిక్ చేసి బ్రౌజ్ చేయండి",
    previewImage: "జత చేయబడిన ప్రూఫ్ ఫోటో ప్రివ్యూ:",
    registerGrievanceBtn: "ఫిర్యాదును నమోదు చేసి సిస్టమ్ లాగ్ చేయండి",
    activeGrievanceHistory: "ప్రస్తుత యాక్టివ్ ఫిర్యాదుల స్థితి మరియు సమస్యల చరిత్ర",
    grievanceStatusLabel: "ఫిర్యాదు ప్రస్తుత స్థితి:",
    grievanceRemarksLabel: "అధికారుల సమీక్ష రిమార్కులు:",
    grievanceDeleteBtn: "ఉపసంహరించుకోండి",
    grievanceSuccessTitle: "ఫిర్యాదు విజయవంతంగా నమోదు చేయబడింది!",
    grievanceSuccessDesc: "మా ప్రత్యేక డిస్పాచ్ సిస్టమ్ ఈ సమస్యను సంబంధిత సచివాలయ విభాగానికి చేరవేసింది. మీ అప్లికేషన్ ఐడీ:",
    noGrievanceYet: "ఎటువంటి యాక్టివ్ ఫిర్యాదులు లేవు",
    noGrievanceYetDesc: "మీకు ఏదైనా స్థానిక ఫిర్యాదు లేదా సమస్య ఉందా? పైన ఉన్న ఫారమ్‌ను ఉపయోగించి సమర్పించండి.",

    // AI Assistant Tab
    aiHeader: "గ్రామ వార్డు సచివాలయం AI పౌర సహాయకుడు",
    aiSub: "మీ సంక్షేమ పోర్టల్ స్మార్ట్ హెల్పర్. ప్రశ్నలను అనువదించుకోండి, పత్రాల అవసరాలు పరిశీలించండి లేదా పథకాల నిబంధనలు తెలుసుకోండి.",
    aiGreeting: "నమస్కారం! నేను మీ స్మార్ట్ సచివాలయ AI పౌర సహాయకుడిని.",
    aiGreetingSub: "నేను 540 కి పైగా ఆంధ్రప్రదేశ్ పౌర సేవలు, సంక్షేమ అర్హతలు, ప్రక్రియలు, ఎంఆర్‌ఓ అనుమతులు మరియు సమస్యల పరిష్కారంపై మీకు తక్షణమే అవగాహన కల్పించగలను. ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?",
    suggestedQuestions: "త్వరిత సలహాల కొరకు కొన్ని ప్రశ్నలు:",
    askPlaceholder: "తల్లికి వందనం, అన్నదాత సుఖీభవ, పెన్షన్ల ఆలస్యం గురించి అడగండి...",
    sendBtn: "పంపండి",
    aiDisclaimer: "గమనిక: ఈ AI సహాయకుడు ధృవీకరించబడిన ప్రభుత్వ మార్గదర్శకాల ఆధారంగా పనిచేస్తుంది. తుది నిర్ణయాలు సంబంధిత అధికారిక ఉత్తర్వులకు లోబడి ఉంటాయి.",
    // Contacts Tab
    contactsHeader: "ఇంటరాక్టివ్ సచివాలయాల డైరెక్టరీ & కాంటాక్ట్స్",
    contactsSub: "మీ దరిదాపుల్లో ఉన్న వార్డు మరియు గ్రామ సచివాలయాలను కనుగొనండి. తగిన వాలంటీర్లు, పంచాయతీ కార్యదర్శులు, మరియు అధికారులను సంప్రదించండి.",
    searchContactsPlaceholder: "పిన్‌కోడ్, ఏరియా లేదా సచివాలయం పేరుతో శోధించండి...",
    assignedVolunteer: "పరిపాలనా బాధ్యత అధికారి / కోఆర్డినేటర్",
    officeAddress: "స్థానిక సచివాలయం కార్యాలయ చిరునామా",
    contactNumber: "విచారణ టెలిఫోన్ నంబర్",
    emailAddress: "అధికారిక కార్యాలయ ఈమెయిల్",
    timingsLabel: "కార్యాలయ పని వేళలు",
    ratingLabel: "పౌర సేవల రేటింగ్ ఇండెక్స్",
    estimatedWait: "క్యూలో సగటు నిరీక్షణ సమయం",
    liveStatusOpen: "ప్రస్తుతం తెరచి ఉన్నది",
    liveStatusClosed: "తాత్కాలికంగా మూసివేయబడింది",

    // Footer
    footerCopyright: "© 2026 ఆంధ్రప్రదేశ్ ప్రభుత్వం. గ్రామ వార్డు సచివాలయ డిజిటల్ పౌర సహాయక వేదిక.",
    footerAbout: "ఎలాంటి క్యూ లైన్లు లేకుండా సేవలను నేరుగా పౌరుల గడప వద్దకే పారదర్శక పద్ధతిలో అందించడమే ఈ సచివాలయ వ్యవస్థ యొక్క ముఖ్య ఉద్దేశ్యం.",
    footerLinks: "ప్రభుత్వ ముఖ్యమైన లింకులు",
    privacyPolicy: "గోప్యతా విధానం",
    termsOfService: "సేవా నిబంధనలు",

    // Notification Banner & Dialogs
    officialMessage: "గమనిక: వైఎస్సార్ పెన్షన్ కానుక పంపిణీ ప్రతి నెలా 1వ తేదీన సూర్యోదయ సమయానికే వాలంటీర్ల చేత నేరుగా లబ్ధిదారుల గృహాల వద్ద ప్రారంభించబడుతుంది.",
    darkModeLabel: "డార్క్ థీమ్ ఆన్",
    lightModeLabel: "లైట్ థీమ్ ఆన్"
  }
};

// Bilingual structures for dynamic entities
export const SCHEMES_TRANSLATED: Record<"en" | "te", Scheme[]> = {
  en: [],
  te: [
  {
    "id": "ysr-talliki-vandanam",
    "name": "తల్లికి వందనం పథకం",
    "category": "Education",
    "description": "పాఠశాల ప్రవేశాలను ప్రోత్సహించేందుకు మరియు పేదరిక నిర్మూలన దిశగా బడులకు వెళ్లే పిల్లల అర్హులైన తల్లులకు వార్షిక నగదు సాయాన్ని అందించే ప్రతిష్టాత్మక విద్యా పథకం.",
    "eligibility": [
      "ప్రయోజనం పొందే తల్లి లేదా సంరక్షకులు తప్పనిసరిగా ఆంధ్రప్రదేశ్ కు చెందిన చెల్లుబాటయ్యే రైస్ కార్డు లేదా బీపీఎల్ కలిగి ఉండాలి.",
      "విద్యార్థి ఆంధ్రప్రదేశ్‌లోని గుర్తింపు పొందిన ప్రభుత్వ లేదా ప్రైవేట్ బడిలో 1 నుండి 12 వ తరగతి వరకు చదువుతుండాలి.",
      "విద్యా సంవత్సరంలో విద్యార్థికి కనీసం 75 శాతం హాజరు నమోదై ఉండాలి."
    ],
    "benefits": "ప్రతి సంవత్సరం తల్లి యొక్క ఆధార్ అనుసంధానించబడిన బ్యాంకు ఖాతాకు ₹15,000 నేరుగా జమ చేయబడుతుంది.",
    "requiredDocuments": [
      "తల్లి యొక్క ఆధార్ కార్డు",
      "విద్యార్థి యొక్క ఆధార్ కార్డు",
      "పాఠశాల బోనఫైడ్ సర్టిఫికెట్ / ఐడీ కార్డు",
      "చెల్లుబాటు కాగల రైస్ కార్డు",
      "తల్లి బ్యాంకు పాస్‌బుక్ నకలు (NPCI సీడెడ్)"
    ],
    "officialMinister": "పాఠశాల విద్యాశాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹6,800 కోట్లు బడ్జెట్ కేటాయింపు",
    "lastUpdatedDate": "2026-06-01",
    "officialWebsiteLink": "https://schooledu.ap.gov.in/",
    "isLatest": true,
    "popularity": 98,
    "type": "State",
    "fullDescription": "తల్లికి వందనం అనేది నిరుపేద కుటుంబాల తల్లుల ఆర్థిక స్థితిని మెరుగుపరుస్తూ వారి పిల్లల ప్రాథమిక మరియు ఉన్నత విద్యాభ్యాసాన్ని సాఫీగా కొనసాగించడానికి ఉద్దేశించిన कार्यक्रम.",
    "applicationSteps": [
      "పాఠశాలలో విద్యార్థిని చేర్పించి, వివరాలను బడి సమాచార పోర్టల్‌లో నమోదు చేయించండి.",
      "పాఠశాల హెడ్‌మాస్టర్ హాజరును మరియు చదువు వివరాలను విద్యా పోర్టల్‌లో అప్‌లోడ్ చేస్తారు.",
      "తల్లిగారి బ్యాంకు ఖాతా మరియు ఆధార్ వివరాలను సంబంధిత సచివాలయ వాలంటీర్‌కు అందజేయండి.",
      "వివరాలు ధృవీకరించిన తర్వాత తహశీల్దార్ ఆమోదంతో నేరుగా నగదు విడుదలవుతుంది."
    ]
  },
  {
    "id": "central-samagra-shiksha",
    "name": "సమగ్ర శిక్షా అభియాన్",
    "category": "Education",
    "description": "దేశవ్యాప్తంగా నాణ్యమైన విద్యా సౌకర్యాలను కల్పించేందుకు, పాఠశాల విద్యను ప్రాథమిక స్థాయి నుండి ఉన్నత స్థాయి వరకు సమగ్రంగా అభివృద్ధి చేసే కేంద్ర ప్రభుత్వ ప్రతిష్టాత్మక పథకం.",
    "eligibility": [
      "అన్ని ప్రభుత్వ మరియు సహాయక పాఠశాలలకు వర్తిస్తుంది.",
      "వెనుకబడిన మరియు గ్రామీణ ప్రాంత పాఠశాలలకు ప్రత్యేక ప్రాధాన్యత ఇవ్వబడుతుంది."
    ],
    "benefits": "పాఠశాల మౌలిక సదుపాయాల అభివృద్ధి నిధులు, ఉచిత పాఠ్యపుస్తకాలు, యూనిఫాం అల్లావెన్స్ మరియు తరగతి గదుల డిజిటలైజేషన్ సహాయం.",
    "requiredDocuments": [
      "పాఠశాల రిజిస్ట్రేషన్ కాపీ / UDISE కోడ్",
      "విద్యార్థి నమోదు రికార్డులు",
      "స్కూల్ మేనేజ్‌మెంట్ కమిటీ తీర్మానం"
    ],
    "officialMinister": "విద్యా మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
    "budget": "₹37,500 కోట్లు దేశవ్యాప్తంగా",
    "lastUpdatedDate": "2026-05-18",
    "officialWebsiteLink": "https://samagra.education.gov.in/",
    "isLatest": false,
    "popularity": 82,
    "type": "Central",
    "fullDescription": "సమగ్ర శిక్ష అభియాన్ అనేది జాతీయ విద్యా విధానాన్ని అమలు చేస్తూ పాఠశాల రికార్డుల డిజిటలైజేషన్ మరియు విద్యా సామర్థ్యాలను గ్రామ గ్రామాన మెరుగుపరచడం లక్ష్యంగా సాగుతోంది.",
    "applicationSteps": [
      "పాఠశాల ప్రధాన అధ్యాపకులు జాతీయ సమగ్ర పోర్టల్‌లో పాఠశాల UDISE వివరాలతో లాగిన్ అవ్వాలి.",
      "వార్షిక పాఠశాల అభివృద్ధి ప్రణాళికను ప్రణాళికా సంఘం ద్వారా ఆమోదింపజేయాలి.",
      "కేంద్ర ప్రభుత్వం నుండి విడుదలయ్యే నిధులు నేరుగా పాఠశాల ఖాతాకు బదిలీ చేయబడతాయి."
    ]
  },
  {
    "id": "ysr-annadata-sukhibhava",
    "name": "అన్నదాత సుఖీభవ (రైతు పెట్టుబడి సాయం)",
    "category": "Farmers Welfare",
    "description": "వ్యవసాయ పెట్టుబడి ఖర్చులు, విత్తనాలు మరియు ఎరువుల కొనుగోళ్ల కోసం ఆంధ్రప్రదేశ్ రాష్ట్రంలోని రైతు కుటుంబాలకు ప్రభుత్వం అందించే సమగ్ర పెట్టుబడి సహాయం.",
    "eligibility": [
      "ఆంధ్రప్రదేశ్ లో వ్యవసాయ సాగు భూమిని స్వంతంగా కలిగి పట్టాదారు పాస్‌బుక్ ఉన్నవారు.",
      "ఈ-కర్షక్ / ఈ-క్రాప్ పోర్టల్‌లో నమోదైన కౌలు రైతులు సహాయానికి అర్హులు.",
      "క్రాప్ కల్టివేటర్ లైసెన్స్ కార్డు (CCRC) కలిగి ఉండాలి."
    ],
    "benefits": "సంవత్సరానికి ప్రతి రైతు కుటుంబానికి ₹20,000 పెట్టుబడి సహాయం లభిస్తుంది (ఇందులో కేంద్రాల పీఎం-కిసాన్ భాగస్వామ్య నిధులు కూడా ఉంటాయి). વడ్డీ లేని పంట రుణాలు మరియు ఉచిత బోర్లు అదనం.",
    "requiredDocuments": [
      "పట్టాదారు పాస్‌బుక్ (అడంగల్ మరియు 1B నకళ్లు)",
      "వ్యవసాయదారుడి ఆధార్ కార్డు",
      "ఆధార్ సీడెడ్ బ్యాంకు ఖాతా పాస్‌బుక్",
      "కౌలు రైతు ఒప్పంద ధృవీకరణ పత్రం (కౌలు రైతులకు మాత్రమే)"
    ],
    "officialMinister": "వ్యవసాయ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹8,400 కోట్లు కేటాయింపు",
    "lastUpdatedDate": "2026-06-03",
    "officialWebsiteLink": "https://annadathasukhibhava.ap.gov.in/",
    "isLatest": true,
    "popularity": 95,
    "type": "State",
    "fullDescription": "అన్నదాత సుఖీభవ పథకం వ్యవసాయ ఉత్పాదకతను పెంచేందుకు సమయానికి రైతులకు రుణరహిత ఆర్థిక ప్రోత్సాహాన్ని అందించి, వారిని ఆర్థిక ఇబ్బందుల నుండి గట్టెక్కిస్తుంది.",
    "applicationSteps": [
      "మీ భూ రికార్డులు వెబ్‌ల్యాండ్ పోర్టల్‌లో సక్రమంగా నమోదై ఉన్నాయో లేదో సరిచూసుకోండి.",
      "భూమి పట్టాదారు పత్రాలను సచివాలయంలో ఉన్న గ్రామ వ్యవసాయ అసిస్టెంట్ (VAA) కు సమర్పించండి.",
      "వ్యవసాయ అసిస్టెంట్ క్షేత్రస్థాయి పరిశీలన జరిపి దరఖాస్తును ధృవీకరిస్తారు.",
      "ఖరీఫ్ మరియు రబీ సీజన్ల ప్రారంభంలో పెట్టుబడి నిధులు నేరుగా మీ ఖాతాలో జమ చేయబడతాయి."
    ]
  },
  {
    "id": "central-pm-kisan",
    "name": "పీఎం కిసాన్ సమ్మాన్ నిధి",
    "category": "Farmers Welfare",
    "description": "దేశంలోని చిన్న మరియు ఉపాంత రైతు కుటుంబాలకు వారి వ్యవసాయ అవసరాలు మరియు గృహ ఖర్చుల మద్దతు కోసం నేరుగా నగదు బదిలీ చేసే కేంద్ర ప్రభుత్వం ప్రతిష్టాత్మక పథకం.",
    "eligibility": [
      "స్వంతంగా వ్యవసాయ భూమి కలిగి ఉన్న దేశంలోని అన్ని చిన్న మరియు ఉపాంత రైతు కుటుంబాలు.",
      "అధికారిక పదవులలో ఉన్నవారు లేదా ఆదాయపు పన్ను చెల్లింపుదారులు ఈ పథకానికి అనర్హులు.",
      "నెలకు ₹10,000 కంటే ఎక్కువ పెన్షన్ పొందే పదవీ విరమణ పొందిన వారు మినహాయించబడ్డారు."
    ],
    "benefits": "సంవత్సరానికి ₹6,000 ఆర్థిక సహాయం, ప్రతి నాలుగు నెలలకు ఒకసారి ₹2,000 చొప్పున మూడు సమాన విడతలలో నేరుగా బ్యాంకు ఖాతాకు బదిలీ చేయబడుతుంది.",
    "requiredDocuments": [
      "రైతు ఆధార్ కార్డు నకలు",
      "భూమి యాజమాన్య పత్రాలు (పట్టాదారు పాస్‌బుక్ / ఆర్ఓఆర్ 1B)",
      "ఆక్టివ్ బ్యాంకు ఖాతా వివరాలు",
      "ఆధార్ అనుసంధానించబడిన మొబైల్ నంబర్"
    ],
    "officialMinister": "వ్యవసాయ మరియు రైతు సంక్షేమ మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
    "budget": "₹60,000 కోట్లు కేంద్ర నిధులు",
    "lastUpdatedDate": "2026-05-15",
    "officialWebsiteLink": "https://pmkisan.gov.in/",
    "isLatest": false,
    "popularity": 90,
    "type": "Central",
    "fullDescription": "పీఎం కిసాన్ పథకం భారతదేశవ్యాప్తంగా కోట్లాది రైతు కుటుంబాలకు ఒక నిరంతర తోడ్పాటును అందిస్తూ వ్యవసాయ పెట్టుబడి రంగంలో ఒక భద్రతను సృష్టించింది.",
    "applicationSteps": [
      "పీఎం-కిసాన్ అధికారిక పోర్టల్‌ను సందర్శించి 'New Farmer Registration' పై క్లిక్ చేయండి లేదా సమీప మీ-సేవ (CSC) కేంద్రాన్ని సంప్రదించండి.",
      "భూ రికార్డులు, ఆధార్ నంబర్ మరియు బ్యాంకు వివరాలను ఆన్‌లైన్ దరఖాస్తులో నమోదు చేయండి.",
      "తమ పరిధిలోని రెవెన్యూ అధికారులు క్షేత్రస్థాయి దరఖాస్తుదారు వివరాలను పరిశీలిస్తారు.",
      "ఆమోదం పొందిన తర్వాత ప్రతి విడత నిధులు మీ అకౌంట్‌లో జమ అవుతాయి."
    ]
  },
  {
    "id": "ysr-mahila-shakthi",
    "name": "ఎన్టీఆర్ భరోసా మహిళా शक्ति",
    "category": "Women Empowerment",
    "description": "ఆంధ్రప్రదేశ్ రాష్ట్రంలోని డ్వాక్రా మహిళా సంఘాలకు వడ్డీ లేని రుణాలు, ఉపాధి సహాయం మరియు వ్యాపార స్థాపన దిశగా ప్రముఖ సంస్థలతో భాగస్వామ్యాల ద్వారా ఆర్థిక తోడ్పాటును అందించే పథకం.",
    "eligibility": [
      "దరఖాస్తుదారు తప్పనిసరిగా ఆంధ్రప్రదేశ్ కు చెందిన మహిళా పౌరురాలై ఉండాలి.",
      "రాష్ట్రంలోని నమోదైన మరియు చురుకైన డ్వాక్రా సంఘంలో (SHG) సభ్యురాలై ఉండాలి.",
      "సదరు డ్వాక్రా గ్రూప్ బ్యాంకు రుణాలు తీసుకుని చెల్లింపు రికార్డు సక్రమంగా కలిగి ఉండాలి."
    ],
    "benefits": "డ్వాక్రా సభ్యులకు ప్రత్యేక మూలధనం, వడ్డీ లేని తిరిగే రుణ సదుపాయాలు మరియు స్వంత కిరాణా, హస్తకళ లేదా పౌల్ట్రీ వ్యాపారాలు నిర్మించుకోవడానికి రాయితీలతో కూడిన శిక్షణ.",
    "requiredDocuments": [
      "individual Aadhaar Card copy",
      "డ్వాక్రా గ్రూప్ సభ్యత్వ గుర్తింపు కార్డు / పాస్‌బుక్",
      "అర్హతగల రైస్ కార్డు",
      "డ్వాక్రా గ్రూప్ సంయుక్త బ్యాంకు ఖాతా వివరాలు"
    ],
    "officialMinister": "గ్రామీణ పేదరిక నిర్మూలన సంస్థ (SERP), ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹4,500 కోట్లు కేటాయించబడ్డాయి",
    "lastUpdatedDate": "2026-06-02",
    "officialWebsiteLink": "https://serp.ap.gov.in/",
    "isLatest": true,
    "popularity": 94,
    "type": "State",
    "fullDescription": "మహిళా శక్తి పథకం కింద నూతన వ్యాపార ఆవిష్కరణలను ప్రోత్సహిస్తూ అమూల్, ఐటీసీ వంటి ప్రముఖ సంస్థల సాయంతో గ్రామీణ మహిళలను ఆర్థిక స్వయం సాధకులుగా మార్చడమే లక్ష్యం.",
    "applicationSteps": [
      "డ్వాక్రా సంఘం తమ గ్రూప్ పోర్టల్ ద్వారా రాయితీ లేదా మూలధన సాయం కోసం తీర్మానం పాస్ చేయాలి.",
      "సదరు దరఖాస్తును సచివాలయంలోని వెల్ఫేర్ అసిస్టెంట్ (WEA) కు సమర్పించాలి.",
      "వెల్ఫేర్ అసిస్టెంట్ లబ్ధిదారుల ప్రణాళికను తదుపరి మండల SERP కార్యాలయానికి గ్రేడింగ్ కోసం పంపిస్తారు.",
      "ఆమోదం పొందిన వెంటనే తిరిగే నిధులు గ్రూపు ఉమ్మడి అకౌంట్‌కు బదిలీ అవుతాయి."
    ]
  },
  {
    "id": "central-lakhpati-didi",
    "name": "లఖ్ పతి దీదీ పథకం",
    "category": "Women Empowerment",
    "description": "స్వయం సహాయక సంఘాల మహిళలను ఉత్పాదక వ్యాపారాల దిశగా ప్రోత్సహించి, వారి వార్షిక గృహ ఆదాయం కనీసం ₹1 లక్ష దాటడానికి మద్దతు ఇచ్చే జాతీయ పథకం.",
    "eligibility": [
      "భారతదేశ శాశ్వత నివాసి అయిన మహిళా పౌరురాలు.",
      "ఎన్ఆర్‌ఎల్ఎమ్ (NRLM) స్వయం సహాయక సంఘంలో యాక్టివ్ సభ్యురాలై ఉండాలి.",
      "హస్తకళలు, కుట్టు లేదా సరికొత్త సాంకేతిక శిక్షణ పొందాలనే ఆసక్తి కలిగి ఉండాలి."
    ],
    "benefits": "డ్రోన్ పైలట్ ఆపరేషన్లు, ఎల్‌ఈడీ బల్బుల తయారీ, సోలార్ రిపేర్, టైలరింగ్ తో పాటు ₹5 లక్షల వరకు రాయితీతో కూడిన రుణ సదుపాయం.",
    "requiredDocuments": [
      "ఆధార్ కార్డు",
      "NRLM సంఘంలో సభ్యురాలిగా ఉన్నట్లు గ్రూప్ పాస్‌బుక్ నకలు",
      "సంఘం నుంచి సిఫార్సు లేఖ",
      "వార్షిక ఆదాయ ధృవీకరణ పత్రం"
    ],
    "officialMinister": "గ్రామీణాభివృద్ధి మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
    "budget": "₹12,000 కోట్లు జాతీయ నిధులు",
    "lastUpdatedDate": "2026-05-20",
    "officialWebsiteLink": "https://lakhpatididi.gov.in/",
    "isLatest": true,
    "popularity": 89,
    "type": "Central",
    "fullDescription": "దేశవ్యాప్తంగా 3 కోట్ల మంది గ్రామీణ మహిళలను వ్యాపారవేత్తలుగా తీర్చిదిద్ది ఆర్థిక స్వలంబన చేకూర్చడానికి ఈ ప్రతిష్టాత్మక లఖ్ పతి దీదీ కార్యక్రమాన్ని కేంద్ర ప్రభుత్వం నడుపుతోంది.",
    "applicationSteps": [
      "మీ ఏరియా ఎన్ఆర్ఎల్ఎమ్ (NRLM) కోఆర్డినేటర్ సహాయంతో వ్యాపార ప్రణాళికను సిద్ధం చేసుకోండి.",
      "స్థానిక శిక్షణ శిబిరంలో మీకు నచ్చిన ఉపాధి కోర్సు (ఉదాహరణకు డ్రోన్ దీదీ, సోలార్ టెక్నీషియన్) ఎంచుకుని నమోదు చేసుకోండి.",
      "సర్టిఫికేషన్ పూర్తయిన తర్వాత, బ్యాంక్ రుణ రాయితీ కోసం దరఖాస్తు చేయండి.",
      "రాయితీ నిధులు మరియు బిజినెస్ కిట్ తో మీ స్వంత ఉపాధి మార్గాన్ని ప్రారంభించండి."
    ]
  },
  {
    "id": "ysr-aarogyasri-health",
    "name": "ఎన్టీఆర్ ఆరోగ్యశ్రీ ఆరోగ్య పథకం",
    "category": "Health",
    "description": "ఆంధ్రప్రదేశ్‌లోని పేద ప్రజలకు భారీ ఆసుపత్రి శస్త్రచికిత్సలు మరియు అత్యవసర వైద్య చికిత్సల కోసం ₹25 లక్షల వరకు ఉచిత భీమాను అందించే ప్రపంచ స్థాయి పథకం.",
    "eligibility": [
      "ఆంధ్రప్రదేశ్ లో తెల్ల రేషన్ కార్డు కలిగి ఉన్న కుటుంబాలు లేదా వార్షిక లీకేజీ ఆదాయం ₹5 లక్షల లోపు ఉన్నవారు.",
      "స్వల్ప మరియు మధ్యస్థ వ్యవసాయ సేద్యపు భూములు (35 ఎకరాల కన్నా తక్కువ పొడి నేల లేదా 12 ఎకరాల లోపు తడి) కలిగిన వారు అర్హులు."
    ],
    "benefits": "సంవత్సరానికి ప్రతి కుటుంబానికి ₹25 లక్షల వరకు పూర్తిగా నగదు రహిత చికిత్సలు, సుమారు 3,255 కంటే ఎక్కువ క్లిష్టమైన సర్జరీలు ఇందులో కవర్ చేయబడ్డాయి.",
    "requiredDocuments": [
      "ఆరోగ్యశ్రీ కార్డు / రైస్ కార్డు నకలు",
      "రోగి ఆధార్ కార్డు",
      "డయాగ్నస్టిక్/వైద్య పరీక్షల రిపోర్టులు"
    ],
    "officialMinister": "డాక్టర్ ఎన్టీఆర్ ఆరోగ్యశ్రీ హెల్త్‌కేర్ ట్రస్ట్, ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹3,800 కోట్లు కేటాయించబడ్డాయి",
    "lastUpdatedDate": "2026-05-25",
    "officialWebsiteLink": "https://aarogyasri.ap.gov.in/",
    "isLatest": false,
    "popularity": 97,
    "type": "State",
    "fullDescription": "ఎన్టీఆర్ ఆరోగ్యశ్రీ పేద కుటుంబాలను అనారోగ్య ప్రకోపాల వల్ల అప్పులపాలు కాకుండా కాపాడేందుకు ఏర్పాటు చేయబడిన సచివాలయ బయోమెట్రిక్ ఆధారిత వైద్య భద్రతా వ్యవస్థ.",
    "applicationSteps": [
      "ఏదైనా ప్రభుత్వ ఆసుపత్రి లేదా పీహెచ్‌సీ వద్దకు వెళ్లి ప్రాథమిక వైద్య పరీక్షలు చేయించుకోండి.",
      "సమీప ఆరోగ్యశ్రీ గుర్తింపు పొందిన ప్రైవేటు ఆసుపత్రిలోని ఆరోగ్యమిత్ర కౌంటర్ వద్దకు రోగిని తీసుకెళ్లండి.",
      "ఆరోగ్యమిత్ర మీ రిపోర్టులను పరిశీలించి ఆన్‌లైన్ ద్వారా ట్రస్ట్‌ కు అనుమతి దరఖాస్తును అప్‌లోడ్ చేస్తారు.",
      "త్వరిత ఆటోమేటెడ్ అనుమతి లభించిన వెంటనే నగదు రహిత వైద్య మరియు శస్త్రచికిత్స సేవలు మొదలవుతాయి."
    ]
  },
  {
    "id": "central-pmjay-health",
    "name": "ఆయుష్మాన్ భారత్ పీఎం-జేఏవై",
    "category": "Health",
    "description": "నిరుపేద మరియు నిస్సహాయ కుటుంబాల వైద్య అత్యవసర అవసరాలను ఆదుకునేందుకు కేంద్ర ప్రభుత్వం అందిస్తున్న ఉచిత హెల్త్ ప్రొటెక్షన్ అస్యూరెన్స్ స్కీమ్.",
    "eligibility": [
      "సామాజిక ఆర్థిక సర్వే (SECC 2011) రికార్డులలో పేద కుటుంబాలుగా నమోదైన వారు.",
      "తాత్కాలిక మట్టి ఇళ్లలో నివసిస్తున్న వారు మరియు పట్టణ మురికివాడ పౌరులు.",
      "సొంత భూమి లేని దినసరి కూలీలు, నిరాశ్రయులు ఈ పరిధిలోకి వస్తాయి."
    ],
    "benefits": "సంవత్సరానికి ప్రతి కుటుంబానికి ₹5 లక్షల వరకు ఉచిత శస్త్రచికిత్స మరియు ఆసుపత్రి ఖర్చుల నగదు రహిత చికిత్స కవరేజ్.",
    "requiredDocuments": [
      "ఆయుష్మాన్ గోల్డెన్ కార్డ్ ఐడీ / పీఎంజేఏవై లేఖ",
      "ఆధార్ కార్డు కాపీ",
      "రేషన్ కార్డ్ / దారిద్య్రరేఖ దిగువన ఉన్నట్లు ధృవీకరణ పత్రం"
    ],
    "officialMinister": "జాతీయ ఆరోగ్య సంస్థ, భారత ప్రభుత్వం",
    "budget": "₹7,200 కోట్లు జాతీయ బడ్జెట్",
    "lastUpdatedDate": "2026-05-12",
    "officialWebsiteLink": "https://pmjay.gov.in/",
    "isLatest": false,
    "popularity": 91,
    "type": "Central",
    "fullDescription": "ఆయుష్మాన్ భారత్ పీఎంజేఏవై ప్రపంచంలోనే అతిపెద్ద ఉచిత ఆరోగ్య భద్రతా పథకం, దీని ద్వారా కోట్లాది మంది పేద పౌరులు దేశవ్యాప్తంగా గుర్తింపు పొందిన ఏ హాస్పిటల్ లోనైనా చికిత్స పొందవచ్చు.",
    "applicationSteps": [
      "ఆధార్ లేదా రేషన్ నంబర్ తో పీఎంజేఏవై అధికారిక పోర్టల్ ద్వారా మీ కుటుంబానికి అర్హత ఉందో లేదో తనిఖీ చేసుకోండి.",
      "అర్హత ఉంటే, సమీప సాధారణ సేవా కేంద్రం (CSC) లేదా ఆస్పత్రిని సందర్శించి గోల్డెన్ కార్డును సిద్ధం చేయండి.",
      "సచివాలయం లేదా కేంద్రం వద్ద లబ్ధిదారు బయోమెట్రిక్ నిర్ధారణను పూర్తి చేయాలి.",
      "చికిత్స అవసరమైనప్పుడు ఆస్పత్రిలో గోల్డెన్ కార్డు చూపిస్తే ఉచితంగా వైద్య సేవలు అందుతాయి."
    ]
  },
  {
    "id": "ysr-pension-kanuka-pension",
    "name": "ఎన్టీఆర్ భరోసా పెన్షన్ కానుక",
    "category": "Pension",
    "description": "వృద్ధులు, వితంతువులు మరియు వికలాంగుల ఆర్థిక భద్రత కోసం సచివాలయాల వాలంటీర్ నెట్‌వర్క్ ద్వారా నేరుగా గడప వద్దే పెన్షన్ అందించే సమగ్ర సామాజిక భద్రతా పథకం.",
    "eligibility": [
      "ఆంధ్రప్రదేశ్ శాశ్వత నివాసియుడై ఉండి అర్హత గల రేషన్ కార్డు కలిగి ఉండాలి.",
      "వృద్ధాప్య పింఛన్ కోసం కనీస వయస్సు 60 సంవత్సరాలు నిండి ఉండాలి.",
      "వితంతువులైన వారు భర్త మరణ ధృవీకరణ పత్రం మరియు సచివాలయ వెరిఫికేషన్ కలిగి ఉండాలి.",
      "వికలాంగులైన పౌరులకు సదరం బోర్డు ద్వారా 40 శాతానికి పైగా వైకల్యం ఉన్నట్లు సర్టిఫికేట్ ఉండాలి."
    ],
    "benefits": "వృద్ధులు, వితంతువులు, గీత కార్మికులు ఎస్సీ, ఎస్టీ ఇతర లబ్ధిదారులకు నెలవారీ పెన్షన్ ₹4,000, మరియు తీవ్ర వైకల్యం కలవారికి ₹6,000 పెన్షన్ ప్రతి నెలా 1వ తేదీనే నేరుగా గడప వద్దకు అందుతుంది.",
    "requiredDocuments": [
      "ఆధార్ కార్డు",
      "వయస్సు ధృవీకరణ పత్రం (జనన సర్టిఫికేట్ లేదా ఓటరు గుర్తింపు పత్రం)",
      "సదరం వైకల్య సర్టిఫికేట్ (వికలాంగులకు మాత్రమే)",
      "భర్త డెత్ సర్టిఫికేట్ (వితంతువులకు మాత్రమే)"
    ],
    "officialMinister": "రూరల్ పావర్టీ ఎలిమినేషన్ సొసైటీ (SERP), ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹24,000 కోట్లు కేటాయించబడ్డాయి",
    "lastUpdatedDate": "2026-06-04",
    "officialWebsiteLink": "https://sspensions.ap.gov.in/",
    "isLatest": true,
    "popularity": 99,
    "type": "State",
    "fullDescription": "ఎన్టీఆర్ భరోసా పింఛన్ కానుక మన రాష్ట్రంలో పేదలకు, నడవలేని వృద్ధులకి కష్టాలు లేకుండా వారి ఇంటి వద్దకే నెలవారీ భృతిని చేర్చి నూతన భరోసాను కల్పిస్తోంది.",
    "applicationSteps": [
      "సమీప సచివాలయ కార్యాలయం నుండి ఉచిత పింఛన్ దరఖాస్తును సేకరించండి.",
      "నింపిన దరఖాస్తుతో పాటు ఆధార్ మరియు వయస్సు/వైకల్య పత్రాలను వెల్ఫేర్ అసిస్టెంట్‌కు సమర్పించండి.",
      "మీ ఏరియా వాలంటీర్ మీ గృహాన్ని సందర్శించి అవసరమైన వివరాలను క్షేత్రస్థాయిలో ధృవీకరిస్తారు.",
      "అధికారులు ఆమోదించిన తర్వాత, ప్రతి నెలా 1వ తేదీ ఉదయాన్నే పెన్షన్ డబ్బు మీ ఇంటి వద్దకే నేరుగా అందుతుంది."
    ]
  },
  {
    "id": "central-atal-pension",
    "name": "అటల్ పెన్షన్ యోజన",
    "category": "Pension",
    "description": "అసంఘటిత రంగ కార్మికులు తమ వృద్ధాప్యంలో గౌరవప్రదమైన స్థిర పెన్షన్ పొందేలా చిన్న వయసులోనే పొదుపును ప్రోత్సహించే కేంద్ర పారదర్శక భాగస్వామ్య సామాజిక పింఛన్ పథకం.",
    "eligibility": [
      "భారతీయ పౌరుడై వయస్సు 18 నుండి 40 సంవత్సరాల లోపు ఉండాలి.",
      "ఆధార్ తో అనుసంధానించబడిన ఆక్టివ్ సేవింగ్స్ బ్యాంకు ఖాతా కలిగి ఉండాలి.",
      "దరస్తుదారుకు ఎలాంటి ప్రభుత్వ ఇతర రక్షణ పింఛన్లు ఉండకూడదు మరియు టాక్స్ పేయర్ కాకూడదు."
    ],
    "benefits": "60 సంవత్సరాల వయస్సు తర్వాత ప్రతి నెలా మీ పొదుపు కాంట్రిబ్యూషన్ ఆధారంగా గరిష్టంగా ₹1,000 నుండి ₹5,000 వరకూ గ్యారెంటీ పింఛన్ లభిస్తుంది.",
    "requiredDocuments": [
      "ఆధార్ కార్డు నకలు",
      "అటల్ పెన్షన్ అప్లికేషన్ దరఖాస్తు పత్రం",
      "ఆధార్ సీడెడ్ బ్యాంకు అకౌంట్ వివరాలు",
      "నెలవారీ ఆటో డెబిట్ అనుమతి పత్రం"
    ],
    "officialMinister": "పెన్షన్ ఫండ్ నియామక మరియు అభివృద్ధి సంస్థ (PFRDA), భారత ప్రభుత్వం",
    "budget": "₹2,500 కోట్లు కేంద్ర మద్దతు",
    "lastUpdatedDate": "2026-05-10",
    "officialWebsiteLink": "https://www.npscra.nsdl.co.in/",
    "isLatest": false,
    "popularity": 85,
    "type": "Central",
    "fullDescription": "అటల్ పెన్షన్ యోజన దేశంలోని చిన్న వ్యాపారస్తులు, వ్యవసాయ కూలీలు, మరియు గృహ సేవింగ్స్ ని ప్రోత్సహించే అద్భుత రక్షణ సాధనం.",
    "applicationSteps": [
      "సమీప బ్యాంకు శాఖను లేదా పోస్టాఫీసును సందర్శించి మీ అటల్ పెన్షన్ యోజన నమోదు ఫారమ్‌ను అడగండి.",
      "నిర్దేశిత వయస్సు ఆధారిత చార్టు ప్రకారం నెలవారీ పొదుపు మొత్తాన్ని (ఉదాహరణకు ₹42 నుండి ₹210) ఎంచుకోండి.",
      "నెలనెలా బ్యాంకు అకౌంట్ నుండి అనుసంధానించబడిన మొత్తాన్ని ఆటో-డెబిట్ చేసుకునేందుకు అనుమతించండి.",
      "ఖరారైన పింఛన్ ఖాతా PRAN నంబర్ ద్వారా మీ పొదుపు పురోగతిని ట్రాక్ చేయవచ్చు."
    ]
  },
  {
    "id": "central-pm-vishwakarma",
    "name": "పీఎం విశ్వకర్మ యోజన",
    "category": "Employment",
    "description": "సాంప్రదాయ కళాకారులు, చేతివృత్తుల వారు తమ జీవనోపాధిని పెంచుకోవడానికి వినూత్న శిక్షణ, ఆధునిక పనిముట్ల కిట్ సాయం మరియు రాయితీ వడ్డీ రుణాలను అందించే కేంద్ర ప్రభుత్వ పథకం.",
    "eligibility": [
      "చేతివృత్తులు లేదా 18 రకాల సాంప్రదాయ పనులలో (మంగలి, కంసాలి, కుమ్మరి, కమ్మరి, దర్జీ, చేనేత వగైరా) జీవిస్తున్న వారై ఉండాలి.",
      "దరఖాస్తు సమయానికి కనీసం 18 సంవత్సరాల వయస్సు నిండి ఉండాలి.",
      "కుటుంబంలో ఒకరు మాత్రమే ఈ పథకం ప్రయోజనానికి అర్హులు."
    ],
    "benefits": "ఉపాధి నైపుణ్య శిక్షణా రోజులలో ప్రతిరోజూ ₹500 స్టైఫండ్, ₹15,000 విలువైన ఆధునిక టూల్‌క్రిట్ ఉచితంగా రౌండ్ వోచర్ మరియు తక్కువ వడ్డీతో రూ. 3 లక్షల వరకూ వ్యాపార రుణాలు.",
    "requiredDocuments": [
      "ఆధార్ కార్డు మరియు లింక్ అయిన మొబైల్ సంప్రదింపు",
      "యాక్టివ్ బ్యాంకు అకౌంట్ పాస్‌బుక్",
      "స్థానికంగా జారీ చేసిన చేతివృత్తి గుర్తింపు పత్రం",
      "కుల ధృవీకరణ పత్రం (అవసరమైనచో)"
    ],
    "officialMinister": "సూక్ష్మ, చిన్న మరియు మధ్యతరహా పరిశ్రమల మంత్రిత్వ శాఖ, భారత ప్రభుత్వం",
    "budget": "₹13,000 కోట్లు కేటాయించబడ్డాయి",
    "lastUpdatedDate": "2026-06-01",
    "officialWebsiteLink": "https://pmvishwakarma.gov.in/",
    "isLatest": true,
    "popularity": 92,
    "type": "Central",
    "fullDescription": "పీఎం విశ్వకర్మ సాంప్రదాయ వృత్తులకు నూతన హంగులు దిద్ది, మార్కెటింగ్, బ్రాండింగ్ మరియు డిజిటల్ లావాదేవీల రంగంలో కార్మికులకు పూర్తి శిక్షణను అందిస్తుంది.",
    "applicationSteps": [
      "సమీప సాధారణ సేవా కేంద్ర (CSC) కు వెళ్లి మీ బయోమెట్రిక్ వేలిముద్రతో పీఎం విశ్వకర్మ పోర్టల్‌లో నమోదు చేసుకోండి.",
      "గ్రామ సచివాలయం సమైక్య కమిటీ, జిల్లా కమిటీ మరియు స్క్రీనింగ్ కమిటీ ఆధ్వర్యంలో 3 స్థాయిల వెరిఫికేషన్ జరుగుతుంది.",
      "నమోదైన తర్వాత 5-7 రోజుల ప్రాథమిక శిక్షణ పూర్తి చేసి официальный విశ్వకర్మ సర్టిఫికేట్ మరియు కార్డు పొందండి.",
      "మార్కెట్ టూల్‌కిట్ గ్రాంట్ వోచర్ మరియు రాయితీ వ్యాపార రుణాల కోసం దరఖాస్తు చేసుకోండి."
    ]
  },
  {
    "id": "ysr-ntr-housing",
    "name": "ఎన్టీఆర్ గృహనిర్మాణ పథకం",
    "category": "Housing",
    "description": "గూడు లేని నిరుపేద కుటుంబాలకు స్వంత స్థలాల్లో లేదా ప్రభుత్వ వెంచర్లలో ఇటికలతో సుస్థిరమైన పక్కా గృహాన్ని నిర్మించుకోవడానికి ఆంధ్రప్రదేశ్ రాష్ట్ర ప్రభుత్వం అందించే గృహ నిర్మాణ సహాయ పథకం.",
    "eligibility": [
      "ఆంధ్రప్రదేశ్ శాశ్వత నివాసియై ఉండి అర్హత గల తెల్ల రేషన్ కార్డు (Rice Card) కలిగి ఉండాలి.",
      "దేశంలో ఎక్కడా తమ పేరున పక్కా ఇల్లు కలిగి ఉండకూడదు.",
      "స్వంత నివాస గూడు లేని లేదా మట్టి గుడిసెల్లో నివసిస్తున్న కుటుంబాలు మాత్రమే అర్హులు."
    ],
    "benefits": "ప్రభుత్వ లేఅవుట్లలో ఉచిత ఇళ్ల స్థలం రిజిస్ట్రేషన్ తో పాటు గృహనిర్మాణానికి ₹1.80 లక్షల ప్రభుత్వ డీబీటీ రాయితీ మరియు ఉచిత నీటి, విద్యుత్ కనెక్షన్లు.",
    "requiredDocuments": [
      "ఆధార్ కార్డు",
      "రైస్ కార్డు / రేషన్ కార్డు నకలు",
      "చిరునామా ధృవీకరణ నివాస పత్రం",
      "ఇల్లు లేదని గ్రామ రాజస్వ అధికారి (VRO) జారీ చేసిన ధృవీకరణ పత్రం"
    ],
    "officialMinister": "ఆంధ్రప్రదేశ్ రాష్ట్ర గృహనిర్మాణ సంస్థ లిమిటెడ్, ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹5,200 కోట్లు రాష్ట్ర బడ్జెట్",
    "lastUpdatedDate": "2026-06-02",
    "officialWebsiteLink": "https://aphousing.apgov.org/",
    "isLatest": true,
    "popularity": 93,
    "type": "State",
    "fullDescription": "ఎన్టీఆర్ హౌసింగ్ స్కీమ్ ప్రతి ఒక్కరికీ స్వంత గూడును సమకూర్చాలనే ఉద్దేశ్యంతో लेఅవుట్లు నిర్మించి, రోడ్లు, మౌలిక వసతులతో కూడిన పక్కా ఇళ్ళను దశలవారీగా మంజూరు చేస్తోంది.",
    "applicationSteps": [
      "నూతన గృహం లేదా హౌసింగ్ స్థలం కోసం మీ సచివాలయ రెవెన్యూ అసిస్టెంట్‌కు దరఖాస్తు సమర్పించండి.",
      "రెవెన్యూ ఇన్స్‌పెక్టర్ (RI) మరియు VRO వచ్చి మీ నివాస వివరాలను క్షేత్రస్థాయిలో పరిశీలిస్తారు.",
      "అర్హులైన లబ్ధిదారుల జాబితాను ఏపీ హౌసింగ్ కార్పొరేషన్ వారి ఆన్‌లైన్ డేటాబేస్ కు మ్యాప్ చేస్తారు.",
      "నిర్మాణ పురోగతి దశలను (బేస్మెంట్, లింటెల్, రూఫ్ మరియు ఫినిషింగ్) బట్టి నిధులు నేరుగా మీ అకౌంట్‌లో జమవుతాయి."
    ]
  },
  {
    "id": "ysr-vidya-deevena-scholarships",
    "name": "విద్యా దీవెన (ఫీజు రీయింబర్స్ మెంట్)",
    "category": "Scholarships",
    "description": "పేదరికంతో ఉన్నత చదువులకు దూరం కాకూడదనే ఉద్దేశ్యంతో డిగ్రీ, ఐటీఐ, పాలిటెక్నిక్, బీటెక్, మరియు ఎంబీఏ చదివే విద్యార్థుల పూర్తి ట్యూషన్ ఫీజులను తల్లుల అకౌంట్ లో వేసే పథకం.",
    "eligibility": [
      "పాలిటెక్నిక్, ఐటీఐ, డిగ్రీ, బీటెక్, ఎంబీఏ వంటి ఉన్నత కోర్సులు చదువుతున్న ఆంధ్రప్రదేశ్ విద్యార్థులు.",
      "కుటుంబ వార్షిక ఆదాయం ₹2.5 లక్షల లోపు కలిగి ఉండాలి మరియు అర్హత రైస్ కార్డ్ కంపల్సరీ.",
      "బీసీ, ఈబీసీ, ఎస్సీ, ఎస్టీ, కాపు లేదా మైనారిటీ విద్యార్థులు ఈ ప్రయోజనానికి అర్హులు."
    ],
    "benefits": "కళాశాల విద్యా సంవత్సరంలోని పూర్తి ట్యూషన్ ఫీజును (100% రీయింబర్స్ మెంట్) ప్రతి త్రైమాసికానికి నేరుగా తల్లి బ్యాంక్ అకౌంట్ లో జమ చేయబడుతుంది.",
    "requiredDocuments": [
      "కళాశాల అడ్మిషన్ రసీదు మరియు అప్లికేషన్ హాల్ టికెట్ వివరాలు",
      "విద్యార్థి మరియు తల్లిగారి ఆధార్ కార్డు కాపీలు",
      "సచివాలయం ధృవీకరించిన ఆదాయ ధృవీకరణ పత్రం",
      "కుల ధృవీకరణ పత్రం మరియు సక్రియ రైస్ కార్డు"
    ],
    "officialMinister": "సామాజిక సంక్షేమ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం",
    "budget": "₹3,200 కోట్లు కేటాయించబడ్డాయి",
    "lastUpdatedDate": "2026-05-30",
    "officialWebsiteLink": "https://jvd.ap.gov.in/",
    "isLatest": false,
    "popularity": 96,
    "type": "State",
    "fullDescription": "పేదరిక కారణంగా ప్రతిభావంతులైన విద్యార్థులు తమ ఫీజులు చెల్లించలేక అర్ధాంతరంగా చదువు చాలించకూడదని ఆంధ్రప్రదేశ్ ప్రభుత్వం ఈ ఉన్నత విద్యా ప్రోత్సాహకాన్ని నేరుగా తల్లుల ఖాతాల్లో వేస్తోంది.",
    "applicationSteps": [
      "కౌన్సిలింగ్ పొంది కళాశాలలో చేరేటప్పుడు జేవిడి (JVD) దరఖాస్తును సంబంధిత క్లర్కుకు సమర్పించండి.",
      "సంబంధిత విద్యా సంస్థ మీ వివరాలను జాతీయ ఉపకార వేతన హబ్ ని పోలిన రాష్ట్ర జేవీడీ పోర్టల్‌లో నమోదు చేస్తుంది.",
      "సచివాలయంలో తల్లిగారి బ్యాంక్ ఖాతా వివరాలు మరియు బయోమెట్రిక్ కన్ఫర్మ్ చేయాల్సి ఉంటుంది.",
      "காலేజీ యాజమాన్యం మీ తరగతి హాజరును ధృవీకరించిన వెంటనే రాయితీ సెమిస్టర్ వారీగా తల్లుల అకౌంట్ లోకి వెళుతుంది."
    ]
  }
]
};



export const CERTIFICATES_TRANSLATED: Record<"en" | "te", Certificate[]> = {
  en: [],
  te: [
    {
      id: "cert-income",
      name: "ఆదాయ ధృవీకరణ పత్రం (Income Certificate)",
      description: "కుటుంబం యొక్క వార్షిక గృహ ఆదాయాన్ని ధృవీకరించే అధికారిక పత్రం. ఇది పాఠశాల/కళాశాల ఫీజుల రీయింబర్స్‌మెంట్ మరియు ప్రభుత్వ రాయితీ పథకాలకు అత్యవసరం.",
      requiredDocuments: [
        "దరఖాస్తుదారు సంతకం చేసిన దరఖాస్తు ఫారం",
        "ఆధార్ కార్డు నకలు",
        "రైస్ కార్డ్ / రేషన్ కార్డ్ నకలు",
        "ఉద్యోగుల జీత అలవెన్స్ సర్టిఫికేట్ / ఫారం 16 లేదా రూ. 10 స్టాంప్ పేపర్‌పై స్వీయ ఆదాయ ప్రకటన పత్రం"
      ],
      processingTime: "7 పని దినాలు",
      fee: "₹45 (సచివాలయ చట్టబద్ధమైన సేవా రుసుము)",
      validity: "జారీ చేసిన తేదీ నుండి 1 సంవత్సరం వరకు చలామణి అవుతుంది"
    },
    {
      id: "cert-caste",
      name: "కుల / సమగ్ర ధృవీకరణ పత్రం (Caste Certificate)",
      description: "పౌరుల సామాజిక వర్గాన్ని (SC, ST, BC, OBC) అధికారికంగా ధృవీకరించే సమగ్ర పత్రం. విద్యా ప్రవేశాలు, ప్రభుత్వ ఉద్యోగ నియామకాలు మరియు రాయితీలకు అత్యంత కీలం.",
      requiredDocuments: [
        "పూర్తిగా నింపిన దరఖాస్తు పత్రం",
        "ఆధార్ కార్డు నకలు",
        "కుటుంబ సభ్యుల పూర్వ కుల ధృవీకరణ పత్రం (తండ్రి లేదా తోబుట్టువుల కుల సర్టిఫికేట్)",
        "కులాన్ని సూచించే పాత భూమి రిజిస్ట్రేషన్ పత్రాలు లేదా స్థానిక విచారణ నివేదిక"
      ],
      processingTime: "15 నుండి 30 పని దినాలు",
      fee: "₹45",
      validity: "రద్దు చేయబడేంతవరకు శాశ్వతం / జీవితకాలం చెల్లుబాటు అవుతుంది"
    },
    {
      id: "cert-residence",
      name: "నివాస ధృవీకరణ పత్రం (Residence Certificate)",
      description: "దరఖాస్తుదారు ఆంధ్రప్రదేశ్‌లోని ఒక నిర్దిష్ట నివాస పరిధిలో నివసిస్తున్న కాలాన్ని అధికారికంగా నిరూపించే పత్రం. విద్యార్థుల స్థానిక కేటాయింపులు మరియు ఉద్యోగాలకు అవసరం.",
      requiredDocuments: [
        "నివాస దరఖాస్తు పత్రం",
        "చిరునామాను నిరూపించే ఓటర్ కార్డ్, ఆధార్ లేదా రేషన్ కార్డ్ నకలు",
        "విద్యుత్ బిల్లు / ల్యాండ్‌లైన్ ఫోన్/ కుళాయి సంప్రదింపు రశీదు",
        "విద్యా స్టడీ సర్టిఫికెట్లు లేదా స్థానిక తహశీల్దార్ ఆమోదిత స్వయం ప్రకటన"
      ],
      processingTime: "7 పని దినాలు",
      fee: "₹45",
      validity: "సాధారణంగా అవసరాన్ని బట్టి 6 నెలల నుండి 1 సంవత్సరం వరకు చెల్లుతుంది"
    },
    {
      id: "cert-birth",
      name: "జనన ధృవీకరణ పత్రం (Birth Certificate)",
      description: "స్థానిక మునిసిపల్ లేదా పంచాయతీ జనాభా రిజిస్టర్‌లో శిశువు జననాన్ని అధికారికంగా నమోదు చేసి జారీ చేసే పత్రం. ఇది వయస్సు మరియు మూలానికి ప్రాథమిక నిదర్శనం.",
      requiredDocuments: [
        "ఆసుపత్రి నుండి జారీ చేసిన జనన ధృవీకరణ స్లిప్ లేదా డిశ్చార్జ్ సమ్మరీ",
        "తల్లిదండ్రుల ఇద్దరి ఆధార్ కార్డుల నకళ్లు",
        "స్థానిక పంచాయతీ లేదా మునిసిపల్ జనన రిజిస్టర్ నమోదు నంబర్",
        "ఆలస్యంగా దరఖాస్తు చేసినట్లయితే (21 రోజుల తర్వాత) నోటరీ అఫిడవిట్ మరియు MRO డిక్లరేషన్"
      ],
      processingTime: "21 రోజులు (జననం జరిగిన 21 రోజులలోగా ఆన్‌లైన్ దరఖాస్తు చేసిన వెంటనే లభిస్తుంది, ఆలస్యమైతే అధిక సమయం పడుతుంది)",
      fee: "21 రోజుల లోపు దరఖాస్తు చేసినట్లయితే పూర్తి ఉచితం, అంతకు మించితే రూ. 100 ఆలస్య రుసుము వర్తిస్తుంది",
      validity: "జీవితకాలం శాశ్వతం"
    }
  ]
};

export const SACHIVALAYAM_SERVICES_TRANSLATED: Record<"en" | "te", SachivalayamServiceDetail[]> = {
  en: [],
  te: [
    {
      id: "revenue",
      title: "రెవెన్యూ సేవలు (Revenue Services)",
      shortDescription: "ఖచ్చితమైన భూ రికార్డుల నిర్వహణ, అధికారిక ధృవీకరణ పత్రాల జారీ మరియు భూ వివాదాల దరఖాస్తుల క్రమబద్ధీకరణ.",
      description: "గ్రామ మరియు వార్డు సచివాలయంలో ఉన్న రెవెన్యూ విభాగం ద్వారా భూమి యాజమాన్య బదిలీలు, పట్టాదార్ పాసుపుస్తకాలు, కుల/ఆదాయ ధృవీకరణల దరఖాస్తులు మరియు నివాస ధృవపత్రాల స్కృటినీ పనులను అత్యంత పారదర్శకంగా క్షేత్రస్థాయిలో పూర్తి చేస్తారు.",
      iconName: "Landmark",
      features: [
        {
          name: "భూ రికార్డుల సహాయం (Land Records)",
          description: "వెబ్‌ల్యాండ్ అడంగల్ సరిచూసుకోవడం, పట్టాదారు పాస్‌బుక్ సమలేఖనం చేయడం మరియు భూ ఉత్పరివర్తన (మ్యుటేషన్) పూర్వపరాలు పరిశీలించడం.",
          actionLabel: "భూ రికార్డుల తనిఖీ"
        },
        {
          name: "ఆదాయ/కుల/నివాస సర్టిఫికెట్ల మద్దతు",
          description: "గ్రామ రెవెన్యూ అధికారి (VRO) పత్రాల అధికారిక పరిశీలన, క్షేత్ర విచారణల సమయం ఖరారు మరియు ఆమోదాల పురోగతి.",
          actionLabel: "ధృవీకరణ పత్రం అప్లై"
        },
        {
          name: "రెవెన్యూ ఇతర దరఖాస్తులు",
          description: "ఇళ్ల స్థలాల పట్టాల క్లెయిమ్‌ల పరిశీలన, సరిహద్దు తగాదాల పరిష్కారం మరియు భూ వర్గీకరణ మార్పిడులు.",
          actionLabel: "రెవెన్యూ క్లెయిమ్ సమర్పణ"
        }
      ],
      departmentCoordinator: "తహశీల్దార్ / మండల్ రెవెన్యూ అధికారి (MRO)",
      contactEmail: "revenue.sec@ap.gov.in",
      contactPhone: "0866-247502",
      stats: {
        label: "పరిష్కరించబడిన భూ వివాదాలు",
        value: "85 లక్షలకు పైగా"
      }
    },
    {
      id: "infrastructure",
      title: "మౌలిక సదుపాయాల అభివృద్ధి (Infrastructure)",
      shortDescription: "స్థానిక అభివృద్ధి పనుల నిఘా, డ్రైనేజీ మరియు రోడ్డు గుంతల మరమ్మత్తులు, రక్షిత త్రాగునీటి సరఫరా వ్యవస్థల పర్యవేక్షణ.",
      description: "రోడ్ల నిర్మాణం, వీధి లైట్ల నిర్వహణ, మురుగు కాలువల ఊడ్చివేత మరియు క్లోరినేట్ చేసిన తాగునీటి కుళాయిల కనెక్షన్ల జారీ వంటి ప్రాథమిక ప్రజా అవసరాలను స్థానికంగా పరిష్కరిస్తారు.",
      iconName: "Construction",
      features: [
        {
          name: "రహదారి మరమ్మత్తుల ఫిర్యాదులు (Roads)",
          description: "రోడ్డు గుంతల పూడ్చివేత, పాడైపోయిన గ్రామీణ లింకు రోడ్ల పునర్నిర్మాణాలు మరియు నూతన రోడ్ల మంజూరు అభ్యర్థనలు.",
          actionLabel: "రోడ్డు సమస్యల ఫిర్యాదు"
        },
        {
          name: "మురుగునీటి డ్రైనేజీ పర్యవేక్షణ (Sanitation)",
          description: "మురుగు నిల్వ కాకుండా క్రమం తప్పకుండా సిల్ట్ తొలగించడం, డ్రెయిన్ క్లీనింగ్ షెడ్యూల్స్ మరియు పారిశుధ్య తనిఖీలు.",
          actionLabel: "పారిశుధ్య సేవల అభ్యర్థన"
        },
        {
          name: "త్రాగునీటి సరఫరా అభ్యర్థనలు (Water)",
          description: "కుళాయిల కోసం కొత్త కనెక్షన్ల మంజూరు, సరఫరా సమయాల సర్దుబాటు మరియు పైపులైన్ నుంచి నీటి లీకేజీల నివారణ.",
          actionLabel: "కుళాయి నీటి విచారణ"
        },
        {
          name: "ప్రజా అభివృద్ధి పనుల పురోగతి",
          description: "కమ్యూనిటీ హాల్స్, గ్రంథాలయాలు మరియు సిమెంట్ కాంక్రీట్ రోడ్ల నిర్మాణ కాలపరిమితిని ఆన్‌లైన్‌లో పర్యవేక్షించడం.",
          actionLabel: "పనుల ప్రస్తుత స్థాయిని తనిఖీ"
        }
      ],
      departmentCoordinator: "సచివాలయ అసిస్టెంట్ ఇంజనీర్ (AE)",
      contactEmail: "publicworks.sec@ap.gov.in",
      contactPhone: "0866-247504",
      stats: {
        label: "పరిష్కరింపబడిన స్థానిక పనులు",
        value: "14 లక్షలకు పైగా"
      }
    },
    {
      id: "agriculture",
      title: "వ్యవసాయ సేవలు & రైతు సహాయం (RBK)",
      shortDescription: "పంట నష్టపరిహార నమోదు, రైతు భరోసా కేంద్రాల ద్వారా పారదర్శక విత్తనాలు మరియు ఎరువుల పంపిణీ సలహాలు.",
      description: "సచివాలయంతో అనుసంధానించబడిన రైతు భరోసా కేంద్రాల (RBK) ద్వారా ఎ-కర్షక్ యాప్‌లో పంటల నమోదు, మట్టి పరీక్షలు, మరియు వాతావరణ హెచ్చరికలు అందించి రైతులను ఆదుకుంటారు.",
      iconName: "Sprout",
      features: [
        {
          name: "పంట సహాయ అసిస్టెన్స్ (Crop Loss)",
          description: "ప్రకృతి వైపరీత్యాల కారణంగా నష్టపోయిన పంట వివరాలను ఈ-కర్షక్ లో నమోదు చేసి తక్షణ పరిహారం మంజూరు చేయడం.",
          actionLabel: "నష్టపరిహార క్లెయిమ్ చేయండి"
        },
        {
          name: "రైతు సంక్షేమ పథకాల మార్గదర్శకత్వం",
          description: "వైఎస్సార్ రైతు భరోసా ఆర్థిక సాయం, పీఎం కిసాన్ వెరిఫికేషన్లు మరియు కౌలు రైతు సాగు కార్డుల మంజూరు అభ్యర్థన.",
          actionLabel: "రైతు భరోసా దరఖాస్తు"
        },
        {
          name: "రాయితీ విత్తనాలు & ఎరువులు",
          description: "సబ్సిడీ కింద నాణ్యమైన వరి, వేరుశనగ, పప్పుదినుసుల విత్తనాలు మరియు రసాయన/కర్బన ఎరువుల స్థానిక పంపిణీ.",
          actionLabel: "సబ్సిడీ ఎరువులు పొందండి"
        },
        {
          name: "వ్యవసాయ సాంకేతిక సలహాలు",
          description: "ఉచిత మట్టి నమూనాల విశ్లేషణ, శాస్త్రీయ పంటల విధివిధానాలు మరియు కీటక నివారణ చర్యలపై శాస్త్రవేత్తల సలహా వేదిక.",
          actionLabel: "నిపుణుడితో కనెక్ట్ అవ్వండి"
        }
      ],
      departmentCoordinator: "వ్యవసాయ విస్తరణాధికారి (AEO)",
      contactEmail: "agrihelp.sec@ap.gov.in",
      contactPhone: "0866-247506",
      stats: {
        label: "ప్రయోజనం పొందిన రైతులు",
        value: "62 లక్షలకు పైగా"
      }
    },
    {
      id: "health",
      title: "ఆరోగ్య & వైద్య సేవలు (Health Services)",
      shortDescription: "తల్లులు & శిశు సంరక్షణ పర్యవేక్షణ, సకాలంలో ఉచిత పోలియో వ్యాక్సినేషన్ షెడ్యూల్స్, ఆశా కార్యకర్తల మద్దతు.",
      description: "సచివాలయ పరిధిలో ఏఎన్ఎం మరియు ఆశా వాలంటీర్ నెట్‌వర్క్ ద్వారా సమగ్ర వ్యాధి నిర్ధారణ శిబిరాలు, గర్భిణీ స్త్రీలకు పోషకాహార కిట్ల సరఫరా, జనన రిజిస్టేషన్ సహాయాలు అందిస్తారు.",
      iconName: "HeartPulse",
      features: [
        {
          name: "టీకాలు & రోగ నిరోధక కేంద్రం (Vaccines)",
          description: "ఉచిత పోలియో డ్రాప్స్, బీసీజీ మరియు ధనుర్వాతం నిరోధక వ్యాక్సిన్లు వాలంటీర్ల సాయంతో గడప వద్దే పంపిణీ చేయడం.",
          actionLabel: "వ్యాక్సిన్ షెడ్యూల్ వివరాలు"
        },
        {
          name: "ఉచిత ఆరోగ్య శిబిరాలు (Health Camps)",
          description: "గ్రామాలలో నిర్వహించే కంటి వెలుగు పరీక్షలు, మధుమేహం మరియు దంత వైద్యాన్ని ఉచితంగా అందించే శిబిరాల ముందస్తు అలర్ట్‌లు.",
          actionLabel: "ఆరోగ్య శిబిరాల వేదిక"
        },
        {
          name: "గర్భిణీ మహిళల గృహ పోషణ",
          description: "గర్భిణీలకు మరియు పాలిచ్చే తల్లులకు బలాన్నిచ్చే ఐరన్ సప్లిమెంట్ టాబ్లెట్లు మరియు పాల పంపిణీ పర్యవేక్షణ.",
          actionLabel: "అంగన్‌వాడీ పోషణ వివరాలు"
        },
        {
          name: "ఆరోగ్యశ్రీ వైద్య కార్డుల జారీ",
          description: "డాక్టర్ వైఎస్సార్ ఆరోగ్యశ్రీ కింద గరిష్ట బీమా పరిమితి కార్డుల జారీ, 108 అంబులెన్స్ సేవల తక్షణ లభ్యత సాయం.",
          actionLabel: "ఆరోగ్యశ్రీ వైద్య కార్డు"
        }
      ],
      departmentCoordinator: "సహాయ నర్సు మిడ్-వైఫ్ (ANM)",
      contactEmail: "healthanm.sec@ap.gov.in",
      contactPhone: "0866-247508",
      stats: {
        label: "టీకాలు పొందిన పౌరులు",
        value: "2.4 కోట్లకు పైగా"
      }
    },
    {
      id: "safety",
      title: "మహిళలు మరియు పిల్లల రక్షణ (Disha)",
      shortDescription: "మహిళల భద్రతకు అత్యున్నత రక్షణ సేవలు, దిశా యాప్ ప్రోత్సాహం, బాల్య వివాహాల నిరోధక ప్రత్యేక నిఘా.",
      description: "సచివాలయంలో ఉన్న మహిళా పోలీసు సిబ్బంది ద్వారా విద్యాసంస్థల భద్రతా గస్తీ, వరకట్నం మరియు గృహ హింస ఫిర్యాదులపై అత్యంత రహస్యంగా, ఉచిత న్యాయ సలహాలు మరియు కౌన్సెలింగ్ లభిస్తాయి.",
      iconName: "ShieldCheck",
      features: [
        {
          name: "స్త్రీల సంక్షేమ పథకాలు (Co-op)",
          description: "మహిళల స్వయం ఉపాధి మరియు సూక్ష్మ వ్యాపారాలు ప్రారంభించడానికి వైఎస్సార్ చేయూత లాంటి ప్రత్యేక పథకాల నమోదు మార్గదర్శకాలు.",
          actionLabel: "చేయూత దరఖాస్తు"
        },
        {
          name: "బాలల హక్కులు & రక్షణ నిఘా",
          description: "పాఠశాలల నుండి డ్రాపవుట్ అయ్యే పిల్లలను గుర్తించడం, అంగన్‌వాడీల పర్యవేక్షణ ద్వారా బాల్య కౌమార వివాహాలను నిరోధించడం.",
          actionLabel: "సమస్య నివేదించండి"
        },
        {
          name: "మహిళల రక్షణ ఫిర్యాదులు (Samrakshana)",
          description: "లైంగిక వేధింపులు, వేధించే ఫోన్ కాల్స్ మరియు గృహ హింసలపై మహిళా పోలీసు కార్యదర్శి ద్వారా నేరుగా ఫిర్యాదు నమోదు చేయుట.",
          actionLabel: "రక్షణ ఫిర్యాదు రిజిస్టర్"
        },
        {
          name: "దిశా భద్రతా సేవల అనుసంధానం",
          description: "దిశా యాప్ లోని SOS బటన్ల వినియోగం, మహిళల సహాయక నంబర్ 181 మరియు చైల్డ్ హెల్ప్ లైన్ 1098 ల సమన్వయం.",
          actionLabel: "అత్యవసర రక్షణ నంబర్లు"
        }
      ],
      departmentCoordinator: "మహిళా సంరక్షణ కార్యదర్శి (మహిళా పోలీస్)",
      contactEmail: "womensafety.sec@ap.gov.in",
      contactPhone: "0866-247510",
      stats: {
        label: "దిశా శోధన డౌన్లోడ్స్",
        value: "1.1 కోట్లకు పైగా"
      }
    }
  ]
};