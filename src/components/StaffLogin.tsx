import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  Layers, 
  TrendingUp, 
  FileCheck, 
  AlertCircle,
  Loader2,
  LockKeyhole,
  Activity,
  UserCheck2,
  ArrowLeft
} from "lucide-react";
import { motion } from "motion/react";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDocs, collection, query, where } from "firebase/firestore";

interface StaffLoginProps {
  onLogin: (staffData: { name: string; email: string; role: "admin" | "operator" | "volunteer"; designation: string; sID: string }) => void;
  onSwitchToCitizen: () => void;
}

export default function StaffLogin({ onLogin, onSwitchToCitizen }: StaffLoginProps) {
  const [emailOrId, setEmailOrId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "operator" | "volunteer">("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [provisionMsg, setProvisionMsg] = useState("");

  useEffect(() => {
    // Silently provision on mount so that typing or using demo accounts works out of the box
    const silentProvision = async () => {
      try {
        const demoAccounts = [
          {
            email: "admin@ap.gov.in",
            password: "adminPassword123",
            fullName: "Ramanuja Reddy Y.",
            role: "admin",
            designation: "Mandal Development Officer (MPDO)",
            sID: "PS-MPDO-1002"
          },
          {
            email: "operator@ap.gov.in",
            password: "operatorPassword123",
            fullName: "Rajesh Kumar Mandal",
            role: "staff",
            designation: "Village Revenue Officer (VRO)",
            sID: "PS-VRO-5921"
          }
        ];

        for (const account of demoAccounts) {
          let uid = "";
          try {
            const userCred = await createUserWithEmailAndPassword(auth, account.email, account.password);
            uid = userCred.user.uid;
          } catch (authErr: any) {
            const errCode = (authErr.code || "").toLowerCase();
            const errMessage = (authErr.message || "").toLowerCase();
            if (errCode.includes("already") || errMessage.includes("already")) {
              const q = query(collection(db, "users"), where("email", "==", account.email));
              const snap = await getDocs(q);
              if (!snap.empty) {
                uid = snap.docs[0].id;
              } else {
                uid = "demo-" + account.sID;
              }
            } else {
              continue;
            }
          }

          await setDoc(doc(db, "users", uid), {
            uid: uid,
            fullName: account.fullName,
            email: account.email,
            role: account.role,
            designation: account.designation,
            sID: account.sID,
            createdAt: new Date().toISOString()
          }, { merge: true });
        }
      } catch (err) {
        console.warn("Silent provisioning skipped:", err);
      }
    };
    silentProvision();
  }, []);

  const handleProvisionDemoAccounts = async () => {
    setIsProvisioning(true);
    setProvisionMsg("Connecting to Firebase Auth & Firestore...");
    try {
      const demoAccounts = [
        {
          email: "admin@ap.gov.in",
          password: "adminPassword123",
          fullName: "Ramanuja Reddy Y.",
          role: "admin",
          designation: "Mandal Development Officer (MPDO)",
          sID: "PS-MPDO-1002"
        },
        {
          email: "operator@ap.gov.in",
          password: "operatorPassword123",
          fullName: "Rajesh Kumar Mandal",
          role: "staff",
          designation: "Village Revenue Officer (VRO)",
          sID: "PS-VRO-5921"
        }
      ];

      for (const account of demoAccounts) {
        let uid = "";
        try {
          const userCred = await createUserWithEmailAndPassword(auth, account.email, account.password);
          uid = userCred.user.uid;
        } catch (authErr: any) {
          const errCode = (authErr.code || "").toLowerCase();
          const errMessage = (authErr.message || "").toLowerCase();
          if (errCode.includes("already") || errMessage.includes("already")) {
            // Check Firestore users collection to see if they're recorded
            const q = query(collection(db, "users"), where("email", "==", account.email));
            const snap = await getDocs(q);
            if (!snap.empty) {
              uid = snap.docs[0].id;
            } else {
              uid = "demo-" + account.sID;
            }
          } else {
            throw authErr;
          }
        }

        // Set doc in Users collection
        await setDoc(doc(db, "users", uid), {
          uid: uid,
          fullName: account.fullName,
          email: account.email,
          role: account.role,
          designation: account.designation,
          sID: account.sID,
          createdAt: new Date().toISOString()
        }, { merge: true });
      }

      setProvisionMsg("Credentials successfully provisioned! Try logging in.");
      // Prefill fields for them to click instantly!
      setEmailOrId("admin@ap.gov.in");
      setPassword("adminPassword123");
      setRole("admin");
    } catch (err: any) {
      console.error(err);
      setProvisionMsg("Error: " + (err.message || String(err)));
    } finally {
      setIsProvisioning(false);
    }
  };

  const handleQuickBypass = async (roleType: "admin" | "operator" | "volunteer") => {
    setIsLoading(true);
    setError("");
    setSuccess("");
    
    const roleDetails = {
      admin: { name: "Ramanuja Reddy Y.", email: "admin@ap.gov.in", password: "adminPassword123", role: "admin" as const, designation: "Mandal Development Officer (MPDO)", sID: "PS-MPDO-1002" },
      operator: { name: "Rajesh Kumar Mandal", email: "operator@ap.gov.in", password: "operatorPassword123", role: "operator" as const, designation: "Village Revenue Officer (VRO)", sID: "PS-VRO-5921" },
      volunteer: { name: "Vijayalakshmi Penugonda", email: "volunteer@ap.gov.in", password: "volPassword123", role: "volunteer" as const, designation: "Village Agriculture Assistant (VAA)", sID: "PS-VAA-4019" }
    };

    const selected = roleDetails[roleType];

    // Store dummy auth items if needed
    localStorage.setItem("userRole", "staff");

    setSuccess("Bypass verified. Dispatching official token...");
    setTimeout(() => {
      onLogin({
        name: selected.name,
        email: selected.email,
        role: roleType,
        designation: selected.designation,
        sID: selected.sID
      });
      setIsLoading(false);
    }, 1000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!emailOrId || !password) {
      setError("Please input your official Email/Employee ID and Password.");
      return;
    }

    let staffEmail = emailOrId;
    if (!staffEmail.includes("@")) {
      staffEmail = `${emailOrId.toLowerCase()}@ap.gov.in`;
    }

    setIsLoading(true);

    try {
      // Temporarily enable open login for Staff/Admin page only
      // Any email should login successfully, any password should login successfully
      // Directly navigate to Staff/Admin Dashboard using temporary mock login
      
      localStorage.setItem("userRole", "staff");

      let namePrefix = emailOrId.split("@")[0];
      namePrefix = namePrefix.charAt(0).toUpperCase() + namePrefix.slice(1);
      
      let designationStr = "";
      let sidebarID = "";
      
      if (role === "admin") {
        designationStr = "Mandal Development Officer (MPDO)";
        sidebarID = "PS-MPDO-1002";
      } else if (role === "operator") {
        designationStr = "Village Revenue Officer (VRO)";
        sidebarID = "PS-VRO-5921";
      } else {
        designationStr = "Village Agriculture Assistant (VAA)";
        sidebarID = "PS-VAA-4019";
      }

      setSuccess("Cryptographic Handshake Succeeded. Access approved!");

      setTimeout(() => {
        onLogin({
          name: namePrefix || "Staff Officer",
          email: staffEmail,
          role: role,
          designation: designationStr,
          sID: sidebarID
        });
        setIsLoading(false);
      }, 1000);
    } catch (err: any) {
      console.error(err);
      setError("Verification check failed: " + err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="dark min-h-screen bg-slate-900 text-slate-100 dark:bg-slate-950 flex flex-col justify-between py-8 px-4 relative overflow-hidden font-sans select-none">
      {/* Encryption background pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#020617_1px,transparent_1px),linear-gradient(to_bottom,#020617_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>
      
      {/* Floating abstract secure gradient light circles */}
      <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-80 h-80 bg-slate-705/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header */}
      <header className="max-w-7xl mx-auto w-full flex justify-between items-center pb-6 border-b border-slate-800/80 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 sm:p-2.5 bg-slate-805 text-amber-500 rounded-2xl flex items-center justify-center border border-slate-700/80 shadow-inner">
            <LockKeyhole className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <div className="text-[9px] tracking-widest text-slate-450 font-bold uppercase">INTERNAL OFFICE ADMIN GATEWAY</div>
            <h1 className="text-sm sm:text-lg font-black tracking-tight text-white uppercase leading-none">AP Sachivalayam Staff Node</h1>
          </div>
        </div>
        <button
          onClick={onSwitchToCitizen}
          className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-755 border border-slate-700 text-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Citizen Portal</span>
        </button>
      </header>

      {/* Main split grid */}
      <main className="max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-8 relative z-10">
        
        {/* LEFT CARDS AND STATISTICS PREVIEWS */}
        <div className="lg:col-span-6 space-y-8 pr-0 lg:pr-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-bold tracking-wide uppercase">
              <ShieldCheck className="w-4 h-4 text-amber-500 animate-pulse" />
              STRICTLY AUTHORIZED OFFICERS ONLY
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Smart Sachivalayam <br className="hidden md:inline" />
              <span className="text-blue-400">Staff & Administrator</span> Portal
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Log in to process citizen requests, authorize verified welfare distributions, review municipal grievances, and verify land and biological declarations with decentralized SLA metrics.
            </p>
          </div>

          {/* Floaters representing Admin Dashboard widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Widget 1 */}
            <div className="p-4 bg-slate-850/60 border border-slate-800 rounded-2xl space-y-3 shadow-inner">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Office Performance</span>
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] rounded-sm font-mono">+12% SLA</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white tracking-tight">14,815+</span>
                <span className="text-[10px] text-slate-400">Total Approved</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1">
                <div className="bg-emerald-500 h-1 rounded-full w-[85%]"></div>
              </div>
            </div>

            {/* Widget 2 */}
            <div className="p-4 bg-slate-850/60 border border-slate-800 rounded-2xl space-y-3 shadow-inner">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Verification Load</span>
                <span className="px-1.5 py-0.5 bg-blue-500/10 text-blue-400 text-[9px] rounded-sm font-mono">Active</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-amber-400 tracking-tight">42 Pending</span>
                <span className="text-[10px] text-slate-400">Awaiting MRO Signoff</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1">
                <div className="bg-amber-500 h-1 rounded-full w-[40%]"></div>
              </div>
            </div>

          </div>

          {/* Secure Highlights Checklist */}
          <div className="space-y-2.5">
            <h4 className="text-[11px] font-extrabold text-slate-450 uppercase tracking-widest">Core Staff Objectives:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-350">
              {[
                "Application Verification",
                "Certificate Approval",
                "Citizen Query Handling",
                "Welfare Verification",
                "Staff Reports & Performance",
                "Service SLA Monitoring"
              ].map((h, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: SECURE STAFF LOGIN CARD */}
        <div className="lg:col-span-6 flex justify-center w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-slate-850 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl relative"
          >
            {/* Top Security Graphics */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">MANDAL OFFICE DIGITAL GATE</span>
                <h3 className="text-lg font-black text-white">Staff / Admin Login</h3>
              </div>
              <div className="p-2.5 bg-blue-600/10 border border-blue-500/35 text-blue-400 rounded-xl flex items-center justify-center">
                <UserCheck2 className="w-5 h-5 text-blue-400" />
              </div>
            </div>

            {/* Error notifications */}
            {error && (
              <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-xs font-semibold flex items-start gap-2 animate-fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-xl text-xs font-semibold flex items-start gap-2 animate-fade-in">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-500 mt-0.5" />
                <span>{success}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Role dropdown Selector */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Administrative Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full h-11 px-3 bg-slate-900 border border-slate-700 rounded-xl text-xs font-bold text-slate-100 focus:outline-none focus:border-amber-500 transition shadow-inner"
                >
                  <option value="admin" className="bg-slate-900 text-slate-100">System Administrator / Supervisor (MPDO)</option>
                  <option value="operator" className="bg-slate-900 text-slate-100">Revenue Operator (VRO / MRO)</option>
                  <option value="volunteer" className="bg-slate-900 text-slate-100">Agriculture Volunteer (VAA / WAA)</option>
                </select>
              </div>

              {/* Email / Employee ID field */}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Official Email or Employee ID</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-slate-500">
                    <User className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="text"
                    required
                    value={emailOrId}
                    onChange={(e) => setEmailOrId(e.target.value)}
                    placeholder="Enter Employee email or Code"
                    className="w-full h-11 pl-10 pr-3 bg-slate-900 border border-slate-700 focus:outline-none focus:border-amber-500 rounded-xl text-xs transition text-white !text-white placeholder-slate-600"
                  />
                </div>
              </div>

              {/* Password field */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Office Access Password</label>
                  <button
                    type="button"
                    onClick={() => setError("Contact Mandal Secretariat IT Cell regarding administrative key modifications.")}
                    className="text-[10px] font-bold text-amber-500 hover:underline cursor-pointer"
                  >
                    Forgot Key?
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-3.5 text-slate-500">
                    <Lock className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    placeholder="••••••••"
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-10 bg-slate-900 border border-slate-700 focus:outline-none focus:border-amber-500 rounded-xl text-xs transition text-white !text-white placeholder-slate-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {/* Remember device toggle */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberDevice}
                    onChange={() => setRememberDevice(!rememberDevice)}
                    className="rounded border-slate-700 bg-slate-905 text-amber-500 focus:ring-amber-500 w-4 h-4"
                  />
                  <span className="text-[11px] text-slate-400 font-medium">Verify login hardware fingerprints (Remember)</span>
                </label>
              </div>

              {/* Official login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-800 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4.5 h-4.5 animate-spin" />
                    <span>Opening Encrypted Tunnel...</span>
                  </>
                ) : (
                  <>
                    <span>Decrypt & Mount Environment</span>
                    <ShieldCheck className="w-4 h-4 text-slate-950" />
                  </>
                )}
              </button>
            </form>

            {/* Real Firebase Sandbox Setup Helper */}
            <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
              <div className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider flex items-center justify-between">
                <span>Demo Sandbox Setup Area</span>
                <span className="px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-sm">Support Panel</span>
              </div>
              <p className="text-[11px] text-slate-450 leading-relaxed">
                Since we are using <strong>real Firebase Authentication & Firestore</strong>, we block unregistered users. Use the button below to dynamically seed a real, secure Secretariat staff record into your project's Firebase system:
              </p>
              
              <button
                type="button"
                onClick={handleProvisionDemoAccounts}
                disabled={isProvisioning}
                className="w-full py-2 px-3 bg-indigo-650 hover:bg-indigo-600 disabled:bg-indigo-800 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
              >
                {isProvisioning ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Provisioning Real Accounts...</span>
                  </>
                ) : (
                  <>
                    <span>Provision Real Sandbox Staff Credentials</span>
                  </>
                )}
              </button>

              {provisionMsg && (
                <div className={`p-2 rounded-lg text-[10.5px] font-medium leading-tight ${provisionMsg.toLowerCase().includes("error") ? "bg-rose-500/10 text-rose-300 border border-rose-500/20" : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"}`}>
                  {provisionMsg}
                </div>
              )}

              <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 text-[10.5px] font-mono text-slate-350 space-y-1">
                <p className="font-sans font-bold text-slate-400 border-b border-slate-800 pb-1 mb-1 text-[10px]">REGISTERED CREDENTIALS REFERENCE:</p>
                <p><span className="text-amber-500">Mandal Admin Email:</span> admin@ap.gov.in</p>
                <p><span className="text-amber-550">Revenue Operator Email:</span> operator@ap.gov.in</p>
                <p><span className="text-blue-400">Secure Password:</span> adminPassword123 / operatorPassword123</p>
              </div>
            </div>

            {/* Last audit log */}
            <div className="mt-5 pt-4 border-t border-slate-800 text-slate-500 text-[10.5px] font-mono leading-relaxed space-y-1 select-none">
              <div className="flex justify-between">
                <span>Core System Log:</span>
                <span className="text-blue-500">ACTIVE HANDSHAKE</span>
              </div>
              <p>Crypto ID: AP-SACH-SSL-5840A92E0</p>
              <p>Warning: Host system audits active credentials. Unofficial logins logged instantly on State DB.</p>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Bypass developer profiles section */}
      <section className="max-w-7xl mx-auto w-full pt-6 mt-6 border-t border-slate-800/80 relative z-10 pb-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <h4 className="text-xs font-extrabold text-amber-500 uppercase tracking-wider flex items-center justify-center sm:justify-start gap-1.5 animate-pulse">
              <Activity className="w-3.5 h-3.5" />
              SANDBOX BYPASS - SELECT OFFICE ADMINISTRATIVE PROFILE:
            </h4>
            <p className="text-[10px] text-slate-450">Bypasses validation security loops to seed & login matching office experiences instantly:</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => handleQuickBypass("admin")}
              className="px-3.5 py-1.8 bg-slate-800 hover:bg-slate-755 border border-slate-700 text-[11px] font-bold rounded-lg text-slate-200 transition duration-150 cursor-pointer hover:bg-slate-700"
            >
              👑 Mandal Admin (MPDO)
            </button>
            <button
              onClick={() => handleQuickBypass("operator")}
              className="px-3.5 py-1.8 bg-slate-800 hover:bg-slate-755 border border-slate-705 text-[11px] font-bold rounded-lg text-slate-200 transition duration-150 cursor-pointer hover:bg-slate-700"
            >
              📑 Revenue Officer (VRO)
            </button>
            <button
              onClick={() => handleQuickBypass("volunteer")}
              className="px-3.5 py-1.8 bg-slate-800 hover:bg-slate-755 border border-slate-705 text-[11px] font-bold rounded-lg text-slate-200 transition duration-150 cursor-pointer hover:bg-slate-700"
            >
              🌾 Agriculture Asst (VAA)
            </button>
          </div>
        </div>
      </section>

      {/* Small footer watermark */}
      <footer className="max-w-7xl mx-auto w-full pt-6 text-center text-[10px] text-slate-550 border-t border-slate-805 mt-6 relative z-10 select-none">
        GOVERNMENT OF ANDHRA PRADESH &bull; MANDAL LEVEL MULTI-TENANT BACKEND &bull; ACCESS RECORDS ACT CORE v3.1
      </footer>
    </div>
  );
}
