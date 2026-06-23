import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { db } from "../firebase";
import { doc, setDoc, deleteDoc, collection, query, where, getDocs } from "firebase/firestore";
import { INITIAL_APPLICATIONS } from "../data";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Edit2,
  Trash2,
  XCircle,
  X,
  User,
  Phone,
  RefreshCw,
  Search,
  Filter,
  Check,
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";
import { ApplicationRecord, ApplicationStatus } from "../types";

interface MyApplicationsProps {
  applications: ApplicationRecord[];
  setApplications: React.Dispatch<React.SetStateAction<ApplicationRecord[]>>;
  language: "en" | "te";
  setActiveTab: (tab: string) => void;
  currentUser?: { name?: string; phone?: string; aadhaar?: string; role?: string } | null;
}

export default function MyApplications({
  applications,
  setApplications,
  language,
  setActiveTab,
  currentUser
}: MyApplicationsProps) {
  // Local notification state
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshStatus = async () => {
    setIsRefreshing(true);
    try {
      // Find eligible phone to query
      const phone = currentUser?.phone || (applications.length > 0 ? applications[0].applicantPhone : null);
      if (!phone) {
        throw new Error("No registered session details found.");
      }

      const qApps = query(
        collection(db, "applications"),
        where("applicantPhone", "==", phone)
      );

      const querySnapshot = await getDocs(qApps);
      const records: ApplicationRecord[] = [];
      querySnapshot.forEach((doc) => {
        records.push(doc.data() as ApplicationRecord);
      });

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

      // Merge with custom local storage applications
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        try {
          const localApps = JSON.parse(localAppsRaw) as ApplicationRecord[];
          localApps.forEach(la => {
            if (la.applicantPhone === phone) {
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
          console.error("Local apps merge error during refresh:", e);
        }
      }

      // Merge with INITIAL_APPLICATIONS matching current user phone
      if (INITIAL_APPLICATIONS) {
        INITIAL_APPLICATIONS.forEach(ia => {
          if (ia.applicantPhone === phone && !records.some(r => r.id === ia.id)) {
            records.push(ia);
          }
        });
      }

      // Sort latest first
      records.sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime());

      // Filter out deleted IDs from blacklist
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
      showNotification(
        language === "te"
          ? "దరఖాస్తు స్థితి విజయవంతంగా నవీకరించబడింది!"
          : "Application Status Updated",
        "success"
      );
    } catch (error) {
      console.error("Error refreshing application statuses: ", error);
      showNotification(
        language === "te"
          ? "తాజా స్థితిని పొందడం సాధ్యం కాలేదు"
          : "Unable to fetch latest status",
        "error"
      );
    } finally {
      setIsRefreshing(false);
    }
  };

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (message: string, type: "success" | "error" | "info" = "success") => {
    setNotification({ message, type });
  };

  // State for search and filter within My Applications
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Selected Application for Modals
  const [selectedApp, setSelectedApp] = useState<ApplicationRecord | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Editing state
  const [editingApp, setEditingApp] = useState<ApplicationRecord | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");

  // Re-applying state
  const [reapplyingApp, setReapplyingApp] = useState<ApplicationRecord | null>(null);
  const [isReapplyModalOpen, setIsReapplyModalOpen] = useState(false);
  const [reapplyName, setReapplyName] = useState("");
  const [reapplyPhone, setReapplyPhone] = useState("");

  // Confirmation state for delete/cancel
  const [confirmCancelApp, setConfirmCancelApp] = useState<ApplicationRecord | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  // English / Telugu Bilingual Texts
  const text = {
    title: language === "te" ? "నా దరఖాస్తుల నిర్వహణ" : "My Applications Management",
    subtitle: language === "te" ? "మీరు సమర్పించిన సంక్షేమ పథకాలు మరియు ధృవీకరణ పత్రాల స్థితిని ఇక్కడ సులభంగా వీక్షించవచ్చు, సవరించవచ్చు లేదా రద్దు చేయవచ్చు." : "Seamlessly monitor, edit, cancel or re-apply for your submitted welfare schemes and certificate registrations.",
    searchPlaceholder: language === "te" ? "ఐడి లేదా పథకం పేరుతో వెతకండి..." : "Search by ID or Scheme/Certificate name...",
    filterAll: language === "te" ? "అన్ని దరఖాస్తులు" : "All Applications",
    filterPending: language === "te" ? "పెండింగ్" : "Pending",
    filterVerification: language === "te" ? "పరిశీలనలో ఉన్నవి" : "Under Verification",
    filterApproved: language === "te" ? "ఆమోదించబడినవి" : "Approved",
    filterRejected: language === "te" ? "తిరస్కరించబడినవి font-sans" : "Rejected",
    tableId: language === "te" ? "దరఖాస్తు ఐడి" : "Application ID",
    tableScheme: language === "te" ? "పథకం / సేవ" : "Scheme / Service",
    tableApplicant: language === "te" ? "దరఖాస్తుదారు" : "Applicant",
    tableDate: language === "te" ? "తేదీ" : "Date Applied",
    tableStatus: language === "te" ? "ప్రస్తుత స్థితి" : "Workflow Status",
    tableActions: language === "te" ? "చర్యలు" : "Actions",
    btnView: language === "te" ? "వివరాలు" : "View Details",
    btnEdit: language === "te" ? "సవరించు" : "Edit Details",
    btnCancel: language === "te" ? "రద్దు చేయి" : "Cancel",
    btnDelete: language === "te" ? "తొలగించు" : "Delete",
    btnReapply: language === "te" ? "తిరిగి అప్లై చేయి" : "Re-Apply",
    badgePending: language === "te" ? "పెండింగ్" : "Pending",
    badgeVerification: language === "te" ? "పరిశీలనలో ఉంది" : "Under Verification",
    badgeApproved: language === "te" ? "ఆమోదించబడింది" : "Approved",
    badgeRejected: language === "te" ? "తిరస్కరించబడింది" : "Rejected",
    noApplications: language === "te" ? "ఎలాంటి దరఖాస్తులు కనుగొనబడలేదు." : "No applications match your search filters.",
    noApplicationsReason: language === "te" ? "దయచేసి మీ ఫిల్టర్లను మార్చండి లేదా పథకాల విభాగం నుండి కొత్తగా దరఖాస్తు చేసుకోండి." : "Try adjusting your search term or apply for a fresh scheme from the Welfare Schemes tab.",
    backToSchemes: language === "te" ? "పథకాలకు వెళ్ళు" : "Go to Welfare Schemes",
    
    // Status Guidelines Messages
    pendingEditRule: language === "te" ? "గమనిక: పెండింగ్ దరఖాస్తుల వివరాలను సవరించవచ్చు లేదా రద్దు చేయవచ్చు." : "Pending applications can be fully edited or cancelled/deleted.",
    verificationCancelRule: language === "te" ? "గమనిక: పరిశీలనలో ఉన్న దరఖాస్తుల వివరాలను మార్చలేము, కేవలం రద్దు చేయవచ్చు." : "Applications under verification cannot be edited. You can only request cancellation.",
    approvedRule: language === "te" ? "గమనిక: ఆమోదించబడిన దరఖాస్తులను సవరించడం లేదా రద్దు చేయడం సాధ్యం కాదు." : "Approved certificate and welfare disbursements cannot be modified or deleted.",
    rejectedRule: language === "te" ? "గమనిక: తిరస్కరించబడిన దరఖాస్తును తిరిగి నామమాత్రంగా అప్‌లోడ్ చేసి అప్లై చేయవచ్చు." : "Rejected applications can be re-applied with updated details.",

    // Modal view details
    detailsHeader: language === "te" ? "దరఖాస్తు సమగ్ర వివరాలు" : "Application Comprehensive Details",
    detailsApplicantName: language === "te" ? "దరఖాస్తుదారు పేరు:" : "Applicant Name:",
    detailsPhoneName: language === "te" ? "మొబైల్ సంఖ్య:" : "Registered Mobile:",
    detailsRemarksName: language === "te" ? "సచివాలయం రిమార్కులు:" : "Portal Remarks:",
    detailsTypeLabel: language === "te" ? "సేవ రకం:" : "Service Category:",
    detailsTimelineLabel: language === "te" ? "దశలవారీ కాలక్రమం" : "Workflow Audits Timeline",
    schemeType: language === "te" ? "సంక్షేమ పథకం" : "Welfare Scheme",
    certType: language === "te" ? "ధృవీకరణ పత్రం" : "Certificate",

    // Edit modal
    editHeader: language === "te" ? "పెండింగ్ దరఖాస్తు సవరణ" : "Edit Pending Application Details",
    editInputName: language === "te" ? "దరఖాస్తుదారు పూర్తి పేరు" : "Applicant Full Name",
    editInputPhone: language === "te" ? "కనెక్ట్ మొబైల్ సంఖ్య" : "Contact Mobile Number",
    btnSave: language === "te" ? "మార్పులను సేవ్ చేయి" : "Save Changes",
    btnCancelModal: language === "te" ? "రద్దు చేయి" : "Cancel",

    // Reapply modal
    reapplyHeader: language === "te" ? "సంక్షేమ పథకానికి తిరిగి దరఖాస్తు చేయుట" : "Re-Apply for Welfare Scheme Program",
    reapplyHeaderSub: language === "te" ? "గతంలో తిరస్కరించబడిన దరఖాస్తును నూతన వివరాలతో సమర్పించి పరిశీలనకు పంపండి." : "Submit an updated application file of the previously rejected program to re-initiate verification.",
    btnSubmitReapply: language === "te" ? "తిరిగి సమర్పించు (Submit)" : "Submit Re-Application",

    // Confirm modal
    confirmHeader: language === "te" ? "ఖచ్చితంగా రద్దు చేయాలనుకుంటున్నారా?" : "Are you sure you want to cancel?",
    confirmPendingDesc: language === "te" ? "ఈ దరఖాస్తును తొలగించడం వల్ల మీ డేటా మరియు రిజిస్ట్రేషన్ శాశ్వతంగా తొలగించబడతాయి. ఈ చర్యను వెనక్కి తీసుకోలేము." : "Deleting this pending registration will permanently remove your file from the system queues. This action is irreversible.",
    confirmVerificationDesc: language === "te" ? "పరిశీలన ప్రక్రియలో ఉన్న ఈ దరఖాస్తును రద్దు చేయడానికి సచివాలయ అధికారికి అభ్యర్థన పంపబడుతుంది. దరఖాస్తు రద్దు చేయబడుతుంది." : "An official cancellation request will be filed with your Ward Volunteer. The active verification pipeline will be terminated.",
    btnConfirmYes: language === "te" ? "అవును, రద్దు చేయి" : "Yes, Terminate & Cancel",
    btnConfirmNo: language === "te" ? "కాదు, అలాగే ఉంచు" : "No, Keep Active",

    // Notification Messages
    notifEditSuccess: language === "te" ? "దరఖాస్తుదారు వివరాలు విజయవంతంగా నవీకరించబడ్డాయి!" : "Applicant details successfully updated!",
    notifDeleteSuccess: language === "te" ? "దరఖాస్తు విజయవంతంగా రద్దు చేయబడింది/తొలగించబడింది!" : "Application registration successfully cancelled and deleted!",
    notifReapplySuccess: language === "te" ? "సంక్షేమ పథకానికి విజయవంతంగా తిరిగి దరఖాస్తు సమర్పించబడింది! కొత్త ఐడి: " : "Re-application submitted successfully! Set to Pending queue with ID: ",
    approvedNotification: language === "te" ? "ఆమోదించబడిన దరఖాస్తులను రద్దు చేయలేరు!" : "Approved distributions are locked and cannot be cancelled or deleted.",
    close: language === "te" ? "మూసివేయి" : "Close"
  };

  // Helper values for background styles based on status
  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case "Pending":
        return {
          bg: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800",
          icon: <Clock className="w-3.5 h-3.5 text-amber-500" />
        };
      case "Under Verification":
        return {
          bg: "bg-blue-50 dark:bg-slate-900 text-blue-700 dark:text-amber-400 border-blue-200 dark:border-slate-700",
          icon: <RefreshCw className="w-3.5 h-3.5 text-blue-600 dark:text-amber-400 animate-spin-slow" />
        };
      case "Approved":
        return {
          bg: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800",
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
        };
      case "Rejected":
        return {
          bg: "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800",
          icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
        };
      default:
        return {
          bg: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
          icon: <FileText className="w-3.5 h-3.5" />
        };
    }
  };

  // Action: Open details modal
  const handleOpenDetails = (app: ApplicationRecord) => {
    setSelectedApp(app);
    setIsDetailModalOpen(true);
  };

  // Action: Open edit modal
  const handleOpenEdit = (app: ApplicationRecord) => {
    if (app.status !== "Pending") {
      showNotification("Only pending applications can be modified.", "error");
      return;
    }
    setEditingApp(app);
    setEditName(app.applicantName);
    setEditPhone(app.applicantPhone);
    setIsEditModalOpen(true);
  };

  // Action: Submit edit
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApp) return;

    if (!editName.trim() || !editPhone.trim()) {
      showNotification("Please fill in all details.", "error");
      return;
    }

    // Phone format validation (must be 10 digits as per firestore rules)
    if (editPhone.length !== 10 || isNaN(Number(editPhone))) {
      showNotification("Please enter a valid 10-digit phone number.", "error");
      return;
    }

    const updatedTimeline = [
      ...editingApp.timeline,
      {
        status: editingApp.status,
        date: new Date().toISOString().split("T")[0],
        description: `Applicant contact details updated: Name to "${editName}", Mobile to "${editPhone}"`
      }
    ];

    const updatedApp = {
      ...editingApp,
      applicantName: editName,
      applicantPhone: editPhone,
      timeline: updatedTimeline
    };

    setDoc(doc(db, "applications", editingApp.id), updatedApp)
      .then(() => {
        showNotification(text.notifEditSuccess, "success");
      })
      .catch((err) => {
        console.error("Firestore app edit failed: ", err);
        showNotification("Failed to update application on server.", "error");
      });

    setIsEditModalOpen(false);
    setEditingApp(null);
  };

  // Action: Open cancel confirmation popup
  const handleOpenConfirmCancel = (app: ApplicationRecord) => {
    if (app.status === "Approved") {
      showNotification(text.approvedNotification, "error");
      return;
    }
    setConfirmCancelApp(app);
    setIsConfirmModalOpen(true);
  };

  // Action: Confirm cancel/delete
  const handleConfirmCancel = () => {
    if (!confirmCancelApp) return;

    const appId = confirmCancelApp.id;

    // 1. Optimistically update local parent UI state
    setApplications((prev) => prev.filter((a) => a.id !== appId));

    // 2. Clear from custom localStorage application stores
    try {
      const localAppsRaw = localStorage.getItem("local_applications");
      if (localAppsRaw) {
        const localApps = JSON.parse(localAppsRaw).filter((a: any) => a.id !== appId);
        localStorage.setItem("local_applications", JSON.stringify(localApps));
      }
      const localGrvsRaw = localStorage.getItem("local_grievances");
      if (localGrvsRaw) {
        const localGrvs = JSON.parse(localGrvsRaw).filter((g: any) => g.id !== appId);
        localStorage.setItem("local_grievances", JSON.stringify(localGrvs));
      }

      // 3. Add to permanent blacklist of deleted IDs in localStorage 
      const deletedRaw = localStorage.getItem("deleted_application_ids") || "[]";
      const deletedIds = JSON.parse(deletedRaw);
      if (!deletedIds.includes(appId)) {
        deletedIds.push(appId);
        localStorage.setItem("deleted_application_ids", JSON.stringify(deletedIds));
      }
    } catch (e) {
      console.warn("Storage sync issues on delete:", e);
    }

    // 4. Send backend queries
    const promises = [deleteDoc(doc(db, "applications", appId))];
    if (appId.startsWith("AP-GRV-")) {
      promises.push(deleteDoc(doc(db, "grievances", appId)));
    }

    Promise.all(promises)
      .then(() => {
        showNotification(text.notifDeleteSuccess, "success");
      })
      .catch((err) => {
        console.error("Firestore delete failed: ", err);
        // Fallback or silent skip since local states were already pruned successfully
      });

    setIsConfirmModalOpen(false);
    setConfirmCancelApp(null);
  };

  // Action: Open re-apply modal
  const handleOpenReapply = (app: ApplicationRecord) => {
    if (app.status !== "Rejected") return;
    setReapplyingApp(app);
    setReapplyName(app.applicantName);
    setReapplyPhone(app.applicantPhone);
    setIsReapplyModalOpen(true);
  };

  // Action: Submit re-apply
  const handleSaveReapply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reapplyingApp) return;

    if (!reapplyName.trim() || !reapplyPhone.trim()) {
      showNotification("Please complete all input fields.", "error");
      return;
    }

    // Phone format validation (must be 10 digits as per firestore rules)
    if (reapplyPhone.length !== 10 || isNaN(Number(reapplyPhone))) {
      showNotification("Please enter a valid 10-digit phone number.", "error");
      return;
    }

    const todayDate = new Date().toISOString().split("T")[0];
    
    const updatedModel = {
      ...reapplyingApp,
      applicantName: reapplyName,
      applicantPhone: reapplyPhone,
      dateApplied: todayDate,
      status: "Pending" as const,
      remarks: "Re-applied online. Preliminary data submitted for ward executive processing.",
      timeline: [
        {
          status: "Pending" as const,
          date: todayDate,
          description: "Re-applied successfully. Documents updated and queued for executive review."
        }
      ]
    };

    setDoc(doc(db, "applications", reapplyingApp.id), updatedModel)
      .then(() => {
        showNotification(`${text.notifReapplySuccess}${reapplyingApp.id}`, "success");
      })
      .catch((err) => {
        console.error("Firestore app re-apply failed: ", err);
        showNotification("Failed to submit re-application to server.", "error");
      });

    setIsReapplyModalOpen(false);
    setReapplyingApp(null);
  };

  // Filter and search logic
  const filteredApps = applications.filter(app => {
    const matchesSearch =
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicantName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "All" || app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 animate-fade-in text-slate-800 dark:text-slate-100" id="my-apps-management-hub">
      
      {/* SUCCESS/ERROR TOAST NOTIFICATION BANNER */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border ${
              notification.type === "success"
                ? "bg-slate-900 border-emerald-500/35 text-white"
                : notification.type === "error"
                ? "bg-rose-900 border-rose-500/35 text-white"
                : "bg-slate-900 border-slate-700/60 text-white"
            } max-w-md w-11/12 font-sans`}
            id="global-portal-notification-banner"
          >
            {notification.type === "success" ? (
              <div className="bg-emerald-500/15 p-2 rounded-xl border border-emerald-500/30">
                <Check className="w-5 h-5 text-emerald-400" />
              </div>
            ) : notification.type === "error" ? (
              <div className="bg-rose-500/15 p-2 rounded-xl border border-rose-500/30">
                <AlertTriangle className="w-5 h-5 text-rose-450" />
              </div>
            ) : (
              <div className="bg-blue-500/15 p-2 rounded-xl border border-blue-500/30">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
            )}
            
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-bold leading-snug">{notification.message}</p>
            </div>
            
            <button
              onClick={() => setNotification(null)}
              className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Info Panel */}
      <div className="bg-gradient-to-r from-blue-705 to-indigo-900 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-lg border border-blue-800 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="absolute inset-0 bg-radial-at-t from-blue-800/60 via-slate-900/90 to-slate-950 opacity-95"></div>
        <div className="absolute top-10 right-10 w-48 h-48 bg-amber-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>

        <div className="relative z-10 max-w-4xl space-y-4">
          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/20 text-blue-350 text-xs font-semibold border border-blue-500/20 font-sans">
            <Layers className="w-3.5 h-3.5" />
            {language === "te" ? "నా సేవలు & లబ్ధిదారులు" : "Citizen Application Dashboard"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none font-sans">
            {text.title}
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans">
            {text.subtitle}
          </p>
        </div>

        {/* Refresh Status Action Button */}
        <div className="relative z-10 flex-shrink-0 self-start md:self-center">
          <button
            onClick={handleRefreshStatus}
            disabled={isRefreshing}
            className="group flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 active:scale-95 disabled:scale-100 disabled:opacity-50 text-slate-950 font-extrabold text-xs sm:text-sm px-4.5 py-2.5 rounded-xl transition shadow-md select-none cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : 'group-hover:rotate-45'} transition duration-300`} />
            {isRefreshing 
              ? (language === "te" ? "స్థితి నవీకరించబడుతోంది..." : "Refreshing Status...") 
              : (language === "te" ? "స్థితిని నవీకరించు" : "Refresh Status")
            }
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 p-4 sm:p-6 rounded-2xl shadow-3xs flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full lg:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:ring-1 focus:outline-none placeholder-slate-400 font-sans"
            placeholder={text.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex overflow-x-auto no-scrollbar gap-1.5 w-full lg:w-auto py-1 justify-start lg:justify-end select-none">
          {[
            { id: "All", label: text.filterAll },
            { id: "Pending", label: text.filterPending },
            { id: "Under Verification", label: text.filterVerification },
            { id: "Approved", label: text.filterApproved },
            { id: "Rejected", label: text.filterRejected }
          ].map(pill => (
            <button
              key={pill.id}
              onClick={() => setStatusFilter(pill.id)}
              className={`px-3.5 py-1.5 text-[11px] sm:text-xs font-bold rounded-xl whitespace-nowrap transition cursor-pointer ${
                statusFilter === pill.id
                  ? "bg-blue-700 dark:bg-amber-500 text-white dark:text-slate-950 shadow-xs"
                  : "bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 text-slate-600 dark:text-slate-400 hover:bg-slate-100"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rules Notice Ribbons Column */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { key: "pen", bg: "bg-amber-500/10 border-amber-300/35", title: text.filterPending, desc: text.pendingEditRule },
          { key: "ver", bg: "bg-blue-500/10 border-blue-400/35", title: text.filterVerification, desc: text.verificationCancelRule },
          { key: "app", bg: "bg-emerald-500/10 border-emerald-400/35", title: text.filterApproved, desc: text.approvedRule },
          { key: "rej", bg: "bg-rose-500/10 border-rose-450/35", title: text.filterRejected, desc: text.rejectedRule }
        ].map(ruleItem => (
          <div
            key={ruleItem.key}
            className={`p-3.5 rounded-xl border ${ruleItem.bg} text-[11px] font-medium leading-relaxed shadow-3xs hover:scale-[1.01] transition duration-150 flex flex-col gap-1`}
          >
            <span className="font-extrabold tracking-wide uppercase text-[9px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
              {ruleItem.title} Guidelines
            </span>
            <p className="text-slate-600 dark:text-slate-350">{ruleItem.desc}</p>
          </div>
        ))}
      </div>

      {/* Applications Data Core View */}
      {filteredApps.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-805 rounded-3xl p-10 sm:p-16 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-105 dark:bg-slate-950 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-2 border dark:border-slate-850">
            <Search className="w-8 h-8" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">{text.noApplications}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-405 leading-relaxed font-sans">
              {text.noApplicationsReason}
            </p>
          </div>
          <div className="pt-2">
            <button
              onClick={() => setActiveTab("schemes")}
              className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold text-xs rounded-xl transition shadow-3xs cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>{text.backToSchemes}</span>
              <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE PRESENTATION LAYOUT */}
          <div className="hidden md:block overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm">
            <table className="w-full text-left border-collapse" id="desktop-applications-grid-table">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-950 text-slate-450 dark:text-slate-500 border-b border-slate-200 dark:border-slate-805 text-[10px] font-extrabold uppercase tracking-widest leading-none">
                  <th className="py-4 px-6 select-none">{text.tableId}</th>
                  <th className="py-4 px-6">{text.tableScheme}</th>
                  <th className="py-4 px-6">{text.tableApplicant}</th>
                  <th className="py-4 px-6">{text.tableDate}</th>
                  <th className="py-4 px-6">{text.tableStatus}</th>
                  <th className="py-4 px-6 text-right">{text.tableActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-805">
                {filteredApps.map((app) => {
                  const statusStyling = getStatusColor(app.status);
                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-slate-50/55 dark:hover:bg-slate-800/35 transition duration-100 align-middle"
                    >
                      {/* ID */}
                      <td className="py-4 px-6">
                        <span className="font-mono text-xs font-black text-slate-800 dark:text-slate-250 select-all tracking-wider py-1 px-2 bg-slate-50 dark:bg-slate-950 border dark:border-slate-800 rounded-lg">
                          {app.id}
                        </span>
                      </td>

                      {/* SCHEME */}
                      <td className="py-4 px-6 font-sans">
                        <div className="space-y-0.5">
                          <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {app.itemName}
                          </p>
                          <span className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">
                            {app.type === "Scheme" ? text.schemeType : text.certType}
                          </span>
                        </div>
                      </td>

                      {/* APPLICANT */}
                      <td className="py-4 px-6">
                        <div className="space-y-0.5 font-sans">
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            {app.applicantName}
                          </p>
                          <p className="text-[10px] text-slate-450 dark:text-slate-500 font-mono flex items-center gap-1.5">
                            <Phone className="w-3 h-3 opacity-60" /> {app.applicantPhone}
                          </p>
                        </div>
                      </td>

                      {/* DATE */}
                      <td className="py-4 px-6 font-mono text-xs text-slate-500">
                        {app.dateApplied}
                      </td>

                      {/* STATUS */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 py-1 px-3 border rounded-xl text-xs font-black tracking-wide ${statusStyling.bg}`}>
                          {statusStyling.icon}
                          <span>
                            {app.status === "Pending" && text.badgePending}
                            {app.status === "Under Verification" && text.badgeVerification}
                            {app.status === "Approved" && text.badgeApproved}
                            {app.status === "Rejected" && text.badgeRejected}
                            {!["Pending", "Under Verification", "Approved", "Rejected"].includes(app.status) && app.status}
                          </span>
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td className="py-4 px-6 text-right">
                        <div className="inline-flex gap-1.5 items-center">
                          {/* Details */}
                          <button
                            onClick={() => handleOpenDetails(app)}
                            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-amber-400 rounded-xl transition cursor-pointer"
                            title={text.btnView}
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Edit (Pending only) */}
                          {app.status === "Pending" ? (
                            <button
                              onClick={() => handleOpenEdit(app)}
                              className="p-2 bg-slate-105 dark:bg-slate-800 hover:bg-amber-100 text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 rounded-xl transition cursor-pointer"
                              title={text.btnEdit}
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <div className="w-8 h-8" /> // spacing
                          )}

                          {/* Re-apply (Rejected only) */}
                          {app.status === "Rejected" && (
                            <button
                              onClick={() => handleOpenReapply(app)}
                              className="p-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl transition cursor-pointer inline-flex items-center gap-1 hover:scale-102"
                              title={text.btnReapply}
                            >
                              <RefreshCw className="w-4 h-4 animate-spin-slow" />
                            </button>
                          )}

                          {/* Cancel/Delete */}
                          {app.status !== "Approved" ? (
                            <button
                              onClick={() => handleOpenConfirmCancel(app)}
                              className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 text-slate-600 dark:text-slate-400 hover:text-rose-600 rounded-xl transition cursor-pointer"
                              title={app.status === "Pending" ? text.btnDelete : text.btnCancel}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              disabled
                              className="p-2 bg-slate-50 dark:bg-slate-950 opacity-40 text-slate-300 dark:text-slate-700 rounded-xl cursor-not-allowed"
                              title={text.approvedRule}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS PRESENTATION LAYOUT */}
          <div className="grid grid-cols-1 md:hidden gap-5" id="mobile-applications-cards-list">
            {filteredApps.map((app) => {
              const statusStyling = getStatusColor(app.status);
              return (
                <div
                  key={app.id}
                  className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-3xs space-y-4"
                >
                  {/* Top Identifier & Status */}
                  <div className="flex items-center justify-between gap-1.5 flex-wrap">
                    <span className="font-mono text-[11px] font-black tracking-wider py-1 px-2.5 bg-slate-55 dark:bg-slate-950 border dark:border-slate-800 rounded-lg text-slate-800 dark:text-slate-300">
                      {app.id}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 py-1 px-2.5 border rounded-lg text-[11px] font-black ${statusStyling.bg}`}>
                      {statusStyling.icon}
                      <span>
                        {app.status === "Pending" && text.badgePending}
                        {app.status === "Under Verification" && text.badgeVerification}
                        {app.status === "Approved" && text.badgeApproved}
                        {app.status === "Rejected" && text.badgeRejected}
                        {!["Pending", "Under Verification", "Approved", "Rejected"].includes(app.status) && app.status}
                      </span>
                    </span>
                  </div>

                  {/* Program title info */}
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                      {app.itemName}
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] text-slate-450 font-bold uppercase tracking-widest pl-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                      <span>{app.type === "Scheme" ? text.schemeType : text.certType}</span>
                    </div>
                  </div>

                  {/* Citizen and Date specs */}
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 text-slate-650 dark:text-slate-400 rounded-xl space-y-1.5 text-xs font-sans">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Applicant:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-300">{app.applicantName}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Mobile:</span>
                      <span className="font-mono text-slate-800 dark:text-slate-300">{app.applicantPhone}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400 dark:text-slate-500 font-medium">Applied Date:</span>
                      <span className="font-mono text-slate-800 dark:text-slate-300">{app.dateApplied}</span>
                    </div>
                  </div>

                  {/* Row buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-1 font-sans">
                    {/* Secondary button: Details */}
                    <button
                      onClick={() => handleOpenDetails(app)}
                      className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{text.btnView}</span>
                    </button>

                    {/* Conditional Primary Action Buttons */}
                    {app.status === "Pending" && (
                      <button
                        onClick={() => handleOpenEdit(app)}
                        className="py-2 px-3 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border border-amber-200/50 hover:bg-amber-100 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>{text.btnEdit}</span>
                      </button>
                    )}

                    {app.status === "Rejected" && (
                      <button
                        onClick={() => handleOpenReapply(app)}
                        className="py-2 px-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer hover:scale-101"
                      >
                        <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                        <span>{text.btnReapply}</span>
                      </button>
                    )}

                    {app.status === "Under Verification" && (
                      <button
                        onClick={() => handleOpenConfirmCancel(app)}
                        className="py-2 px-3 bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{text.btnCancel}</span>
                      </button>
                    )}

                    {app.status === "Approved" && (
                      <div className="py-2 px-3 bg-slate-50 dark:bg-slate-950 opacity-55 text-slate-400 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-transparent">
                        <Check className="w-3.5 h-3.5" />
                        <span>{text.badgeApproved}</span>
                      </div>
                    )}
                  </div>

                  {/* Extra cancel option for pending applications on mobile layout */}
                  {app.status === "Pending" && (
                    <button
                      onClick={() => handleOpenConfirmCancel(app)}
                      className="w-full py-1.5 hover:bg-rose-50 text-rose-500 text-[10px] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1 transition cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>{text.btnDelete}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* VIEW DETAILS DIALOG MODAL BOX */}
      <AnimatePresence>
        {isDetailModalOpen && selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop layer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDetailModalOpen(false)}
              className="absolute inset-0 bg-slate-950"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 font-sans text-slate-800 dark:text-slate-100"
              id="details-application-modal"
            >
              {/* Header */}
              <div className="bg-slate-50 dark:bg-slate-950 p-6 border-b border-slate-150 dark:border-slate-805 flex justify-between items-center">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest leading-none">Workflow Auditor</span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">{text.detailsHeader}</h3>
                </div>
                <button
                  onClick={() => setIsDetailModalOpen(false)}
                  className="p-2 cursor-pointer text-slate-405 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto no-scrollbar">
                
                {/* ID and Status badge */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border dark:border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">ID Token</span>
                    <span className="font-mono text-base font-black tracking-wider text-slate-900 dark:text-slate-200">{selectedApp.id}</span>
                  </div>
                  <div className="text-right sm:text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">State Workflow status</span>
                    <span className={`inline-flex items-center gap-1.5 py-1 px-3 border rounded-xl text-xs font-black ${getStatusColor(selectedApp.status).bg}`}>
                      {getStatusColor(selectedApp.status).icon}
                      <span>{selectedApp.status}</span>
                    </span>
                  </div>
                </div>

                {/* Grid attributes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border dark:border-slate-855 rounded-xl space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">{text.tableScheme}</span>
                    <p className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-200">{selectedApp.itemName}</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border dark:border-slate-855 rounded-xl space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">{text.detailsTypeLabel}</span>
                    <p className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-250">
                      {selectedApp.type === "Scheme" ? text.schemeType : text.certType}
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border dark:border-slate-855 rounded-xl space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">{text.detailsApplicantName}</span>
                    <p className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-200">{selectedApp.applicantName}</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border dark:border-slate-855 rounded-xl space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">{text.detailsPhoneName}</span>
                    <p className="text-xs sm:text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{selectedApp.applicantPhone}</p>
                  </div>
                </div>

                {/* Remarks Statement */}
                <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl space-y-1">
                  <span className="text-[10px] tracking-widest font-extrabold text-amber-600 uppercase block">{text.detailsRemarksName}</span>
                  <p className="text-xs sm:text-sm text-slate-705 dark:text-slate-300 leading-relaxed italic pr-2 font-sans">
                    "{selectedApp.remarks}"
                  </p>
                </div>

                {/* Timeline display */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {text.detailsTimelineLabel}
                  </h4>

                  <div className="relative pl-6 border-l-2 border-slate-100 dark:border-slate-800 space-y-6">
                    {selectedApp.timeline.map((item, idx) => (
                      <div key={idx} className="relative">
                        {/* Dot marker */}
                        <span className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 ${
                          item.status === "Approved" ? "bg-emerald-500" :
                          item.status === "Rejected" ? "bg-rose-500" :
                          item.status === "Under Verification" ? "bg-blue-600" : "bg-amber-500"
                        }`} />
                        
                        <div className="space-y-1 pl-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-black text-slate-800 dark:text-slate-100">{item.status}</span>
                            <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500 font-bold">{item.date}</span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-150 dark:border-slate-805 flex justify-end items-center">
                <button
                  onClick={() => setIsDetailModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-900 border dark:bg-slate-800 dark:border-transparent text-white font-bold text-xs rounded-xl cursor-pointer shadow-3xs"
                >
                  {text.close}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* EDIT MODAL DIALOG POPUP */}
      <AnimatePresence>
        {isEditModalOpen && editingApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-slate-950"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 font-sans text-slate-800 dark:text-slate-100"
              id="edit-application-modal"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-150 dark:border-slate-805 flex justify-between items-center text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950">
                <h3 className="font-extrabold text-sm sm:text-base">{text.editHeader}</h3>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body Form */}
              <form onSubmit={handleSaveEdit}>
                <div className="p-6 space-y-4">
                  {/* Prefilled program */}
                  <div className="p-3.5 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                    <span className="text-[9px] font-extrabold uppercase text-amber-600 tracking-wider block">Editing Application</span>
                    <span className="text-xs font-black text-slate-800 dark:text-slate-250 select-none block">{editingApp.itemName}</span>
                    <span className="text-[10px] font-mono text-slate-400">{editingApp.id}</span>
                  </div>

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wide block">
                      {text.editInputName}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl px-4 pl-9 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-sans focus:outline-none"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wide block">
                      {text.editInputPhone}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl px-4 pl-9 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-mono focus:outline-none"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        required
                        placeholder="9876543210"
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-150 dark:border-slate-805 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 text-xs font-bold rounded-xl cursor-pointer bg-white dark:bg-slate-900"
                  >
                    {text.btnCancelModal}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold text-xs rounded-xl shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{text.btnSave}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* RE-APPLY MODAL DIALOG POPUP */}
      <AnimatePresence>
        {isReapplyModalOpen && reapplyingApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsReapplyModalOpen(false)}
              className="absolute inset-0 bg-slate-950"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 font-sans text-slate-800 dark:text-slate-100"
              id="reapply-application-modal"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-150 dark:border-slate-805 flex justify-between items-center text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950">
                <h3 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-amber-500 animate-spin-slow" />
                  <span>{text.reapplyHeader}</span>
                </h3>
                <button
                  onClick={() => setIsReapplyModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body Form */}
              <form onSubmit={handleSaveReapply}>
                <div className="p-6 space-y-4">
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {text.reapplyHeaderSub}
                  </p>

                  {/* Rejected program display context */}
                  <div className="p-3.5 bg-rose-500/5 border border-rose-500/10 rounded-xl space-y-1">
                    <span className="text-[9px] font-extrabold uppercase text-rose-550 tracking-wider block">Reviewing Disqualification Cause</span>
                    <span className="text-xs font-black text-slate-800 dark:text-slate-200 block">{reapplyingApp.itemName}</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">"{reapplyingApp.remarks}"</p>
                  </div>

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wide block">
                      {text.editInputName}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 pl-9 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-300 font-sans focus:outline-none"
                        value={reapplyName}
                        onChange={(e) => setReapplyName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-extrabold text-slate-400 uppercase tracking-wide block">
                      {text.editInputPhone}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 pl-9 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-300 font-mono focus:outline-none"
                        value={reapplyPhone}
                        onChange={(e) => setReapplyPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-150 dark:border-slate-800 flex justify-end gap-2.5 font-sans">
                  <button
                    type="button"
                    onClick={() => setIsReapplyModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 text-xs font-bold rounded-xl cursor-pointer bg-white dark:bg-slate-900"
                  >
                    {text.btnCancelModal}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>{text.btnSubmitReapply}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CONFIRMATION POPUP FOR CANCEL/DELETE ACTION */}
      <AnimatePresence>
        {isConfirmModalOpen && confirmCancelApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsConfirmModalOpen(false)}
              className="absolute inset-0 bg-slate-950"
            />

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6 font-sans text-slate-800 dark:text-slate-100"
              id="confirm-cancellation-modal"
            >
              {/* Alert Icon & Header info */}
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mx-auto shadow-3xs">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-none">
                  {text.confirmHeader}
                </h3>
              </div>

              {/* Responsive context description */}
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl space-y-1.5 border dark:border-slate-850">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Active Target File</span>
                <span className="text-xs font-black text-slate-800 dark:text-slate-200 block leading-tight">{confirmCancelApp.itemName}</span>
                <span className="font-mono text-[10px] text-slate-400 block">{confirmCancelApp.id}</span>
                
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-2 border-t dark:border-slate-800">
                  {confirmCancelApp.status === "Pending" ? text.confirmPendingDesc : text.confirmVerificationDesc}
                </p>
              </div>

              {/* Confirmation choice row */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => setIsConfirmModalOpen(false)}
                  className="w-full py-2.5 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 text-xs font-bold rounded-xl cursor-pointer bg-white dark:bg-slate-900 hover:bg-slate-100 text-center order-2 sm:order-1"
                >
                  {text.btnConfirmNo}
                </button>
                <button
                  onClick={handleConfirmCancel}
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-3xs cursor-pointer text-center flex items-center justify-center gap-1.5 order-1 sm:order-2"
                >
                  <XCircle className="w-4 h-4 font-black" />
                  <span>{text.btnConfirmYes}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
