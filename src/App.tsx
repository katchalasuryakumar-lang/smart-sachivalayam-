import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  CreditCard,
  BookOpen,
  FileText,
  HelpCircle,
  Phone,
  Compass,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Send,
  Upload,
  User,
  MapPin,
  Calendar,
  Layers,
  FileSpreadsheet,
  Check,
  X,
  Building,
  ArrowUpRight,
  ShieldAlert,
  Loader2,
  ChevronRight,
  ChevronDown,
  MessageSquare,
  Trash2,
  Landmark,
  Construction,
  Sprout,
  HeartPulse,
  ShieldCheck,
  Megaphone,
  Activity
} from "lucide-react";
import Header from "./components/Header";
import CitizenLogin from "./components/CitizenLogin";
import StaffLogin from "./components/StaffLogin";
import StaffDashboard from "./components/StaffDashboard";
import MyApplications from "./components/MyApplications";
import { SCHEMES, CERTIFICATES, INITIAL_APPLICATIONS } from "./data";
import { Scheme, Certificate, ApplicationRecord, Grievance, ChatMessage, SchemeCategory } from "./types";
import { db, auth, handleFirestoreError, OperationType } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, setDoc, getDoc, query, collection, onSnapshot, getDocs, where, deleteDoc } from "firebase/firestore";
import { SACHIVALAYAM_SERVICES } from "./sachivalayamServicesData";
import {
  TRANSLATIONS,
  SCHEMES_TRANSLATED,
  CERTIFICATES_TRANSLATED,
  SACHIVALAYAM_SERVICES_TRANSLATED
} from "./translations";

const DEPT_COLORS: Record<string, {
  borderHover: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  btnStyle: string;
  leftBorder: string;
  headingText: string;
  statGrad: string;
  statVal: string;
  statLabel: string;
  cardBgLight: string;
  featureBtn: string;
  bulletColor: string;
  askBotText: string;
}> = {
  revenue: {
    borderHover: "hover:border-amber-500 hover:bg-amber-50/10",
    iconBg: "bg-amber-50/60 group-hover:bg-amber-100",
    iconBorder: "border-amber-100/60 group-hover:border-amber-200",
    iconColor: "text-amber-600",
    btnStyle: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700 hover:bg-amber-600 dark:hover:bg-amber-600 group-hover:bg-amber-600 group-hover:text-white group-hover:border-transparent",
    leftBorder: "border-l-4 border-l-amber-500",
    headingText: "text-amber-800",
    statGrad: "from-amber-500/10 via-amber-100/30 to-transparent",
    statVal: "text-amber-900",
    statLabel: "text-amber-600",
    cardBgLight: "bg-amber-50/30 border-amber-100/50",
    featureBtn: "bg-amber-50 hover:bg-amber-600 text-amber-700 hover:text-white border border-amber-100 hover:border-transparent cursor-pointer",
    bulletColor: "bg-amber-550",
    askBotText: "text-amber-700 hover:text-amber-800"
  },
  infrastructure: {
    borderHover: "hover:border-indigo-400 hover:bg-indigo-50/10",
    iconBg: "bg-indigo-50/60 group-hover:bg-indigo-100",
    iconBorder: "border-indigo-100/60 group-hover:border-indigo-200",
    iconColor: "text-indigo-605",
    btnStyle: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700 hover:bg-indigo-600 dark:hover:bg-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-transparent",
    leftBorder: "border-l-4 border-l-indigo-600",
    headingText: "text-indigo-805",
    statGrad: "from-indigo-500/10 via-indigo-100/30 to-transparent",
    statVal: "text-indigo-905",
    statLabel: "text-indigo-605",
    cardBgLight: "bg-indigo-50/30 border-indigo-100/50",
    featureBtn: "bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-100 hover:border-transparent cursor-pointer",
    bulletColor: "bg-indigo-550",
    askBotText: "text-indigo-700 hover:text-indigo-800"
  },
  agriculture: {
    borderHover: "hover:border-emerald-500 hover:bg-emerald-50/10",
    iconBg: "bg-emerald-50/60 group-hover:bg-emerald-100",
    iconBorder: "border-emerald-100/60 group-hover:border-emerald-200",
    iconColor: "text-emerald-600",
    btnStyle: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700 hover:bg-emerald-600 dark:hover:bg-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-transparent",
    leftBorder: "border-l-4 border-l-emerald-555",
    headingText: "text-emerald-800",
    statGrad: "from-emerald-500/10 via-emerald-100/30 to-transparent",
    statVal: "text-emerald-900",
    statLabel: "text-emerald-600",
    cardBgLight: "bg-emerald-50/30 border-emerald-100/50",
    featureBtn: "bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-100 hover:border-transparent cursor-pointer",
    bulletColor: "bg-emerald-550",
    askBotText: "text-emerald-700 hover:text-emerald-800"
  },
  health: {
    borderHover: "hover:border-rose-450 hover:bg-rose-50/10",
    iconBg: "bg-rose-50/60 group-hover:bg-rose-100",
    iconBorder: "border-rose-100/60 group-hover:border-rose-200",
    iconColor: "text-rose-600",
    btnStyle: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700 hover:bg-rose-600 dark:hover:bg-rose-600 group-hover:bg-rose-600 group-hover:text-white group-hover:border-transparent",
    leftBorder: "border-l-4 border-l-rose-600",
    headingText: "text-rose-800",
    statGrad: "from-rose-500/10 via-rose-100/30 to-transparent",
    statVal: "text-rose-900",
    statLabel: "text-rose-600",
    cardBgLight: "bg-rose-50/30 border-rose-100/50",
    featureBtn: "bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-100 hover:border-transparent cursor-pointer",
    bulletColor: "bg-rose-550",
    askBotText: "text-rose-700 hover:text-rose-800"
  },
  safety: {
    borderHover: "hover:border-purple-500 hover:bg-purple-50/15",
    iconBg: "bg-purple-50/60 group-hover:bg-purple-100",
    iconBorder: "border-purple-100/60 group-hover:border-purple-200",
    iconColor: "text-purple-600",
    btnStyle: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-700 hover:bg-purple-600 dark:hover:bg-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:border-transparent",
    leftBorder: "border-l-4 border-l-purple-600",
    headingText: "text-purple-800",
    statGrad: "from-purple-500/10 via-purple-100/30 to-transparent",
    statVal: "text-purple-900",
    statLabel: "text-purple-600",
    cardBgLight: "bg-purple-50/30 border-purple-100/50",
    featureBtn: "bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-100 hover:border-transparent cursor-pointer",
    bulletColor: "bg-purple-550",
    askBotText: "text-purple-700 hover:text-purple-800"
  }
};

function HighlightText({ text, search }: { text: string; search: string }) {
  if (!search.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-amber-300 dark:bg-amber-500/40 text-slate-950 dark:text-amber-100 px-0.5 rounded font-semibold">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}

export default function App() {
  // Authentication states
  const [authMode, setAuthMode] = useState<"citizen-login" | "staff-login" | "citizen-portal" | "staff-portal">("citizen-login");
  const [staffUser, setStaffUser] = useState<{ name: string; email: string; role: "admin" | "operator" | "volunteer"; designation: string; sID: string } | null>(null);

  const [activeTab, setActiveTab] = useState<string>("home");

  // User Prefill Profile (for public application forms)
  const [currentUser, setCurrentUser] = useState(() => {
    return {
      role: "citizen" as const,
      name: "",
      phone: "",
      aadhaar: "",
      village: "Penugonda Sachivalayam"
    };
  });

  // Multi-Language Support (English/Telugu) & Dark/Light Mode Switcher
  const [language, setLanguage] = useState<"en" | "te">(() => {
    const saved = localStorage.getItem("ap_portal_lang");
    return (saved === "en" || saved === "te") ? saved : "en";
  });

  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("ap_portal_theme");
    return (saved === "light" || saved === "dark") ? saved : "light";
  });

  // Keep names pre-filled for Citizen
  useEffect(() => {
    if (currentUser) {
      setSchemeFormName(currentUser.name || "");
      setSchemeFormPhone(currentUser.phone || "");
      setSchemeFormAadhaar(currentUser.aadhaar || "");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("ap_portal_lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("ap_portal_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const currentUserRef = useRef(currentUser);
  const staffUserRef = useRef(staffUser);
  const authModeRef = useRef(authMode);

  useEffect(() => {
    currentUserRef.current = currentUser;
  }, [currentUser]);

  useEffect(() => {
    staffUserRef.current = staffUser;
  }, [staffUser]);

  useEffect(() => {
    authModeRef.current = authMode;
  }, [authMode]);

  // Real-time Auth Session Persistence
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          let userData: any = null;
          let isRestoredFromLocal = false;

          // 1. Instantly check if we have a locally cached active profile for faster loading & perfect offline resilience
          try {
            const cachedProfileRaw = localStorage.getItem("active_citizen_profile");
            if (cachedProfileRaw) {
              const cp = JSON.parse(cachedProfileRaw);
              if (cp && cp.role === "citizen" && cp.name) {
                const nextUser = {
                  role: "citizen" as const,
                  name: cp.name,
                  phone: cp.phone || "",
                  aadhaar: cp.aadhaar || "",
                  village: cp.village || "Penugonda Sachivalayam"
                };
                if (
                  currentUserRef.current.name !== nextUser.name ||
                  currentUserRef.current.phone !== nextUser.phone ||
                  currentUserRef.current.aadhaar !== nextUser.aadhaar
                ) {
                  setCurrentUser(nextUser);
                }
                if (authModeRef.current !== "citizen-portal") {
                  setAuthMode("citizen-portal");
                }
                isRestoredFromLocal = true;
              }
            }
          } catch (cacheErr) {
            console.warn("Error reading active_citizen_profile from cache:", cacheErr);
          }

          // Same for staff
          try {
            const cachedStaffRaw = localStorage.getItem("active_staff_profile");
            if (cachedStaffRaw) {
              const cs = JSON.parse(cachedStaffRaw);
              if (cs && cs.name && (cs.role === "admin" || cs.role === "operator" || cs.role === "volunteer")) {
                const nextStaff = {
                  name: cs.name,
                  email: cs.email || "",
                  role: cs.role,
                  designation: cs.designation || "",
                  sID: cs.sID || ("PS-DEPT-" + Math.floor(1000 + Math.random() * 9000))
                };
                if (
                  !staffUserRef.current ||
                  staffUserRef.current.name !== nextStaff.name ||
                  staffUserRef.current.email !== nextStaff.email ||
                  staffUserRef.current.role !== nextStaff.role
                ) {
                  setStaffUser(nextStaff);
                }
                if (authModeRef.current !== "staff-portal") {
                  setAuthMode("staff-portal");
                }
                isRestoredFromLocal = true;
              }
            }
          } catch (cacheErr) {
            console.warn("Error reading active_staff_profile from cache:", cacheErr);
          }

          // 2. Fetch/update from Firestore under safety try-catch to not crash if offline
          try {
            // Try direct fetch by user.uid first (most accurate, direct, and avoids index requirements)
            const userDocSnap = await getDoc(doc(db, "users", user.uid));
            if (userDocSnap.exists()) {
              userData = userDocSnap.data();
            } else {
              // Query fallback on "uid" field
              const userSnap = await getDocs(query(collection(db, "users"), where("uid", "==", user.uid)));
              if (!userSnap.empty) {
                userData = userSnap.docs[0].data();
              } else if (user.email) {
                // Email query fallback
                const emailSnap = await getDocs(query(collection(db, "users"), where("email", "==", user.email.toLowerCase())));
                if (!emailSnap.empty) {
                  userData = emailSnap.docs[0].data();
                }
              }
            }
          } catch (dbErr) {
            console.warn("Firestore user document fetch failed (client might be offline):", dbErr);
          }

          // 3. Local storage fallback if no database record could be fetched from server
          if (!userData && user.email) {
            try {
              const localUsers = JSON.parse(localStorage.getItem("local_users") || "[]");
              const matchedLocal = localUsers.find((u: any) => u.email.toLowerCase() === user.email.toLowerCase());
              if (matchedLocal) {
                userData = {
                  fullName: matchedLocal.fullName || matchedLocal.name || "Citizen",
                  phone: matchedLocal.phone || matchedLocal.mobile || "",
                  mobile: matchedLocal.mobile || matchedLocal.phone || "",
                  aadhaar: matchedLocal.aadhaar || "",
                  role: "citizen"
                };
              }
            } catch (le) {
              console.warn("Local storage users lookup failed during auth state restore fallback:", le);
            }
          }

          // If STILL no user data exists (e.g., deleted databases or first-time offline logins),
          // check if we already restored from local cache, or generate a human name from email as ultimate fallback
          if (!userData && !isRestoredFromLocal && user.email) {
            const tempName = user.email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, c => c.toUpperCase());
            userData = {
              fullName: tempName,
              phone: "9999999999",
              mobile: "9999999999",
              aadhaar: "123456789012",
              role: "citizen"
            };
          }

          if (userData) {
            if (userData.role === "citizen") {
              // Retrieve citizen profile details if missing some from the core users document
              let resolvedPhone = userData.phone || userData.mobile || "";
              let resolvedAadhaar = userData.aadhaar || "";
              let resolvedName = userData.fullName || userData.name || "";

              if (!resolvedPhone || !resolvedAadhaar) {
                try {
                  const citDoc = await getDoc(doc(db, "citizens", user.uid));
                  if (citDoc.exists()) {
                    const citData = citDoc.data();
                    resolvedPhone = resolvedPhone || citData.phone || citData.mobile || "";
                    resolvedAadhaar = resolvedAadhaar || citData.aadhaar || "";
                    resolvedName = resolvedName || citData.fullName || citData.name || "";
                  }
                } catch (ce) {
                  // Ignore citizens lookup errors
                }
              }

              const nextUser = {
                role: "citizen" as const,
                name: resolvedName,
                phone: resolvedPhone,
                aadhaar: resolvedAadhaar,
                village: "Penugonda Sachivalayam"
              };
              if (
                currentUserRef.current.name !== nextUser.name ||
                currentUserRef.current.phone !== nextUser.phone ||
                currentUserRef.current.aadhaar !== nextUser.aadhaar
              ) {
                setCurrentUser(nextUser);
              }
              // Keep cache fresh
              localStorage.setItem("active_citizen_profile", JSON.stringify(nextUser));
              
              if (authModeRef.current !== "citizen-portal") {
                setAuthMode("citizen-portal");
              }
            } else if (userData.role === "staff" || userData.role === "admin") {
              const nextStaff = {
                name: userData.fullName || userData.name || "",
                email: userData.email || user.email || "",
                role: (userData.role === "admin" ? "admin" : "operator") as "admin" | "operator",
                designation: userData.designation || (userData.role === "admin" ? "Supervisory Administrator" : "Revenue Secretary (VRO)"),
                sID: userData.sID || "PS-DEPT-" + Math.floor(1000 + Math.random() * 9000)
              };
              if (
                !staffUserRef.current ||
                staffUserRef.current.name !== nextStaff.name ||
                staffUserRef.current.email !== nextStaff.email ||
                staffUserRef.current.role !== nextStaff.role ||
                staffUserRef.current.designation !== nextStaff.designation
              ) {
                setStaffUser(nextStaff);
              }
              // Keep cache fresh
              localStorage.setItem("active_staff_profile", JSON.stringify(nextStaff));
              
              if (authModeRef.current !== "staff-portal") {
                setAuthMode("staff-portal");
              }
            }
          }
        } catch (err) {
          console.warn("Non-fatal issue during session restore:", err);
        }
      } else {
        // If there is no active Firebase user, only kick them out if there is also no current local bypass/mock user session
        if (authModeRef.current === "citizen-portal" && (!currentUserRef.current || !currentUserRef.current.name)) {
          setAuthMode("citizen-login");
        } else if (authModeRef.current === "staff-portal") {
          const isMockStaff = localStorage.getItem("userRole") === "staff" || staffUserRef.current !== null;
          if (!isMockStaff) {
            setAuthMode("staff-login");
          }
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const t = TRANSLATIONS[language];

  const translateGrievanceCategory = (category: string) => {
    if (language !== "te") return category;
    switch (category) {
      case "Water Supply Issues": return "నీటి సరఫరా సమస్యలు (కాలుష్యం, లీకేజీలు)";
      case "Pension Problems": return "పెన్షన్ల సమస్యలు (వైఎస్సార్ పెన్షన్ ఆలస్యం)";
      case "Road Damage": return "రహదారుల నష్టం (రహదారి దెబ్బతినడం, వీధి దీపాలు)";
      case "Certificate Delays": return "ధృవీకరణ పత్రాల ఆలస్యం (సర్టిఫికేట్ ఆలస్యం)";
      case "Municipal Sanitary and waste": return "మురుగు మరియు సానిటరీ సమస్యలు";
      case "Other Schemes": return "ఇతర పౌర / సంక్షేమ సమస్యలు";
      default: return category;
    }
  };

  const translateGrievanceStatus = (status: string) => {
    if (language !== "te") return status;
    switch (status) {
      case "Under Verification": return "పరిశీలనలో ఉన్నది";
      case "Pending": return "పెండింగ్ (పరిశీలించవలసి ఉంది)";
      case "Resolved": return "పరిష్కరించబడింది";
      default: return status;
    }
  };

  const translateGrievanceRemarks = (remarks: string) => {
    if (language !== "te") return remarks;
    if (remarks.includes("Sanitary inspector has scheduled a physical checkup on June 5th.")) {
      return "శానిటరీ ఇన్స్పెక్టర్ జూన్ 5న క్షేత్రస్థాయి పరిశీలనను షెడ్యూల్ చేశారు.";
    }
    if (remarks.includes("Grievance registered. Assigned to Mandal Parishad Officer (MPDO) for preliminary review.")) {
      return "ఫిర్యాదు నమోదు చేయబడినది. ప్రాథమిక సమీక్ష కొరకు మండల పరిషత్ అధికారి (MPDO) కి కేటాయించడం జరిగింది.";
    }
    if (remarks.includes("Maintenance/Redressal execution completed. Verified with citizen before declaring resolved.")) {
      return "సమస్య పరిష్కార ప్రక్రియ పూర్తయింది. పరిష్కారంగా ప్రకటించడానికి ముందు పౌరుడితో తిరిగి ధృవీకరించిన తరువాత పరిష్కరించబడినదిగా గుర్తించబడింది.";
    }
    return remarks;
  };

  const translateGrievanceDescription = (desc: string) => {
    if (language !== "te") return desc;
    if (desc.includes("Drinking water pipeline leakage near the main street water tank in Ward 14 which is causing road erosion and water contamination.")) {
      return "వార్డ్ 14లోని ప్రధాన వీధి నీటి ట్యాంక్ సమీపంలో త్రాగునీటి పైప్‌లైన్ లీకేజీ కారణంగా రహదారి క్షయం మరియు నీటి కాలుష్యం జరుగుతోంది.";
    }
    return desc;
  };

  const [schemes, setSchemes] = useState<Scheme[]>(SCHEMES);

  const schemesData = (() => {
    if (schemes.length > 0) return schemes;
    return language === "te" ? SCHEMES_TRANSLATED.te : SCHEMES;
  })();

  const certificatesData = language === "te" ? CERTIFICATES_TRANSLATED.te : CERTIFICATES;
  const servicesData = language === "te" ? SACHIVALAYAM_SERVICES_TRANSLATED.te : SACHIVALAYAM_SERVICES;

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "All": return language === "te" ? "అన్ని పథకాలు" : "All Schemes";
      case "Education": return language === "te" ? "విద్య" : "Education";
      case "Farmers Welfare": return language === "te" ? "రైతు సంక్షేమం" : "Farmers Welfare";
      case "Women Empowerment": return language === "te" ? "మహిళా సాధికారత" : "Women Empowerment";
      case "Health": return language === "te" ? "ఆరోగ్యం" : "Health";
      case "Pension": return language === "te" ? "పెన్షన్" : "Pension";
      default: return cat;
    }
  };
  const [selectedServiceDept, setSelectedServiceDept] = useState<string | null>(null);
  const [selectedFeatureDetail, setSelectedFeatureDetail] = useState<{
    deptTitle: string;
    featureName: string;
    description: string;
    actionLabel?: string;
    coordinator: string;
    sla: string;
  } | null>(null);
  
  // Real-time Global States
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [grievances, setGrievances] = useState<Grievance[]>([]);
  const [selectedTrackAppId, setSelectedTrackAppId] = useState<string | null>(null);

  useEffect(() => {
    if (!currentUser || !currentUser.phone) return;

    const getStatusRank = (status: string) => {
      switch (status) {
        case "Approved": return 3;
        case "Rejected": return 3;
        case "Resolved": return 3;
        case "Under Verification": return 2;
        case "Pending": return 1;
        default: return 0;
      }
    };

    // Sub to applications
    const qApps = query(
      collection(db, "applications"),
      where("applicantPhone", "==", currentUser.phone)
    );
    const unsubscribeApps = onSnapshot(qApps, (snapshot) => {
      const records: ApplicationRecord[] = [];
      snapshot.forEach((doc) => {
        records.push(doc.data() as ApplicationRecord);
      });
      // Merge with custom local storage applications to be totally bulletproof
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        try {
          const localApps = JSON.parse(localAppsRaw) as ApplicationRecord[];
          localApps.forEach(la => {
            if (la.applicantPhone === currentUser.phone) {
              const serverIdx = records.findIndex(r => r.id === la.id);
              if (serverIdx === -1) {
                records.push(la);
              } else {
                const serverRec = records[serverIdx];
                const localTimelineLen = la.timeline?.length || 0;
                const serverTimelineLen = serverRec.timeline?.length || 0;
                if (localTimelineLen > serverTimelineLen || getStatusRank(la.status) > getStatusRank(serverRec.status)) {
                  records[serverIdx] = la;
                }
              }
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      // Merge with INITIAL_APPLICATIONS matching current user phone
      if (INITIAL_APPLICATIONS) {
        INITIAL_APPLICATIONS.forEach(ia => {
          if (ia.applicantPhone === currentUser.phone && !records.some(r => r.id === ia.id)) {
            records.push(ia);
          }
        });
      }
      // Sort latest first
      records.sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime());
      
      // Filter out permanently deleted application IDs from blacklist
      let deletedIds: string[] = [];
      try {
        const deletedRaw = localStorage.getItem("deleted_application_ids");
        if (deletedRaw) {
          deletedIds = JSON.parse(deletedRaw);
        }
      } catch (e) {
        console.warn(e);
      }
      const filteredRecords = records.filter(r => !deletedIds.includes(r.id));
      
      setApplications(filteredRecords);
      if (filteredRecords.length > 0) {
        setSelectedTrackAppId(prev => prev || filteredRecords[0].id);
      }
    }, (error) => {
      console.error("Citizen Apps streaming error: ", error);
      // Fallback local storage parse if stream fails
      const records: ApplicationRecord[] = [];
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        try {
          const localApps = JSON.parse(localAppsRaw) as ApplicationRecord[];
          localApps.forEach(la => {
            if (la.applicantPhone === currentUser.phone) {
              const serverIdx = records.findIndex(r => r.id === la.id);
              if (serverIdx === -1) {
                records.push(la);
              } else {
                const serverRec = records[serverIdx];
                const localTimelineLen = la.timeline?.length || 0;
                const serverTimelineLen = serverRec.timeline?.length || 0;
                if (localTimelineLen > serverTimelineLen || getStatusRank(la.status) > getStatusRank(serverRec.status)) {
                  records[serverIdx] = la;
                }
              }
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      // Merge with INITIAL_APPLICATIONS matching current user phone fallback
      if (INITIAL_APPLICATIONS) {
        INITIAL_APPLICATIONS.forEach(ia => {
          if (ia.applicantPhone === currentUser.phone && !records.some(r => r.id === ia.id)) {
            records.push(ia);
          }
        });
      }
      records.sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime());
      
      let deletedIds: string[] = [];
      try {
        const deletedRaw = localStorage.getItem("deleted_application_ids");
        if (deletedRaw) {
          deletedIds = JSON.parse(deletedRaw);
        }
      } catch (e) {
        console.warn(e);
      }
      const filteredRecords = records.filter(r => !deletedIds.includes(r.id));
      setApplications(filteredRecords);
    });

    // Sub to grievances
    const qGrvs = query(
      collection(db, "grievances"),
      where("phone", "==", currentUser.phone)
    );
    const unsubscribeGrvs = onSnapshot(qGrvs, (snapshot) => {
      const records: Grievance[] = [];
      snapshot.forEach((doc) => {
        records.push(doc.data() as Grievance);
      });
      // Merge with local storage grievances
      const localGrvsRaw = localStorage.getItem("local_grievances");
      if (localGrvsRaw) {
        try {
          const localGrvs = JSON.parse(localGrvsRaw) as Grievance[];
          localGrvs.forEach(lg => {
            if (lg.phone === currentUser.phone && !records.some(r => r.id === lg.id)) {
              records.push(lg);
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      // Sort latest first
      records.sort((a, b) => new Date(b.dateSubmitted).getTime() - new Date(a.dateSubmitted).getTime());
      
      // Filter out permanently deleted grievance application IDs from blacklist
      let deletedIds: string[] = [];
      try {
        const deletedRaw = localStorage.getItem("deleted_application_ids");
        if (deletedRaw) {
          deletedIds = JSON.parse(deletedRaw);
        }
      } catch (e) {
        console.warn(e);
      }
      const filteredRecords = records.filter(g => !deletedIds.includes(g.id));
      setGrievances(filteredRecords);
    }, (error) => {
      console.error("Citizen Grievance streaming error: ", error);
      // Fallback local storage list if stream fails
      const records: Grievance[] = [];
      const localGrvsRaw = localStorage.getItem("local_grievances");
      if (localGrvsRaw) {
        try {
          const localGrvs = JSON.parse(localGrvsRaw) as Grievance[];
          localGrvs.forEach(lg => {
            if (lg.phone === currentUser.phone) {
              records.push(lg);
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      records.sort((a, b) => new Date(b.dateSubmitted).getTime() - new Date(a.dateSubmitted).getTime());
      
      let deletedIds: string[] = [];
      try {
        const deletedRaw = localStorage.getItem("deleted_application_ids");
        if (deletedRaw) {
          deletedIds = JSON.parse(deletedRaw);
        }
      } catch (e) {
        console.warn(e);
      }
      const filteredRecords = records.filter(g => !deletedIds.includes(g.id));
      setGrievances(filteredRecords);
    });

    return () => {
      unsubscribeApps();
      unsubscribeGrvs();
    };
  }, [currentUser?.phone]);

  // Dashboard and global search states
  const [globalSearch, setGlobalSearch] = useState<string>("");
  
  // Schemes states
  const [selectedSchemeCategory, setSelectedSchemeCategory] = useState<string>("All");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [isApplyingScheme, setIsApplyingScheme] = useState<boolean>(false);
  const [schemeFormName, setSchemeFormName] = useState<string>("");
  const [schemeFormPhone, setSchemeFormPhone] = useState<string>("");
  const [schemeFormAadhaar, setSchemeFormAadhaar] = useState<string>("");
  const [schemeFormAddress, setSchemeFormAddress] = useState<string>("");
  const [schemeFormRemarks, setSchemeFormRemarks] = useState<string>("");
  const [schemeFormDocs, setSchemeFormDocs] = useState<string>("Aadhaar Card, BPL Rice Card & Bank Passbook");
  const [schemeAppliedSuccess, setSchemeAppliedSuccess] = useState<string | null>(null);
  const [schemeFormFile, setSchemeFormFile] = useState<File | null>(null);
  const [schemeFormDragOver, setSchemeFormDragOver] = useState<boolean>(false);

  // Certificates states
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isApplyingCert, setIsApplyingCert] = useState<boolean>(false);
  const [certFormName, setCertFormName] = useState<string>("");
  const [certFormPhone, setCertFormPhone] = useState<string>("");
  const [certFormAadhaar, setCertFormAadhaar] = useState<string>("");
  const [certFormAddress, setCertFormAddress] = useState<string>("");
  const [certFormRemarks, setCertFormRemarks] = useState<string>("");
  const [certFormDocs, setCertFormDocs] = useState<string>("");
  const [certAppliedSuccess, setCertAppliedSuccess] = useState<string | null>(null);
  const [certPaymentStep, setCertPaymentStep] = useState<"form" | "payment" | "success">("form");
  const [generatedCertToken, setGeneratedCertToken] = useState<string>("");
  const [certPaymentStatus, setCertPaymentStatus] = useState<"pending" | "processing" | "success">("pending");
  const [certFile, setCertFile] = useState<File | null>(null);
  const [certDragOver, setCertDragOver] = useState<boolean>(false);

  // General Services states (for core departments)
  const [isApplyingService, setIsApplyingService] = useState<boolean>(false);
  const [serviceFormName, setServiceFormName] = useState<string>("");
  const [serviceFormPhone, setServiceFormPhone] = useState<string>("");
  const [serviceFormAadhaar, setServiceFormAadhaar] = useState<string>("");
  const [serviceFormAddress, setServiceFormAddress] = useState<string>("");
  const [serviceFormRemarks, setServiceFormRemarks] = useState<string>("");
  const [serviceFormDocs, setServiceFormDocs] = useState<string>("");
  const [serviceAppliedSuccess, setServiceAppliedSuccess] = useState<string | null>(null);
  const [serviceFormFile, setServiceFormFile] = useState<File | null>(null);
  const [serviceFormDragOver, setServiceFormDragOver] = useState<boolean>(false);

  // Grievance state
  const [grievanceName, setGrievanceName] = useState<string>("");
  const [grievancePhone, setGrievancePhone] = useState<string>("");
  const [grievanceCategory, setGrievanceCategory] = useState<string>("Water Supply Issues");
  const [grievanceDesc, setGrievanceDesc] = useState<string>("");
  const [grievanceImage, setGrievanceImage] = useState<string>("");
  const [grievanceAddress, setGrievanceAddress] = useState<string>("");
  const [grievanceAadhaar, setGrievanceAadhaar] = useState<string>("");
  const [isSubmittingGrievance, setIsSubmittingGrievance] = useState<boolean>(false);
  const [grievanceSuccessId, setGrievanceSuccessId] = useState<string | null>(null);
  const [deletingGrievanceId, setDeletingGrievanceId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const serviceFileInputRef = useRef<HTMLInputElement>(null);

  // Synchronously pre-fill forms when citizen identity is loaded or when applying modals are opened
  useEffect(() => {
    if (currentUser && currentUser.role === "citizen") {
      // General schemas/welfare
      if (currentUser.name) setSchemeFormName(currentUser.name);
      if (currentUser.phone) setSchemeFormPhone(currentUser.phone);
      if (currentUser.aadhaar) setSchemeFormAadhaar(currentUser.aadhaar);

      // Certificates state pre-fills
      if (currentUser.name) setCertFormName(currentUser.name);
      if (currentUser.phone) setCertFormPhone(currentUser.phone);
      if (currentUser.aadhaar) setCertFormAadhaar(currentUser.aadhaar);

      // Core general services pre-fills
      if (currentUser.name) setServiceFormName(currentUser.name);
      if (currentUser.phone) setServiceFormPhone(currentUser.phone);
      if (currentUser.aadhaar) setServiceFormAadhaar(currentUser.aadhaar);

      // Grievance pre-fills
      if (currentUser.name) setGrievanceName(currentUser.name);
      if (currentUser.phone) setGrievancePhone(currentUser.phone);
      if (currentUser.aadhaar) setGrievanceAadhaar(currentUser.aadhaar);
    }
  }, [currentUser, isApplyingCert, isApplyingScheme, isApplyingService]);

  // Toast banner states
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);
  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // AI Chatbot States
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-msg",
      role: "model",
      text: "Namaskaram! 🙏 I am your Smart Sachivalayam Assistant. You can ask me anything about Andhra Pradesh government welfare schemes, certificates (e.g., Caste, Income, Residence), grievance tracking, nearest office locations, and required documentation. How may I guide you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  // Handle Global Search from Home to list matching schemes, certificates, services, grievances, AI queries, contacts, and applications
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>("");
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
  const [searchCategoryFilter, setSearchCategoryFilter] = useState<string>("all");

  useEffect(() => {
    if (!globalSearch.trim()) {
      setDebouncedSearchQuery("");
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(globalSearch);
      setIsSearching(false);
    }, 250);
    return () => clearTimeout(handler);
  }, [globalSearch]);

  const searchResults = (() => {
    const q = debouncedSearchQuery.trim().toLowerCase();
    if (!q) return {
      schemes: [],
      certificates: [],
      services: [],
      grievanceCats: [],
      userGrievances: [],
      aiQueries: [],
      contacts: [],
      applications: [],
      total: 0
    };

    // 1. Schemes
    const matchSchemes = schemesData.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );

    // 2. Certificates
    const matchCerts = certificatesData.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );

    // 3. Sachivalayam Services
    const matchServices = servicesData.filter(dept =>
      dept.title.toLowerCase().includes(q) ||
      dept.shortDescription.toLowerCase().includes(q) ||
      dept.description.toLowerCase().includes(q) ||
      (dept.features && dept.features.some(f => f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)))
    );

    // 4. Grievance Categories (Registration types)
    const allGrvCats = [
      { id: "Water Supply Issues", nameEn: "Water Supply Issues", nameTe: "నీటి సరఫరా సమస్యలు (కాలుష్యం, లీకేజీలు)", descEn: "Report municipal drinking water leakages, pipeline damage, and sanitary water flow issues.", descTe: "మున్సిపల్ త్రాగునీటి లీకేజీలు, పైప్‌లైన్ డ్యామేజ్, సానిటరీ కాలుష్య ఫిర్యాదులు." },
      { id: "Pension Problems", nameEn: "Pension Problems", nameTe: "పెన్షన్ల సమస్యలు (వైఎస్సార్ పెన్షన్ ఆలస్యం)", descEn: "Submit complaints regarding delays in YSR Pension distribution & volunteer verification.", descTe: "వైఎస్సార్ పెన్షన్ అందడంలో ఆలస్యం మరియు సంబంధిత వాలంటీర్ వెరిఫికేషన్ సమస్యలు." },
      { id: "Road Damage", nameEn: "Road Damage", nameTe: "రహదారుల నష్టం (రహదారి దెబ్బతినడం, వీధి దీపాలు)", descEn: "File requests for repair of local potholes, broken pipelines, and streetlight blackouts.", descTe: "రోడ్లపై గుంతల మరమ్మతులు, దెబ్బతిన్న రోడ్లు మరియు వీధి దీపాల వెలగకపోవడంపై నివేదికలు." },
      { id: "Certificate Delays", nameEn: "Certificate Delays", nameTe: "ధృవీకరణ పత్రాల ఆలస్యం (సర్టిఫికేట్ ఆలస్యం)", descEn: "Register grievances about caste, income, or residence certificate verification delays.", descTe: "కులం, ఆదాయం లేదా నివాస ధృవపత్రాల మంజూరులో ఆలస్యం మరియు అధికార్ల జాప్యం." },
      { id: "Municipal Sanitary and waste", nameEn: "Municipal Sanitary and waste", nameTe: "మురుగు మరియు సానిటరీ సమస్యలు", descEn: "Report municipal drain blocks, biological waste dumping, and general sanitization alerts.", descTe: "మురుగు కాలువల పూడికతీత, చెత్త పేరుకుపోవడం మరియు వీధుల సానిటైజేషన్." },
      { id: "Other Schemes", nameEn: "Other Schemes", nameTe: "ఇతర పౌర / సంక్షేమ సమస్యలు", descEn: "Submit any other general civic welfare delays or volunteer performance reports.", descTe: "ఇతర సాధారణ పౌర సమస్యలు, పథకాల జాప్యాలు మరియు సచివాలయ సిబ్బంది కొరత." }
    ];
    const matchGrvCats = allGrvCats.filter(cat =>
      cat.nameEn.toLowerCase().includes(q) ||
      cat.nameTe.toLowerCase().includes(q) ||
      cat.descEn.toLowerCase().includes(q) ||
      cat.descTe.toLowerCase().includes(q)
    );

    // 5. User's Submitted Grievances
    const matchUserGrvs = grievances.filter(g =>
      g.id.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.description.toLowerCase().includes(q) ||
      g.status.toLowerCase().includes(q)
    );

    // 6. AI Inquiries
    const cannedAi = [
      { q: "How can I apply for old age pension?", titleEn: "How do I apply for Old Age Pension?", titleTe: "వృద్ధాప్య పెన్షన్ కోసం ఎలా దరఖాస్తు చేయాలి?", descEn: "Ask about the complete eligibility criteria and timeline for YSR Social Welfare Pension.", descTe: "వైఎస్సార్ పెన్షన్ అర్హతలు మరియు కాలపరిమితి గురించి తెలుసుకోండి." },
      { q: "What documents are needed for Jagananna Ammavodi?", titleEn: "What documents are needed for Jagananna Ammavodi?", titleTe: "అమ్మఒడి పథకానికి కావలసిన పత్రాలు ఏమిటి?", descEn: "Query about required documents, student credentials, and banking cards for Ammavodi.", descTe: "అమ్మఒడికి కావలసిన ధృవపత్రాలు మరియు బ్యాంక్ వివరాలను తెలుసుకోండి." },
      { q: "How many days does a caste certificate take to register?", titleEn: "How many days does caste certificate take to process?", titleTe: "కుల ధృవీకరణ పత్రం రావడానికి ఎన్ని రోజులు పడుతుంది?", descEn: "Check service timelines and digital verification SLA schedules.", descTe: "సేవల గడువు మరియు డిజిటల్ పరిశీలన SLA కాలపట్టికను తనిఖీ చేయండి." },
      { q: "Where is the nearest Village Sachivalayam office, and what are working hours?", titleEn: "Where is nearest Sachivalayam office & working hours?", titleTe: "సమీప సచివాలయ కార్యాలయం ఎక్కడ ఉంది, పని గంటలు ఏమిటి?", descEn: "Get contact maps, layout hours, staff schedule shift timings, and service desks location details.", descTe: "సమీప సచివాలయ కార్యాలయం, పని వేళలు మరియు అధికారుల వివరాలను కనుగొనండి." }
    ];

    const matchCannedAi = cannedAi.filter(item =>
      item.q.toLowerCase().includes(q) ||
      item.titleEn.toLowerCase().includes(q) ||
      item.titleTe.toLowerCase().includes(q) ||
      item.descEn.toLowerCase().includes(q) ||
      item.descTe.toLowerCase().includes(q)
    );

    return {
      schemes: matchSchemes,
      certificates: matchCerts,
      services: matchServices,
      grievanceCats: matchGrvCats,
      userGrievances: matchUserGrvs,
      aiQueries: matchCannedAi,
      contacts: [],
      applications: [],
      total: matchSchemes.length + matchCerts.length + matchServices.length + matchGrvCats.length + matchUserGrvs.length + matchCannedAi.length
    };
  })();

  // Submit Grievance
  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceName.trim() || !grievancePhone.trim() || !grievanceDesc.trim()) {
      showToast("Please fill in all the required fields.", "error");
      return;
    }

    setIsSubmittingGrievance(true);

    const generatedGrvId = `AP-GRV-${Math.floor(1000 + Math.random() * 9000)}`;
    const todayStr = new Date().toISOString().split('T')[0];

    const newGrievance: Grievance = {
      id: generatedGrvId,
      name: grievanceName,
      phone: grievancePhone,
      category: grievanceCategory,
      description: grievanceDesc,
      dateSubmitted: todayStr,
      status: "Pending",
      remarks: "Grievance registered. Assigned to Mandal Parishad Officer (MPDO) for preliminary review."
    };
    if (grievanceImage) {
      newGrievance.image = grievanceImage;
    }

    // Also support saving to general "applications" collection
    const newApp: any = {
      id: generatedGrvId,
      applicationId: generatedGrvId,
      type: "Certificate", // we represent in applications grid nicely
      itemName: `Grievance: ${grievanceCategory}`,
      serviceType: `Grievance: ${grievanceCategory}`,
      applicantName: grievanceName,
      citizenName: grievanceName,
      applicantPhone: grievancePhone,
      phone: grievancePhone,
      aadhaar: grievanceAadhaar || "",
      address: grievanceAddress || "Penugonda Mandal, AP",
      dateApplied: todayStr,
      submittedAt: todayStr,
      status: "Pending",
      remarks: grievanceDesc || "Grievance received via Spandana. Assigned to MPDO for investigation.",
      documents: grievanceImage ? "Incident Photograph Attached" : "None Uploaded",
      timeline: [
        {
          status: "Pending",
          date: todayStr,
          description: `Grievance lodged in ${grievanceCategory} category.`
        }
      ]
    };

    const saveGrievance = setDoc(doc(db, "grievances", generatedGrvId), newGrievance);
    const saveApplication = setDoc(doc(db, "applications", generatedGrvId), newApp);

    // Dynamic sandbox timeout fallback
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout")), 1200)
    );

    Promise.race([
      Promise.all([saveGrievance, saveApplication]),
      timeoutPromise
    ])
      .then(() => {
        setGrievanceSuccessId(generatedGrvId);
        setIsSubmittingGrievance(false);
        showToast("Application Submitted Successfully", "success");
        // Reset Form fields
        setGrievanceName("");
        setGrievancePhone("");
        setGrievanceDesc("");
        setGrievanceImage("");
        setGrievanceAddress("");
        setGrievanceAadhaar("");
      })
      .catch((err) => {
        console.warn("Firestore grievance submission timed out or failed, saving locally:", err);
        // Fallback save to Local Storage
        try {
          const localGrvs = localStorage.getItem("local_grievances") 
            ? JSON.parse(localStorage.getItem("local_grievances") || "[]") 
            : [];
          localGrvs.push(newGrievance);
          localStorage.setItem("local_grievances", JSON.stringify(localGrvs));

          const localApps = localStorage.getItem("local_applications") 
            ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
            : [];
          localApps.push(newApp);
          localStorage.setItem("local_applications", JSON.stringify(localApps));
        } catch (lsErr) {
          console.error("Local storage sync error:", lsErr);
        }

        setGrievanceSuccessId(generatedGrvId);
        setIsSubmittingGrievance(false);
        showToast("Application Registered Locally (Offline mode)", "success");
        // Reset Form fields
        setGrievanceName("");
        setGrievancePhone("");
        setGrievanceDesc("");
        setGrievanceImage("");
        setGrievanceAddress("");
        setGrievanceAadhaar("");
      });
  };

  // Handle Drag & Drop / Uploading image files
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGrievanceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Delete Grievance Handler
  const handleDeleteGrievance = async (id: string) => {
    // 1. Optimistically update local UI states immediately for a fast, responsive UX
    setGrievances((prev) => prev.filter((g) => g.id !== id));
    setApplications((prev) => prev.filter((a) => a.id !== id));
    setDeletingGrievanceId(null);
    showToast("Grievance records updated successfully.", "success");

    // 2. Clear from localStorage and append to deleted blacklist
    try {
      const localGrvsRaw = localStorage.getItem("local_grievances");
      if (localGrvsRaw) {
        const localGrvs = JSON.parse(localGrvsRaw).filter((g: any) => g.id !== id);
        localStorage.setItem("local_grievances", JSON.stringify(localGrvs));
      }
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        const localApps = JSON.parse(localAppsRaw).filter((a: any) => a.id !== id);
        localStorage.setItem("local_applications", JSON.stringify(localApps));
      }
      
      const deletedRaw = localStorage.getItem("deleted_application_ids") || "[]";
      const deletedIds = JSON.parse(deletedRaw);
      if (!deletedIds.includes(id)) {
        deletedIds.push(id);
        localStorage.setItem("deleted_application_ids", JSON.stringify(deletedIds));
      }
    } catch (e) {
      console.warn("Local storage cleanup error:", e);
    }

    // 3. Delete from Firebase Firestore (and handle errors nicely)
    try {
      await deleteDoc(doc(db, "grievances", id));
      // Also delete corresponding index tracking application if exists
      await deleteDoc(doc(db, "applications", id));
    } catch (err: any) {
      console.warn("Firestore grievance delete skipped or failed:", err);
      // We don't crash the user, local state was already modified anyway.
    }
  };

  // Chat chatbot functionality
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || chatInput;
    if (!query.trim()) return;

    // Clear main input if used from key press
    if (!textToSend) {
      setChatInput("");
    }

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const apiHistory = chatMessages.map(msg => ({
        role: msg.role,
        text: msg.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: query,
          history: apiHistory,
          language: language
        })
      });

      if (!res.ok) {
        let errorMsg = "Connection failure";
        try {
          const errData = await res.json();
          errorMsg = errData.error || errData.diagnostic || errorMsg;
        } catch {
          errorMsg = `Server error (Status ${res.status})`;
        }
        throw new Error(errorMsg);
      }

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Unable to parse server response. The server may still be finishing initialization; please wait a moment and try again.");
      }

      const responseData = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "model",
        text: responseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, botMsg]);

    } catch (err: any) {
      console.error(err);
      const isMissingKey = err.message.includes("API Key") || (err.message && err.message.includes("configured"));
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        text: isMissingKey 
          ? "⚠️ **Gemini API Key configuration is required.**\n\nTo make this AI Citizen assistant fully functional, please configure your \`GEMINI_API_KEY\` in the **Secrets panel** of your Google AI Studio UI.\n\n*If you are testing offline, please ask local questions or navigate using the tabs above!*"
          : `⚠️ Sorry, we encountered a connection error. Please verify the server connection. Error details: ${err.message || "Unknown error"}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true
      };
      setChatMessages(prev => [...prev, errMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Submit scheme registration to Firestore
  const handleSchemeApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Explicit Validation Checks
    if (!schemeFormName.trim()) {
      showToast("Civilian Name is required.", "error");
      return;
    }
    if (schemeFormName.trim().length < 3) {
      showToast("Civilian Name must be at least 3 characters long.", "error");
      return;
    }

    if (!schemeFormPhone.trim()) {
      showToast("Mobile phone number is required.", "error");
      return;
    }

    // Standardize & clean phone input
    const cleanPhone = schemeFormPhone.trim().replace(/\s+/g, "").replace(/-/g, "").replace(/^\+91/, "");
    if (cleanPhone.length !== 10 || isNaN(Number(cleanPhone))) {
      showToast("Phone number must be exactly 10 digits.", "error");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      showToast("Phone number must start with a digit between 6 and 9.", "error");
      return;
    }

    // Aadhaar check
    if (schemeFormAadhaar.trim()) {
      const cleanAadhaar = schemeFormAadhaar.trim().replace(/\s+/g, "").replace(/-/g, "");
      if (cleanAadhaar.length !== 12 || isNaN(Number(cleanAadhaar))) {
        showToast("Aadhaar Number must be exactly 12 numeric digits.", "error");
        return;
      }
    }

    if (!schemeFormAddress.trim()) {
      showToast("Resident address is required.", "error");
      return;
    }
    if (schemeFormAddress.trim().length < 8) {
      showToast("Please enter a detailed resident address (at least 8 characters).", "error");
      return;
    }

    if (!schemeFormDocs) {
      showToast("Please select the supporting documents category checklist.", "error");
      return;
    }

    const appNo = `AP-SCH-${Math.floor(1000 + Math.random() * 9000)}`;
    const todayStr = new Date().toISOString().split('T')[0];

    // Combine selection with user uploaded filenames
    let documentsSummary = schemeFormDocs;
    if (schemeFormFile) {
      documentsSummary += ` (Attached file: ${schemeFormFile.name})`;
    }

    const newApp: any = {
      id: appNo,
      applicationId: appNo,
      type: "Scheme",
      itemName: selectedScheme?.name || "Welfare Scheme",
      serviceType: selectedScheme?.name || "Welfare Scheme",
      applicantName: schemeFormName.trim(),
      citizenName: schemeFormName.trim(),
      applicantPhone: cleanPhone,
      phone: cleanPhone,
      aadhaar: schemeFormAadhaar ? schemeFormAadhaar.trim() : "",
      address: schemeFormAddress.trim(),
      dateApplied: todayStr,
      submittedAt: todayStr,
      status: "Pending",
      remarks: schemeFormRemarks.trim() || "Application successfully lodged. Digital verification of Aadhaar, Rice Card status initiated.",
      documents: documentsSummary,
      timeline: [
        {
          status: "Pending",
          date: todayStr,
          description: "Online application registered via Smart Portal. Waiting for Volunteer field survey."
        }
      ]
    };

    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout")), 5000)
    );

    // Register locally immediately so it updates without delay in client views
    setApplications((prev) => {
      if (prev.some((a) => a.id === appNo)) return prev;
      return [newApp, ...prev];
    });

    Promise.race([
      setDoc(doc(db, "applications", appNo), newApp),
      timeoutPromise
    ])
      .then(() => {
        setSchemeAppliedSuccess(appNo);
        showToast("Application Submitted Successfully", "success");
        // Clear forms
        setSchemeFormName("");
        setSchemeFormPhone("");
        setSchemeFormAadhaar("");
        setSchemeFormAddress("");
        setSchemeFormRemarks("");
        setSchemeFormDocs("Aadhaar Card, BPL Rice Card & Bank Passbook");
        setSchemeFormFile(null);
      })
      .catch((err) => {
        console.warn("Firestore scheme submit timed out or failed, falling back to local storage:", err);
        // Fallback save to Local Storage
        try {
          const localApps = localStorage.getItem("local_applications") 
            ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
            : [];
          if (!localApps.some((la: any) => la.id === appNo)) {
            localApps.push(newApp);
            localStorage.setItem("local_applications", JSON.stringify(localApps));
          }
        } catch (lsErr) {
          console.error("Local storage sync error:", lsErr);
        }

        setSchemeAppliedSuccess(appNo);
        showToast("Application Registered Locally (Offline mode)", "success");
        // Clear forms
        setSchemeFormName("");
        setSchemeFormPhone("");
        setSchemeFormAadhaar("");
        setSchemeFormAddress("");
        setSchemeFormRemarks("");
        setSchemeFormDocs("Aadhaar Card, BPL Rice Card & Bank Passbook");
        setSchemeFormFile(null);
      });
  };

  // Certificate Application Form Proceed (Step 1 -> Step 2)
  const handleCertFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Explicit Validation Checks
    if (!certFormName.trim()) {
      showToast("Applicant Citizen Name is required.", "error");
      return;
    }
    if (certFormName.trim().length < 3) {
      showToast("Applicant Name must be at least 3 characters long.", "error");
      return;
    }

    if (!certFormPhone.trim()) {
      showToast("Mobile phone number is required.", "error");
      return;
    }

    // Standardize & clean phone input
    const cleanPhone = certFormPhone.trim().replace(/\s+/g, "").replace(/-/g, "").replace(/^\+91/, "");
    if (cleanPhone.length !== 10 || isNaN(Number(cleanPhone))) {
      showToast("Phone number must be exactly 10 digits.", "error");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      showToast("Phone number must start with a digit between 6 and 9.", "error");
      return;
    }

    // Aadhaar check
    const cleanAadhaar = certFormAadhaar.trim().replace(/\s+/g, "").replace(/-/g, "");
    if (!cleanAadhaar) {
      showToast("Aadhaar Number is required for identity mapping.", "error");
      return;
    }
    if (cleanAadhaar.length !== 12 || isNaN(Number(cleanAadhaar))) {
      showToast("Aadhaar Number must be exactly 12 numeric digits.", "error");
      return;
    }

    const valAddress = certFormAddress.trim() || "Penugonda Mandal, AP";
    if (valAddress.length < 5) {
      showToast("Please enter a detailed address.", "error");
      return;
    }

    // Generate tracking token number
    const tokenNo = `AP-CERT-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedCertToken(tokenNo);
    
    // Transition to payment wizard
    setCertPaymentStep("payment");
    setCertPaymentStatus("pending");
  };

  // Process Mock Payment & Save to Firestore
  const handleCertPaymentConfirm = async () => {
    setCertPaymentStatus("processing");
    
    // Simulate gateway handshakes
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const todayStr = new Date().toISOString().split('T')[0];
    const cleanPhone = certFormPhone.trim().replace(/\s+/g, "").replace(/-/g, "").replace(/^\+91/, "");
    const cleanAadhaar = certFormAadhaar.trim().replace(/\s+/g, "").replace(/-/g, "");
    
    let docsSummary = selectedCert?.requiredDocuments.join(", ") || "Applicant Photo, Birth Proof, Local Residency Proof";
    if (certFile) {
      docsSummary += ` (Attached doc: ${certFile.name})`;
    }

    const newApp: any = {
      id: generatedCertToken,
      applicationId: generatedCertToken,
      type: "Certificate",
      itemName: selectedCert?.name || "Certificate Request",
      serviceType: selectedCert?.name || "Certificate Request",
      applicantName: certFormName.trim(),
      citizenName: certFormName.trim(),
      applicantPhone: cleanPhone,
      phone: cleanPhone,
      aadhaar: cleanAadhaar,
      address: certFormAddress.trim() || "Penugonda Mandal, AP",
      dateApplied: todayStr,
      submittedAt: todayStr,
      status: "Pending",
      remarks: certFormRemarks.trim() || "Certificate application successfully logged. Forwarded to VRO for documentation appraisal.",
      documents: docsSummary,
      feePaid: selectedCert?.fee || "₹45",
      paymentRef: `PAY-TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      paymentStatus: "Paid",
      timeline: [
        {
          status: "Pending",
          date: todayStr,
          description: "Online certificate token generated. Processing fee successfully paid & verified via bank route."
        }
      ]
    };

    // Register locally immediately so it updates without delay in client views
    setApplications((prev) => {
      if (prev.some((a) => a.id === generatedCertToken)) return prev;
      return [newApp, ...prev];
    });

    try {
      const dbPromise = setDoc(doc(db, "applications", generatedCertToken), newApp);
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout")), 5000)
      );

      await Promise.race([dbPromise, timeoutPromise]).catch(err => {
        console.warn("Firestore certificate submit timed out or failed, falling back to local storage:", err);
        // Fallback save to Local Storage
        try {
          const localApps = localStorage.getItem("local_applications") 
            ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
            : [];
          if (!localApps.some((la: any) => la.id === generatedCertToken)) {
            localApps.push(newApp);
            localStorage.setItem("local_applications", JSON.stringify(localApps));
          }
        } catch (lsErr) {
          console.error("Local storage sync error:", lsErr);
        }
      });

      setCertPaymentStatus("success");
      setCertAppliedSuccess(generatedCertToken);
      setCertPaymentStep("success");
      showToast("Payment Successful & Application Lodged!", "success");
      
      // Clear forms
      setCertFormName("");
      setCertFormPhone("");
      setCertFormAadhaar("");
      setCertFormAddress("");
      setCertFormRemarks("");
      setCertFormDocs("");
      setCertFile(null);
    } catch (err) {
      console.error("Firestore certificate submit failure: ", err);
      setCertPaymentStatus("pending");
      showToast("Failed to lodge application. Please retry.", "error");
      handleFirestoreError(err, OperationType.WRITE, `applications/${generatedCertToken}`);
    }
  };

  // Submit General Sachivalayam Service registration to Firestore
  const handleServiceApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!serviceFormName.trim()) {
      showToast("Citizen Name is required.", "error");
      return;
    }
    if (serviceFormName.trim().length < 3) {
      showToast("Citizen Name must be at least 3 characters.", "error");
      return;
    }

    if (!serviceFormPhone.trim()) {
      showToast("Mobile Phone Number is required.", "error");
      return;
    }

    const cleanPhone = serviceFormPhone.trim().replace(/\s+/g, "").replace(/-/g, "").replace(/^\+91/, "");
    if (cleanPhone.length !== 10 || isNaN(Number(cleanPhone))) {
      showToast("Phone number must be exactly 10 digits.", "error");
      return;
    }

    const appNo = `AP-SRV-${Math.floor(1000 + Math.random() * 9000)}`;
    const todayStr = new Date().toISOString().split('T')[0];

    // Map general service as "Certificate" type internally so the applications list parses & renders it perfectly
    const newApp: any = {
      id: appNo,
      applicationId: appNo,
      type: "Certificate",
      itemName: selectedFeatureDetail?.featureName || "Core Service Request",
      serviceType: selectedFeatureDetail?.featureName || "Core Service Request",
      applicantName: serviceFormName.trim(),
      citizenName: serviceFormName.trim(),
      applicantPhone: cleanPhone,
      phone: cleanPhone,
      aadhaar: serviceFormAadhaar ? serviceFormAadhaar.trim() : "",
      address: serviceFormAddress.trim() || "Penugonda Mandal, AP",
      dateApplied: todayStr,
      submittedAt: todayStr,
      status: "Pending",
      remarks: serviceFormRemarks.trim() || "Departmental service request logged. Assigned to Secretariat Digital Assistant.",
      documents: serviceFormDocs.trim() || "Applicant Profile Photo, Local Address Identification Proof",
      timeline: [
        {
          status: "Pending",
          date: todayStr,
          description: "Online service request generated. Assigned to Secretariat Coordinator."
        }
      ]
    };

    // Register locally immediately so it updates without delay in client views
    setApplications((prev) => {
      if (prev.some((a) => a.id === appNo)) return prev;
      return [newApp, ...prev];
    });

    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Timeout")), 1500)
    );

    Promise.race([
      setDoc(doc(db, "applications", appNo), newApp),
      timeoutPromise
    ])
      .then(() => {
        setServiceAppliedSuccess(appNo);
        setIsApplyingService(false);
        setSelectedFeatureDetail(null);
        showToast("Application Submitted Successfully", "success");
        // Clear forms
        setServiceFormName("");
        setServiceFormPhone("");
        setServiceFormAadhaar("");
        setServiceFormAddress("");
        setServiceFormRemarks("");
        setServiceFormDocs("");
      })
      .catch((err) => {
        console.warn("Firestore service submit timed out or failed, falling back to local storage:", err);
        // Fallback save to Local Storage
        try {
          const localApps = localStorage.getItem("local_applications") 
            ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
            : [];
          localApps.push(newApp);
          localStorage.setItem("local_applications", JSON.stringify(localApps));
        } catch (lsErr) {
          console.error("Local storage sync error:", lsErr);
        }

        setServiceAppliedSuccess(appNo);
        setIsApplyingService(false);
        setSelectedFeatureDetail(null);
        showToast("Application Registered Locally (Offline mode)", "success");
        // Clear forms
        setServiceFormName("");
        setServiceFormPhone("");
        setServiceFormAadhaar("");
        setServiceFormAddress("");
        setServiceFormRemarks("");
        setServiceFormDocs("");
      });
  };

  if (authMode === "citizen-login") {
    return (
      <CitizenLogin
        onLogin={(citizenData) => {
          const nextUser = {
            role: "citizen" as const,
            name: citizenData.name,
            phone: citizenData.phone,
            aadhaar: citizenData.aadhaar,
            village: "Penugonda Sachivalayam"
          };
          setCurrentUser(nextUser);
          localStorage.setItem("active_citizen_profile", JSON.stringify(nextUser));
          setAuthMode("citizen-portal");
        }}
        onSwitchToStaff={() => setAuthMode("staff-login")}
      />
    );
  }

  if (authMode === "staff-login") {
    return (
      <StaffLogin
        onLogin={(staffData) => {
          setStaffUser(staffData);
          localStorage.setItem("active_staff_profile", JSON.stringify(staffData));
          setAuthMode("staff-portal");
        }}
        onSwitchToCitizen={() => setAuthMode("citizen-login")}
      />
    );
  }

  if (authMode === "staff-portal" && staffUser) {
    return (
      <StaffDashboard
        staffUser={staffUser}
        onLogout={() => {
          setStaffUser(null);
          localStorage.removeItem("userRole");
          localStorage.removeItem("active_staff_profile");
          setAuthMode("staff-login");
        }}
        theme={theme}
        setTheme={setTheme}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200 relative">
      
      {/* Header component */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Container / View Switching Matrix */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 animate-fade-in font-sans">

        {currentUser && currentUser.name && (
          <div className="mb-6 px-4 py-3 bg-blue-50/60 dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 text-xs shadow-3xs animate-fade-in" id="citizen-session-strip">
            <div className="flex items-center gap-3 text-slate-705 dark:text-slate-300 flex-wrap justify-center sm:justify-start">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Logged in as: <strong className="text-slate-905 dark:text-white font-extrabold">{currentUser.name}</strong> (Verified Citizen Profile)</span>
            </div>
            <button
              onClick={() => {
                auth.signOut().then(() => {
                  localStorage.removeItem("active_citizen_profile");
                  setAuthMode("citizen-login");
                  setCurrentUser({
                    role: "citizen",
                    name: "",
                    phone: "",
                    aadhaar: "",
                    village: "Penugonda Sachivalayam"
                  });
                }).catch(err => {
                  console.error("Sign out error:", err);
                  localStorage.removeItem("active_citizen_profile");
                  setAuthMode("citizen-login");
                });
              }}
              className="px-3 py-1.5 bg-slate-200/50 hover:bg-rose-600 dark:bg-slate-800 dark:hover:bg-rose-950 text-slate-705 dark:text-slate-250 hover:text-white dark:hover:text-white rounded-xl font-bold transition text-[11px] cursor-pointer"
            >
              Sign Out Session &times;
            </button>
          </div>
        )}

        {/* TAB 1: HOME PAGE */}
        {activeTab === "home" && (
          <div className="space-y-10 animate-fade-in" id="dashboard-view">
            
            {/* Elegant Hero Slider Banner */}
            <div className="relative rounded-3xl bg-indigo-950 text-white overflow-hidden shadow-xl border border-indigo-900">
              {/* Abstract decorative graphic patterns */}
              <div className="absolute inset-0 bg-linear-to-br from-indigo-950 via-slate-900 to-emerald-950 opacity-90"></div>
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-500 rounded-full blur-3xl opacity-15"></div>

              <div className="relative z-10 px-6 sm:px-12 py-12 md:py-16 max-w-4xl space-y-6">
                <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-semibold border border-emerald-500/25">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  {language === "te" ? "గ్రామ సచివాలయం డిజిటల్ మిషన్" : "Grama Sachivalayam Digital Mission"}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  {language === "te" ? (
                    <>ఆంధ్రప్రదేశ్ గ్రామ/వార్డు <span className="text-amber-400">సచివాలయ సహాయ వేదిక</span></>
                  ) : (
                    <>Andhra Pradesh Village/Ward <span className="text-amber-400">Sachivalayam Support</span></>
                  )}
                </h1>
                <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                  {language === "te" ? (
                    "గ్రామ మరియు పట్టణ ప్రాంత పౌరుల గడప వద్దకే 540 పైగా పౌర సేవలు, సంక్షేమ పథకాల అర్హతలు, అధికారిక ధృవీకరణ పత్రాలు మరియు ప్రజా ఫిర్యాదుల పరిష్కారం కొరకు ఏర్పాటు చేసిన విప్లవాత్మక డిజిటల్ వ్యవస్థ."
                  ) : (
                    "Empowering rural and urban citizens to directly access 540+ civic services, check eligible welfare schemes, apply for essential certificates, register grievances, and track applications."
                  )}
                </p>

                {/* Dashboard Unified Search bar */}
                <div className="pt-2 max-w-xl relative">
                  <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-1.5 border border-slate-200 dark:border-slate-800 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                    <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                    <input
                      type="text"
                      className="w-full bg-transparent border-0 ring-0 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none text-sm py-2 px-3 focus:ring-0"
                      placeholder={language === "te" ? "సంక్షేమ పథకాలు (రైతు భరోసా, అమ్మఒడి) లేదా ధృవీకరణ పత్రాల వివరాలను శోధించండి..." : "Search Welfare Schemes (Rythu Bharosa, Ammavodi) or Certificate details..."}
                      value={globalSearch}
                      onChange={(e) => {
                        setGlobalSearch(e.target.value);
                        setIsSearchFocused(true);
                      }}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                    />
                    {isSearching ? (
                      <Loader2 className="w-5 h-5 text-indigo-500 animate-spin mr-3 shrink-0" />
                    ) : globalSearch ? (
                      <button
                        onClick={() => {
                          setGlobalSearch("");
                          setDebouncedSearchQuery("");
                        }}
                        className="p-1 text-slate-400 hover:text-slate-600 mr-2 text-xs font-semibold cursor-pointer shrink-0"
                      >
                        {language === "te" ? "రద్దు చేయండి" : "Clear"}
                      </button>
                    ) : null}
                  </div>

                  {/* Suggestions Dropdown Overlay */}
                  {isSearchFocused && globalSearch.trim() && (
                    <div className="absolute left-0 right-0 z-50 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden max-h-80 overflow-y-auto">
                      {isSearching ? (
                        <div className="p-4 flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
                          <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                          <span>{language === "te" ? "సిస్టమ్ డేటాబేస్‌లను విశ్లేషిస్తోంది..." : "Analyzing system databases..."}</span>
                        </div>
                      ) : searchResults.total === 0 ? (
                        <div className="p-4 text-center text-slate-500 dark:text-slate-450 text-xs">
                          {language === "te" ? "ఫలితాలు ఏవీ కనుగొనబడలేదు" : "No suggestions found matching query."}
                        </div>
                      ) : (
                        <div className="py-2 divide-y divide-slate-100 dark:divide-slate-800 select-none">
                          {(() => {
                            const suggestions: {
                              title: string;
                              category: string;
                              action: () => void;
                              icon: React.ReactNode;
                            }[] = [];

                            // Aggregate matching schemas up to 2
                            searchResults.schemes.slice(0, 2).forEach(s => {
                              suggestions.push({
                                title: s.name,
                                category: language === "te" ? "సంక్షేమ పథకం" : "Welfare Scheme",
                                icon: <BookOpen className="w-4 h-4 text-blue-500" />,
                                action: () => {
                                  setActiveTab("schemes");
                                  setSelectedScheme(s);
                                  setIsApplyingScheme(false);
                                  setIsSearchFocused(false);
                                }
                              });
                            });

                            // Aggregate matching certificates up to 2
                            searchResults.certificates.slice(0, 2).forEach(c => {
                              suggestions.push({
                                title: c.name,
                                category: language === "te" ? "ధృవీకరణ పత్రం" : "Certificate",
                                icon: <FileText className="w-4 h-4 text-emerald-500" />,
                                action: () => {
                                  setActiveTab("certificates");
                                  setSelectedCert(c);
                                  setIsApplyingCert(false);
                                  setIsSearchFocused(false);
                                }
                              });
                            });

                            // Aggregate matching services up to 1
                            searchResults.services.slice(0, 1).forEach(dept => {
                              suggestions.push({
                                title: dept.title,
                                category: language === "te" ? "సచివాలయ సేవ" : "Sachivalayam Service",
                                icon: <Landmark className="w-4 h-4 text-amber-500" />,
                                action: () => {
                                  setActiveTab("services");
                                  setSelectedServiceDept(dept.id);
                                  setIsSearchFocused(false);
                                  setTimeout(() => {
                                    const element = document.getElementById(`services-dept-${dept.id}`);
                                    if (element) {
                                      element.scrollIntoView({ behavior: "smooth", block: "start" });
                                    }
                                  }, 150);
                                }
                              });
                            });

                            // Aggregate matching grievance categories up to 1
                            searchResults.grievanceCats.slice(0, 1).forEach(cat => {
                              suggestions.push({
                                title: language === "te" ? cat.nameTe : cat.nameEn,
                                category: language === "te" ? "ఫిర్యాదు నమోదు" : "Register Grievance",
                                icon: <ShieldAlert className="w-4 h-4 text-red-500" />,
                                action: () => {
                                  setActiveTab("grievances");
                                  setGrievanceCategory(cat.id);
                                  setIsSearchFocused(false);
                                }
                              });
                            });

                            // Aggregate matching AI queries up to 1
                            searchResults.aiQueries.slice(0, 1).forEach(ai => {
                              suggestions.push({
                                title: language === "te" ? ai.titleTe : ai.titleEn,
                                category: language === "te" ? "AI మార్గదర్శకత్వం" : "AI Inquiries",
                                icon: <MessageSquare className="w-4 h-4 text-indigo-500" />,
                                action: () => {
                                  setActiveTab("ai-assistant");
                                  handleSendMessage(ai.q);
                                  setIsSearchFocused(false);
                                }
                              });
                            });

                            // Aggregate matching contacts up to 1
                            searchResults.contacts.slice(0, 1).forEach(con => {
                              suggestions.push({
                                title: language === "te" ? con.nameTe : con.nameEn,
                                category: language === "te" ? "అధికారిక కాంటాక్ట్" : "Official Helpline",
                                icon: <Phone className="w-4 h-4 text-slate-500" />,
                                action: () => {
                                  setActiveTab("contact");
                                  setIsSearchFocused(false);
                                }
                              });
                            });

                            // Aggregate matching citizen applications up to 1
                            searchResults.applications.slice(0, 1).forEach(app => {
                              suggestions.push({
                                title: `${app.schemeName} (${app.id})`,
                                category: language === "te" ? "నా అప్లికేషన్" : "My Application",
                                icon: <FileSpreadsheet className="w-4 h-4 text-violet-500" />,
                                action: () => {
                                  setActiveTab("my-applications");
                                  setSelectedTrackAppId(app.id);
                                  setIsSearchFocused(false);
                                }
                              });
                            });

                            return suggestions.slice(0, 5).map((sug, i) => (
                              <div
                                key={i}
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  sug.action();
                                }}
                                className="px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center justify-between cursor-pointer transition text-xs"
                              >
                                <div className="flex items-center gap-3">
                                  {sug.icon}
                                  <div>
                                    <span className="font-bold text-slate-800 dark:text-slate-150 block max-w-[200px] sm:max-w-xs truncate">
                                      {sug.title}
                                    </span>
                                    <span className="text-[10px] text-slate-400 font-medium">
                                      {sug.category}
                                    </span>
                                  </div>
                                </div>
                                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 opacity-60" />
                              </div>
                            ));
                          })()}
                        </div>
                      )}
                    </div>
                  )}

                  {globalSearch && (
                    <p className="text-xs text-amber-305 mt-2 ml-1">
                      {language === "te" ? "మీ శోధనకు సరిపోలిన ఫలితాలు కింద చూపబడుతున్నాయి." : "Showing matches below based on your search query."}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Access Grid Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
              <button
                onClick={() => { setActiveTab("my-applications"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-violet-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400 flex items-center justify-center mb-3">
                  <FileSpreadsheet className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">{language === "te" ? "నా దరఖాస్తులు" : "My Applications"}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "స్థితి మరియు పురోగతి" : "Status & Progress"}</span>
              </button>

              <button
                onClick={() => { setActiveTab("services"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 flex items-center justify-center mb-3">
                  <Landmark className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">{language === "te" ? "సచివాలయ సేవలు" : "Sachivalayam Services"}</span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "540+ పౌర సేవలు" : "540+ Public Services"}</span>
              </button>

              <button
                onClick={() => { setActiveTab("schemes"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 flex items-center justify-center mb-3">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">
                  {language === "te" ? "సామాజిక సంక్షేమ పథకాలు" : "Social Welfare Schemes"}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "అర్హతలు & మార్గదర్శకాలు" : "Eligibility & Guidelines"}</span>
              </button>

              <button
                onClick={() => { setActiveTab("certificates"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 flex items-center justify-center mb-3">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">
                  {language === "te" ? "గ్రామ & వార్డు అధికారిక ధృవీకరణ పత్రాలు" : "Grama & Ward Certificate Issuances"}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "పత్రాలు & ఫీజులు" : "Documents & Fees"}</span>
              </button>

              <button
                onClick={() => { setActiveTab("grievances"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-red-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 flex items-center justify-center mb-3">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">
                  {language === "te" ? "స్పందన పౌర ఫిర్యాదుల డెస్క్" : "Spandana Citizen Grievance Desk"}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "సమస్యలను నమోదు చేయండి" : "Lodge Complaints"}</span>
              </button>

              <button
                onClick={() => { setActiveTab("ai-assistant"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 flex items-center justify-center mb-3">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">
                  {language === "te" ? "AI పౌర సహాయక చాట్‌బాట్" : "AI Citizen Helpdesk Chatbot"}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "తక్షణ సలహాలు" : "Instant Support"}</span>
              </button>

              <button
                onClick={() => { setActiveTab("contact"); setGlobalSearch(""); }}
                className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-slate-500 hover:shadow-md cursor-pointer transition-all duration-150 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-705 dark:bg-slate-800 dark:text-slate-350 flex items-center justify-center mb-3">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 text-xs tracking-tight">
                  {language === "te" ? "మండల సంప్రదింపులు & హెల్ప్‌లైన్ డైరెక్టరీ" : "Mandal Contact & Helpline Directory"}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{language === "te" ? "హెల్ప్‌లైన్లు & ఆఫీసులు" : "Helplines & Offices"}</span>
              </button>
            </div>

            {/* Conditionally Display Global Search Results if query exists */}
            {globalSearch ? (
              <div className="bg-white dark:bg-slate-900 border p-6 rounded-2xl border-slate-200 dark:border-slate-800 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                      {language === "te" ? `శోధన ఫలితాలు: "${globalSearch}"` : `Search Results for "${globalSearch}"`}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {language === "te" ? "సచివాలయ సేవలు, పథకాలు, ధృవీకరణ పత్రాలు మరియు కాంటాక్టులలో శోధిస్తోంది." : "Searching through global citizen records, welfare criteria, and active applications."}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setGlobalSearch("");
                      setDebouncedSearchQuery("");
                    }}
                    className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-bold cursor-pointer"
                  >
                    {language === "te" ? "శోధనను క్లియర్ చేయండి" : "Clear Results"}
                  </button>
                </div>

                {/* Categories Tab Filter for Results */}
                {searchResults.total > 0 && (
                  <div className="flex flex-wrap gap-1.5 pb-2">
                    {[
                      { id: "all", labelEn: "All Results", labelTe: "అన్ని ఫలితాలు", cnt: searchResults.total },
                      { id: "services", labelEn: "Sachivalayam Services", labelTe: "సచివాలయ సేవలు", cnt: searchResults.services.length },
                      { id: "schemes", labelEn: "Social Welfare Schemes", labelTe: "సామాజిక సంక్షేమ పథకాలు", cnt: searchResults.schemes.length },
                      { id: "certificates", labelEn: "Grama & Ward Certificate Issuances", labelTe: "గ్రామ & వార్డు అధికారిక ధృవీకరణ పత్రాలు", cnt: searchResults.certificates.length },
                      { id: "grievances", labelEn: "Spandana Citizen Grievance Desk", labelTe: "స్పందన పౌర ఫిర్యాదుల డెస్క్", cnt: searchResults.grievanceCats.length + searchResults.userGrievances.length },
                      { id: "ai-assistant", labelEn: "AI Citizen Helpdesk Chatbot", labelTe: "AI పౌర సహాయక చాట్‌బాట్", cnt: searchResults.aiQueries.length },
                      { id: "contacts", labelEn: "Mandal Contact & Helpline Directory", labelTe: "మండల సంప్రదింపులు & హెల్ప్‌లైన్ డైరెక్టరీ", cnt: searchResults.contacts.length },
                      { id: "applications", labelEn: "My Applications", labelTe: "నా దరఖాస్తులు", cnt: searchResults.applications.length }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setSearchCategoryFilter(tab.id)}
                        className={`text-xs px-3 py-1.5 rounded-full font-bold transition flex items-center gap-1.5 cursor-pointer ${
                          searchCategoryFilter === tab.id
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-300 hover:bg-slate-205 dark:hover:bg-slate-700/60"
                        }`}
                      >
                        <span>{language === "te" ? tab.labelTe : tab.labelEn}</span>
                        {tab.cnt > 0 && (
                          <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                            searchCategoryFilter === tab.id ? "bg-indigo-500 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200"
                          }`}>{tab.cnt}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {isSearching ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="relative inline-block">
                      <Loader2 className="w-10 h-10 text-indigo-650 animate-spin mx-auto" />
                      <div className="absolute inset-0 w-10 h-10 rounded-full border-2 border-indigo-200 animate-ping opacity-20"></div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                        {language === "te" ? "సివిల్ డేటాబేస్‌లను విశ్లేషిస్తోంది..." : "Scanning civic records..."}
                      </p>
                      <p className="text-xs text-slate-450">
                        {language === "te" ? "దయచేసి వేచి ఉండండి, తాజా మరియు ధృవీకరించిన లభ్యతను సరిపోలుస్తోంది." : "Polling 540+ Sachivalayam services, volunteer sectors, and active rules."}
                      </p>
                    </div>
                  </div>
                ) : searchResults.total === 0 ? (
                  <div className="py-12 bg-slate-50 dark:bg-slate-950/40 p-6 rounded-3xl border border-dashed border-slate-250 dark:border-slate-850 flex flex-col justify-center items-center text-center space-y-4">
                    <div className="bg-red-50 dark:bg-red-955/20 text-red-550 rounded-full p-3 border border-red-105/40">
                      <HelpCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-extrabold text-slate-800 dark:text-white text-base">
                        {language === "te" ? `"${globalSearch}" కి సరిపోలిన వివరాలు ఇక్కడ లేవు` : `No direct database results for "${globalSearch}"`}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                        {language === "te" 
                          ? "మీరు శోధించిన పదానికి సంబంధించి ఎటువంటి ప్రత్యక్ష సేవలు లభ్యం కాలేదు. సహాయం కోసం మా AI అసిస్టెంట్‌ని అడగండి." 
                          : "We couldn't locate any direct matches with those keywords. You can immediately feed this inquiry into our integrated AI Assistant powered by Gemini!"}
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        onClick={() => {
                          setActiveTab("ai-assistant");
                          handleSendMessage(`Tell me about eligibility criteria or general documentation requirements for ${globalSearch}`);
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-xs transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        {language === "te" ? `AI ని అడగండి` : `Ask AI Assistant about "${globalSearch}"`}
                      </button>
                      <button
                        onClick={() => {
                          setGlobalSearch("");
                          setDebouncedSearchQuery("");
                        }}
                        className="bg-white dark:bg-slate-800 border hover:bg-slate-50 dark:hover:bg-slate-705 text-slate-700 dark:text-slate-200 font-bold text-xs py-2 px-4 rounded-xl shadow-xs transition duration-150 cursor-pointer"
                      >
                        {language === "te" ? "శోధనను రద్దు చేయండి" : "Reset Search"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8 animate-fade-in">
                    {/* A. Welfare Schemes */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "schemes") && searchResults.schemes.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <BookOpen className="w-4 h-4 text-blue-605" />
                          <h4 className="text-xs font-extrabold text-blue-800 dark:text-blue-450 uppercase tracking-widest">
                            {language === "te" ? "సంక్షేమ పథకాలు" : "Welfare Schemes"} ({searchResults.schemes.length})
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResults.schemes.map(sch => (
                            <div key={sch.id} className="p-5 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex flex-col justify-between hover:shadow-xs transition">
                              <div className="space-y-2">
                                <span className="inline-block text-[10px] py-0.5 px-2 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full font-bold uppercase tracking-wider">{sch.category}</span>
                                <h5 className="font-extrabold text-slate-800 dark:text-white text-sm">
                                  <HighlightText text={sch.name} search={debouncedSearchQuery} />
                                </h5>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                                  <HighlightText text={sch.description} search={debouncedSearchQuery} />
                                </p>
                              </div>
                              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/80 mt-4 flex justify-between items-center text-xs">
                                <span className="font-mono text-[10px] bg-white dark:bg-slate-900 font-bold px-2 py-0.5 rounded border dark:border-slate-800 text-slate-550 dark:text-slate-400">{sch.budget}</span>
                                <button
                                  onClick={() => {
                                    setActiveTab("schemes");
                                    setSelectedScheme(sch);
                                    setIsApplyingScheme(true);
                                  }}
                                  className="text-xs bg-blue-700 hover:bg-blue-800 text-white font-bold py-1.5 px-3.5 rounded-lg cursor-pointer transition flex items-center gap-1 shadow-xs"
                                >
                                  <span>{language === "te" ? "దరఖాస్తు చేసుకోండి" : "Apply Now"}</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* B. Certificate Services */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "certificates") && searchResults.certificates.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <FileText className="w-4 h-4 text-emerald-600" />
                          <h4 className="text-xs font-extrabold text-emerald-800 dark:text-emerald-400 uppercase tracking-widest">
                            {language === "te" ? "అధికారిక ధృవీకరణ పత్రాలు" : "Certificate Issuance Support"} ({searchResults.certificates.length})
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResults.certificates.map(cert => (
                            <div key={cert.id} className="p-5 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex flex-col justify-between hover:shadow-xs transition">
                              <div className="space-y-2">
                                <span className="inline-block text-[10px] py-0.5 px-2 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full font-bold uppercase tracking-wider">{language === "te" ? "సర్టిఫికెట్" : "Document Issued"}</span>
                                <h5 className="font-extrabold text-slate-800 dark:text-white text-sm">
                                  <HighlightText text={cert.name} search={debouncedSearchQuery} />
                                </h5>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                                  <HighlightText text={cert.description} search={debouncedSearchQuery} />
                                </p>
                              </div>
                              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/80 mt-4 flex justify-between items-center text-xs">
                                <div className="space-y-0.5">
                                  <span className="block font-bold text-slate-700 dark:text-slate-300 text-[10px]">{language === "te" ? `రుసుము: ${cert.fee}` : `Application Fee: ${cert.fee}`}</span>
                                  <span className="block text-[9px] text-slate-400 font-medium">{language === "te" ? `గడువు: ${cert.processingTime}` : `Processing SLA: ${cert.processingTime}`}</span>
                                </div>
                                <button
                                  onClick={() => {
                                    setActiveTab("certificates");
                                    setSelectedCert(cert);
                                    setIsApplyingCert(true);
                                  }}
                                  className="text-xs bg-emerald-650 hover:bg-emerald-750 text-white font-bold py-1.5 px-3.5 rounded-lg cursor-pointer transition flex items-center gap-1 shadow-xs"
                                >
                                  <span>{language === "te" ? "ధృవీకరణ తీసుకోండి" : "Request Certificate"}</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* C. Sachivalayam Services */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "services") && searchResults.services.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <Landmark className="w-4 h-4 text-amber-600" />
                          <h4 className="text-xs font-extrabold text-amber-800 dark:text-amber-400 uppercase tracking-widest">
                            {language === "te" ? "సచివాలయ సేవలు" : "Sachivalayam Core Departments"} ({searchResults.services.length})
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResults.services.map(dept => (
                            <div key={dept.id} className="p-5 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex flex-col justify-between hover:shadow-xs transition">
                              <div className="space-y-2">
                                <span className="inline-block text-[10px] py-0.5 px-2 bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-full font-bold uppercase tracking-wider">{language === "te" ? "ప్రభుత్వ విభాగం" : "Sachivalayam Department"}</span>
                                <h5 className="font-extrabold text-slate-800 dark:text-white text-sm">
                                  <HighlightText text={dept.title} search={debouncedSearchQuery} />
                                </h5>
                                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                                  <HighlightText text={dept.shortDescription} search={debouncedSearchQuery} />
                                </p>
                                {dept.features && (
                                  <div className="pt-1.5 space-y-1">
                                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{language === "te" ? "అనుబంధ సేవలు:" : "Linked Core Services:"}</span>
                                    <div className="flex flex-wrap gap-1">
                                      {dept.features.map((f, fi) => (
                                        <span key={fi} className="text-[9px] bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-350 px-2 py-0.5 rounded border border-slate-150 dark:border-slate-800 font-medium">
                                          <HighlightText text={f.name} search={debouncedSearchQuery} />
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-850 mt-4 flex justify-between items-center text-xs">
                                <span className="text-[10px] text-slate-400 font-medium leading-none">{language === "te" ? `కార్డినేటర్: ${dept.departmentCoordinator}` : `Coordinator: ${dept.departmentCoordinator}`}</span>
                                <button
                                  onClick={() => {
                                    setActiveTab("services");
                                    setSelectedServiceDept(dept.id);
                                    setTimeout(() => {
                                      const element = document.getElementById(`services-dept-${dept.id}`);
                                      if (element) {
                                        element.scrollIntoView({ behavior: "smooth", block: "start" });
                                      }
                                    }, 150);
                                  }}
                                  className="text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border dark:border-slate-700/60 font-bold py-1.5 px-3.5 rounded-lg cursor-pointer transition flex items-center gap-1 shadow-xs"
                                >
                                  <span>{language === "te" ? "పరిశీలించండి" : "Explore Services"}</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* D. Grievances and Filed Tickets */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "grievances") && (searchResults.grievanceCats.length > 0 || searchResults.userGrievances.length > 0) && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <ShieldAlert className="w-4 h-4 text-red-650" />
                          <h4 className="text-xs font-extrabold text-red-800 dark:text-red-400 uppercase tracking-widest">
                            {language === "te" ? "ప్రజా ఫిర్యాదులు & నమోదు సమస్యలు" : "Grievance Portals & Filed Tickets"} ({searchResults.grievanceCats.length + searchResults.userGrievances.length})
                          </h4>
                        </div>

                        {/* 1. Grievance Categories to register */}
                        {searchResults.grievanceCats.length > 0 && (
                          <div className="space-y-2.5">
                            <h5 className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">{language === "te" ? "కొత్త ఫిర్యాదు నమోదు విషయాలు" : "File a Complaint under Category"}</h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {searchResults.grievanceCats.map(cat => (
                                <div key={cat.id} className="p-4 bg-red-50/10 dark:bg-red-955/10 rounded-2xl border border-red-100 dark:border-red-900/10 flex flex-col justify-between hover:shadow-xs transition">
                                  <div className="space-y-1.5">
                                    <span className="text-[9px] bg-red-500/10 text-red-600 dark:text-red-355 px-2 py-0.5 rounded font-bold uppercase tracking-wider">{language === "te" ? "పౌర సమస్య" : "Civic Complaint Category"}</span>
                                    <h6 className="font-extrabold text-slate-800 dark:text-white text-xs">
                                      {language === "te" ? <HighlightText text={cat.nameTe} search={debouncedSearchQuery} /> : <HighlightText text={cat.nameEn} search={debouncedSearchQuery} />}
                                    </h6>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                      {language === "te" ? <HighlightText text={cat.descTe} search={debouncedSearchQuery} /> : <HighlightText text={cat.descEn} search={debouncedSearchQuery} />}
                                    </p>
                                  </div>
                                  <div className="pt-3 border-t border-red-505/10 mt-3 flex justify-end">
                                    <button
                                      onClick={() => {
                                        setActiveTab("grievances");
                                        setGrievanceCategory(cat.id);
                                      }}
                                      className="text-[10px] bg-red-650 hover:bg-red-700 text-white font-extrabold py-1.5 px-3 rounded-lg cursor-pointer transition flex items-center gap-1 shadow-xs"
                                    >
                                      <span>{language === "te" ? "ఫిర్యాదు చేయండి" : "File Report"}</span>
                                      <ChevronRight className="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* 2. User's Submitted Grievances matching */}
                        {searchResults.userGrievances.length > 0 && (
                          <div className="space-y-2.5 pt-2">
                            <h5 className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">{language === "te" ? "నా సమర్పించిన ఫిర్యాదులు" : "My Active Grievance Tickets"}</h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {searchResults.userGrievances.map(g => (
                                <div key={g.id} className="p-4 bg-white dark:bg-slate-905 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:shadow-xs transition">
                                  <div className="space-y-1.5">
                                    <div className="flex justify-between items-center">
                                      <span className="text-[9px] font-mono font-bold text-slate-400">{g.id}</span>
                                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                        g.status === "Resolved" ? "bg-emerald-100 text-emerald-805 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-amber-100 text-amber-805 dark:bg-amber-950/40 dark:text-amber-400"
                                      }`}>
                                        {language === "te" ? translateGrievanceStatus(g.status) : g.status}
                                      </span>
                                    </div>
                                    <h6 className="font-extrabold text-slate-800 dark:text-white text-xs">
                                      <HighlightText text={g.category} search={debouncedSearchQuery} />
                                    </h6>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                                      <HighlightText text={g.description} search={debouncedSearchQuery} />
                                    </p>
                                  </div>
                                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 mt-3 flex justify-end">
                                    <button
                                      onClick={() => {
                                        setActiveTab("grievances");
                                      }}
                                      className="text-[10px] bg-slate-100 dark:bg-slate-805 hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-extrabold py-1 px-3 rounded text-center transition cursor-pointer"
                                    >
                                      {language === "te" ? "ఫిర్యాదు ట్రాక్ చేయండి" : "Track Status"}
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* E. AI Citizen Assistant Inquiries */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "ai-assistant") && searchResults.aiQueries.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <MessageSquare className="w-4 h-4 text-indigo-600" />
                          <h4 className="text-xs font-extrabold text-indigo-800 dark:text-indigo-400 uppercase tracking-widest">
                            {language === "te" ? "నా AI సహాయకుడు శీఘ్ర ప్రశ్నలు" : "AI Citizen Guidance Inquiries"} ({searchResults.aiQueries.length})
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResults.aiQueries.map((ai, index) => (
                            <div key={index} className="p-4 bg-indigo-50/10 dark:bg-indigo-955/15 rounded-2xl border border-indigo-100 dark:border-indigo-900/20 flex flex-col justify-between hover:shadow-xs transition">
                              <div className="space-y-1.5">
                                <span className="text-[9px] bg-indigo-550/10 text-indigo-600 dark:text-indigo-300 px-2 py-0.5 rounded font-bold uppercase tracking-wider">{language === "te" ? "ధృవీకరించబడిన LLM నమూనాలు" : "AI Guidance Topic"}</span>
                                <h5 className="font-extrabold text-slate-800 dark:text-white text-xs">
                                  {language === "te" ? <HighlightText text={ai.titleTe} search={debouncedSearchQuery} /> : <HighlightText text={ai.titleEn} search={debouncedSearchQuery} />}
                                </h5>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                  {language === "te" ? <HighlightText text={ai.descTe} search={debouncedSearchQuery} /> : <HighlightText text={ai.descEn} search={debouncedSearchQuery} />}
                                </p>
                              </div>
                              <div className="pt-3 border-t border-indigo-100/50 dark:border-indigo-900/10 mt-3 flex justify-end">
                                <button
                                  onClick={() => {
                                    setActiveTab("ai-assistant");
                                    handleSendMessage(ai.q);
                                  }}
                                  className="text-[10px] bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-1.5 px-3.5 rounded-lg cursor-pointer transition flex items-center gap-1 shadow-xs"
                                >
                                  <span>{language === "te" ? "AI ని అడగండి" : "Ask AI Assistant"}</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* F. Helplines & Support Contacts */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "contacts") && searchResults.contacts.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <Phone className="w-4 h-4 text-slate-600" />
                          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-300 uppercase tracking-widest">
                            {language === "te" ? "రక్షణ మరియు మద్దతు హెల్ప్‌లైన్లు" : "Mandal Support Helplines"} ({searchResults.contacts.length})
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResults.contacts.map((hp, index) => (
                            <div key={index} className="p-4 bg-slate-50/50 dark:bg-slate-950/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between hover:shadow-xs transition text-xs">
                              <div className="space-y-1.5">
                                <div className="flex justify-between items-start">
                                  <span className="text-[9px] bg-slate-100 dark:bg-slate-805 text-slate-600 dark:text-slate-350 px-2 py-0.5 rounded font-bold uppercase tracking-wider">{language === "te" ? "అధికారిక సంప్రదింపు" : "Helpline Channel"}</span>
                                </div>
                                <h5 className="font-extrabold text-slate-800 dark:text-slate-100">
                                  {language === "te" ? <HighlightText text={hp.nameTe} search={debouncedSearchQuery} /> : <HighlightText text={hp.nameEn} search={debouncedSearchQuery} />}
                                </h5>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                                  {language === "te" ? <HighlightText text={hp.descTe} search={debouncedSearchQuery} /> : <HighlightText text={hp.descEn} search={debouncedSearchQuery} />}
                                </p>
                              </div>
                              <div className="pt-3 border-t border-slate-200/40 dark:border-slate-800 mt-3 flex justify-between items-center gap-2">
                                <span className="font-mono text-sm font-extrabold text-slate-800 dark:text-white select-all">{hp.code}</span>
                                <a
                                  href={hp.type === "email" ? `mailto:${hp.code}` : `tel:${hp.code}`}
                                  className="text-[10px] bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-705 dark:text-slate-250 border dark:border-slate-700 font-extrabold py-1.5 px-3 rounded flex items-center gap-1.5 cursor-pointer"
                                >
                                  <span>{hp.type === "email" ? (language === "te" ? "ఈమెయిల్ పంపండి" : "Email Support") : (language === "te" ? "కాల్ చేయండి" : "Dial Now")}</span>
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* G. My Applications */}
                    {(searchCategoryFilter === "all" || searchCategoryFilter === "applications") && searchResults.applications.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                          <FileSpreadsheet className="w-4 h-4 text-violet-650" />
                          <h4 className="text-xs font-extrabold text-violet-850 dark:text-violet-400 uppercase tracking-widest">
                            {language === "te" ? "నా దరఖాస్తుల పురోగతి" : "My Applied Applications"} ({searchResults.applications.length})
                          </h4>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {searchResults.applications.map(app => (
                            <div key={app.id} className="p-4 bg-slate-50/55 dark:bg-slate-950/40 rounded-2xl border border-slate-200/60 dark:border-slate-850 flex flex-col justify-between hover:shadow-xs transition">
                              <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                  <span className="text-[9px] font-mono font-bold text-slate-500">{app.id}</span>
                                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                    app.status === "Approved" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300" : "bg-blue-50 text-blue-805 dark:bg-blue-955/40 dark:text-blue-300"
                                  }`}>
                                    {app.status}
                                  </span>
                                </div>
                                <h5 className="font-extrabold text-slate-800 dark:text-slate-100 text-xs">
                                  <HighlightText text={app.schemeName} search={debouncedSearchQuery} />
                                </h5>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                                  {language === "te" ? "దరఖాస్తుదారుడు: " : "Applicant Name: "} <HighlightText text={app.applicantName} search={debouncedSearchQuery} />
                                </p>
                              </div>
                              <div className="pt-3 border-t border-slate-200/40 dark:border-slate-805 mt-3 flex justify-end">
                                <button
                                  onClick={() => {
                                    setActiveTab("my-applications");
                                    setSelectedTrackAppId(app.id);
                                  }}
                                  className="text-[10px] bg-violet-605 hover:bg-violet-750 text-white font-extrabold py-1.5 px-3 rounded-lg cursor-pointer transition flex items-center gap-1 shadow-xs"
                                >
                                  <span>{language === "te" ? "ప్రోగ్రెస్ పరిశీలించండి" : "Track Progress"}</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <>
            {/* Village/Ward Sachivalayam Services Departments - Teaser Section */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6 shadow-xs animate-fade-in text-slate-800 dark:text-slate-100" id="home-services-teaser">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                <div>
                  <span className="text-[10px] bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider select-none">{language === "te" ? "పౌర-కేంద్రీకృత సేవలు" : "Citizen-Centric Services"}</span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 font-sans">{t.servicesTeaserTitle}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">{t.servicesTeaserSub}</p>
                </div>
                <button
                  onClick={() => { setActiveTab("services"); setTimeout(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, 100); }}
                  className="bg-blue-650 hover:bg-blue-700 text-white font-bold text-xs py-2 px-4 rounded-xl transition duration-155 flex items-center gap-1 shrink-0 shadow-xs cursor-pointer select-none"
                >
                  {t.viewAllServices} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 font-sans">
                {servicesData.map((dept) => {
                  const colors = DEPT_COLORS[dept.id] || DEPT_COLORS.revenue;
                  const renderIcon = () => {
                    const iconClasses = `w-6 h-6 ${colors.iconColor}`;
                    switch(dept.iconName) {
                      case "Landmark": return <Landmark className={iconClasses} />;
                      case "Construction": return <Construction className={iconClasses} />;
                      case "Sprout": return <Sprout className={iconClasses} />;
                      case "HeartPulse": return <HeartPulse className={iconClasses} />;
                      case "ShieldCheck": return <ShieldCheck className={iconClasses} />;
                      default: return <Landmark className={iconClasses} />;
                    }
                  };

                  return (
                    <div 
                      key={dept.id} 
                      className={`border border-slate-150 dark:border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all duration-305 bg-linear-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-950/40 group ${colors.borderHover} text-slate-800 dark:text-slate-100`}
                    >
                      <div className="space-y-3">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center border group-hover:scale-105 transition-transform duration-250 ${colors.iconBg} ${colors.iconBorder}`}>
                          {renderIcon()}
                        </div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-sm tracking-tight">{dept.title}</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal line-clamp-3">{dept.shortDescription}</p>
                      </div>

                      <button
                        onClick={() => {
                          setActiveTab("services");
                          setSelectedServiceDept(dept.id);
                          setTimeout(() => {
                            const element = document.getElementById(`services-dept-${dept.id}`);
                            if (element) {
                              element.scrollIntoView({ behavior: "smooth", block: "start" });
                            }
                          }, 150);
                        }}
                        className={`mt-4 w-full text-[10px] font-bold py-2 px-3 rounded-lg transition duration-200 uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer font-sans ${colors.btnStyle}`}
                      >
                        <span>{t.learnMore}</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Information Grid: Village volunteers and structure */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Box 1 */}
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between text-slate-800 dark:text-slate-100">
                <div className="space-y-3 font-sans">
                  <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-950/40 text-teal-700 dark:text-teal-350 flex items-center justify-center font-bold">
                    <User className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white">{language === "te" ? "గ్రామ వార్డు వాలంటీర్ వ్యవస్థ" : "Gram Ward Volunteer System"}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === "te" ? (
                      "ఈ వ్యవస్థలో ప్రతి వార్డ్ గ్రామంలో 50-100 ఇళ్లకు ఒక వాలంటీర్ ఉంటారు. వీరు మీ ఇంటి వద్దకే వచ్చి అర్హతలను పరిశీలించి సంక్షేమ పథకాలను అందజేస్తారు."
                    ) : (
                      "A dedicated volunteer covers every 50-100 households in the village. They verify your credentials and deliver welfare services directly to your doorstep."
                    )}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  {language === "te" ? "సేవల పంపిణీ చక్రం: నెలవారీ సమీక్షలు" : "Service Delivery Cycle: Monthly Checkups"}
                </div>
              </div>

              {/* Box 2 */}
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between text-slate-800 dark:text-slate-100">
                <div className="space-y-3 font-sans">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-350 flex items-center justify-center font-bold">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white">{language === "te" ? "ధృవీకరణ పత్రాల సూచిక" : "Interactive Service List"}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === "te" ? (
                      "మా వద్ద కుల, ఆదాయ, జనన ధృవీకరణ పత్రాలకు సంబంధించి అవసరమయ్యే సర్టిఫికెట్ల వివరాలు, అధికారిక ఫీజులు మరియు గడువులు స్పష్టంగా తెలుసుకోగలరు."
                    ) : (
                      "Our platform lists core certificates like Caste, Income, and Birth. View mandatory documents, official government times, fees, and validity criteria immediately before initiating claims."
                    )}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-[11px] text-blue-700 dark:text-blue-450 font-bold hover:underline cursor-pointer" onClick={() => setActiveTab("services")}>
                  {language === "te" ? "ధృవీకరణ పత్రాల వివరాలు వీక్షించండి →" : "Explore all certificates →"}
                </div>
              </div>

              {/* Box 3 */}
              <div className="p-6 bg-gradient-to-br from-amber-500/10 to-transparent dark:from-amber-500/5 rounded-2xl border border-amber-200/50 dark:border-amber-900/30 flex flex-col justify-between text-slate-800 dark:text-slate-100">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-350 flex items-center justify-center font-bold">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-800 dark:text-white">{language === "te" ? "స్మార్ట్ AI పౌర సహాయకుడు" : "Smart AI Citizen Q&A"}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                    {language === "te" ? (
                      "సమగ్ర గ్రామ సచివాలయ నిబంధనలతో అనుసంధానించబడిన మా AI చాట్‌బాట్ సేవ ద్వారా గడువులు, నియమ నిబంధనలు, ఆఫీస్ పనివేళలపై తక్షణ సహాయం పొందండి."
                    ) : (
                      "Our server-hosted AI Chatbot is integrated with the official Grama Sachivalayam rules guide. Receive instantaneous answers on deadlines, exceptions, guidelines, and office working schedules."
                    )}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-[11px] text-amber-700 dark:text-amber-450 font-bold hover:underline cursor-pointer" onClick={() => setActiveTab("ai-assistant")}>
                  {language === "te" ? "AI సహాయకునితో సంభాషించండి →" : "Connect to AI Chatbot →"}
                </div>
              </div>
            </div>

            {/* Operations & Tracker Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Submitted Applications & Service Updates */}
              <div className="lg:col-span-12 md:lg:col-span-5 space-y-6">
                
                {/* 1. ACTIVE APPLICATIONS & GRIEVANCES */}
                <div className="bg-white dark:bg-slate-900 border p-5 rounded-2xl border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-blue-600" />
                    {language === "te" ? "నా దరఖాస్తులు & ఫిర్యాదులు" : "My Applications & Grievances"}
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-4 font-sans">
                    {language === "te" ? "మీ సచివాలయ సేవలు మరియు సమస్యల తాజా తనిఖీ స్థితి" : "Latest processing status of your submitted requests"}
                  </p>

                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1 no-scrollbar">
                    {applications.length === 0 && grievances.length === 0 ? (
                      <div className="py-8 text-center text-slate-400 text-xs">
                        {language === "te" ? "ఎటువంటి దరఖాస్తులు లేదా ఫిర్యాదులు లేవు" : "No active applications or grievances found."}
                      </div>
                    ) : (
                      <>
                        {/* Applications List */}
                        {applications.map((app) => (
                          <div 
                            key={app.id} 
                            onClick={() => setSelectedTrackAppId(app.id)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer text-left ${
                              selectedTrackAppId === app.id 
                                ? "bg-blue-50/50 border-blue-300 dark:bg-blue-950/20 dark:border-blue-900/50" 
                                : "bg-slate-50 hover:bg-slate-100/55 border-slate-200 dark:bg-slate-800/20 dark:border-slate-800 dark:hover:bg-slate-800/40"
                            }`}
                          >
                            <div className="flex justify-between items-center gap-2 mb-1">
                              <span className="text-[10px] font-mono font-bold text-blue-700 dark:text-blue-400">{app.id}</span>
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                app.status === "Approved" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                                app.status === "Rejected" ? "bg-red-500/10 text-red-650 dark:text-red-400" :
                                app.status === "Under Verification" ? "bg-amber-500/10 text-amber-600 dark:text-amber-450" : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                              }`}>
                                {app.status}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{app.itemName}</h4>
                            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                              <span>{language === "te" ? "దరఖాస్తు" : "Application"}</span>
                              <span>{app.dateApplied}</span>
                            </div>
                          </div>
                        ))}

                        {/* Grievances List */}
                        {grievances.map((grv) => (
                          <div 
                            key={grv.id} 
                            className="p-3 rounded-xl border bg-slate-50 border-slate-200 dark:bg-slate-800/20 dark:border-slate-800 space-y-2 text-left"
                          >
                            <div className="flex justify-between items-center gap-2">
                              <span className="text-[10px] font-mono font-bold text-red-700 dark:text-red-455">{grv.id}</span>
                              <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                                grv.status === "Approved" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-455" :
                                grv.status === "Rejected" ? "bg-red-500/10 text-red-600 dark:text-red-400" :
                                grv.status === "Under Verification" ? "bg-amber-500/10 text-amber-600" : "bg-blue-500/10 text-blue-600 dark:text-blue-450"
                              }`}>
                                {grv.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-605 dark:text-slate-400 line-clamp-2 bg-white dark:bg-slate-900/40 p-2 rounded border border-slate-150 dark:border-slate-850 italic">
                              "{grv.description}"
                            </p>
                            <div className="text-[10px] text-slate-555 p-1.5 bg-slate-100 dark:bg-slate-850 rounded">
                              <span className="font-bold text-slate-400 block text-[9px] uppercase">LATEST REVIEW REMARK:</span>
                              <span className="text-slate-600 dark:text-slate-350">{grv.remarks}</span>
                            </div>
                            <div className="flex items-center justify-between text-[10px] text-slate-450 mt-1">
                              <span>{language === "te" ? "ఫిర్యాదు" : "Spandana Grievance"}</span>
                              <span>{grv.dateSubmitted}</span>
                            </div>
                            <div className="pt-3 border-t border-slate-150 flex items-center justify-between">
                              <button
                                onClick={() => setActiveTab("grievances")}
                                className="inline-flex items-center gap-1 text-xs text-blue-700 font-bold hover:underline cursor-pointer"
                              >
                                View Desk &rarr;
                              </button>
                              <div>
                                {deletingGrievanceId === grv.id ? (
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      onClick={() => handleDeleteGrievance(grv.id)}
                                      className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer"
                                    >
                                      Confirm
                                    </button>
                                    <button
                                      onClick={() => setDeletingGrievanceId(null)}
                                      className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setDeletingGrievanceId(grv.id)}
                                    className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold transition-all inline-flex items-center gap-1 cursor-pointer hover:text-red-700"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Delete</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>

                {/* 2. VILLAGE/WARD SACIVALAYAM SERVICE UPDATES & NOTICES */}
                <div className="bg-white dark:bg-slate-900 border p-5 rounded-2xl border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-1">
                    <Megaphone className="w-4 h-4 text-emerald-600" />
                    {language === "te" ? "గ్రామ సచివాలయం సేవా నోటిఫికేషన్లు" : "Sachivalayam Service Updates"}
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-4">{language === "te" ? "తాజా సేవా సమాచారం మరియు నోటీసులు" : "Official notification desk and SLA updates"}</p>
                  
                  <div className="space-y-4">
                    <div className="flex gap-2.5 text-xs border-l-2 border-emerald-500 pl-3">
                      <div className="space-y-1">
                        <span className="inline-block text-[8px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.2 rounded font-extrabold uppercase tracking-wider">NEW SLA TARGET</span>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200">{language === "te" ? "స్పందన పరిష్కార సమయం తగ్గింపు" : "Grievance Redressal SLA Reduced to 48 Hrs"}</h4>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{language === "te" ? "అన్ని త్రాగునీరు మరియు పారిశుద్ధ్య ఫిర్యాదుల పరిష్కారం 48 గంటల్లో పూర్తి కావాలి." : "All water supply & local hygiene disputes must be legally resolved within 48 clock hours."}</p>
                      </div>
                    </div>

                    <div className="flex gap-2.5 text-xs border-l-2 border-blue-500 pl-3">
                      <div className="space-y-1">
                        <span className="inline-block text-[8px] bg-blue-500/10 text-blue-700 dark:text-blue-400 px-1.5 py-0.2 rounded font-extrabold uppercase tracking-wider">WELFARE CAMPAIGN</span>
                        <h4 className="font-bold text-slate-805 dark:text-slate-200">{language === "te" ? "ఈ-కెవైసి ప్రక్రియ గడువు పొడిగింపు" : "YSR Pension e-KYC Verification Open"}</h4>
                        <p className="text-[11px] text-slate-550 dark:text-slate-400 leading-relaxed">{language === "te" ? "పింఛను లబ్ధిదారులు ఈ నెల 15వ తేదీలోపు సచివాలయంలో ఎస్-కెవైసి పూర్తి చేయాలి." : "Local pension claimants must verify biometrics at Secretariat before 15th of current calendar month."}</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div> {/* Closes Left Column */}

              {/* Right Column: Interactive App Tracking Module */}
              <div className="lg:col-span-7">
                {/* INTERACTIVE APPLICATION STATUS TRACKER */}
                <div className="bg-white dark:bg-slate-900 border p-6 rounded-2xl border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 font-sans">
                  {(() => {
                    const activeId = selectedTrackAppId || (applications.length > 0 ? applications[0].id : null);
                    if (!activeId) {
                      return (
                        <div className="py-12 text-center text-slate-400 text-sm animate-pulse">
                          {language === "te" ? "ట్రాక్ చేయడానికి ఒక దరఖాస్తును ఎంచుకోండి" : "Select an application from the left pane to track its live processing timeline."}
                        </div>
                      );
                    }
                    const activeApp = applications.find(a => a.id === activeId);
                    if (!activeApp) {
                      return (
                        <div className="py-12 text-center text-slate-400 text-sm">
                          {language === "te" ? "దరఖాస్తు కనుగొనబడలేదు" : "Application details could not be found."}
                        </div>
                      );
                    }

                    return (
                      <div className="space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">DEPARTMENT APPLICATION ID</span>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-white font-mono flex items-center gap-2">
                              <CheckCircle2 className="w-5 h-5 text-blue-600" />
                              {activeApp.id}
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">{activeApp.itemName}</p>
                          </div>
                          <div className="space-y-1 sm:text-right">
                            <span className="text-[11px] text-slate-400 block">Current Status:</span>
                            <span className={`inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-bold ${
                              activeApp.status === "Approved" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-350" :
                              activeApp.status === "Rejected" ? "bg-red-100 text-red-800 dark:bg-red-955/40 dark:text-red-350" :
                              activeApp.status === "Under Verification" ? "bg-amber-100 text-amber-805 dark:bg-amber-950/40 dark:text-amber-350" : "bg-blue-100 text-blue-800 dark:bg-blue-955/40 dark:text-blue-350"
                            }`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${
                                activeApp.status === "Approved" ? "bg-emerald-500" :
                                activeApp.status === "Rejected" ? "bg-red-500" :
                                activeApp.status === "Under Verification" ? "bg-amber-500" : "bg-blue-500"
                              }`}></span>
                              {activeApp.status}
                            </span>
                          </div>
                        </div>

                        {/* Real-time Timeline Steps */}
                        <div className="space-y-4 font-sans">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Processing Steps</h4>
                          <div className="relative pl-6 space-y-5 border-l border-slate-200 dark:border-slate-800">
                            
                            {/* Step 1 */}
                            <div className="relative group">
                              <span className="absolute -left-[33px] top-1.5 w-4.5 h-4.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 shadow-xs flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                              </span>
                              <div className="text-xs">
                                <p className="font-bold text-slate-800 dark:text-slate-200">Application Submitted & Registered</p>
                                <p className="text-slate-400 text-[11px]">Timestamp: {activeApp.dateApplied || "Recent"}</p>
                              </div>
                            </div>

                            {/* Step 2 */}
                            <div className="relative group">
                              <span className={`absolute -left-[33px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-white dark:border-slate-900 shadow-xs flex items-center justify-center ${
                                ["Under Verification", "Approved", "Rejected"].includes(activeApp.status) 
                                  ? "bg-emerald-500" 
                                  : activeApp.status === "Pending"
                                    ? "bg-amber-400 animate-pulse"
                                    : "bg-slate-200 dark:bg-slate-700"
                              }`}>
                                {["Under Verification", "Approved", "Rejected"].includes(activeApp.status) && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                              </span>
                              <div className="text-xs">
                                <p className="font-bold text-slate-800 dark:text-slate-200">VRO Field Review Verification</p>
                                <p className="text-slate-400 text-[11px]">
                                  {activeApp.status === "Pending" ? "Assigned to Ward Coordinator for Field Survey Inquiry." : "Verification Complete. Satisfactory report uploaded."}
                                </p>
                              </div>
                            </div>

                            {/* Step 3 */}
                            <div className="relative group font-sans">
                              <span className={`absolute -left-[33px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-white dark:border-slate-900 shadow-xs flex items-center justify-center ${
                                activeApp.status === "Approved" ? "bg-emerald-500" :
                                activeApp.status === "Rejected" ? "bg-rose-500" :
                                activeApp.status === "Under Verification" ? "bg-amber-400 animate-pulse" :
                                "bg-slate-200 dark:bg-slate-700"
                              }`}>
                                {activeApp.status === "Approved" && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                                {activeApp.status === "Rejected" && <X className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                              </span>
                              <div className="text-xs">
                                <p className="font-bold text-slate-800 dark:text-slate-200">Final Recommendation Order</p>
                                <p className="text-slate-400 text-[11px]">Outcome State: {activeApp.status}</p>
                                {activeApp.remarks && (
                                  <p className="text-slate-505 text-[11px] mt-1.5 bg-slate-50 dark:bg-slate-900/40 p-2.5 rounded-lg border dark:border-slate-800 italic leading-relaxed">
                                    "{activeApp.remarks}"
                                  </p>
                                )}
                              </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
            </>
          )}
          </div>
        )}

        {/* TAB 1.5: VILLAGE/WARD SACIVALAYAM SERVICES */}
        {activeTab === "services" && (
          <div className="space-y-8 animate-fade-in" id="services-view">
            {/* Services Header */}
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Village & Ward Secretariat Services</h2>
              <p className="text-slate-500 dark:text-slate-405 text-xs max-w-3xl leading-relaxed">
                Choose a public secretariat department below to browse the official features list, track SLAs, contact authorized ward coordinators, or run smart queries.
              </p>
            </div>

            {/* Department Accordion or Cards List */}
            <div className="space-y-6">
              {servicesData.map((dept) => {
                const colors = DEPT_COLORS[dept.id] || DEPT_COLORS.revenue;
                const isExpanded = selectedServiceDept === dept.id;
                
                return (
                  <div
                    key={dept.id}
                    id={`services-dept-${dept.id}`}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-2xl overflow-hidden transition-all duration-200"
                  >
                    {/* Header */}
                    <button
                      onClick={() => setSelectedServiceDept(isExpanded ? null : dept.id)}
                      className="w-full px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-55 dark:hover:bg-slate-850/30 transition text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors.iconBg} ${colors.iconBorder} border`}>
                          {dept.id === "revenue" && <Landmark className={`w-6 h-6 ${colors.iconColor}`} />}
                          {dept.id === "health" && <HeartPulse className={`w-6 h-6 ${colors.iconColor}`} />}
                          {dept.id === "agriculture" && <Sprout className={`w-6 h-6 ${colors.iconColor}`} />}
                          {dept.id === "infrastructure" && <Construction className={`w-6 h-6 ${colors.iconColor}`} />}
                          {dept.id === "safety" && <ShieldCheck className={`w-6 h-6 ${colors.iconColor}`} />}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-slate-855 dark:text-white">{dept.title}</h3>
                          <p className="text-xs text-slate-505 dark:text-slate-400 mt-0.5">{dept.shortDescription}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-bold px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg">
                          Coordinator: {dept.departmentCoordinator}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                      </div>
                    </button>

                    {/* Content */}
                    {isExpanded && (
                      <div className="p-6 border-t border-slate-100 dark:border-slate-805 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-slate-50/50 dark:bg-slate-950/10">
                        {/* Summary / Stats Column */}
                        <div className="space-y-4 font-sans">
                          <div className="space-y-1">
                            <strong className="text-[10px] text-slate-450 uppercase tracking-wider font-extrabold block">Primary Objectives</strong>
                            <p className="text-xs text-slate-605 dark:text-slate-350 leading-relaxed">
                              Providing direct citizen administrative oversight, fast SLAs, and continuous quality audits.
                            </p>
                          </div>

                          {/* Stats Box */}
                          <div className={`p-4 rounded-xl bg-linear-to-r ${colors.statGrad} border border-slate-100 dark:border-slate-800/50 flex flex-col justify-center space-y-0.5`}>
                            <span className={`text-xs font-bold ${colors.statLabel} dark:text-slate-400 capitalize`}>{colors.statLabel}</span>
                            <span className={`text-2xl font-black ${colors.statVal} dark:text-white font-mono`}>{dept.stats.value}</span>
                          </div>

                          {/* Quick AI Trigger */}
                          <div className="pt-2">
                            <button
                              onClick={() => {
                                setActiveTab("ai-assistant");
                                handleSendMessage(`What are the service scopes and approval requirements for ${dept.title}?`);
                              }}
                              className={`inline-flex items-center gap-1.5 text-xs font-bold leading-normal transition-all hover:translate-x-1 ${colors.askBotText} cursor-pointer`}
                            >
                              <MessageSquare className="w-4 h-4" />
                              <span>{t.askBotDept} &rarr;</span>
                            </button>
                          </div>
                        </div>

                      {/* Main Service Features Grid Column */}
                      <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest pl-1">Available Public Services</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {dept.features.map((feature, idx) => (
                            <div
                              key={idx}
                              className="p-5 bg-slate-50 dark:bg-slate-950/60 border border-slate-150 dark:border-slate-850 rounded-2xl space-y-3 hover:translate-y-[-2px] transition duration-150 hover:bg-white dark:hover:bg-slate-900 group"
                            >
                              <div className="space-y-1">
                                <h5 className="font-extrabold text-slate-800 dark:text-slate-100 text-xs sm:text-sm tracking-tight leading-snug group-hover:text-blue-700 dark:group-hover:text-amber-400 transition-colors">
                                  {feature.name}
                                </h5>
                                <p className="text-xs text-slate-505 dark:text-slate-450 leading-snug font-sans">
                                  {feature.description}
                                </p>
                              </div>

                              <button
                                onClick={() => {
                                  setSelectedFeatureDetail({
                                    deptTitle: dept.title,
                                    featureName: feature.name,
                                    description: feature.description,
                                    actionLabel: feature.actionLabel,
                                    coordinator: dept.departmentCoordinator,
                                    sla: dept.id === "revenue" ? "7 Days" : dept.id === "health" ? "3 Days" : dept.id === "agriculture" ? "5 Days" : dept.id === "safety" ? "2 Days" : "10 Days"
                                  });
                                }}
                                className={`w-full py-2 rounded-xl text-center text-xs font-bold transition duration-150 ${colors.btnStyle}`}
                              >
                                {feature.actionLabel || t.learnMore}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: WELFARE SCHEMES */}
        {activeTab === "schemes" && (
          <div className="space-y-8 animate-fade-in text-slate-800 dark:text-slate-100" id="schemes-view">
            {/* Schemes Header */}
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.welfareSchemesHeader}</h2>
              <p className="text-slate-505 dark:text-slate-404 text-xs max-w-3xl leading-relaxed">
                {t.welfareSchemesSub}
              </p>
            </div>

            {/* Category Filter Pills bar */}
            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 border-b dark:border-slate-800">
              {["All", "Education", "Farmers Welfare", "Women Empowerment", "Health", "Pension"].map((catName) => (
                <button
                  key={catName}
                  onClick={() => setSelectedSchemeCategory(catName)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition duration-150 cursor-pointer ${
                    selectedSchemeCategory === catName
                      ? "bg-blue-700 dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm"
                      : "bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-205 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  {getCategoryLabel(catName)}
                </button>
              ))}
            </div>

            {/* Filtered Schemes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
              {schemesData
                .filter((sch) => selectedSchemeCategory === "All" || sch.category === selectedSchemeCategory)
                .map((sch) => (
                  <div
                    key={sch.id}
                    className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-3xl flex flex-col justify-between space-y-5 hover:shadow-lg transition duration-200"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-start justify-between flex-wrap gap-2">
                        <span className="py-0.5 px-3 bg-blue-50 dark:bg-slate-800 border dark:border-slate-705 text-blue-700 dark:text-amber-400 text-[10px] font-bold uppercase rounded-full tracking-wider">
                          {sch.category}
                        </span>
                        {sch.budget && (
                          <span className="text-[10px] text-slate-455 dark:text-slate-500 font-mono font-bold uppercase">
                            {t.allocatedBudget} <span className="text-slate-700 dark:text-slate-350">{sch.budget}</span>
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">{sch.name}</h3>
                        <p className="text-xs text-slate-505 dark:text-slate-455 leading-relaxed font-sans line-clamp-3">
                          {sch.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => {
                          setSelectedScheme(sch);
                          setIsApplyingScheme(false);
                        }}
                        className="py-2.5 px-3.5 border border-slate-200 dark:border-slate-755 bg-slate-55 dark:bg-slate-850 text-slate-705 dark:text-slate-300 text-xs font-bold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-center"
                      >
                        {t.learnMore}
                      </button>
                      <button
                        onClick={() => {
                          setSelectedScheme(sch);
                          setIsApplyingScheme(true);
                        }}
                        className="py-2.5 px-3.5 bg-blue-700 hover:bg-blue-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 text-xs font-bold rounded-xl cursor-pointer text-center shadow-xs"
                      >
                        {t.applyNow}
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            {/* SCHEME DETAIL MODAL SECTION */}
            {selectedScheme && !isApplyingScheme && (
              <div className="fixed inset-0 bg-slate-900/65 dark:bg-slate-950/85 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in font-sans">
                <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-205 dark:border-slate-805 text-slate-800 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
                  
                  <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-805 pb-4">
                    <div>
                      <span className="text-[10px] py-0.5 px-3 bg-blue-105 dark:bg-slate-850 text-blue-800 dark:text-amber-400 rounded-full font-bold uppercase tracking-wider">{selectedScheme.category}</span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5">{selectedScheme.name}</h3>
                      {selectedScheme.officialMinister && (
                        <p className="text-[10px] text-slate-450 font-sans mt-0.5">{selectedScheme.officialMinister}</p>
                      )}
                    </div>
                    <button
                      onClick={() => setSelectedScheme(null)}
                      className="p-1 px-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer text-sm font-bold font-mono"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4 text-xs font-sans">
                    <div className="space-y-1 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-800/60">
                      <strong className="text-slate-700 dark:text-slate-350 block font-bold text-[10px] uppercase tracking-wider">Scheme Objective scope:</strong>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs">{selectedScheme.description}</p>
                    </div>

                    <div className="space-y-2">
                      <strong className="text-slate-700 dark:text-slate-300 block font-bold uppercase text-[10px] tracking-wider">{t.eligibleCriteria}</strong>
                      <div className="space-y-1.5 pl-1.5 bg-emerald-500/5 p-3 rounded-xl border border-emerald-550/15">
                        {selectedScheme.eligibility.map((crit, idx) => (
                          <div key={idx} className="flex gap-2 text-slate-658 dark:text-slate-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <p className="leading-relaxed">{crit}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50/50 dark:bg-slate-950 rounded-xl border border-blue-105 dark:border-slate-805">
                        <strong className="text-[10px] text-blue-800 dark:text-blue-300 font-bold block uppercase tracking-wider">{t.schemeBenefits}</strong>
                        <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-1 text-xs">{selectedScheme.benefits}</p>
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-150 dark:border-slate-805">
                        <strong className="text-[10px] text-slate-700 dark:text-slate-300 font-bold block uppercase tracking-wider">{t.documentsHeading}</strong>
                        <ul className="list-disc pl-3.5 space-y-1 mt-1 text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                          {selectedScheme.requiredDocuments.map((doc, idx) => (
                            <li key={idx}>{doc}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-841 flex items-center justify-end gap-3.5">
                    <button
                      onClick={() => setSelectedScheme(null)}
                      className="px-4.5 py-2.5 bg-slate-55 hover:bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-205 font-bold text-xs rounded-xl transition cursor-pointer border dark:border-slate-700"
                    >
                      {t.close}
                    </button>
                    <button
                      onClick={() => setIsApplyingScheme(true)}
                      className="px-5 py-2.5 bg-blue-700 hover:bg-blue-808 dark:bg-amber-400 dark:hover:bg-amber-550 text-white dark:text-slate-950 font-bold text-xs rounded-xl transition cursor-pointer shadow-xs whitespace-nowrap"
                    >
                      {language === "te" ? "ఆన్‌లైన్ దరఖాస్తు" : "Apply Online Now"} &rarr;
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SCHEME APPLICATION FORM MODAL */}
            {selectedScheme && isApplyingScheme && (
              <div id="scheme-application-modal-overlay" className="fixed inset-0 bg-slate-900/75 dark:bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fade-in">
                <div id="scheme-application-modal" className="bg-white dark:bg-slate-900 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 overflow-hidden">
                  
                  {/* Fixed Header */}
                  <div className="flex justify-between items-center border-b p-5 sm:px-8 border-slate-100 dark:border-slate-800 shrink-0">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-extrabold text-blue-600 dark:text-amber-400">Government Scheme Claim Form</span>
                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-0.5">Applying for: {selectedScheme.name}</h3>
                    </div>
                    <button
                      id="close-scheme-application-btn"
                      onClick={() => {
                        setIsApplyingScheme(false);
                        setSelectedScheme(null);
                        setSchemeAppliedSuccess(null);
                        setSchemeFormFile(null);
                      }}
                      className="p-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white transition cursor-pointer text-sm font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  {schemeAppliedSuccess ? (
                    <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 flex flex-col justify-center items-center text-center max-w-md mx-auto">
                      <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center shadow-xs shrink-0">
                        <Check className="w-7 h-7" strokeWidth={3} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-800 dark:text-white">{t.schemeSuccessfulTitle}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-450 leading-snug">{t.schemeSuccessfulDesc}</p>
                      </div>

                      <div className="w-full p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-205 border-dashed dark:border-slate-805 text-center font-mono space-y-1">
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Application Reference ID:</span>
                        <p className="text-lg font-extrabold text-blue-700 dark:text-amber-400">{schemeAppliedSuccess}</p>
                      </div>

                      <div className="flex gap-3.5 justify-center pt-2 w-full">
                        <button
                          onClick={() => {
                            setActiveTab("my-applications");
                            setSchemeAppliedSuccess(null);
                            setIsApplyingScheme(false);
                            setSelectedScheme(null);
                          }}
                          className="px-5 py-2.5 bg-blue-700 hover:bg-blue-808 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer whitespace-nowrap"
                        >
                          View My Applications &rarr;
                        </button>
                        <button
                          onClick={() => {
                            setSchemeAppliedSuccess(null);
                            setIsApplyingScheme(false);
                            setSelectedScheme(null);
                          }}
                          className="px-4 py-2.5 bg-slate-55 dark:bg-slate-800 text-slate-705 dark:text-slate-202 text-xs font-bold rounded-xl cursor-pointer"
                        >
                          {t.close}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSchemeApplySubmit} noValidate className="flex-1 flex flex-col overflow-hidden">
                      {/* Scrollable Form Fields */}
                      <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-5">
                        
                        <div className="space-y-1 bg-amber-50 dark:bg-amber-955/20 border border-amber-205 dark:border-amber-900/40 p-3.5 rounded-xl text-[11px] text-amber-805 dark:text-amber-300 flex gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                          <p className="leading-normal">
                            All submitted claims undergo verification mapped to regional Aadhaar databases. Ensure correct details are inserted or penalty parameters may trigger.
                          </p>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Citizen Full Name <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            required
                            className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none placeholder-slate-400"
                            placeholder="e.g. Ramanadh Vemula"
                            value={schemeFormName}
                            onChange={(e) => setSchemeFormName(e.target.value)}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Citizen Mobile Phone <span className="text-red-500">*</span></label>
                            <input
                              type="tel"
                              required
                              className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none placeholder-slate-400"
                              placeholder="e.g. 9123456780"
                              value={schemeFormPhone}
                              onChange={(e) => setSchemeFormPhone(e.target.value)}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold text-slate-705 dark:text-slate-404 uppercase tracking-wide">Aadhaar Card Ident (Optional)</label>
                            <input
                              type="text"
                              className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none placeholder-slate-400"
                              placeholder="e.g. 438138249821"
                              value={schemeFormAadhaar}
                              onChange={(e) => setSchemeFormAadhaar(e.target.value)}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Service Type / Scheme Program</label>
                          <input
                            type="text"
                            disabled
                            className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 dark:text-slate-400 font-semibold"
                            value={selectedScheme?.name || "Welfare Scheme"}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Full Resident Address <span className="text-red-500">*</span></label>
                          <textarea
                            required
                            rows={2}
                            className="w-full px-3.5 py-2 bg-slate-55 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none placeholder-slate-400 resize-none"
                            placeholder="Mandal division, village street, house number"
                            value={schemeFormAddress}
                            onChange={(e) => setSchemeFormAddress(e.target.value)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Required Document Verification Category <span className="text-red-500">*</span></label>
                          <select
                            required
                            className="w-full px-3.5 py-2.5 bg-slate-55 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none"
                            value={schemeFormDocs}
                            onChange={(e) => setSchemeFormDocs(e.target.value)}
                          >
                            <option value="">-- Choose documentation checklist --</option>
                            <option value="Aadhaar Card, BPL Rice Card & Bank Passbook">Aadhaar Card, BPL Rice Card & Bank Passbook</option>
                            <option value="Aadhaar Card, Caste Assessment Proof, Address Verification">Aadhaar Card, Caste Assessment Proof, Address Verification</option>
                            <option value="Aadhaar Card, Disability Medical Document, BPL Rice card">Aadhaar Card, Disability Medical Document, BPL Rice card</option>
                          </select>
                        </div>

                        {/* File Upload Dropzone */}
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Upload Supporting Documents File (Highly Recommended)</label>
                          <div
                            onDragOver={(e) => {
                              e.preventDefault();
                              setSchemeFormDragOver(true);
                            }}
                            onDragLeave={() => setSchemeFormDragOver(false)}
                            onDrop={(e) => {
                              e.preventDefault();
                              setSchemeFormDragOver(false);
                              const file = e.dataTransfer.files?.[0];
                              if (file) {
                                if (file.size > 5 * 1024 * 1024) {
                                  showToast("File size limit is 5MB.", "error");
                                  return;
                                }
                                setSchemeFormFile(file);
                                showToast(`Loaded ${file.name} successfully`, "info");
                              }
                            }}
                            onClick={() => {
                              const input = document.getElementById("welfare-scheme-upload-hidden-input");
                              input?.click();
                            }}
                            className={`border-2 border-dashed rounded-2xl p-4 text-center transition-all duration-150 cursor-pointer ${
                              schemeFormDragOver
                                ? "border-emerald-500 bg-emerald-500/10"
                                : "border-slate-200 hover:border-slate-400 dark:border-slate-800 dark:hover:border-slate-700 bg-slate-50/50 hover:bg-slate-50 dark:bg-slate-950/40"
                            }`}
                          >
                            {schemeFormFile ? (
                              <div className="flex items-center justify-between gap-3 text-left">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                                  <div>
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{schemeFormFile.name}</p>
                                    <p className="text-[10px] text-slate-500 font-medium">{(schemeFormFile.size / 1024).toFixed(1)} KB</p>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSchemeFormFile(null);
                                  }}
                                  className="p-1.5 hover:bg-red-500/10 rounded-lg text-red-500 transition cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              <div className="space-y-1.5">
                                <Upload className="w-7 h-7 text-slate-400 dark:text-slate-600 mx-auto" />
                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Drag & drop docs or click to select file</p>
                                <p className="text-[10px] text-slate-500">Accepts PDFs, PNGs, and JPEGs up to 5MB</p>
                              </div>
                            )}
                          </div>
                          <input
                            type="file"
                            id="welfare-scheme-upload-hidden-input"
                            accept=".pdf,image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                if (file.size > 5 * 1024 * 1024) {
                                  showToast("File size limit is 5MB.", "error");
                                  return;
                                }
                                setSchemeFormFile(file);
                                showToast(`Loaded ${file.name} successfully`, "info");
                              }
                            }}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Remarks / Eligibility Description</label>
                          <textarea
                            rows={2}
                            className="w-full px-3.5 py-2 bg-slate-55 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-none placeholder-slate-400 resize-none"
                            placeholder="Describe specific criteria arguments or request reasons"
                            value={schemeFormRemarks}
                            onChange={(e) => setSchemeFormRemarks(e.target.value)}
                          />
                        </div>
                      </div>

                      {/* Fixed sticky footer */}
                      <div className="bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 p-4 sm:px-8 flex flex-wrap justify-end items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setIsApplyingScheme(false);
                            setSelectedScheme(null);
                            setSchemeFormFile(null);
                          }}
                          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer transition border border-slate-200 dark:border-slate-700"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            showToast("Draft Saved Successfully", "success");
                          }}
                          className="px-4 py-2 bg-blue-50 hover:bg-blue-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-xl cursor-pointer transition"
                        >
                          Save Draft
                        </button>
                        <button
                          type="submit"
                          id="welfare-scheme-submit-btn"
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-1.5 transition"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Submit Application</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GRAMA & WARD CERTIFICATES ISSUANCES */}
        {activeTab === "certificates" && (
          <div className="space-y-8 animate-fade-in text-slate-800 dark:text-slate-100" id="certificates-view">
            {/* Header */}
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white leading-tight">
                {language === "te" ? "గ్రామ & వార్డు అధికారిక ధృవీకరణ పత్రాలు" : "Grama & Ward Certificate Issuances"}
              </h2>
              <p className="text-slate-550 dark:text-slate-400 text-xs max-w-3xl leading-relaxed text-slate-500">
                {language === "te" 
                  ? "అధికారిక కుల, ఆదాయ, నివాస మరియు జనన ధృవీకరణ పత్రాల కోసం ఇక్కడ దరఖాస్తు చేసుకోగలరు. మీ దరఖాస్తును సంబంధిత రెవెన్యూ మరియు మున్సిపల్ అధికారులు నేరుగా ఆమోదిస్తారు."
                  : "Apply for official government documents certified directly by the Mandal Revenue Officer (MRO) and municipal administrators. Online statutory fee integration ensures zero-corruption processing."}
              </p>
            </div>

            {/* Quick Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/10 rounded-2xl flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 rounded-xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-wide block">Average SLA</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">7 - 15 Working Days</p>
                </div>
              </div>
              <div className="p-4 bg-blue-500/5 dark:bg-blue-950/20 border border-blue-500/10 rounded-2xl flex items-center gap-3">
                <div className="p-2.5 bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 rounded-xl">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-wide block">Service Security</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 font-sans">APCFSS Bank gateway</p>
                </div>
              </div>
              <div className="p-4 bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/10 rounded-2xl flex items-center gap-3">
                <div className="p-2.5 bg-amber-100 dark:bg-amber-900/40 text-amber-850 dark:text-amber-305 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-wide block">Tracking Enrolled</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-205">100% Status Transparency</p>
                </div>
              </div>
            </div>

            {/* Content List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificatesData.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-3xl flex flex-col justify-between space-y-5 hover:shadow-lg transition duration-200"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <span className="py-0.5 px-3 bg-amber-50 dark:bg-slate-800 border dark:border-slate-700 text-amber-700 dark:text-amber-400 text-[10px] font-bold uppercase rounded-full tracking-wider">
                        Official Doc ID: {cert.id.toUpperCase()}
                      </span>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        <span>SLA: {cert.processingTime}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cert.name}</h3>
                      <p className="text-slate-550 dark:text-slate-400 text-xs leading-relaxed">
                        {cert.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wide block">
                        {language === "te" ? "కావలసిన పత్రాలు:" : "Required Supporting Documents:"}
                      </span>
                      <ul className="space-y-1.5 pl-0.5 bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80">
                        {cert.requiredDocuments.map((doc, dIdx) => (
                          <li key={dIdx} className="flex gap-2 text-[11px] text-slate-600 dark:text-slate-300 leading-normal">
                            <span className="text-emerald-500 font-bold shrink-0">✓</span>
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5 pt-1.5 text-[11px] border-t border-slate-100 dark:border-slate-800/60">
                      <div>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wide block">Statutory Registration fee</span>
                        <p className="font-extrabold text-blue-700 dark:text-amber-400 font-mono mt-0.5">{cert.fee}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 dark:text-slate-505 uppercase font-black tracking-wide block">Validation Status</span>
                        <p className="font-extrabold text-slate-700 dark:text-slate-300 mt-0.5">{cert.validity}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedCert(cert);
                      setIsApplyingCert(true);
                      setCertPaymentStep("form");
                    }}
                    className="w-full py-2.5 bg-blue-700 hover:bg-blue-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold text-xs rounded-xl transition cursor-pointer shadow-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <span>{language === "te" ? "ధృవీకరణ పత్రానికై దరఖాస్తు" : "Apply & Pay Fee"}</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
            {/* CERTIFICATE APPLICATION FORM MODAL */}
            {selectedCert && isApplyingCert && (
              <div className="fixed inset-0 bg-slate-900/65 dark:bg-slate-950/85 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fade-in font-sans">
                <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 dark:border-slate-805 text-slate-800 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
                  
                  <div className="flex justify-between items-start border-b pb-3.5 border-slate-100 dark:border-slate-805">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-black text-rose-500 font-mono">
                        {certPaymentStep === "form" && "Step 1: Application Form"}
                        {certPaymentStep === "payment" && "Step 2: Payment Portal"}
                        {certPaymentStep === "success" && "Step 3: Receipt Generated"}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">Applying for: {selectedCert.name}</h3>
                    </div>
                    <button
                      onClick={() => {
                        setIsApplyingCert(false);
                        setSelectedCert(null);
                        setCertPaymentStep("form");
                        setCertPaymentStatus("pending");
                        setCertAppliedSuccess(null);
                      }}
                      className="p-1 px-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer text-sm font-bold font-mono"
                    >
                      ✕
                    </button>
                  </div>

                  {/* STEP 3: TRANSACTION SUCCESS VIEW */}
                  {certPaymentStep === "success" && certAppliedSuccess ? (
                    <div className="p-4 space-y-5 text-center max-w-md mx-auto animate-fade-in">
                      <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center mx-auto shadow-xs">
                        <Check className="w-7 h-7" strokeWidth={3} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base font-bold text-slate-800 dark:text-white">{t.certSuccessfulTitle}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-450 leading-snug">
                          {language === "te" 
                            ? "ధృవీకరణ పత్రాల రుసుము చెల్లించబడింది. దరఖాస్తును విలేజ్ రెవెన్యూ ఆఫీసర్ (VRO) ధృవీకరిస్తారు."
                            : "Online Statutory Fee verified successfully. Under-review document forwarded to VRO & Parishad Board."}
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-center font-mono space-y-2">
                        <div>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider block">Application Tracking Token ID:</span>
                          <p className="text-xl font-extrabold text-blue-700 dark:text-amber-400">{certAppliedSuccess}</p>
                        </div>
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex justify-between text-[10px] text-slate-500">
                          <span>Status: <strong className="text-emerald-600 dark:text-emerald-400">Paid & Lodge</strong></span>
                          <span>Ref: PAY-TXN-{Math.floor(100000 + Math.random() * 899999)}</span>
                        </div>
                      </div>

                      <div className="flex gap-3 justify-center pt-2">
                        <button
                          onClick={() => {
                            setActiveTab("my-applications");
                            setCertAppliedSuccess(null);
                            setIsApplyingCert(false);
                            setSelectedCert(null);
                            setCertPaymentStep("form");
                          }}
                          className="px-5 py-2.5 bg-blue-700 hover:bg-blue-808 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer whitespace-nowrap"
                        >
                          View My Applications
                        </button>
                        <button
                          onClick={() => {
                            setCertAppliedSuccess(null);
                            setIsApplyingCert(false);
                            setSelectedCert(null);
                            setCertPaymentStep("form");
                          }}
                          className="px-5 py-2.5 bg-slate-105 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-705 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-all cursor-pointer border dark:border-slate-705 whitespace-nowrap"
                        >
                          Close Receipt
                        </button>
                      </div>
                    </div>
                  ) : certPaymentStep === "payment" ? (
                    /* STEP 2: PAYMENT REVIEW & GATEWAY FLUID INTERFACE */
                    <div className="space-y-4 animate-fade-in">
                      <div className="space-y-1 bg-blue-500/5 border border-blue-500/10 p-3.5 rounded-xl text-[11px] text-slate-600 dark:text-slate-300">
                        <span className="font-extrabold text-blue-800 dark:text-amber-400 uppercase text-[9px] tracking-wider block mb-0.5">Treasurer Secure Online Invoicing:</span>
                        Statutory processing and administration charges verified under G.O. Ms No. 54. Payment generated through APCFSS Gateway treasury protocols.
                      </div>

                      {/* Payment Card Details */}
                      <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4 text-xs font-sans">
                        <div className="flex justify-between pb-2 border-b border-slate-200 dark:border-slate-800/80">
                          <span className="text-slate-400 dark:text-slate-500 uppercase font-bold text-[9px] tracking-wider">Service Requested</span>
                          <span className="font-bold text-slate-800 dark:text-white text-right font-sans">{selectedCert.name}</span>
                        </div>
                        <div className="flex justify-between pb-2 border-b border-slate-200 dark:border-slate-800/80">
                          <span className="text-slate-400 dark:text-slate-500 uppercase font-bold text-[9px] tracking-wider">Official Service SLA</span>
                          <span className="font-bold text-slate-800 dark:text-white font-mono">{selectedCert.processingTime}</span>
                        </div>
                        <div className="flex justify-between pb-2 border-b border-slate-200 dark:border-slate-800/80">
                          <span className="text-slate-400 dark:text-slate-500 uppercase font-bold text-[9px] tracking-wider">Applicant Name</span>
                          <span className="font-bold text-slate-800 dark:text-white">{certFormName}</span>
                        </div>
                        <div className="flex justify-between pb-2 border-b border-slate-200 dark:border-slate-800/80">
                          <span className="text-slate-400 dark:text-slate-500 uppercase font-bold text-[9px] tracking-wider">Phone / Aadhaar</span>
                          <span className="font-bold text-slate-800 dark:text-white font-mono">
                            {certFormPhone} / {certFormAadhaar ? `${certFormAadhaar.slice(0, 4)}...${certFormAadhaar.slice(-4)}` : "Not provided"}
                          </span>
                        </div>
                        <div className="flex justify-between pb-2 border-b border-slate-200 dark:border-slate-805">
                          <span className="text-slate-400 dark:text-slate-500 uppercase font-bold text-[9px] tracking-wider">Generated Token ID</span>
                          <span className="font-extrabold text-blue-700 dark:text-amber-400 font-mono">{generatedCertToken}</span>
                        </div>
                        
                        <div className="flex items-center justify-between pt-1">
                          <div>
                            <span className="text-slate-455 uppercase font-bold text-[9px] tracking-wider block">Treasury Status</span>
                            {certPaymentStatus === "pending" && (
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                                Awaiting Secure Payment
                              </span>
                            )}
                            {certPaymentStatus === "processing" && (
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-600 dark:text-blue-400 mt-0.5">
                                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                                Transacting secure path...
                              </span>
                            )}
                          </div>
                          <div className="text-right">
                            <span className="text-slate-400 dark:text-slate-500 uppercase font-bold text-[9px] tracking-wider block">Statutory Fee</span>
                            <span className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">{selectedCert.fee}</span>
                          </div>
                        </div>

                        {certPaymentStatus === "processing" && (
                          <div className="pt-2 animate-pulse space-y-1">
                            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '60%' }}></div>
                            </div>
                            <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 italic">Do not refresh. Contacting State Reserve Bank server...</span>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-805 flex justify-end gap-3">
                        <button
                          type="button"
                          disabled={certPaymentStatus === "processing"}
                          onClick={() => {
                            setCertPaymentStep("form");
                            setCertPaymentStatus("pending");
                          }}
                          className="px-4.5 py-2.5 bg-slate-50 hover:bg-slate-105 dark:bg-slate-800 text-slate-700 dark:text-slate-350 text-xs font-bold rounded-xl cursor-pointer border dark:border-slate-700 disabled:opacity-50"
                        >
                          Back to Form
                        </button>
                        <button
                          type="button"
                          disabled={certPaymentStatus === "processing"}
                          onClick={handleCertPaymentConfirm}
                          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800/40 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-1.5 transition disabled:opacity-60"
                        >
                          {certPaymentStatus === "processing" ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Executing Secure API Bank Route...</span>
                            </>
                          ) : (
                            <>
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>Proceed Mock Payment ({selectedCert.fee})</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* STEP 1: COMPREHENSIVE CERTIFICATE DETAILED INPUT FORM */
                    <form onSubmit={handleCertFormSubmit} noValidate className="space-y-4 animate-fade-in">
                      
                      <div className="space-y-1.5 bg-emerald-500/5 border border-emerald-500/10 p-3.5 rounded-xl text-[11px] text-slate-500 dark:text-slate-300">
                        <span className="font-extrabold text-emerald-800 dark:text-emerald-400 uppercase text-[9px] tracking-wider block mb-0.5">Statutory Fee details:</span>
                        Service charge of <strong className="text-emerald-750 dark:text-amber-400">{selectedCert.fee}</strong> has been integrated online. No cash is collected by the Village Volunteer.
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-730 dark:text-slate-400 uppercase tracking-wide">Applicant Citizen Name</label>
                        <input
                          type="text"
                          required
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-hidden placeholder-slate-400"
                          placeholder="e.g. Ramesh Kumar Mandapati"
                          value={certFormName}
                          onChange={(e) => setCertFormName(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-705 dark:text-slate-400 uppercase tracking-wide">Applicant Active Phone</label>
                          <input
                            type="tel"
                            required
                            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-hidden placeholder-slate-400"
                            placeholder="e.g. 9848022312"
                            value={certFormPhone}
                            onChange={(e) => setCertFormPhone(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Applicant Aadhaar Key ID</label>
                          <input
                            type="text"
                            required
                            className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-hidden placeholder-slate-400"
                            placeholder="e.g. 562391038102"
                            value={certFormAadhaar}
                            onChange={(e) => setCertFormAadhaar(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Residential Mandal / Village Address</label>
                        <textarea
                          rows={2}
                          className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-hidden placeholder-slate-400 resize-none"
                          placeholder="e.g. Door No 3-45, Penugonda Mandal, West Godavari, Andhra Pradesh"
                          value={certFormAddress}
                          onChange={(e) => setCertFormAddress(e.target.value)}
                        />
                      </div>

                      {/* File Upload Dropzone */}
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-707 dark:text-slate-400 uppercase tracking-wide">Upload Supporting Certificates / Proofs (JPEG, PNG, or PDF)</label>
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setCertDragOver(true);
                          }}
                          onDragLeave={() => setCertDragOver(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setCertDragOver(false);
                            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                              setCertFile(e.dataTransfer.files[0]);
                              showToast(`Attached document: ${e.dataTransfer.files[0].name}`, "success");
                            }
                          }}
                          className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition ${
                            certDragOver
                              ? "border-amber-500 bg-amber-500/5"
                              : certFile
                              ? "border-emerald-500/50 bg-emerald-500/5"
                              : "border-slate-205 dark:border-slate-800 hover:border-slate-350 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/20"
                          }`}
                          onClick={() => {
                            const input = document.createElement("input");
                            input.type = "file";
                            input.accept = "image/*,application/pdf";
                            input.onchange = (e: any) => {
                              if (e.target.files && e.target.files[0]) {
                                setCertFile(e.target.files[0]);
                                showToast(`Attached document: ${e.target.files[0].name}`, "success");
                              }
                            };
                            input.click();
                          }}
                        >
                          {certFile ? (
                            <div className="space-y-1">
                              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">✓ Supporting Document Attached</p>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate">{certFile.name} ({(certFile.size / 1024).toFixed(1)} KB)</p>
                              <p className="text-[9px] text-blue-500 hover:underline">Click or drag to replace file</p>
                            </div>
                          ) : (
                            <div className="space-y-1 py-1.5 animate-pulse">
                              <p className="text-xs text-slate-600 dark:text-slate-300">Drag & drop proofs here, or <span className="text-blue-500 font-bold hover:underline">Browse files</span></p>
                              <p className="text-[10px] text-slate-455 dark:text-slate-550 font-sans">Maximum size 5MB (PDF, JPG, PNG)</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Applicant Remarks / Additional Details</label>
                        <input
                          type="text"
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 focus:ring-blue-500 outline-hidden placeholder-slate-400"
                          placeholder="e.g. Urgently required for higher educational college admission."
                          value={certFormRemarks}
                          onChange={(e) => setCertFormRemarks(e.target.value)}
                        />
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-805 flex justify-end gap-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            setIsApplyingCert(false);
                            setSelectedCert(null);
                            setCertPaymentStep("form");
                          }}
                          className="px-4.5 py-2.5 bg-slate-50 hover:bg-slate-105 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer border dark:border-slate-700"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          id="cert-form-submit-btn"
                          className="px-5 py-2.5 bg-blue-700 hover:bg-blue-808 text-white text-xs font-bold rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Initiate Token & Payment</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

        {/* TAB 3.5: MY APPLICATIONS MANAGEMENT */}
        {activeTab === "my-applications" && (
          <MyApplications
            applications={applications}
            setApplications={setApplications}
            language={language}
            setActiveTab={setActiveTab}
            currentUser={currentUser}
          />
        )}


        {/* TAB 5: GRIEVANCE SUBMISSION MODULE */}
        {activeTab === "grievances" && (
          <div className="space-y-6 animate-fade-in" id="grievance-view">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.grievancesTab}</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                File physical or structural complaints directly to your Grama/Ward Sachivalayam. Every submission receives an official Spandana serial token to assure quick resolution.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Form Entry Column */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6">
                
                {grievanceSuccessId ? (
                  <div className="p-8 text-center space-y-4 max-w-md mx-auto">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-8 h-8" strokeWidth={3} />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">Grievance Lodged Successfully!</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Your complaint has been forwarded to the local Mandal administrative body.</p>
                    </div>

                    <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-center font-mono space-y-1">
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Your Spandana Tracking Code</span>
                      <p className="text-base font-bold text-rose-700 dark:text-rose-400">{grievanceSuccessId}</p>
                    </div>

                    <div className="flex gap-3 justify-center pt-2">
                      <button
                        onClick={() => {
                          setActiveTab("my-applications");
                          setGrievanceSuccessId(null);
                        }}
                        className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-semibold transition-all shadow-sm cursor-pointer"
                      >
                        Track Progress in My Applications
                      </button>
                      <button
                        onClick={() => setGrievanceSuccessId(null)}
                        className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-705 text-slate-750 dark:text-slate-200 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                      >
                        Log Another Issue
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleGrievanceSubmit} noValidate className="space-y-5">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800">Filing Official Request</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Citizen FullName (As on Id Card)</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Kumar Mandapati"
                          className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                          value={grievanceName}
                          onChange={(e) => setGrievanceName(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Citizen Active Phone</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 9123456780"
                          className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                          value={grievancePhone}
                          onChange={(e) => setGrievancePhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Grievance Category Sector</label>
                        <select
                          className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs focus:ring-1 text-slate-800 dark:text-slate-100"
                          value={grievanceCategory}
                          onChange={(e) => setGrievanceCategory(e.target.value)}
                        >
                          <option value="Water Supply Issues">Water Supply (Contamination, Leaks)</option>
                          <option value="Pension Problems">Pension Handling (YSR Pension Delay/Omission)</option>
                          <option value="Road Damage">Road & Logistics (Damage, Street Lights)</option>
                          <option value="Certificate Delays">Certificate Obstruction (Overdue Certificate process)</option>
                          <option value="Municipal Sanitary and waste">Sanitary & General waste clearance</option>
                          <option value="Other Schemes">Other Civic / Scheme Concerns</option>
                        </select>
                      </div>

                      {/* Image Upload Area */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Incident Photograph Upload (Optional)</label>
                        <input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef}
                          onChange={handleImageFileChange}
                          className="hidden"
                        />
                        <div
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full h-[38px] border border-dashed border-slate-350 dark:border-slate-700 hover:border-slate-400 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-500 dark:text-slate-400 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-900 transition-all gap-1.5 px-3"
                        >
                          {grievanceImage ? (
                            <span className="text-emerald-700 dark:text-emerald-400 font-bold truncate block">✓ Photo Attachment Attached</span>
                          ) : (
                            <>
                              <Upload className="w-4 h-4 text-slate-400" />
                              <span>Select supporting photo</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Clear Complaint Description</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Detail the location of the water leakage, pension delay duration, or administrative bottleneck. Provide structural facts for our team to evaluate."
                        className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-1"
                        value={grievanceDesc}
                        onChange={(e) => setGrievanceDesc(e.target.value)}
                      />
                    </div>

                    {grievanceImage && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Supporting Photo Preview:</span>
                        <div className="relative w-40 h-28 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
                          <img src={grievanceImage} alt="Attachment" className="object-cover w-full h-full" />
                          <button
                            type="button"
                            onClick={() => setGrievanceImage("")}
                            className="absolute top-1 right-1 bg-red-650 text-white rounded-full p-1 text-[9px] w-5 h-5 flex items-center justify-center font-bold"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="submit"
                        disabled={isSubmittingGrievance}
                        className="w-full py-3 bg-red-700 hover:bg-red-800 font-bold text-white text-xs rounded-xl cursor-pointer transition-all disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm"
                      >
                        {isSubmittingGrievance ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Assigning Spandana Token...</span>
                          </>
                        ) : (
                          <>
                            <ShieldAlert className="w-4 h-4" />
                            <span>File Official Spandana Grievance</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Spandana side guidelines column */}
              <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-950 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="py-0.5 px-2 bg-amber-500 text-slate-950 rounded text-[9px] font-bold uppercase tracking-wider">Official Rules</span>
                  <h3 className="text-lg font-bold">Spandana Redressal Charter</h3>
                  <p className="text-xs text-slate-400 leading-normal">
                    Spandana is the Government of Andhra Pradesh's premium grievance redressal platform. Every request filed is strictly audited for timeline adherence.
                  </p>

                  <div className="space-y-3 pt-2 text-xs">
                    <div className="flex gap-2">
                      <span className="text-amber-450 font-bold">1.</span>
                      <p className="text-slate-300">Water supply and localized pipeline delays are evaluated by Panchayat engineers within 72 hours.</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-amber-450 font-bold">2.</span>
                      <p className="text-slate-300">Pension delays require verification by Mandal administration and can take up to 7 working days.</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-amber-450 font-bold">3.</span>
                      <p className="text-slate-300">Certificate process blockades are directly checked by Mandal Revenue Officers (MRO) for delay justifications.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 space-y-3 text-xs">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Prefer phone filing?</span>
                  <div className="p-3.5 bg-slate-800 rounded-xl border border-slate-750 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white text-xs">Spandana Call Line</p>
                      <p className="text-[10px] text-slate-400">Dial directly for support</p>
                    </div>
                    <a href="tel:1902" className="text-base font-extrabold text-amber-500 font-mono hover:underline">1902</a>
                  </div>
                </div>
              </div>

            </div>

            {/* View/manage current active grievances in Grievance Tab */}
            <div className="bg-white border p-6 sm:p-8 rounded-3xl border-slate-200 space-y-6 mt-8 animate-slide-up">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-800">Your Registered Grievance Records</h3>
                  <p className="text-xs text-slate-500">Track and manage your submitted Spandana grievance tokens with instant delete options.</p>
                </div>
                <span className="text-[11px] font-mono py-1 px-2.5 bg-red-50 text-red-800 border border-red-100 rounded-lg font-bold uppercase">
                  TOTAL SUBMISSIONS: {grievances.length}
                </span>
              </div>

              {grievances.length === 0 ? (
                <div className="py-12 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50 space-y-2">
                  <ShieldAlert className="w-10 h-10 text-slate-300 mx-auto" strokeWidth={1.5} />
                  <p className="text-sm font-semibold text-slate-650">No active grievances registered in this session.</p>
                  <p className="text-xs text-slate-400">Fill in the Form above to register an issue.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {grievances.map((grv) => (
                    <div key={grv.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 hover:border-slate-350 transition relative flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between bg-white -mx-5 -mt-5 p-4 rounded-t-2xl border-b border-slate-200">
                          <span className="inline-block py-0.5 px-2 bg-red-100 text-red-800 text-[10px] font-bold uppercase rounded-md tracking-wider">
                            {grv.category}
                          </span>
                          <span className="text-xs font-mono font-bold text-red-700">{grv.id}</span>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">
                            Citizen: <strong className="font-semibold text-slate-700">{grv.name}</strong> • Phone: {grv.phone} • Date: {grv.dateSubmitted}
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed mt-2 bg-white p-3 rounded-xl border border-slate-150">
                            "{grv.description}"
                          </p>
                        </div>
                        {grv.image && (
                          <div className="border rounded-lg overflow-hidden w-20 h-14 shadow-2xs">
                            <img src={grv.image} alt="Grievance context" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="text-[11px] bg-amber-500/10 border border-amber-500/20 text-slate-800 p-2.5 rounded-xl font-medium flex items-start gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span className="leading-normal">
                            <strong>Status: {grv.status}</strong> — {grv.remarks}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200/60 pt-3 mt-1 gap-2">
                        <button
                          onClick={() => setActiveTab("my-applications")}
                          className="text-xs text-blue-700 font-extrabold hover:underline cursor-pointer inline-flex items-center gap-1"
                        >
                          Trace Workflow Timeline &rarr;
                        </button>
                        {deletingGrievanceId === grv.id ? (
                          <div className="flex items-center gap-1.5 animate-fade-in">
                            <button
                              onClick={() => handleDeleteGrievance(grv.id)}
                              className="text-[11px] py-1 px-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition shadow-xs cursor-pointer whitespace-nowrap"
                            >
                              Sure, Delete
                            </button>
                            <button
                              onClick={() => setDeletingGrievanceId(null)}
                              className="text-[11px] py-1 px-2.5 bg-slate-200 hover:bg-slate-300 text-slate-705 rounded-lg font-medium transition cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setDeletingGrievanceId(grv.id)}
                            className="inline-flex items-center gap-1.5 text-xs text-red-605 hover:text-red-700 hover:bg-red-50 font-bold border border-red-200 px-3 py-1.5 rounded-xl transition cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 6: AI ASSISTANT MODULE */}
        {activeTab === "ai-assistant" && (
          <div className="space-y-6 animate-fade-in" id="ai-assistant-view">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.aiTab}</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                Receive instant support on eligibility parameters for student or agricultural programs, documentation, processing times, or office timings.
              </p>
            </div>

            {/* Main conversational split container */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Left Column: Quick Suggested Questions */}
              <div className="lg:col-span-1 space-y-4">
                <div className="bg-white dark:bg-slate-900 border rounded-2xl p-4 space-y-3 border-slate-200 dark:border-slate-800">
                  <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Suggested Citizen Inquiries</h3>
                  
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleSendMessage("How can I apply for old age pension?")}
                      className="text-left text-xs p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 transition leading-snug cursor-pointer"
                    >
                      "How can I apply for pension?"
                    </button>
                    <button
                      onClick={() => handleSendMessage("What documents are needed for Jagananna Ammavodi?")}
                      className="text-left text-xs p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 transition leading-snug cursor-pointer"
                    >
                      "What documents are needed for Ammavodi?"
                    </button>
                    <button
                      onClick={() => handleSendMessage("How many days does a caste certificate take to register?")}
                      className="text-left text-xs p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 transition leading-snug cursor-pointer"
                    >
                      "How many days does caste certificate take?"
                    </button>
                    <button
                      onClick={() => handleSendMessage("Where is the nearest Village Sachivalayam office, and what are working hours?")}
                      className="text-left text-xs p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border dark:border-slate-800/80 rounded-xl text-slate-700 dark:text-slate-350 transition leading-snug cursor-pointer"
                    >
                      "Where is nearest Sachivalayam office?"
                    </button>
                  </div>
                </div>

                <div className="bg-indigo-950 text-white rounded-2xl p-4 space-y-3 border border-indigo-900 text-xs">
                  <span className="py-0.5 px-2 bg-amber-500 text-slate-950 rounded text-[9px] font-bold uppercase tracking-wider">AI Capability</span>
                  <h4 className="font-bold">Real-time LLM Verification</h4>
                  <p className="text-slate-300 leading-normal">
                    This assistant integrates with Google Gemini 3.5 Flash to retrieve official criteria regarding state guidelines and verification timelines.
                  </p>
                </div>
              </div>

              {/* Right Column: Actual Interactive Conversation Box */}
              <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-3xl flex flex-col h-[500px] md:h-[600px] overflow-hidden shadow-xs">
                
                {/* Chat header panel */}
                <div className="w-full px-6 py-4 border-b border-slate-150 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/40">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white">Grama Ward Sachivalayam Chatbot</h4>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">Offline & Online Integrated Citizens Agent</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-705 px-2 py-0.5 rounded uppercase">Gemini 3.5 Flash</span>
                </div>

                {/* Messages scroll section */}
                <div className="flex-1 p-6 overflow-y-auto space-y-5 bg-slate-50/20 dark:bg-slate-950/15">
                  {chatMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-slide-up`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed space-y-2.5 ${
                          msg.role === "user"
                            ? "bg-blue-700 text-white rounded-tr-none shadow-sm"
                            : msg.isError
                              ? "bg-red-50 dark:bg-red-950/20 text-slate-800 dark:text-red-200 border border-red-150 dark:border-red-900/30 rounded-tl-none"
                              : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-tl-none shadow-sm"
                        }`}
                      >
                        {/* Text formatting support for bullet highlights */}
                        <div className="whitespace-pre-line prose dark:prose-invert max-w-none text-xs">
                          {msg.id === "welcome-msg" ? (
                            t.aiGreeting + "\n\n" + t.aiGreetingSub
                          ) : msg.text}
                        </div>
                        <span className={`block text-[9px] text-right font-medium opacity-60 ${msg.role === 'user' ? 'text-white' : 'text-slate-400 dark:text-slate-500'}`}>
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}

                  {/* Loader message for conversational processing */}
                  {isChatLoading && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-300 rounded-2xl rounded-tl-none p-4 max-w-[85%] shadow-xs flex items-center gap-2.5">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-700 dark:text-blue-400" />
                        <span className="text-xs">
                          {language === "te"
                            ? "స్మార్ట్ సలహాదారు డేటాబేస్‌లను పరిశీలిస్తున్నారు..."
                            : "Smart Advisor is evaluating state databases..."}
                        </span>
                      </div>
                    </div>
                  )}

                  <div ref={chatBottomRef} />
                </div>

                {/* Chat input form section */}
                <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      placeholder="Ask guidelines, working timings, required certificates..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSendMessage(); }}
                      disabled={isChatLoading}
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      disabled={isChatLoading || !chatInput.trim()}
                      className="px-5 py-3 bg-blue-700 hover:bg-blue-805 text-white rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer disabled:opacity-40 inline-flex items-center gap-1.5"
                    >
                      <span>Send</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center mt-2">
                    Official Spandana digital support platform. Please avoid pasting sensitive bank credentials or password tokens in chat fields.
                  </p>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* TAB 7: CONTACT AND OFFICE MODULE */}
        {activeTab === "contact" && (
          <div className="space-y-6 animate-fade-in" id="contact-view">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.contactsTab}</h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs">
                Direct helplines, municipal email channels, working schedules, and official address layout of the Village Secretariats setup in Andhra Pradesh.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
              
              {/* Timings and schedule */}
              <div className="p-6 sm:p-8 bg-white dark:bg-slate-900 border rounded-2xl border-slate-200 dark:border-slate-800 space-y-4">
                <div className="h-10 w-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">Sachivalayam Timings</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Andhra Pradesh Civil Services Charter</p>
                </div>
                
                <div className="space-y-3.5 pt-2 text-xs text-slate-658 dark:text-slate-300">
                  <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="font-medium">Monday to Saturday:</span>
                    <strong className="text-slate-900 dark:text-slate-100">10:00 AM to 5:00 PM</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="font-medium">Sunday:</span>
                    <strong className="text-rose-600 dark:text-rose-400">Closed (Holiday)</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="font-medium">Lunch Break:</span>
                    <strong className="text-slate-900 dark:text-slate-100">1:00 PM to 2:00 PM</strong>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal italic pt-1">
                    Note: Volunteers are active in their respective local sectors from 6:00 AM onwards on the 1st of every month to disburse social welfare pension direct to household doorsteps.
                  </p>
                </div>
              </div>

              {/* Main official Contacts */}
              <div className="lg:col-span-2 p-6 sm:p-8 bg-white dark:bg-slate-900 border rounded-2xl border-slate-200 dark:border-slate-800 space-y-5">
                <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-white">Official Helpline Channels</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Department of Grama Ward Secretariats, Amravati</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1 border border-transparent dark:border-slate-800">
                    <span className="font-bold text-slate-700 dark:text-slate-300 block">Spandana Helpline</span>
                    <a href="tel:1902" className="text-base font-extrabold text-blue-700 dark:text-blue-400 hover:underline">1902 (Toll Free)</a>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">Call to register or expedite welfare scheme requests directly.</p>
                  </div>
                  
                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1 border border-transparent dark:border-slate-800">
                    <span className="font-bold text-slate-700 dark:text-slate-300 block">Official Support Email</span>
                    <a href="mailto:support-gsws@ap.gov.in" className="text-sm font-extrabold text-slate-805 dark:text-slate-200 hover:underline">support-gsws@ap.gov.in</a>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">Send official transaction screenshots or document error inquiries.</p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1 border border-transparent dark:border-slate-800">
                    <span className="font-bold text-slate-700 dark:text-slate-300 block">Aarogyasri Health Helpline</span>
                    <a href="tel:104" className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline">104 (Universal medical)</a>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">Emergency medical assistance and hospital allocation guide.</p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1 border border-transparent dark:border-slate-800">
                    <span className="font-bold text-slate-700 dark:text-slate-300 block">Rythu Bharosa Support</span>
                    <a href="tel:155251" className="text-base font-extrabold text-amber-700 dark:text-amber-400 hover:underline">155251</a>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal">Direct hotline for farmland registration and seed allocations.</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Simulated Interactive Vector Map */}
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-950 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-500" />
                    <h3 className="text-lg font-bold">Secretariat Georegistration Network</h3>
                  </div>
                  <p className="text-xs text-slate-400">Locally active secretariats distributed across Andhra Pradesh administrative zones.</p>
                </div>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                    <span>11,162 Village Secretariats</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span>3,842 Urban Ward Secretariats</span>
                  </div>
                </div>
              </div>

              {/* Vector representation of Andhra Pradesh maps */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2 relative p-4 bg-slate-950/40 border border-slate-800 rounded-2xl flex items-center justify-center overflow-hidden min-h-[250px] shadow-inner font-sans text-xs">
                  {/* Custom high contrast AP Map Outline representational drawing */}
                  <svg className="w-full max-w-lg h-56 text-indigo-500 opacity-60 hover:opacity-85 transition duration-300" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <path d="M 12,25 
                             C 24,14 42,12 55,18 
                             C 65,23 75,18 85,25 
                             C 92,30 94,36 90,44 
                             C 85,50 78,54 68,52 
                             C 58,50 48,56 38,50 
                             C 28,44 14,46 12,38 
                             C 11,32 10,28 12,25 Z" 
                          fill="currentColor" fillOpacity="0.06" strokeWidth="1" strokeDasharray="1 0.5" />
                    
                    {/* Simulated pulse node pointers indicating Amaravati and local secrets */}
                    <g transform="translate(42, 22)">
                      <circle cx="0" cy="0" r="1.5" fill="#f59e0b" className="animate-pulse" />
                      <text x="3" y="1" fill="#fff" fontSize="2" fontWeight="bold">Amaravathi (HQ)</text>
                    </g>
                    <g transform="translate(18, 32)">
                      <circle cx="0" cy="0" r="1" fill="#3b82f6" />
                      <text x="2.5" y="1" fill="#cbd5e1" fontSize="1.8">Kurnool</text>
                    </g>
                    <g transform="translate(74, 25)">
                      <circle cx="0" cy="0" r="1" fill="#10b981" />
                      <text x="2.5" y="1" fill="#cbd5e1" fontSize="1.8">Visakhapatnam</text>
                    </g>
                    <g transform="translate(56, 38)">
                      <circle cx="0" cy="0" r="1" fill="#3b82f6" />
                      <text x="2.5" y="1" fill="#cbd5e1" fontSize="1.8">Vijayawada</text>
                    </g>
                    <g transform="translate(28, 48)">
                      <circle cx="0" cy="0" r="1" fill="#3b82f6" />
                      <text x="2.5" y="1" fill="#cbd5e1" fontSize="1.8">Tirupati</text>
                    </g>
                  </svg>
                  <span className="absolute bottom-3 right-3 text-[10px] text-slate-500 font-mono tracking-widest">MAP REFERENCE NOT TO SCALE</span>
                </div>

                <div className="space-y-4 text-xs text-slate-400">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[10px] text-amber-500">De-centralized Civil Network</h4>
                  <p className="leading-relaxed">
                    By dividing the state of Andhra Pradesh into local secretariat units, rural residents do not have to travel to district block offices (Mandal centers) for certificate sign-offs or simple applications.
                  </p>
                  <p className="leading-relaxed">
                    Your nearest Mandal office handles official sign-off on tokens verified by our Village Volunteers. Ask our AI chatbot for directions!
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Modern Compact Footer */}
      <footer className="w-full bg-slate-900 text-white border-t border-slate-950 py-8 mt-12 bg-linear-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <svg className="w-6 h-6 text-amber-500" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="6" />
              <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="2" />
              <path d="M50 20V80" stroke="currentColor" strokeWidth="4" />
              <path d="M20 50H80" stroke="currentColor" strokeWidth="4" />
            </svg>
            <div>
              <p className="font-bold text-sm tracking-wide">SMART SACHIVALAYAM</p>
              <p className="text-[10px] text-slate-500">Official digital gateway of Andhra Pradesh Ward & Village Secretariats</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-slate-400">
            <button onClick={() => setActiveTab("home")} className="hover:text-white transition">Dashboard</button>
            <button onClick={() => setActiveTab("services")} className="hover:text-white transition">Sachivalayam Services</button>
            <button onClick={() => setActiveTab("schemes")} className="hover:text-white transition">Welfare Schemes</button>
            <button onClick={() => setActiveTab("certificates")} className="hover:text-white transition">Certificates</button>
            <button onClick={() => setActiveTab("grievances")} className="hover:text-white transition">Grievances Cell</button>
          </div>

          <div className="text-center md:text-right text-slate-550 space-y-1">
            <p>&copy; 2026 Government of Andhra Pradesh. All rights reserved.</p>
            <p className="text-[10px] font-mono text-slate-655">System Version: v2.3.0-Production</p>
          </div>
        </div>
      </footer>


      {/* Service Feature Detail Modal */}
      {selectedFeatureDetail && (
        <div className="fixed inset-0 bg-slate-900/65 dark:bg-slate-950/85 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] py-0.5 px-2.5 bg-blue-105 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 rounded-full font-bold uppercase tracking-wider">
                  {isApplyingService ? "Government Service Request" : selectedFeatureDetail.deptTitle}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                  {isApplyingService ? `Applying for: ${selectedFeatureDetail.featureName}` : selectedFeatureDetail.featureName}
                </h3>
              </div>
              <button
                onClick={() => {
                  setSelectedFeatureDetail(null);
                  setIsApplyingService(false);
                  setServiceAppliedSuccess(null);
                }}
                className="p-1 px-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition cursor-pointer text-sm font-bold font-mono"
              >
                ✕
              </button>
            </div>

            {isApplyingService ? (
              serviceAppliedSuccess ? (
                <div className="p-4 space-y-5 text-center max-w-md mx-auto">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <Check className="w-7 h-7" strokeWidth={3} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-slate-800 dark:text-white">Service Application Logged</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                      Your Sachivalayam Service Request has been registered successfully on our official database platform.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-850 text-center font-mono space-y-1 animate-pulse">
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-bold tracking-wider">Application Tracking ID:</span>
                    <p className="text-lg font-extrabold text-blue-700 dark:text-amber-400">{serviceAppliedSuccess}</p>
                  </div>

                  <div className="flex gap-3 justify-center pt-2">
                    <button
                      onClick={() => {
                        setActiveTab("my-applications");
                        setServiceAppliedSuccess(null);
                        setIsApplyingService(false);
                        setSelectedFeatureDetail(null);
                      }}
                      className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      View My Applications &rarr;
                    </button>
                    <button
                      onClick={() => {
                        setServiceAppliedSuccess(null);
                        setIsApplyingService(false);
                        setSelectedFeatureDetail(null);
                      }}
                      className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleServiceApplySubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5 bg-emerald-555/5 dark:bg-emerald-950/20 border border-emerald-500/15 p-3.5 rounded-xl text-[11px] text-slate-650 dark:text-slate-300">
                    <span className="font-extrabold text-emerald-850 dark:text-emerald-400 uppercase text-[9px] tracking-wider block mb-0.5">Official Service Details:</span>
                    SLA limit window is <strong className="text-emerald-700 dark:text-amber-400">{selectedFeatureDetail.sla}</strong>. Ensure accurate details are logged to avoid processing bottlenecks.
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Applicant Citizen Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 placeholder-slate-400"
                      placeholder="e.g. Ramanadh Vemula"
                      value={serviceFormName}
                      onChange={(e) => setServiceFormName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Citizen Mobile Phone</label>
                      <input
                        type="tel"
                        required
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 placeholder-slate-400"
                        placeholder="e.g. 9123456780"
                        value={serviceFormPhone}
                        onChange={(e) => setServiceFormPhone(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Citizen Aadhaar Number</label>
                      <input
                        type="text"
                        required
                        className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 placeholder-slate-400"
                        placeholder="e.g. 562391038102"
                        value={serviceFormAadhaar}
                        onChange={(e) => setServiceFormAadhaar(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Applicant Address Details</label>
                    <textarea
                      required
                      rows={2}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 placeholder-slate-400"
                      placeholder="e.g. Door No. 4-45, Ramalayam Street, Penugonda, West Godavari, Andhra Pradesh."
                      value={serviceFormAddress}
                      onChange={(e) => setServiceFormAddress(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Supporting Remarks or Particulars</label>
                    <textarea
                      rows={2}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:ring-1 placeholder-slate-400"
                      placeholder="Please add any special context or notes supporting your request"
                      value={serviceFormRemarks}
                      onChange={(e) => setServiceFormRemarks(e.target.value)}
                    />
                  </div>

                  {/* Drag and Drop Document Upload */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-700 dark:text-slate-400 uppercase tracking-wide">Attach Document Proofs (MANDATORY)</label>
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setServiceFormDragOver(true);
                      }}
                      onDragLeave={() => setServiceFormDragOver(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setServiceFormDragOver(false);
                        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                          setServiceFormFile(e.dataTransfer.files[0]);
                          setServiceFormDocs(e.dataTransfer.files[0].name);
                        }
                      }}
                      onClick={() => serviceFileInputRef.current?.click()}
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition ${
                        serviceFormDragOver
                          ? "border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20"
                          : "border-slate-300 dark:border-slate-800 hover:border-slate-450 dark:hover:border-slate-700"
                      }`}
                    >
                      <input
                        type="file"
                        ref={serviceFileInputRef}
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setServiceFormFile(e.target.files[0]);
                            setServiceFormDocs(e.target.files[0].name);
                          }
                        }}
                        className="hidden"
                      />
                      <div className="flex flex-col items-center gap-1.5">
                        <Upload className="w-5 h-5 text-slate-400" />
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {serviceFormFile ? serviceFormFile.name : "Drag & drop files here or click to choose"}
                        </span>
                        <span className="text-[10px] text-slate-450">PDF, JPG, PNG or DOC (Max 5MB)</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setIsApplyingService(false);
                      }}
                      className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-707 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer border dark:border-slate-700"
                    >
                      Cancel / Back
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer shadow-sm inline-flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Log Official Request</span>
                    </button>
                  </div>
                </form>
              )
            ) : (
              <>
                <div className="space-y-4 text-xs font-sans">
                  <div className="space-y-1.5 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-150 dark:border-slate-800">
                    <strong className="text-slate-700 dark:text-slate-300 block font-bold text-[10px] uppercase tracking-wider">Official Operation Scope:</strong>
                    <p className="text-slate-655 dark:text-slate-300 leading-relaxed text-xs">{selectedFeatureDetail.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
                      <strong className="text-[10px] text-blue-850 dark:text-blue-300 font-bold block uppercase tracking-wider">Service SLA Limit:</strong>
                      <span className="text-slate-900 dark:text-slate-100 font-extrabold block text-sm mt-0.5">{selectedFeatureDetail.sla}</span>
                    </div>
                    <div className="p-3.5 bg-amber-50/50 dark:bg-amber-955/10 rounded-xl border border-amber-100 dark:border-amber-900/30">
                      <strong className="text-[10px] text-amber-850 dark:text-amber-300 font-bold block uppercase tracking-wider">Responsible Head:</strong>
                      <span className="text-slate-900 dark:text-slate-100 font-extrabold block text-sm mt-0.5">{selectedFeatureDetail.coordinator}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <strong className="text-slate-700 dark:text-slate-300 block font-bold">Standard Document Checklists:</strong>
                    <ul className="list-disc pl-4 text-slate-550 dark:text-slate-400 space-y-1 font-sans">
                      <li>Official Application Form signed by Applicant</li>
                      <li>Validated Aadhaar Proof (Mother/Father/Individual)</li>
                      <li>Local Rice/Ration Card copy or Resident Certificate</li>
                      <li>Supporting structural proofs specific to application department context</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2 sm:gap-3 flex-wrap">
                  <button
                    onClick={() => {
                      setSelectedFeatureDetail(null);
                      setIsApplyingService(false);
                    }}
                    className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition cursor-pointer border dark:border-slate-700"
                  >
                    Close Window
                  </button>
                  <button
                    onClick={() => {
                      const queryMap: Record<string, string> = {
                        "Land Records Assistance": "How do I check my land records and adangal online?",
                        "Income/Caste/Residence Certificate Support": "What certificates support can I get at revenue department?",
                        "Revenue Applications": "How can I check revenue applications status?",
                        "Road Complaints": "How can I lodge road complaint or damage report?",
                        "Drainage Monitoring": "Who monitors village drainage and sanitization?",
                        "Water Supply Requests": "What is the process to request water connection?",
                        "Public Works Tracking": "How do I track public infrastructure projects?",
                        "Crop Assistance": "What crop loss assistance can I register for?",
                        "Farmer Scheme Information": "What farmer schemes are supported at Sachivalayam?",
                        "Subsidy Support": "How do I claim fertilizer seed subsidy?",
                        "Agriculture Advisory": "Who provides soil testing agri advice nearby?",
                        "Immunization Programs": "Find local child immunization vaccination list.",
                        "Health Camp Information": "What health camps are upcoming?",
                        "Nutrition Awareness": "Are there nutrition support schemes for pregnant mothers?",
                        "Medical Support Services": "How can I register for Aarogyasri Health Insurance?",
                        "Women Welfare Schemes": "What is YSR Cheyutha and how do women apply?",
                        "Child Protection Support": "How do I report welfare concern of village child support?",
                        "Safety Complaint Assistance": "Connect with local Mahila Police regarding safety complaints.",
                        "Helpline Services": "List emergency helplines like DISHA, women safety numbers."
                      };
                      const customQuery = queryMap[selectedFeatureDetail.featureName] || `Tell me more details about ${selectedFeatureDetail.featureName} service in ${selectedFeatureDetail.deptTitle}.`;
                      
                      setSelectedFeatureDetail(null);
                      setActiveTab("ai-assistant");
                      handleSendMessage(customQuery);
                    }}
                    className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs rounded-xl transition duration-150 flex items-center gap-1 cursor-pointer shadow-xs"
                  >
                    Ask AI Agent For Steps &rarr;
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
