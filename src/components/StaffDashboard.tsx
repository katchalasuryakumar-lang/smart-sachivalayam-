import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  FileText,
  BadgeCheck,
  Award,
  AlertOctagon,
  UserCheck,
  MessageSquare,
  Bell,
  Bot,
  Settings,
  LogOut,
  Search,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  MoreVertical,
  Download,
  AlertTriangle,
  FileSpreadsheet,
  Eye,
  Send,
  HelpCircle,
  Building,
  Fingerprint,
  Stamp,
  Check,
  Ban,
  RefreshCw,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ApplicationRecord, ApplicationStatus, Grievance } from "../types";
import { INITIAL_APPLICATIONS } from "../data";
import { db } from "../firebase";
import { doc, setDoc, query, collection, onSnapshot, updateDoc } from "firebase/firestore";

interface StaffDashboardProps {
  staffUser: {
    name: string;
    email: string;
    role: "admin" | "operator" | "volunteer";
    designation: string;
    sID: string;
  };
  onLogout: () => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
}

// Predefined Staff Team Members for assignment
const STAFF_TEAM = [
  { name: "Suresh Babu", role: "VRO - Ward 14", status: "Active" },
  { name: "Mohan Krishna", role: "Panchayat Secretary", status: "Active" },
  { name: "Aruna Kumari", role: "Mahila Police Specialist", status: "Active" },
  { name: "Prasad Rao", role: "Village Agriculture Asst", status: "On Field" },
  { name: "Divya Teja", role: "Digital Assistant", status: "Active" }
];

export default function StaffDashboard({ staffUser, onLogout, theme, setTheme }: StaffDashboardProps) {
  const [activeMenu, setActiveMenu] = useState<string>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Simulated Toast notifications
  const [toasts, setToasts] = useState<{ id: string; text: string; type: "success" | "info" | "error" }[]>([]);
  const showToast = (text: string, type: "success" | "info" | "error" = "success") => {
    const newToast = { id: Math.random().toString(), text, type };
    setToasts(prev => [newToast, ...prev]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== newToast.id));
    }, 3000);
  };

  // State for applications table
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);

  // State for grievances management
  const [grievances, setGrievances] = useState<Grievance[]>([]);

  // Real-time Firestore sync
  useEffect(() => {
    const qApps = collection(db, "applications");
    const unsubApps = onSnapshot(qApps, (snapshot) => {
      const records: ApplicationRecord[] = [];
      snapshot.forEach((doc) => {
        records.push(doc.data() as ApplicationRecord);
      });
      // Merge with custom local storage applications to be totally resilient
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        try {
          const localApps = JSON.parse(localAppsRaw) as ApplicationRecord[];
          localApps.forEach(la => {
            if (!records.some(r => r.id === la.id)) {
              records.push(la);
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      // Merge with INITIAL_APPLICATIONS matching IDs
      if (INITIAL_APPLICATIONS) {
        INITIAL_APPLICATIONS.forEach(ia => {
          if (!records.some(r => r.id === ia.id)) {
            records.push(ia);
          }
        });
      }
      // Sort latest first
      records.sort((a, b) => {
        const dateA = a.dateApplied || "";
        const dateB = b.dateApplied || "";
        return new Date(dateB).getTime() - new Date(dateA).getTime();
      });
      setApplications(records);
    }, (error) => {
      console.error("Staff application stream error: ", error);
      // Fallback local storage list
      const records: ApplicationRecord[] = [];
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        try {
          const localApps = JSON.parse(localAppsRaw) as ApplicationRecord[];
          localApps.forEach(la => {
            if (!records.some(r => r.id === la.id)) {
              records.push(la);
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      // Merge with INITIAL_APPLICATIONS fallback
      if (INITIAL_APPLICATIONS) {
        INITIAL_APPLICATIONS.forEach(ia => {
          if (!records.some(r => r.id === ia.id)) {
            records.push(ia);
          }
        });
      }
      records.sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime());
      setApplications(records);
    });

    const qGrvs = collection(db, "grievances");
    const unsubGrvs = onSnapshot(qGrvs, (snapshot) => {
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
            if (!records.some(r => r.id === lg.id)) {
              records.push(lg);
            }
          });
        } catch (e) {
          console.error(e);
        }
      }
      // Sort latest first
      records.sort((a, b) => {
        const dateA = a.dateSubmitted || "";
        const dateB = b.dateSubmitted || "";
        return new Date(dateB).getTime() - new Date(dateA).getTime();
      });
      setGrievances(records);
    }, (error) => {
      console.error("Staff grievances stream error: ", error);
      // Fallback local storage list
      const records: Grievance[] = [];
      const localGrvsRaw = localStorage.getItem("local_grievances");
      if (localGrvsRaw) {
        try {
          const localGrvs = JSON.parse(localGrvsRaw) as Grievance[];
          localGrvs.forEach(lg => {
            records.push(lg);
          });
        } catch (e) {
          console.error(e);
        }
      }
      records.sort((a, b) => new Date(b.dateSubmitted).getTime() - new Date(a.dateSubmitted).getTime());
      setGrievances(records);
    });

    return () => {
      unsubApps();
      unsubGrvs();
    };
  }, []);

  // Filters state
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Reset pagination on search query or category filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, typeFilter]);

  // Modals state
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [modalMode, setModalMode] = useState<"view" | "approve" | "reject" | "requestDoc" | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [docRequestList, setDocRequestList] = useState("");

  // Certificates Verification Tab States
  const [certTypeVal, setCertTypeVal] = useState<string>("Income Certificate");
  const [biometricVerified, setBiometricVerified] = useState<Record<string, boolean>>({});
  const [digitalSealApplied, setDigitalSealApplied] = useState<Record<string, boolean>>({});

  // Welfare Scheme Verification Tab States
  const [selectedWelfareId, setSelectedWelfareId] = useState<string>("ysr-talliki-vandanam");
  const [dwcraFilter, setDwcraFilter] = useState("All");

  // Notifications state
  const [officeNotices, setOfficeNotices] = useState([
    { id: "1", title: "Monthly SLA Audits", desc: "Mandal Officer (MPDO) scheduled an open audit table for June 15th.", type: "urgent", time: "2 hrs ago" },
    { id: "2", title: "e-Crop Booking Sync", desc: "Agriculture Assistant server undergoes scheduled database patching tonight.", type: "info", time: "1 day ago" },
    { id: "3", title: "New Caste SLA update", desc: "Revenue caste guidelines updated with dynamic BPL Rice card validations.", type: "warning", time: "3 days ago" }
  ]);

  // AI Assistant Tab States
  const [aiInput, setAiInput] = useState("");
  const [aiChats, setAiChats] = useState<{ sender: "staff" | "ai"; text: string; time: string }[]>([
    { sender: "ai", text: "Welcome, Officer! I'm your Smart Sachivalayam Workflow Copilot. Ask me about government SLA rules, standard approval procedures, or auto-reply templates.", time: "Right now" }
  ]);
  const [procedureSearch, setProcedureSearch] = useState("");

  // Statistics Calculation
  const statPending = applications.filter(a => a.status === "Pending").length;
  const statApproved = applications.filter(a => a.status === "Approved").length;
  const statRejected = applications.filter(a => a.status === "Rejected").length;
  const statActiveGrievances = grievances.filter(g => g.status !== "Resolved").length;
  const statWelfareEligibleCount = applications.filter(a => a.type === "Scheme" && a.status === "Approved").length;

  // Search/Filter matching
  const filteredApps = applications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          app.itemName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || app.status === statusFilter;
    const matchesType = typeFilter === "All" || app.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination bounds
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentApps = filteredApps.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredApps.length / itemsPerPage);

  // Exporters
  const handleExportCSV = () => {
    const headers = "Application ID,Applicant Name,Service Type,Date,Status,Remarks\n";
    const dataRows = applications.map(a => `"${a.id}","${a.applicantName}","${a.itemName}","${a.dateApplied}","${a.status}","${a.remarks}"`).join("\n");
    const blob = new Blob([headers + dataRows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Sachivalayam_Applications_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    showToast("Exported CSV successfully!", "success");
  };

  // Operations actions
  const confirmApproval = async (appId: string) => {
    try {
      const appDoc = applications.find(a => a.id === appId);
      if (!appDoc) return;

      const appRef = doc(db, "applications", appId);
      const updatedTimeline = [
        ...(appDoc.timeline || []),
        { status: "Approved" as const, date: new Date().toISOString().split('T')[0], description: "Authorized and sealed digitally by Mandal Supervisor." }
      ];

      const updatedDoc = {
        ...appDoc,
        status: "Approved" as const,
        remarks: "Verified and officially approved by secretariat administrator. Digital credential dispatched.",
        timeline: updatedTimeline
      };

      // 1. Instantly update the local applications state for instant tactile response
      setApplications(prev => {
        const index = prev.findIndex(a => a.id === appId);
        if (index === -1) return prev;
        const copy = [...prev];
        copy[index] = updatedDoc;
        return copy;
      });

      // Always write to local storage as well for absolute, bulletproof sync
      try {
        const localApps = localStorage.getItem("local_applications") 
          ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
          : [];
        const idx = localApps.findIndex((la: any) => la.id === appId);
        if (idx !== -1) {
          localApps[idx] = updatedDoc;
        } else {
          localApps.push(updatedDoc);
        }
        localStorage.setItem("local_applications", JSON.stringify(localApps));
      } catch (lsErr) {
        console.warn("Local storage sync error:", lsErr);
      }

      // 2. Race the Firestore write against a timeout
      const dbPromise = setDoc(appRef, updatedDoc, { merge: true });
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout")), 5000)
      );

      await Promise.race([dbPromise, timeoutPromise]).catch(err => {
        console.warn("Firestore save timed out on approval, falling back to offline save:", err);
      });

      showToast(`Approved Application ${appId}!`, "success");
      setModalMode(null);
      setSelectedApp(null);
    } catch (err: any) {
      console.error(err);
      showToast("Verification database save error.", "error");
    }
  };

  const confirmRejection = async (appId: string) => {
    if (!rejectReason) {
      showToast("Please provide a rejection reason.", "error");
      return;
    }
    try {
      const appDoc = applications.find(a => a.id === appId);
      if (!appDoc) return;

      const appRef = doc(db, "applications", appId);
      const updatedTimeline = [
        ...(appDoc.timeline || []),
        { status: "Rejected" as const, date: new Date().toISOString().split('T')[0], description: `Rejected during official document appraisal. Reason: ${rejectReason}` }
      ];

      const updatedDoc = {
        ...appDoc,
        status: "Rejected" as const,
        remarks: `Rejected: ${rejectReason}`,
        timeline: updatedTimeline
      };

      // 1. Instantly update the local applications state for instant UI update
      setApplications(prev => {
        const index = prev.findIndex(a => a.id === appId);
        if (index === -1) return prev;
        const copy = [...prev];
        copy[index] = updatedDoc;
        return copy;
      });

      // Always write to local storage as well for absolute, bulletproof sync
      try {
        const localApps = localStorage.getItem("local_applications") 
          ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
          : [];
        const idx = localApps.findIndex((la: any) => la.id === appId);
        if (idx !== -1) {
          localApps[idx] = updatedDoc;
        } else {
          localApps.push(updatedDoc);
        }
        localStorage.setItem("local_applications", JSON.stringify(localApps));
      } catch (lsErr) {
        console.warn("Local storage sync error:", lsErr);
      }

      // 2. Race the Firestore write against a timeout
      const dbPromise = setDoc(appRef, updatedDoc, { merge: true });
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout")), 5050)
      );

      await Promise.race([dbPromise, timeoutPromise]).catch(err => {
        console.warn("Firestore save timed out on rejection, falling back to offline save:", err);
      });

      showToast(`Rejected Application ${appId}!`, "info");
      setRejectReason("");
      setModalMode(null);
      setSelectedApp(null);
    } catch (err: any) {
      console.error(err);
      showToast("Verification database save error.", "error");
    }
  };

  const confirmDocRequest = async (appId: string) => {
    if (!docRequestList) {
      showToast("Please list the requested documents.", "error");
      return;
    }
    try {
      const appDoc = applications.find(a => a.id === appId);
      if (!appDoc) return;

      const appRef = doc(db, "applications", appId);
      const updatedTimeline = [
        ...(appDoc.timeline || []),
        { status: "Under Verification" as const, date: new Date().toISOString().split('T')[0], description: `Additional files requested: ${docRequestList}` }
      ];

      const updatedDoc = {
        ...appDoc,
        status: "Under Verification" as const,
        remarks: `Document Clarification Requested: ${docRequestList}`,
        timeline: updatedTimeline
      };

      // 1. Instantly update the local applications state
      setApplications(prev => {
        const index = prev.findIndex(a => a.id === appId);
        if (index === -1) return prev;
        const copy = [...prev];
        copy[index] = updatedDoc;
        return copy;
      });

      // Always write to local storage as well for absolute, bulletproof sync
      try {
        const localApps = localStorage.getItem("local_applications") 
          ? JSON.parse(localStorage.getItem("local_applications") || "[]") 
          : [];
        const idx = localApps.findIndex((la: any) => la.id === appId);
        if (idx !== -1) {
          localApps[idx] = updatedDoc;
        } else {
          localApps.push(updatedDoc);
        }
        localStorage.setItem("local_applications", JSON.stringify(localApps));
      } catch (lsErr) {
        console.warn("Local storage sync error:", lsErr);
      }

      // 2. Race the Firestore write against a timeout
      const dbPromise = setDoc(appRef, updatedDoc, { merge: true });
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout")), 5050)
      );

      await Promise.race([dbPromise, timeoutPromise]).catch(err => {
        console.warn("Firestore save timed out on doc request, falling back to offline save:", err);
      });

      showToast(`Clarification request sent to citizen!`, "success");
      setDocRequestList("");
      setModalMode(null);
      setSelectedApp(null);
    } catch (err: any) {
      console.error(err);
      showToast("Verification database save error.", "error");
    }
  };

  // Grievances status update
  const handleUpdateGrievanceStatus = async (gId: string, newStatus: any, customRemarks: string) => {
    try {
      const grvDoc = grievances.find(g => g.id === gId);
      if (!grvDoc) return;

      const grvRef = doc(db, "grievances", gId);
      const updatedDoc = {
        ...grvDoc,
        status: newStatus,
        remarks: customRemarks
      };

      // 1. Instantly update local grievances state
      setGrievances(prev => {
        const index = prev.findIndex(g => g.id === gId);
        if (index === -1) return prev;
        const copy = [...prev];
        copy[index] = updatedDoc;
        return copy;
      });

      // 2. Race the Firestore write against a timeout
      const dbPromise = setDoc(grvRef, updatedDoc, { merge: true });
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout")), 5000)
      );

      await Promise.race([dbPromise, timeoutPromise]).catch(err => {
        console.warn("Firestore save timed out on grievance update, falling back to offline save:", err);
        try {
          const localGrvs = localStorage.getItem("local_grievances") 
            ? JSON.parse(localStorage.getItem("local_grievances") || "[]") 
            : [];
          const idx = localGrvs.findIndex((lg: any) => lg.id === gId);
          if (idx !== -1) {
            localGrvs[idx] = updatedDoc;
          } else {
            localGrvs.push(updatedDoc);
          }
          localStorage.setItem("local_grievances", JSON.stringify(localGrvs));
        } catch (lsErr) {
          console.error("Local storage sync error:", lsErr);
        }
      });

      showToast(`Grievance ${gId} status updated to ${newStatus}`, "success");
    } catch (err: any) {
      console.error(err);
      showToast("Grievance database update error.", "error");
    }
  };

  // Chat agent response logic
  const handleSendAiInput = () => {
    if (!aiInput.trim()) return;
    const userMsg = aiInput;
    setAiChats(prev => [...prev, { sender: "staff", text: userMsg, time: "Just now" }]);
    setAiInput("");

    // Simple procedural manual mapping
    setTimeout(() => {
      let responseText = "I have scanned the AP Secretariat Unified Guidelines Manual. Could you clarify which department this query pertains to? (Revenue, Agriculture, Welfare, or Administration)";
      
      const query = userMsg.toLowerCase();
      if (query.includes("caste") || query.includes("income") || query.includes("vro")) {
        responseText = "📄 **Revenue Department Process (Caste/Income Verification)**:\n- SLA: Integrated Certificate is 30 days.\n- Step 1: Forward nominal dossier to ward volunteer for doorstep verification.\n- Step 2: VRO recommends to MRO upon receiving volunteer survey report.\n- Required: BPL Rice Card matching family tree check.";
      } else if (query.includes("welfare") || query.includes("talliki") || query.includes("ammavodi")) {
        responseText = "🌾 **Welfare Eligibility Scoring Rule**:\n- Beneficiary family must not own more than 3 acres of wet land OR 10 acres of dry land.\n- Monthly urban electricity usage must be below 300 units.\n- No four-wheelers registered in the family name (except commercial taxis).";
      } else if (query.includes("grievance") || query.includes("road") || query.includes("water")) {
        responseText = "⚠️ **Grievance Assignment Matrix**:\n- Public sanitization issues are automatically assigned to Panchayat/Municipal Ward Supervisors.\n- Street light/Pothole repairs carry an SLA limit of 72 working hours.\n- If unsolved beyond 7 days, they are scaled automatically to District Collectorate portal.";
      } else if (query.includes("template") || query.includes("reply") || query.includes("how to reject")) {
        responseText = "✉️ **Document Request Auto-Reply Template**:\n*\"Dear Citizen, during official review of your Certificate Application, our verification desk noticed that your uploaded Income certificate is older than 3 financial quarters. Please upload your fresh Income Adangal verification slip within 7 workdays to avoid token rejection. Regards, Secretariat Desk.\"*";
      }

      setAiChats(prev => [...prev, { sender: "ai", text: responseText, time: "Just now" }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200 relative">
      
      {/* Dynamic Toast notifications overlay */}
      <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-auto">
        {toasts.map(toast => (
          <div 
            key={toast.id}
            className={`p-3.5 pr-8 rounded-xl shadow-lg border text-xs font-bold leading-none animate-fade-in flex items-center gap-2 ${
              toast.type === "success" 
                ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900/40" 
                : toast.type === "error"
                  ? "bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 border-rose-100 dark:border-rose-900/40"
                  : "bg-blue-50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300 border-blue-100 dark:border-blue-900/40"
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${toast.type === "success" ? "text-emerald-500" : toast.type === "error" ? "text-rose-500" : "text-blue-400"}`} />
            <span>{toast.text}</span>
          </div>
        ))}
      </div>

      {/* STICKY TOP HORIZONTAL NAVBAR */}
      <header className="sticky top-0 z-30 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 shadow-sm transition-colors duration-200">
        {/* UPPER BRAND & TOOLS ROW */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 shrink-0">
              <Building className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white tracking-wide uppercase leading-none">Smart Sachivalayam</h4>
              <span className="text-[10px] text-amber-600 dark:text-amber-500 font-bold uppercase tracking-widest block mt-1">AP Govt Staff Desk</span>
            </div>
          </div>

          {/* Quick search input */}
          <div className="relative max-w-xs w-full hidden md:block">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search application tokens, names..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-550 transition duration-150"
            />
          </div>

          {/* Right menu controls */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Theme selector */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 transition duration-150 cursor-pointer"
              title="Change Theme"
            >
              {theme === "light" ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5 text-amber-400" />}
            </button>

            {/* Notification bell */}
            <div 
              className={`p-2 border rounded-lg transition duration-150 flex items-center justify-center relative cursor-pointer ${
                activeMenu === "notifications" 
                  ? "bg-amber-500 text-slate-950 border-amber-500" 
                  : "border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300"
              }`}
              onClick={() => setActiveMenu("notifications")}
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-550"></span>
            </div>

            {/* Profile badge pill */}
            <div className="h-9 flex items-center gap-2 px-3 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 rounded-xl">
              <div className="h-6 w-6 rounded-full bg-amber-500 font-extrabold text-[11px] text-slate-950 flex items-center justify-center border border-white">
                {staffUser.name.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-[10px] font-extrabold text-slate-850 dark:text-slate-200 leading-none uppercase">{staffUser.name}</div>
                <span className="text-[8px] text-slate-500 dark:text-slate-400 font-extrabold tracking-wide block mt-0.5">{staffUser.designation}</span>
              </div>
            </div>

            {/* Desktop Logout Staff Node */}
            <button
              onClick={onLogout}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.6 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/45 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-900/40 text-rose-600 dark:text-rose-300 hover:text-rose-700 dark:hover:text-white rounded-lg text-xs font-bold transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>

            {/* Hamburger menu */}
            <button 
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="md:hidden p-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 transition duration-150 cursor-pointer"
            >
              <span className="text-sm font-black">☰</span>
            </button>
          </div>
        </div>

        {/* LOWER DESKTOP NAVIGATION TABS BAR */}
        <div className="hidden md:block border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 backdrop-blur-xs">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2">
              {[
                { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                { id: "applications", label: "Citizen Applications", icon: FileText },
                { id: "certs-verification", label: "Certificate Verification", icon: BadgeCheck },
                { id: "welfare-verification", label: "Welfare Verification", icon: Award },
                { id: "grievances", label: "Grievance Management", icon: AlertOctagon },
                { id: "staff-management", label: "Staff Management", icon: UserCheck },
                { id: "notifications", label: "Notifications Panel", icon: Bell },
                { id: "ai-assistant", label: "AI Staff Assistant", icon: Bot },
                { id: "settings", label: "System Settings", icon: Settings }
              ].map(m => {
                const IconComp = m.icon;
                const isActive = activeMenu === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveMenu(m.id)}
                    className={`py-2 px-3.5 rounded-lg text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer relative ${
                      isActive 
                        ? "bg-amber-500 text-slate-950 font-black" 
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-850 dark:hover:text-white"
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* MAIN BODY CONTAINER WITH NAVBAR AND MULTI-VIEW BLOCK */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* MOBILE SLIDE-DOWN COLLAPSIBLE MENU */}
        <AnimatePresence>
          {mobileSidebarOpen && (
            <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-start pointer-events-auto">
              {/* Backdrop behind menu */}
              <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs" onClick={() => setMobileSidebarOpen(false)}></div>
              
              {/* Animated drop-down card */}
              <motion.div 
                initial={{ opacity: 0, y: -220 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -220 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="relative w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 shadow-2xl z-50 p-5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-amber-500 rounded-lg text-slate-950">
                      <Building className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-900 dark:text-white uppercase leading-none">Smart Sachivalayam</h4>
                      <span className="text-[8px] text-amber-600 dark:text-amber-500 block font-bold uppercase tracking-widest mt-0.5">AP Govt Staff Desk</span>
                    </div>
                  </div>
                  <button onClick={() => setMobileSidebarOpen(false)} className="text-slate-500 dark:text-slate-400 text-lg font-bold p-1">&times;</button>
                </div>

                {/* Mobile Search block */}
                <div className="relative w-full">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="Search tokens, names, categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-550 transition duration-150"
                  />
                </div>

                {/* Collapsed grid navigation items */}
                <nav className="grid grid-cols-2 gap-2">
                  {[
                    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                    { id: "applications", label: "Citizen Applications", icon: FileText },
                    { id: "certs-verification", label: "Certificate Verification", icon: BadgeCheck },
                    { id: "welfare-verification", label: "Welfare Verification", icon: Award },
                    { id: "grievances", label: "Grievance Management", icon: AlertOctagon },
                    { id: "staff-management", label: "Staff Management", icon: UserCheck },
                    { id: "notifications", label: "Notifications Panel", icon: Bell },
                    { id: "ai-assistant", label: "AI Staff Assistant", icon: Bot },
                    { id: "settings", label: "System Settings", icon: Settings }
                  ].map(m => {
                    const IconComp = m.icon;
                    const isActive = activeMenu === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => { setActiveMenu(m.id); setMobileSidebarOpen(false); }}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                          isActive 
                            ? "bg-amber-500 text-slate-950 font-black" 
                            : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-850 dark:hover:text-white"
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{m.label}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* Bottom profile & logout section on mobile menu */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6.5 w-6.5 rounded-full bg-amber-500 font-extrabold text-[10.5px] text-slate-950 flex items-center justify-center border border-white">
                      {staffUser.name.charAt(0)}
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-800 dark:text-slate-200 font-bold block max-w-[150px] truncate leading-none">{staffUser.name}</span>
                      <span className="text-[8px] text-slate-500 dark:text-slate-400 uppercase font-bold">{staffUser.designation}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => { onLogout(); setMobileSidebarOpen(false); }}
                    className="py-1.6 px-3.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-955 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-900/40 text-rose-600 dark:text-rose-300 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* CONTAINER VIEW SWITCHER MATRICES */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 animate-fade-in relative z-10 w-full max-w-7xl mx-auto">
          
          {/* VIEW 1: GENERAL OVERVIEW / DASHBOARD */}
          {activeMenu === "dashboard" && (
            <div className="space-y-8">
              
              {/* Dashboard Banner Info */}
              <div className="p-6 bg-linear-to-r from-blue-900 to-indigo-950 dark:from-slate-900 dark:to-indigo-950 rounded-3xl text-white shadow-xl relative overflow-hidden border border-slate-950">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 space-y-1.5">
                  <span className="inline-flex py-0.5 px-2 bg-amber-500 text-slate-950 text-[10px] font-black rounded-sm uppercase mb-1">LIVE DEPARTMENT DESK</span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Andhra Pradesh Citizen Service Desk</h2>
                  <p className="text-xs text-slate-350 max-w-xl">
                    Active Station: {staffUser.designation} node for Penugonda village secretariat. Securely monitoring SLAs, approving certificate queries, and managing local grievance redresses.
                  </p>
                </div>
              </div>

              {/* SIX STATS CARDS GRID */}
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                {[
                  { value: statPending, label: "Pending Tasks", valColor: "text-amber-600 dark:text-amber-400", change: "+4 High Priority", growth: "up", changeColor: "text-rose-500" },
                  { value: statApproved, label: "Approved Certs", valColor: "text-emerald-600 dark:text-emerald-400", change: "96% SLA compliance", growth: "up", changeColor: "text-emerald-500" },
                  { value: statRejected, label: "Requests Rejected", valColor: "text-rose-600 dark:text-rose-450", change: "Tax breach exclusions", growth: "down", changeColor: "text-slate-450" },
                  { value: statActiveGrievances, label: "Active Grievances", valColor: "text-indigo-650 dark:text-indigo-400", change: "SLA limit: 72hrs", growth: "up", changeColor: "text-blue-500" },
                  { value: statWelfareEligibleCount, label: "Welfare Bundles", valColor: "text-blue-600 dark:text-blue-400", change: "₹15K Released", growth: "up", changeColor: "text-emerald-500" },
                  { value: 142, label: "Today's Visitors", valColor: "text-slate-800 dark:text-slate-100", change: "Avg wait: 12mins", growth: "up", changeColor: "text-emerald-500" }
                ].map((st, i) => (
                  <div 
                    key={i}
                    className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-205 dark:border-slate-800 shadow-3xs flex flex-col justify-between hover:scale-103 transition duration-150"
                  >
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">{st.label}</span>
                    <div className="my-2.5">
                      <span className={`text-2xl sm:text-3xl font-black ${st.valColor} tracking-tight block`}>{st.value}</span>
                    </div>
                    <span className={`text-[9.5px] font-bold ${st.changeColor}`}>{st.change}</span>
                  </div>
                ))}
              </div>

              {/* Reactive Chart & Staff Roster Split Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Chart Box */}
                <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center border-b border-subtle dark:border-slate-850 pb-3">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Mandal Service Volume Logs</h3>
                      <p className="text-[10px] text-slate-400 font-medium">Monthly applications & processing trends metrics</p>
                    </div>
                    <span className="text-xs py-1 px-2.5 bg-slate-50 dark:bg-slate-800 border dark:border-slate-705 rounded-lg text-slate-500 dark:text-slate-300 font-bold font-mono">JUNE 2026 STATS</span>
                  </div>

                  {/* SVG Bar Chart Visualization */}
                  <div className="h-48 w-full flex items-end justify-between pt-6 px-4">
                    {[
                      { month: "Jan", apps: 80, approved: 72 },
                      { month: "Feb", apps: 110, approved: 98 },
                      { month: "Mar", apps: 160, approved: 145 },
                      { month: "Apr", apps: 130, approved: 120 },
                      { month: "May", apps: 185, approved: 160 },
                      { month: "Jun", apps: 120, approved: 104 }
                    ].map((d, index) => (
                      <div key={index} className="flex flex-col items-center gap-2 flex-1 group">
                        <div className="w-full flex justify-center items-end gap-1.5 h-36">
                          {/* Total Applications Column */}
                          <div 
                            style={{ height: `${(d.apps / 200) * 100}%` }} 
                            className="w-3 rounded-t-sm bg-blue-300 dark:bg-blue-900/40 group-hover:bg-blue-500 transition-all duration-300 relative"
                            title={`Applications: ${d.apps}`}
                          >
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20">{d.apps} Apps</span>
                          </div>
                          {/* Approved Applications Column */}
                          <div 
                            style={{ height: `${(d.approved / 200) * 100}%` }} 
                            className="w-3 rounded-t-sm bg-blue-600 dark:bg-amber-500 group-hover:bg-emerald-500 transition-all duration-300 relative"
                            title={`Approved: ${d.approved}`}
                          >
                            <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20">{d.approved} Approved</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-550 dark:text-slate-400 font-bold font-mono uppercase">{d.month}</span>
                      </div>
                    ))}
                  </div>

                  {/* Legend indicator */}
                  <div className="flex justify-center items-center gap-6 text-[10.5px] text-slate-500 mt-2 font-medium">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 bg-blue-300 dark:bg-blue-900/40 rounded-xs"></span>
                      <span>Total Submissions received</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 bg-blue-600 dark:bg-amber-500 rounded-xs"></span>
                      <span>Authorized Certificates Issued</span>
                    </div>
                  </div>
                </div>

                {/* Team Roster / Staffing Load */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Volunteer Duty Active</h3>
                    <p className="text-[10px] text-slate-400 font-medium">Penugonda village field assistants monitoring roster</p>
                  </div>
                  
                  <div className="divide-y divide-slate-100 dark:divide-slate-850">
                    {STAFF_TEAM.map((st, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-slate-100 dark:bg-slate-850 text-slate-700 dark:text-white flex items-center justify-center font-extrabold text-[10px]">
                            {st.name.charAt(0)}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 dark:text-white">{st.name}</span>
                            <p className="text-[10px] text-slate-450">{st.role}</p>
                          </div>
                        </div>
                        <span className={`text-[9.5px] py-0.5 px-2 font-bold rounded-sm uppercase tracking-wide ${st.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-blue-500/10 text-blue-400"}`}>{st.status}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Skeletons Loader Mock simulation for audit trail UI */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center gap-1.5 uppercase tracking-wider text-[11px] font-black text-blue-600 dark:text-amber-400">
                  <Fingerprint className="w-4.5 h-4.5 animate-pulse" />
                  <span>Administrative Audit Trails Logs (Secure Cryptographic Record)</span>
                </div>
                
                <div className="space-y-2.5 font-mono text-[10.5px] text-slate-500 dark:text-slate-450">
                  <div className="flex items-start gap-4 p-2 bg-slate-50 dark:bg-slate-950/40 rounded-lg">
                    <span className="text-blue-500">[03:40:02 GMT]</span>
                    <p>API: Synchronized volunteer demographic survey indices with AP National NIC master gateway database.</p>
                  </div>
                  <div className="flex items-start gap-4 p-2 bg-slate-50 dark:bg-slate-950/40 rounded-lg">
                    <span className="text-emerald-500">[02:15:18 GMT]</span>
                    <p>SECURE: AES-256 certificate key applied for Durga Bhavani caste endorsement docket token #29102.</p>
                  </div>
                  <div className="flex items-start gap-4 p-2 bg-slate-50 dark:bg-slate-950/40 rounded-lg animate-pulse">
                    <span className="text-amber-500">[00:02:40 GMT]</span>
                    <p>MONITOR: Mandal dispatcher checked SLA threshold for 4 remaining revenue documents (Revenue Department).</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW 2: CITIZEN APPLICATIONS MASTER TABLE */}
          {activeMenu === "applications" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Citizen Welfare & Certificate Applications</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-450">Search, filter, examine, and digitally approve or refuse citizen submissions.</p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button 
                    onClick={handleExportCSV}
                    className="px-3.5 py-2 bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border dark:border-slate-705 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-3xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button 
                    onClick={() => {
                      showToast("Regeneration index complete! All applications updated with e-Crop e-KYC indices.", "success");
                    }}
                    className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-md cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Force Re-Sync</span>
                  </button>
                </div>
              </div>

              {/* Filters Matrix bar */}
              <div className="p-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between shadow-3xs">
                <div className="flex flex-wrap gap-4 items-center">
                  {/* Status Dropdown */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Status:</span>
                    <select
                      value={statusFilter}
                      onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="All" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">All Statuses</option>
                      <option value="Pending" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Pending Only</option>
                      <option value="Under Verification" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Under Verification</option>
                      <option value="Approved" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Approved Only</option>
                      <option value="Rejected" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Rejected Only</option>
                    </select>
                  </div>

                  {/* Type Filter */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Type:</span>
                    <select
                      value={typeFilter}
                      onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-amber-500"
                    >
                      <option value="All" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">All Classes</option>
                      <option value="Scheme" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Welfare Schemes</option>
                      <option value="Certificate" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">Certificate Services</option>
                    </select>
                  </div>
                </div>

                {/* Sub-results counter */}
                <span className="text-[11px] font-bold text-slate-500 font-mono">Found {filteredApps.length} citizen applications matching filters</span>
              </div>

              {/* Interactive Applications Table */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-205 dark:border-slate-800 shadow-md overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs select-none">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-850 text-slate-500 uppercase tracking-widest text-[9.5px] border-b border-slate-150 dark:border-slate-800">
                      <th className="py-4 px-4 font-bold">Token ID</th>
                      <th className="py-4 px-4 font-bold">Citizen Name</th>
                      <th className="py-4 px-4 font-bold">Service Category</th>
                      <th className="py-4 px-4 font-bold">Sub Date</th>
                      <th className="py-4 px-4 font-bold">Status</th>
                      <th className="py-4 px-4 font-bold">Direct Verification</th>
                      <th className="py-4 px-4 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {currentApps.length > 0 ? (
                      currentApps.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/40 transition">
                          <td className="py-4.5 px-4 font-black text-blue-700 dark:text-amber-400 font-mono">{app.id}</td>
                          <td className="py-4.5 px-4">
                            <span className="font-extrabold text-slate-900 dark:text-white block">{app.applicantName}</span>
                            <span className="text-[10px] font-mono text-slate-450">{app.applicantPhone}</span>
                          </td>
                          <td className="py-4.5 px-4">
                            <span className="font-semibold text-slate-700 dark:text-slate-200 block">{app.itemName}</span>
                            <span className="text-[10px] uppercase font-bold tracking-wide text-slate-400">{app.type}</span>
                          </td>
                          <td className="py-4.5 px-4 font-medium text-slate-550 dark:text-slate-400 font-mono">{app.dateApplied}</td>
                          <td className="py-4.5 px-4">
                            <span className={`inline-flex items-center gap-1.5 py-1 px-2.5 rounded-full font-bold text-[10px] ${
                              app.status === "Approved" 
                                ? "bg-emerald-500/10 text-emerald-500" 
                                : app.status === "Rejected"
                                  ? "bg-rose-500/10 text-rose-500"
                                  : app.status === "Under Verification"
                                    ? "bg-blue-500/10 text-blue-400"
                                    : "bg-amber-500/10 text-amber-500"
                            }`}>
                              <span className={`h-1.5 w-1.5 rounded-full ${
                                app.status === "Approved" ? "bg-emerald-500" : app.status === "Rejected" ? "bg-rose-500" : app.status === "Under Verification" ? "bg-blue-500" : "bg-amber-500"
                              }`}></span>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-4.5 px-4">
                            <span className="inline-flex py-0.5 px-2 bg-slate-50 dark:bg-slate-950 border dark:border-slate-800 text-[10.5px] rounded font-mono font-bold text-slate-500 dark:text-slate-300">
                              Volunteer Endorsed
                            </span>
                          </td>
                          <td className="py-4.5 px-4 text-right space-x-2.5">
                            <button
                              onClick={() => { setSelectedApp(app); setModalMode("view"); }}
                              className="px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border dark:border-slate-700 font-bold text-[10px] rounded-lg text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              onClick={() => { setSelectedApp(app); setModalMode("approve"); }}
                              disabled={app.status === "Approved"}
                              className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 dark:disabled:bg-slate-850 dark:disabled:text-slate-600 text-white font-bold text-[10px] rounded-lg cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => { setSelectedApp(app); setModalMode("reject"); }}
                              disabled={app.status === "Rejected"}
                              className="px-2.5 py-1.5 bg-rose-600 hover:bg-rose-700 disabled:bg-slate-100 disabled:text-slate-400 dark:disabled:bg-slate-850 dark:disabled:text-slate-600 text-white font-bold text-[10px] rounded-lg cursor-pointer"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={7} className="py-12 bg-slate-50 dark:bg-slate-950 text-center text-slate-400 font-medium font-sans">
                          No citizen application records matching search index.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Pagination navigation bar */}
                {totalPages > 1 && (
                  <div className="p-4 border-t border-slate-150 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-slate-500 text-[11px] font-bold">Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredApps.length)} of {filteredApps.length} entries</span>
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="p-1 px-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border dark:border-slate-705 text-xs font-bold rounded-lg disabled:opacity-40 cursor-pointer"
                      >
                        Prev Page
                      </button>
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="p-1 px-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border dark:border-slate-705 text-xs font-bold rounded-lg disabled:opacity-40 cursor-pointer"
                      >
                        Next Page
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* VIEW 3: CERTIFICATES VERIFICATION */}
          {activeMenu === "certs-verification" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Certificate Issuance & Verification</h2>
                <p className="text-xs text-slate-500 dark:text-slate-450">Review and stamp Income, Caste, Residence, or Birth certificate applications securely.</p>
              </div>

              {/* Selector Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {["Income Certificate", "Caste Certificate", "Residence Certificate", "Birth Certificate"].map(cName => (
                  <button
                    key={cName}
                    onClick={() => setCertTypeVal(cName)}
                    className={`p-4 rounded-2xl border text-center transition cursor-pointer font-bold text-xs ${
                      certTypeVal === cName 
                        ? "bg-blue-600 dark:bg-amber-500 text-white dark:text-slate-950 border-transparent shadow" 
                        : "bg-white dark:bg-slate-900 hover:bg-slate-50 border-slate-205 dark:border-slate-800 text-slate-500 dark:text-slate-300"
                    }`}
                  >
                    {cName}
                  </button>
                ))}
              </div>

              {/* Certificate Verification Table Mockup focused */}
              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-4">
                  <div>
                    <span className="text-[10px] font-black uppercase text-blue-700 dark:text-amber-500 block">DEPT OF REVENUE RECS</span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">Pending {certTypeVal} Applications</h3>
                  </div>
                  <span className="text-[10.5px] py-1 px-2.5 bg-amber-500/10 text-amber-500 font-extrabold rounded-lg">48H SLA ALERTS</span>
                </div>

                {/* Submissions checklist with real actions */}
                <div className="space-y-4">
                  {applications.filter(a => {
                    const matchesTypeAndItemName = a.type === "Certificate" && a.itemName.includes(certTypeVal.split(" ")[0]);
                    const matchesQuery = searchQuery === "" || 
                                         a.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                         a.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                         a.remarks.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                         a.itemName.toLowerCase().includes(searchQuery.toLowerCase());
                    return matchesTypeAndItemName && matchesQuery;
                  }).map((certApp) => (
                    <div 
                      key={certApp.id}
                      className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-850 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                    >
                      <div className="lg:col-span-4 space-y-1">
                        <span className="text-[10px] font-mono text-blue-700 dark:text-amber-400 font-black tracking-wide">{certApp.id}</span>
                        <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{certApp.applicantName}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Date applied: {certApp.dateApplied}</p>
                        <p className="text-[11px] text-slate-450">Remarks: {certApp.remarks}</p>
                      </div>

                      <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="text-[9.5px] text-slate-400 font-semibold block uppercase font-sans">Biometric Status</span>
                            <span className={`font-black uppercase text-[10.5px] ${biometricVerified[certApp.id] ? "text-emerald-500" : "text-amber-500"}`}>
                              {biometricVerified[certApp.id] ? "✓ MATCHED" : "Awaiting validation"}
                            </span>
                          </div>
                          {!biometricVerified[certApp.id] && (
                            <button 
                              onClick={() => {
                                setBiometricVerified(prev => ({ ...prev, [certApp.id]: true }));
                                showToast(`Biometric fingerprint matched for ${certApp.applicantName}!`, "success");
                              }}
                              className="px-2 py-1 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 text-[9.5px] rounded font-extrabold uppercase tracking-wide transition cursor-pointer"
                            >
                              Verify Fingerprint
                            </button>
                          )}
                        </div>

                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="text-[9.5px] text-slate-400 font-semibold block uppercase font-sans">Digital Official Seal</span>
                            <span className={`font-black uppercase text-[10.5px] ${digitalSealApplied[certApp.id] ? "text-blue-650 dark:text-amber-400" : "text-slate-500"}`}>
                              {digitalSealApplied[certApp.id] ? "✓ STAMPED" : "Unsealed"}
                            </span>
                          </div>
                          {!digitalSealApplied[certApp.id] && (
                            <button 
                              onClick={() => {
                                setDigitalSealApplied(prev => ({ ...prev, [certApp.id]: true }));
                                showToast(`Digital AP Secretariat seal applied to token ${certApp.id}!`, "success");
                              }}
                              className="px-2 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 text-[9.5px] rounded font-black uppercase tracking-wide transition cursor-pointer"
                            >
                              Apply Seal
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="lg:col-span-3 flex justify-end gap-2.5">
                        <button
                          onClick={() => confirmApproval(certApp.id)}
                          disabled={!biometricVerified[certApp.id] || certApp.status === "Approved"}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white font-extrabold text-[10.5px] rounded-lg tracking-wider uppercase transition flex items-center gap-1 shadow-sm cursor-pointer"
                          title="Requires Biometrics Verified First"
                        >
                          <Stamp className="w-3.5 h-3.5" />
                          <span>Approve & Issue</span>
                        </button>
                        <button
                          onClick={() => { setSelectedApp(certApp); setModalMode("reject"); }}
                          className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[10.5px] rounded-lg tracking-wider uppercase transition cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                  {applications.filter(a => {
                    const matchesTypeAndItemName = a.type === "Certificate" && a.itemName.includes(certTypeVal.split(" ")[0]);
                    const matchesQuery = searchQuery === "" || 
                                         a.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                         a.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                         a.remarks.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                         a.itemName.toLowerCase().includes(searchQuery.toLowerCase());
                    return matchesTypeAndItemName && matchesQuery;
                  }).length === 0 && (
                    <div className="py-10 bg-slate-50 dark:bg-slate-950 text-center text-slate-400 font-bold rounded-2xl">
                      No active pending {certTypeVal} applications on desk matching search.
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* VIEW 4: WELFARE SCHEME VERIFICATION */}
          {activeMenu === "welfare-verification" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Welfare Schemes Eligibility Endorsements</h2>
                <p className="text-xs text-slate-500 dark:text-slate-450">Review and verify land holding limits, DWCRA memberships, and school Bonafide studie records.</p>
              </div>

              {/* Selector Bar */}
              <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 flex-wrap py-2">
                {[
                  { id: "ysr-talliki-vandanam", label: "Talliki Vandanam / Amma Vodi" },
                  { id: "ysr-annadata-sukhibhava", label: "Annadata Sukhibhava / Rythu Bharosa" },
                  { id: "ysr-mahila-shakthi", label: "NTR Bharosa Mahila Shakthi" }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedWelfareId(item.id)}
                    className={`py-2 px-4.5 text-xs font-bold transition whitespace-nowrap border-b-2 cursor-pointer ${
                      selectedWelfareId === item.id
                        ? "border-blue-700 dark:border-amber-400 text-blue-700 dark:text-amber-400 font-black"
                        : "border-transparent text-slate-450 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Grid content of Scheme verification checks */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left checklist panel */}
                <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-3">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Awaiting Beneficiary Certification</h3>
                    <span className="text-xs text-amber-500 font-bold font-mono">AUTOMATED LAND MATCH ACTIVE</span>
                  </div>

                  <div className="space-y-4">
                    {/* Filter and display corresponding applications from scheme files */}
                    {applications.filter(a => {
                      const matchesType = a.type === "Scheme";
                      const matchesQuery = searchQuery === "" || 
                                           a.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                           a.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                           a.itemName.toLowerCase().includes(searchQuery.toLowerCase());
                      return matchesType && matchesQuery;
                    }).map((sApp) => (
                      <div key={sApp.id} className="p-4 bg-slate-50 dark:bg-slate-950/20 border dark:border-slate-850 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div>
                          <span className="text-[10px] font-mono font-black text-blue-700 dark:text-amber-400 block">{sApp.id}</span>
                          <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{sApp.applicantName}</h4>
                          <span className="text-[10.5px] uppercase font-bold text-slate-450">{sApp.itemName}</span>
                        </div>
                        
                        {/* Land Verification scorecard */}
                        <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-205 dark:border-slate-800 text-xs font-sans">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">NIC Land registry check:</span>
                          <div className="flex items-center gap-2 font-bold text-slate-805 dark:text-slate-300 text-[11px]">
                            <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                            <span>1.8 Acres (UNDER LIMIT ✓)</span>
                          </div>
                          <span className="text-[10px] text-slate-450 mt-1 block">Ration card matched: PENUGONDA-AP</span>
                        </div>

                        {/* Direct fast approve */}
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => confirmApproval(sApp.id)}
                            disabled={sApp.status === "Approved"}
                            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white font-bold text-[10.5px] rounded-lg tracking-wider uppercase transition cursor-pointer"
                          >
                            Approve DBT
                          </button>
                          <button
                            onClick={() => { setSelectedApp(sApp); setModalMode("reject"); }}
                            className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10.5px] rounded-lg tracking-wider uppercase transition cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}
                    {applications.filter(a => {
                      const matchesType = a.type === "Scheme";
                      const matchesQuery = searchQuery === "" || 
                                           a.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                           a.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                           a.itemName.toLowerCase().includes(searchQuery.toLowerCase());
                      return matchesType && matchesQuery;
                    }).length === 0 && (
                      <div className="py-10 bg-slate-50 dark:bg-slate-950/20 text-center text-slate-400 font-bold rounded-2xl">
                        No pending welfare scheme applications on desk matching search.
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Analytics category summary */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider border-b dark:border-slate-850 pb-3">Eligibility Metrics</h3>
                  
                  <div className="space-y-4 text-xs font-sans">
                    <div>
                      <div className="flex justify-between items-center mb-1 text-[11px]">
                        <span className="text-slate-500 font-bold">Talliki Vandanam (Attendance criteria)</span>
                        <span className="font-extrabold text-slate-900 dark:text-white">82% Verified</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: "82%" }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1 text-[11px]">
                        <span className="text-slate-500 font-bold">Annadata (e-Crop Booking Match)</span>
                        <span className="font-extrabold text-slate-900 dark:text-white">94% Matched</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full">
                        <div className="bg-emerald-500 h-2 rounded-full" style={{ width: "94%" }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1 text-[11px]">
                        <span className="text-slate-500 font-bold">Mahila Shakthi DWCRA membership check</span>
                        <span className="font-extrabold text-slate-900 dark:text-white">68% Audited</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: "68%" }}></div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* VIEW 5: GRIEVANCES REDRESS CELL */}
          {activeMenu === "grievances" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Citizen Grievances Redress Cell (Spandana AP Model)</h2>
                <p className="text-xs text-slate-500 dark:text-slate-450">Review street, water, pension, or local security issues submitted by village ward residents.</p>
              </div>

              {/* Grievance list cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {grievances.filter(g => {
                  const matchesQuery = searchQuery === "" || 
                                       g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                       g.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                       g.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                       g.description.toLowerCase().includes(searchQuery.toLowerCase());
                  return matchesQuery;
                }).map((g) => (
                  <div 
                    key={g.id}
                    className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-4 hover:border-slate-350 dark:hover:border-slate-700 transition flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-red-700 dark:text-amber-500 font-black tracking-wide">{g.id}</span>
                        <span className={`py-0.5 px-2 text-[9px] font-bold rounded-lg ${
                          g.status === "Resolved" 
                            ? "bg-emerald-500/10 text-emerald-500" 
                            : g.status === "Under Verification"
                              ? "bg-blue-500/10 text-blue-400"
                              : "bg-amber-500/10 text-amber-500"
                        }`}>{g.status}</span>
                      </div>
                      
                      <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{g.category}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">{g.description}</p>
                      
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-850 text-[10.5px] text-slate-450">
                        <span className="block font-semibold">Submitted by: {g.name}</span>
                        <span className="block font-semibold">Phone: {g.phone}</span>
                        <span className="block mt-1 bg-slate-50 dark:bg-slate-950 p-2 rounded border dark:border-slate-800 font-mono text-[9.5px]">Official logs: {g.remarks}</span>
                      </div>
                    </div>

                    {/* Actions block */}
                    {g.status !== "Resolved" && (
                      <div className="flex gap-2.5 justify-end border-t border-slate-100 dark:border-slate-850 pt-3">
                        <button
                          onClick={() => handleUpdateGrievanceStatus(g.id, "Under Verification", "Assigned field dispatch staff checking leakages.")}
                          className="px-2.5 py-1.5 bg-blue-105 hover:bg-blue-200 dark:bg-slate-800 dark:hover:bg-slate-705 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[10px] rounded-lg transition"
                        >
                          Verify Field
                        </button>
                        <button
                          onClick={() => handleUpdateGrievanceStatus(g.id, "Resolved", "Redressal execution completed. Closed and verified with citizen.")}
                          className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg transition"
                        >
                          Resolve & Close
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {grievances.filter(g => {
                  const matchesQuery = searchQuery === "" || 
                                       g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                       g.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                       g.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                       g.description.toLowerCase().includes(searchQuery.toLowerCase());
                  return matchesQuery;
                }).length === 0 && (
                  <div className="col-span-1 lg:col-span-3 py-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl text-center text-slate-400 font-bold">
                    No active grievances matching your search.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* VIEW 8: STAFF MANAGEMENT */}
          {activeMenu === "staff-management" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Staff & Volunteer Team Management</h2>
                <p className="text-xs text-slate-500 dark:text-slate-450">Review administrative tasks load and field volunteer availability rosters.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Suresh Babu", designation: "Village Revenue Officer (VRO)", load: 8, rating: "4.9★", sID: "VRO-8291" },
                  { name: "Prasad Rao", designation: "Agriculture Asst (VAA)", load: 4, rating: "4.8★", sID: "VAA-1029" },
                  { name: "Divya Teja", designation: "Digital Assistant", load: 12, rating: "4.9★", sID: "DA-5921" },
                  { name: "Mohan Krishna", designation: "Panchayat Secretary (PS)", load: 6, rating: "4.7★", sID: "PS-0482" },
                  { name: "Aruna Kumari", designation: "Welfare & Education Asst", load: 10, rating: "4.9★", sID: "WEA-3304" }
                ].map((member, i) => (
                  <div key={i} className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="h-9 w-9 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-amber-500 rounded-xl flex items-center justify-center font-black">
                        {member.name.charAt(0)}
                      </div>
                      <span className="py-0.5 px-2 bg-emerald-500/10 text-emerald-500 rounded text-[9.5px] font-bold leading-none">{member.rating} Performance</span>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{member.name}</h4>
                      <p className="text-[10.5px] text-slate-500 uppercase font-semibold block mt-0.5">{member.designation}</p>
                      <span className="text-[10px] font-mono text-slate-450">ID Reference: {member.sID}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] border-t dark:border-slate-850 pt-2.5">
                      <span className="text-slate-450 font-medium">Currently Assigned Tasks:</span>
                      <strong className="text-slate-800 dark:text-white">{member.load} Submissions</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 10: NOTIFICATIONS & OFFICE BROADCASTS */}
          {activeMenu === "notifications" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex justify-between items-center">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Office Broadcast Notices & Alerts</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-450">Review internal circulars, server down times, or guidelines updates from district centers.</p>
                </div>
                <button
                  onClick={() => {
                    const newNot = { id: Math.random().toString(), title: "Grievances Overload SLA Warning", desc: "Penugonda Ward 14 has 5 active items near 72H thresholds. Please resolve first.", type: "urgent", time: "Just now" };
                    setOfficeNotices(prev => [newNot, ...prev]);
                    showToast("New internal broadcast notice added!", "success");
                  }}
                  className="px-3.5 py-1.8 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-black shadow-xs cursor-pointer"
                >
                  Create Mock Circular
                </button>
              </div>

              {/* Notices Cards list */}
              <div className="space-y-4">
                {officeNotices.map((n) => (
                  <div 
                    key={n.id}
                    className={`p-5 rounded-3xl border relative font-sans ${
                      n.type === "urgent" 
                        ? "bg-rose-50/60 dark:bg-rose-955/20 border-rose-150 dark:border-rose-900/40" 
                        : n.type === "warning"
                          ? "bg-amber-50/50 dark:bg-amber-955/10 border-amber-150 dark:border-amber-900/40"
                          : "bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b dark:border-slate-850 pb-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                          n.type === "urgent" ? "bg-rose-500 animate-ping" : n.type === "warning" ? "bg-amber-500" : "bg-blue-600"
                        }`}></span>
                        <h4 className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">{n.title}</h4>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto animate-none">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold font-mono">{n.time}</span>
                        <span className="text-slate-300 dark:text-slate-800 font-normal">|</span>
                        <button 
                          onClick={() => setOfficeNotices(prev => prev.filter(item => item.id !== n.id))}
                          className="text-[10px] font-extrabold text-slate-450 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition cursor-pointer flex items-center gap-1"
                        >
                          <span>Dismiss</span>
                          <span className="text-sm leading-none font-sans">&times;</span>
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-655 dark:text-slate-350 leading-relaxed font-sans">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 11: AI WORKFLOW ASSISTANT */}
          {activeMenu === "ai-assistant" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Smart Sachivalayam AI Assistant (Staff Manual Desk)</h2>
                <p className="text-xs text-slate-500 dark:text-slate-450">Instantly look up government guidelines, auto-suggest rejection templates, or draft citizen replies.</p>
              </div>

              {/* Chat Matrix split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Conversations Frame */}
                <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-3xl space-y-4 shadow-sm">
                  <div className="h-72 overflow-y-auto space-y-4 p-2 bg-slate-50 dark:bg-slate-950 rounded-2xl border dark:border-slate-850">
                    {aiChats.map((c, idx) => (
                      <div 
                        key={idx}
                        className={`flex gap-3 max-w-[85%] ${c.sender === "staff" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                      >
                        <div className={`h-7 w-7 rounded-lg shrink-0 flex items-center justify-center font-extrabold text-[10.5px] ${
                          c.sender === "staff" ? "bg-slate-800 text-white" : "bg-amber-500 text-slate-950"
                        }`}>
                          {c.sender === "staff" ? "ME" : "AI"}
                        </div>
                        <div className={`p-3.5 rounded-2xl text-[11.5px] leading-relaxed font-sans shadow-3xs ${
                          c.sender === "staff" 
                            ? "bg-slate-800 text-white rounded-tr-none" 
                            : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-tl-none border dark:border-slate-800"
                        }`}>
                          {c.text.split("\n").map((line, lIdx) => (
                            <p key={lIdx} className="mb-1">{line}</p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Input form */}
                  <div className="flex gap-2.5">
                    <input
                      type="text"
                      placeholder="Ask guidelines, land limits, rejection replies (e.g., 'Draft Income reject reply')..."
                      value={aiInput}
                      onChange={(e) => setAiInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") handleSendAiInput(); }}
                      className="w-full px-4.5 py-3 text-xs bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-amber-500 rounded-xl"
                    />
                    <button
                      onClick={handleSendAiInput}
                      className="p-3 bg-amber-500 hover:bg-amber-600 select-none text-slate-950 rounded-xl flex items-center justify-center cursor-pointer shadow-sm transition"
                    >
                      <Send className="w-4 h-4 text-slate-950" />
                    </button>
                  </div>
                </div>

                {/* Right procedural help manuals dictionary list */}
                <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 p-5 rounded-3xl space-y-3">
                  <h4 className="text-xs font-extrabold uppercase text-slate-900 dark:text-white tracking-widest border-b dark:border-slate-850 pb-2 flex items-center gap-1.5 leading-none">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Workflow Manual Q&A Presets:
                  </h4>
                  
                  <div className="space-y-2 text-[11px] font-sans">
                    {[
                      { q: "Revenue Certificate SLA Rules", a: "Integrated Caste checks carry a hard SLA limit of 15 statutory workdays or Mandal sign-offs." },
                      { q: "Household Income Thresholds", a: "BPL verification boundary: Less than 1.5 Lakhs Rural / 2 Lakhs Urban annual household income ledger." },
                      { q: "Land boundaries metrics rules", a: "Rythu Bharosa requires active e-Crop bookings verified biometrically on site by field VAA." }
                    ].map((pres, pIdx) => (
                      <div 
                        key={pIdx} 
                        className="p-2.5 bg-slate-50 dark:bg-slate-950 rounded-xl border dark:border-slate-850 hover:border-amber-500 cursor-pointer transition text-left"
                        onClick={() => {
                          setAiChats(prev => [
                            ...prev,
                            { sender: "staff", text: `What are the rules for ${pres.q}?`, time: "Just now" },
                            { sender: "ai", text: pres.a, time: "Just now" }
                          ]);
                        }}
                      >
                        <span className="font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                          {pres.q}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* VIEW 12: SETTINGS PANEL */}
          {activeMenu === "settings" && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">Administrative Portal Settings</h2>
                <p className="text-xs text-slate-500 dark:text-slate-450">Manage local security variables, SLA warning alerts, and system display styles.</p>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 text-xs font-sans space-y-4 max-w-lg">
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Mandal Security Standards</h3>
                
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-slate-850 dark:text-white font-extrabold block">Aadhaar Bio-Scan Lock</strong>
                      <span className="text-[10.5px] text-slate-500 block">Requires dual biometric fingerprint confirmation for welfare approve actions.</span>
                    </div>
                    <span className="py-1 px-3 bg-emerald-500/10 text-emerald-500 font-extrabold rounded-md uppercase text-[10px]">ALWAYS ACTIVE</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-slate-850 dark:text-white font-extrabold block">Crypto Seal Digital Standard</strong>
                      <span className="text-[10.5px] text-slate-500 block">Affixes a dynamic official stamp code to issued local revenue PDF records.</span>
                    </div>
                    <span className="py-1 px-3 bg-blue-500/10 text-blue-400 font-extrabold rounded-md uppercase text-[10px]">SECURED SHA-256</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <strong className="text-slate-850 dark:text-white font-extrabold block">Force Dark Mode Appearance</strong>
                      <span className="text-[10.5px] text-slate-500 block">Sets default dark dashboard mode automatically for ergonomic long desk shifts.</span>
                    </div>
                    <button 
                      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                      className="px-3.5 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-705 border border-slate-250 dark:border-slate-700 font-black text-[10.5px] rounded-lg text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Toggle Dark/Light Mode
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* REACTIVE OPERATION DETAIL MODALS */}
      <AnimatePresence>
        {selectedApp && modalMode && (
          <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 text-slate-800 dark:text-slate-100 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6"
            >
              
              {/* Modal Banner */}
              <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-850 pb-3">
                <div>
                  <span className="text-[10px] font-mono font-black text-blue-700 dark:text-amber-400 tracking-wider block">{selectedApp.id}</span>
                  <h3 className="text-lg font-black text-slate-905 dark:text-white mt-1">
                    {modalMode === "view" && "Citizen Submission Record"}
                    {modalMode === "approve" && "Confirm Official Endorsement"}
                    {modalMode === "reject" && "Refuse Submission Registration"}
                    {modalMode === "requestDoc" && "Request Document Correction"}
                  </h3>
                </div>
                <button 
                  onClick={() => { setModalMode(null); setSelectedApp(null); }}
                  className="p-1 px-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-rose-500 hover:text-white h-7 w-7 rounded-sm flex items-center justify-center cursor-pointer text-xs"
                >
                  &times;
                </button>
              </div>

              {/* View layout details */}
              {modalMode === "view" && (
                <div className="space-y-4 text-xs font-sans text-slate-650 dark:text-slate-300">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl border dark:border-slate-850">
                      <strong className="text-[10px] uppercase text-slate-400 font-bold block">Individual Applicant:</strong>
                      <span className="font-extrabold text-slate-900 dark:text-white text-sm block mt-0.5">{selectedApp.applicantName}</span>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl border dark:border-slate-850">
                      <strong className="text-[10px] uppercase text-slate-400 font-bold block">Mobile proof:</strong>
                      <span className="font-extrabold text-slate-950 dark:text-white text-sm block mt-0.5">{selectedApp.applicantPhone}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-950/50 rounded-xl border dark:border-slate-850">
                    <strong className="text-[10px] uppercase text-slate-400 font-bold block">Welfare Service / Item Name:</strong>
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm block mt-0.5">{selectedApp.itemName}</span>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border dark:border-slate-850 space-y-1.5">
                    <strong className="text-[10px] uppercase text-slate-450 font-bold block">Official Audit remarks logs:</strong>
                    <p className="italic text-slate-700 dark:text-slate-300 font-medium">{selectedApp.remarks}</p>
                  </div>

                  <div className="space-y-1.5">
                    <strong className="text-[11px] font-bold text-slate-400 block uppercase">Filing Timeline Audit trails:</strong>
                    <div className="divide-y divide-slate-100 dark:divide-slate-850 text-[10.5px]">
                      {selectedApp.timeline.map((item, id) => (
                        <div key={id} className="py-2 flex justify-between font-mono">
                          <span className="font-extrabold text-blue-750 dark:text-amber-400">{item.status} &bull; {item.date}</span>
                          <span className="text-slate-450">{item.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-2.5">
                    <button
                      onClick={() => setModalMode("requestDoc")}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-705 border border-slate-200 dark:border-slate-700 rounded-xl text-[10.5px] font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Request Support Document
                    </button>
                    <button
                      onClick={() => { 
                        confirmApproval(selectedApp.id);
                      }}
                      disabled={selectedApp.status === "Approved"}
                      className="px-4.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10.5px] rounded-xl tracking-wider uppercase transition cursor-pointer"
                    >
                      Seal & Approve
                    </button>
                  </div>
                </div>
              )}

              {/* Approve Confirmation */}
              {modalMode === "approve" && (
                <div className="space-y-4 text-xs font-sans">
                  <p className="leading-relaxed text-slate-655 dark:text-slate-300">
                    By confirming this approval action, you represent that the citizen's Aadhaar Study proof, Rice card family tree indexes, and biometrical files have been verified, matching the Andhra Pradesh statutory rules guidelines and department SLA.
                  </p>
                  <p className="p-3 bg-slate-50 dark:bg-slate-950/40 rounded-xl border dark:border-slate-850 text-slate-500">
                    An AES Encrypted token containing the digital verification seal index will be dispatched instantly to the citizen and stored on their Applications center.
                  </p>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => { setModalMode(null); setSelectedApp(null); }}
                      className="px-4 py-2 border border-slate-205 dark:border-slate-800 rounded-xl hover:bg-slate-50 text-[10.5px] font-bold"
                    >
                      Cancel Action
                    </button>
                    <button
                      onClick={() => confirmApproval(selectedApp.id)}
                      className="px-4.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10.5px] rounded-xl tracking-wider uppercase transition shadow-sm cursor-pointer"
                    >
                      Confirm Digital Endorsement
                    </button>
                  </div>
                </div>
              )}

              {/* Reject configuration */}
              {modalMode === "reject" && (
                <div className="space-y-4 text-xs font-sans">
                  <p className="text-slate-600 dark:text-slate-300">
                    Please provide an explicit, clear regulatory validation exclusion reason to reject the citizen's application.
                  </p>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Official Exclusion Reason Remarks</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="e.g. Household income limits exceed 1.5 Lakhs. Tax-filer detected in standard bio verification check list."
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      className="w-full p-3.5 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-rose-500 rounded-xl text-xs"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => { setRejectReason(""); setModalMode(null); setSelectedApp(null); }}
                      className="px-4 py-2 border border-slate-205 dark:border-slate-800 rounded-xl hover:bg-slate-50 text-[10.5px] font-medium"
                    >
                      Discard Refusal
                    </button>
                    <button
                      onClick={() => confirmRejection(selectedApp.id)}
                      className="px-4.5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[10.5px] rounded-xl tracking-wider uppercase transition cursor-pointer"
                    >
                      Confirm Reject Refusal
                    </button>
                  </div>
                </div>
              )}

              {/* Custom correction document request */}
              {modalMode === "requestDoc" && (
                <div className="space-y-4 text-xs font-sans">
                  <p className="text-slate-655 dark:text-slate-300">
                    Specify the outstanding additional support documents requested from the citizen to complete audit verification.
                  </p>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1.5">Correct Supporting Document Required</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fresh certified Income Adangal slip, Study certificate étudier"
                      value={docRequestList}
                      onChange={(e) => setDocRequestList(e.target.value)}
                      className="w-full px-3.5 h-11 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 rounded-xl"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => { setDocRequestList(""); setModalMode(null); setSelectedApp(null); }}
                      className="px-4 py-2 border border-slate-205 dark:border-slate-800 rounded-xl hover:bg-slate-50 text-[10.5px] font-medium"
                    >
                      Cancel Clarification
                    </button>
                    <button
                      onClick={() => confirmDocRequest(selectedApp.id)}
                      className="px-4.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[10.5px] rounded-xl tracking-wider uppercase transition cursor-pointer"
                    >
                      Request Document Correction
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
