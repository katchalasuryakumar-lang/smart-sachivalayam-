export interface SachivalayamServiceDetail {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: "Landmark" | "Construction" | "Sprout" | "HeartPulse" | "ShieldCheck";
  features: {
    name: string;
    description: string;
    actionLabel?: string;
  }[];
  departmentCoordinator: string;
  contactEmail: string;
  contactPhone: string;
  stats: {
    label: string;
    value: string;
  };
}

export const SACHIVALAYAM_SERVICES: SachivalayamServiceDetail[] = [
  {
    id: "revenue",
    title: "Revenue Services",
    shortDescription: "Maintaining accurate land records, aiding certificate issuance, and managing local revenue applications.",
    description: "The Revenue Department inside Grama and Ward Sachivalayams delivers essential land administration, certified verifications, and integrated state identity issuance to local citizens directly at the grassroots level.",
    iconName: "Landmark",
    features: [
      {
        name: "Land Records Assistance",
        description: "Checking Webland Adangal, Pattadar Passbook synchronization, and mutation status verifications.",
        actionLabel: "Verify Land Records"
      },
      {
        name: "Income/Caste/Residence Certificate Support",
        description: "VRO (Village Revenue Officer) documentation scrutiny, field check scheduling, and application forwarding.",
        actionLabel: "Apply Certificate"
      },
      {
        name: "Revenue Applications",
        description: "Lobbying claims for house site pattas, boundary disputes, and land classification conversions.",
        actionLabel: "File Revenue Claim"
      }
    ],
    departmentCoordinator: "Mandal Revenue Officer (MRO)",
    contactEmail: "revenue.sec@ap.gov.in",
    contactPhone: "0866-247502",
    stats: {
      label: "Land Records Cleared",
      value: "85 Lakhs+"
    }
  },
  {
    id: "infrastructure",
    title: "Infrastructure Development",
    shortDescription: "Monitoring village development works, road/drainage repairs, and managing local water supply.",
    description: "Ensures the seamless delivery of civic amenities, urban and village landscape maintenance, community drainage sanitization, and potable chlorinated water distribution channels across public pathways.",
    iconName: "Construction",
    features: [
      {
        name: "Road Complaints",
        description: "Registering potholes, street restoration requirements, and damaged rural highway pavement repair requests.",
        actionLabel: "Report Road Damage"
      },
      {
        name: "Drainage Monitoring",
        description: "Daily sewer de-clogging schedules, neighborhood storm drain cleaning, and sanitation audits.",
        actionLabel: "Sanitation Request"
      },
      {
        name: "Water Supply Requests",
        description: "New water pipeline connections, timing adjustments, and reporting pipe leakage or contaminated flow.",
        actionLabel: "Water Inquiry"
      },
      {
        name: "Public Works Tracking",
        description: "Checking construction timelines of community halls, local libraries, and concrete cement roads.",
        actionLabel: "Check Works Status"
      }
    ],
    departmentCoordinator: "Secretariat Assistant Engineer (AE)",
    contactEmail: "publicworks.sec@ap.gov.in",
    contactPhone: "0866-247504",
    stats: {
      label: "Civic Works Resolved",
      value: "14 Lakhs"
    }
  },
  {
    id: "agriculture",
    title: "Agriculture Support",
    shortDescription: "Enabling crop assistance schemes, organic fertilizer distribution, and rural farm development.",
    description: "Pioneering technology-driven farming support through the Rythu Bharosa Kendras (RBKs) linked with Sachivalayams, providing seed testing, weather alarms, and crop insurance registrations.",
    iconName: "Sprout",
    features: [
      {
        name: "Crop Assistance",
        description: "Registering crop loss for instant calamity refunds and updating e-Karshak crop registration databases.",
        actionLabel: "Register Loss Claim"
      },
      {
        name: "Farmer Scheme Information",
        description: "Guides and registrations for YSR Rythu Bharosa cash distributions and tenant crop cards.",
        actionLabel: "Apply Rythu Bharosa"
      },
      {
        name: "Subsidy Support",
        description: "Subsidized seeds distribution (paddy, groundnut, pulses) and cheap chemical/organic fertilizers.",
        actionLabel: "Claim Fertilizers"
      },
      {
        name: "Agriculture Advisory",
        description: "Free soil testing kits support, crop protection techniques, and seasonal weather alerts.",
        actionLabel: "Connect Agri Expert"
      }
    ],
    departmentCoordinator: "Agriculture Extension Officer (AEO)",
    contactEmail: "agrihelp.sec@ap.gov.in",
    contactPhone: "0866-247506",
    stats: {
      label: "Farmers Assisted",
      value: "62 Lakhs+"
    }
  },
  {
    id: "health",
    title: "Health Services",
    shortDescription: "Maternal/child healthcare advice, vaccination schedules, and village health awareness.",
    description: "Working in unity with ANMs (Auxiliary Nurse Midwives) to record local wellness indices, manage vaccination records, host free clinics, and supply generic welfare medicines.",
    iconName: "HeartPulse",
    features: [
      {
        name: "Immunization Programs",
        description: "Polio drops, BCG vaccinations, and adolescent immunization reminders mapped via local volunteers.",
        actionLabel: "View Vaccine Schedule"
      },
      {
        name: "Health Camp Information",
        description: "Direct alerts on upcoming eye test camps, diabetes screenings, and dental wellness programs.",
        actionLabel: "Find Next Health Camp"
      },
      {
        name: "Nutrition Awareness",
        description: "Balanced dietary guidelines for pregnant women, distribution of iron supplements, and milk allocations.",
        actionLabel: "Anganwadi Allocations"
      },
      {
        name: "Medical Support Services",
        description: "Card issuance under universal Aarogyasri Health Insurance and 108 emergency ambulance tracking support.",
        actionLabel: "Get Health Card"
      }
    ],
    departmentCoordinator: "Auxiliary Nurse Midwife (ANM)",
    contactEmail: "healthanm.sec@ap.gov.in",
    contactPhone: "0866-247508",
    stats: {
      label: "Vaccinations Delivered",
      value: "2.4 Crores"
    }
  },
  {
    id: "safety",
    title: "Women and Child Safety",
    shortDescription: "Welfare scheme integrations for women, child protection alerts, and safety helplines.",
    description: "Empowering female citizens and children with instant law protection, helpline mappings, school security audits, and counseling services facilitated by Mahila Police personnel.",
    iconName: "ShieldCheck",
    features: [
      {
        name: "Women Welfare Schemes",
        description: "Enrollment guides for YSR Cheyutha and Kapu Nestham entrepreneurial assistance programs.",
        actionLabel: "Apply Cheyutha"
      },
      {
        name: "Child Protection Support",
        description: "Tracking local adolescent school dropout cases, stopping child marriages, and Anganwadi tracking.",
        actionLabel: "Report Concern"
      },
      {
        name: "Safety Complaint Assistance",
        description: "Confidential filing support for domestic harassment or workplace exploitation directly through Mahila Samrakshana.",
        actionLabel: "File Safe Request"
      },
      {
        name: "Helpline Services",
        description: "Direct linkages with DISHA app SOS triggers, 181 women helpline, and 1098 child protect networks.",
        actionLabel: "Emergency Hotlines"
      }
    ],
    departmentCoordinator: "Mahila Samrakshana Karyadarsi (Mahila Police)",
    contactEmail: "womensafety.sec@ap.gov.in",
    contactPhone: "0866-247510",
    stats: {
      label: "Disha Registrations",
      value: "1.1 Crore+"
    }
  }
];
