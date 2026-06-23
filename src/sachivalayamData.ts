import { Sachivalayam } from "./types";

// Base center coordinate in Vijayawada
export const AP_CAPITAL_CENTER = { lat: 16.5062, lng: 80.6480 };

export const INITIAL_SACHIVALAYAMS: Sachivalayam[] = [
  {
    id: "AP-SEC-PATA-124",
    name: "Patamata Ward Sachivalayam (No. 124)",
    type: "Ward",
    address: "Opp. NTR Circle, Patamata Road, Vijayawada, Krishna District",
    pincode: "520010",
    lat: 16.4985,
    lng: 80.6625,
    timings: "9:00 AM - 5:30 PM",
    phone: "0866-247101",
    contactPerson: "V. Ramadevi (Ward Administrative Secretary)",
    liveStatus: "Open",
    crowdLevel: "Low",
    estimatedWaitTime: "8 mins",
    rating: 4.8,
    contactEmail: "was.patamata124@ap.gov.in"
  },
  {
    id: "AP-SEC-BESN-088",
    name: "Besant Road Ward Sachivalayam (No. 088)",
    type: "Ward",
    address: "Besant Road Complex, Governorpet, Vijayawada, Krishna District",
    pincode: "520002",
    lat: 16.5120,
    lng: 80.6275,
    timings: "9:00 AM - 5:30 PM",
    phone: "0866-257202",
    contactPerson: "K. Satyanarayana (Senior Ward Secretary)",
    liveStatus: "Open",
    crowdLevel: "High",
    estimatedWaitTime: "45 mins",
    rating: 4.1,
    contactEmail: "was.besantroad088@ap.gov.in"
  },
  {
    id: "AP-SEC-PENA-045",
    name: "Penamaluru Village Sachivalayam (No. 045)",
    type: "Village",
    address: "Panchayat Office Road, Penamaluru Mandal, Vijayawada State",
    pincode: "521137",
    lat: 16.4712,
    lng: 80.7180,
    timings: "9:30 AM - 6:00 PM",
    phone: "0867-114503",
    contactPerson: "M. Srinivasa Rao (Panchayat Administrative Officer)",
    liveStatus: "Open",
    crowdLevel: "Medium",
    estimatedWaitTime: "20 mins",
    rating: 4.6,
    contactEmail: "gws.penamaluru045@ap.gov.in"
  },
  {
    id: "AP-SEC-GUNA-012",
    name: "Gunadala Village Sachivalayam (No. 012)",
    type: "Village",
    address: "Beside Hill Shrine Gate, Gunadala, Vijayawada, Krishna District",
    pincode: "520004",
    lat: 16.5218,
    lng: 80.6492,
    timings: "9:00 AM - 5:30 PM",
    phone: "0866-295012",
    contactPerson: "S. Anitha (Panchayat Digital Assistant)",
    liveStatus: "Closed",
    crowdLevel: "Low",
    estimatedWaitTime: "0 mins (Closed)",
    rating: 4.5,
    contactEmail: "gws.gunadala012@ap.gov.in"
  },
  {
    id: "AP-SEC-VIDY-154",
    name: "Vidyadharapuram Ward Sachivalayam (No. 154)",
    type: "Ward",
    address: "Near Housing Board Colony RTC Depot, Vijayawada West",
    pincode: "520012",
    lat: 16.5350,
    lng: 80.6015,
    timings: "9:00 AM - 5:30 PM",
    phone: "0866-230154",
    contactPerson: "T. Chandrasekhar (Ward Development Secretary)",
    liveStatus: "Open",
    crowdLevel: "Low",
    estimatedWaitTime: "5 mins",
    rating: 4.3,
    contactEmail: "was.vidyadharapuram154@ap.gov.in"
  },
  {
    id: "AP-SEC-NELA-003",
    name: "Nelapadu Village Sachivalayam (Capital Gate 1)",
    type: "Village",
    address: "Main Panchayat Building, Nelapadu, Thullur Mandal, Amaravati Capital Region",
    pincode: "522237",
    lat: 16.5165,
    lng: 80.4850,
    timings: "9:30 AM - 6:00 PM",
    phone: "08645-234801",
    contactPerson: "P. Raga Sudha (Panchayat Revenue Officer)",
    liveStatus: "Open",
    crowdLevel: "Medium",
    estimatedWaitTime: "15 mins",
    rating: 4.9,
    contactEmail: "gws.nelapadu003@ap.gov.in"
  },
  {
    id: "AP-SEC-KANA-021",
    name: "Kanuru Ward Sachivalayam (No. 201)",
    type: "Ward",
    address: "Srinivasa Complex Road, Kanuru, Penamaluru Mandal",
    pincode: "520007",
    lat: 16.4860,
    lng: 80.6852,
    timings: "9:00 AM - 5:30 PM",
    phone: "0866-258102",
    contactPerson: "D. Sridhar (Ward Welfare & Development Secretary)",
    liveStatus: "Open",
    crowdLevel: "High",
    estimatedWaitTime: "35 mins",
    rating: 4.4,
    contactEmail: "was.kanuru201@ap.gov.in"
  },
  {
    id: "AP-SEC-GUN-042",
    name: "Arundelpet Ward Sachivalayam (No. 042)",
    type: "Ward",
    address: "Arundelpet Main Road, Guntur, Guntur District",
    pincode: "522002",
    lat: 16.3150,
    lng: 80.4420,
    timings: "9:00 AM - 5:30 PM",
    phone: "0863-2244042",
    contactPerson: "S. K. Bajivali (Ward Secretary)",
    liveStatus: "Open",
    crowdLevel: "Low",
    estimatedWaitTime: "10 mins",
    rating: 4.5,
    contactEmail: "was.arundelpet042@ap.gov.in"
  },
  {
    id: "AP-SEC-NALL-004",
    name: "Nallapadu Village Sachivalayam (No. 004)",
    type: "Village",
    address: "Guntur-Amaravati Road, Nallapadu, Guntur District",
    pincode: "522005",
    lat: 16.3300,
    lng: 80.3950,
    timings: "9:30 AM - 6:00 PM",
    phone: "0863-2310004",
    contactPerson: "G. Venkateswarlu (Panchayat Officer)",
    liveStatus: "Open",
    crowdLevel: "Medium",
    estimatedWaitTime: "18 mins",
    rating: 4.7,
    contactEmail: "gws.nallapadu004@ap.gov.in"
  },
  {
    id: "AP-SEC-MAHA-018",
    name: "Maharanipeta Ward Sachivalayam (No. 018)",
    type: "Ward",
    address: "Collector Office Road, Maharanipeta, Visakhapatnam",
    pincode: "530002",
    lat: 17.7120,
    lng: 83.3050,
    timings: "9:00 AM - 5:30 PM",
    phone: "0891-2550118",
    contactPerson: "P. Lakshmi (Ward Administrative Officer)",
    liveStatus: "Open",
    crowdLevel: "Medium",
    estimatedWaitTime: "12 mins",
    rating: 4.8,
    contactEmail: "was.maharanipeta018@ap.gov.in"
  },
  {
    id: "AP-SEC-RUSH-087",
    name: "Rushikonda Village Sachivalayam (No. 087)",
    type: "Village",
    address: "IT SEZ Road, Near Beach, Rushikonda, Visakhapatnam District",
    pincode: "530045",
    lat: 17.7820,
    lng: 83.3830,
    timings: "9:30 AM - 6:00 PM",
    phone: "0891-2710087",
    contactPerson: "N. Siva Kumar (Panchayat Officer)",
    liveStatus: "Open",
    crowdLevel: "Low",
    estimatedWaitTime: "5 mins",
    rating: 4.9,
    contactEmail: "gws.rushikonda087@ap.gov.in"
  },
  {
    id: "AP-SEC-BALA-033",
    name: "Balaji Colony Ward Sachivalayam (No. 033)",
    type: "Ward",
    address: "Near SV University Main Gate, Balaji Colony, Tirupati",
    pincode: "517502",
    lat: 13.6260,
    lng: 79.4050,
    timings: "9:00 AM - 5:30 PM",
    phone: "0877-2240033",
    contactPerson: "D. Jayaram (Ward Secretary)",
    liveStatus: "Open",
    crowdLevel: "High",
    estimatedWaitTime: "40 mins",
    rating: 4.3,
    contactEmail: "was.balajicolony033@ap.gov.in"
  },
  {
    id: "AP-SEC-RENI-005",
    name: "Renigunta Village Sachivalayam (No. 005)",
    type: "Village",
    address: "Railway Station Road, Renigunta Mandal, Tirupati District",
    pincode: "517520",
    lat: 13.6380,
    lng: 79.5180,
    timings: "9:30 AM - 6:00 PM",
    phone: "0877-2270005",
    contactPerson: "K. Hariprasad (Digital Assistant)",
    liveStatus: "Closed",
    crowdLevel: "Low",
    estimatedWaitTime: "0 mins (Closed)",
    rating: 4.6,
    contactEmail: "gws.renigunta005@ap.gov.in"
  }
];

export const DISTRICT_HELPLINES = [
  { district: "NTR District / Vijayawada", collectorContact: "0866-2571212", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" },
  { district: "Guntur District", collectorContact: "0863-2234013", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" },
  { district: "Krishna District / Machilipatnam", collectorContact: "08672-252500", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" },
  { district: "Visakhapatnam District", collectorContact: "0891-2560234", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" },
  { district: "Tirupati District", collectorContact: "0877-2288888", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" },
  { district: "Kurnool District", collectorContact: "08518-220001", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" },
  { district: "East Godavari / Rajamahendravaram", collectorContact: "0883-2426910", helpline: "1902", officeTime: "10:00 AM - 5:00 PM" }
];

export const PINCODE_COORDINATES: Record<string, { lat: number; lng: number; city: string }> = {
  "520010": { lat: 16.4985, lng: 80.6625, city: "Vijayawada (Patamata)" },
  "520002": { lat: 16.5120, lng: 80.6275, city: "Vijayawada (Besant Road)" },
  "521137": { lat: 16.4712, lng: 80.7180, city: "Penamaluru" },
  "520004": { lat: 16.5218, lng: 80.6492, city: "Vijayawada (Gunadala)" },
  "520012": { lat: 16.5350, lng: 80.6015, city: "Vijayawada (Vidyadharapuram)" },
  "522237": { lat: 16.5165, lng: 80.4850, city: "Thullur (Nelapadu)" },
  "520007": { lat: 16.4860, lng: 80.6852, city: "Vijayawada (Kanuru)" },
  "520001": { lat: 16.5186, lng: 80.6130, city: "Vijayawada One Town" },
  "520003": { lat: 16.5050, lng: 80.6250, city: "Vijayawada Governorpet" },
  "520008": { lat: 16.4960, lng: 80.6550, city: "Vijayawada Labbipet" },
  "522001": { lat: 16.3067, lng: 80.4365, city: "Guntur Cantt" },
  "522002": { lat: 16.3200, lng: 80.4500, city: "Guntur Brodipet" },
  "517501": { lat: 13.6288, lng: 79.4192, city: "Tirupati Town" },
  "530001": { lat: 17.7048, lng: 83.2983, city: "Visakhapatnam Town" }
};

// Haversine formula to compute distance in Kilometers
export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLng = deg2rad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return Number(d.toFixed(1));
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}
