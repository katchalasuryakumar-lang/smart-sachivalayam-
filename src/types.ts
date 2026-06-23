export type SchemeCategory = "Education" | "Farmers Welfare" | "Women Empowerment" | "Health" | "Pension" | "Employment" | "Housing" | "Scholarships";

export interface Scheme {
  id: string;
  name: string;
  category: SchemeCategory;
  eligibility: string[];
  benefits: string;
  requiredDocuments: string[];
  description: string;
  officialMinister?: string;
  budget?: string;
  lastUpdatedDate: string;
  officialWebsiteLink: string;
  isLatest: boolean;
  popularity: number;
  type: "State" | "Central";
  fullDescription: string;
  applicationSteps: string[];
}

export interface Certificate {
  id: string;
  name: string;
  requiredDocuments: string[];
  processingTime: string;
  fee: string;
  description: string;
  validity: string;
}

export type ApplicationStatus = "Pending" | "Under Verification" | "Approved" | "Rejected" | "Resolved";

export interface ApplicationRecord {
  id: string; // e.g., AP-SCH-1002, AP-CERT-3498
  type: "Scheme" | "Certificate";
  itemName: string; // name of scheme or certificate
  applicantName: string;
  applicantPhone: string;
  dateApplied: string;
  status: ApplicationStatus;
  remarks: string;
  timeline: {
    status: ApplicationStatus;
    date: string;
    description: string;
  }[];
}

export interface Grievance {
  id: string; // AP-GRV-8273
  name: string;
  phone: string;
  category: string; // e.g., "Water Supply Issues", "Pension Problems", "Road Damage", "Certificate Delays", "Other"
  description: string;
  dateSubmitted: string;
  image?: string; // base64 string or mock image url
  status: ApplicationStatus;
  remarks: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  isError?: boolean;
}

export interface Sachivalayam {
  id: string;
  name: string;
  type: "Village" | "Ward";
  address: string;
  pincode: string;
  lat: number;
  lng: number;
  timings: string;
  phone: string;
  contactPerson: string;
  liveStatus: "Open" | "Closed";
  crowdLevel: "Low" | "Medium" | "High";
  estimatedWaitTime: string;
  rating: number;
  contactEmail?: string;
  isFavorite?: boolean;
}

