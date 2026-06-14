import { useState } from "react";
import { Activity, ShieldCheck, Heart, User, Sparkles } from "lucide-react";

export default function PassportQRCode() {
  const [copied, setCopied] = useState(false);

  const copyPassportSummary = () => {
    const summary = `HealthSphere Emergency Passport:
------------------------------------------
Name: Alexander Vance
Age: 42  | Blood Group: A+
Chronic Conditions: Mild Hypertension
Critical Allergies: Penicillin, Sulfonamides
Current Medications: Ramipril 5mg (QD)
Emergency Contacts: Sarah Vance (Spouse) - 555-0192, County General Hospital ER Desk
Verification Node ID: HS_PASS_920`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-5 text-slate-800 flex flex-col md:flex-row gap-5 items-center relative overflow-hidden shadow-xs" id="emergency-health-passport-qr">
      {/* Visual glowing scanners */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-rose-50/60 rounded-full blur-xl pointer-events-none" />
      
      {/* Stylized QR Code Matrix */}
      <div className="w-40 h-40 bg-white p-3.5 rounded-xl flex flex-col justify-between relative shadow-sm border border-slate-200/60 shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900">
          {/* Outer Border Calibration Squares */}
          <rect x="0" y="0" width="22" height="22" fill="currentColor" rx="2" />
          <rect x="3" y="3" width="16" height="16" fill="white" rx="1.5" />
          <rect x="6" y="6" width="10" height="10" fill="currentColor" rx="1" />

          <rect x="78" y="0" width="22" height="22" fill="currentColor" rx="2" />
          <rect x="81" y="3" width="16" height="16" fill="white" rx="1.5" />
          <rect x="84" y="6" width="10" height="10" fill="currentColor" rx="1" />

          <rect x="0" y="78" width="22" height="22" fill="currentColor" rx="2" />
          <rect x="3" y="81" width="16" height="16" fill="white" rx="1.5" />
          <rect x="6" y="84" width="10" height="10" fill="currentColor" rx="1" />

          {/* Random Medical QR Pattern block matrix representation */}
          <rect x="26" y="2" width="6" height="6" fill="currentColor" rx="1" />
          <rect x="34" y="4" width="12" height="4" fill="currentColor" rx="0.5" />
          <rect x="50" y="0" width="8" height="12" fill="currentColor" rx="1" />
          <rect x="62" y="4" width="10" height="6" fill="currentColor" rx="1" />
          
          <rect x="25" y="25" width="14" height="14" fill="currentColor" rx="2" />
          <rect x="28" y="28" width="8" height="8" fill="white" />
          {/* Medical Clinical cross inside QR */}
          <rect x="31" y="29" width="2" height="6" fill="#F43F5E" />
          <rect x="29" y="31" width="6" height="2" fill="#F43F5E" />

          <rect x="42" y="20" width="18" height="6" fill="currentColor" rx="1" />
          <rect x="64" y="18" width="10" height="14" fill="currentColor" />
          <rect x="76" y="24" width="24" height="6" fill="currentColor" rx="1" />

          <rect x="0" y="26" width="6" height="18" fill="currentColor" rx="1.5" />
          <rect x="10" y="30" width="12" height="8" fill="currentColor" rx="1" />

          <rect x="25" y="45" width="14" height="24" fill="currentColor" rx="2" />
          <rect x="44" y="42" width="20" height="10" fill="currentColor" rx="1" />
          <rect x="68" y="45" width="32" height="8" fill="currentColor" />

          <rect x="0" y="48" width="18" height="12" fill="currentColor" rx="2" />
          <rect x="8" y="64" width="12" height="10" fill="currentColor" rx="1" />
          <rect x="22" y="74" width="10" height="20" fill="currentColor" />
          <rect x="36" y="78" width="15" height="14" fill="currentColor" rx="2" />

          <rect x="55" y="60" width="18" height="18" fill="currentColor" rx="2" />
          <rect x="76" y="58" width="24" height="12" fill="currentColor" />
          <rect x="76" y="74" width="12" height="26" fill="currentColor" rx="2" />
          <rect x="92" y="80" width="8" height="14" fill="currentColor" />
        </svg>

        {/* Core Heart rate logo overlaying bottom right corner */}
        <div className="absolute right-1 bottom-1 bg-rose-500 rounded-lg p-1 text-white flex items-center justify-center border-2 border-white shadow-xs">
          <Heart className="w-3.5 fill-white" />
        </div>
      </div>

      {/* Information parameters Column */}
      <div className="flex-1 space-y-3 font-sans">
        <div>
          <div className="text-[9px] font-mono font-bold tracking-widest text-rose-600 uppercase flex items-center gap-1.5 mb-1 bg-rose-50 px-2 py-0.5 rounded border border-rose-200/50 w-fit">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" /> Emergency QR Passport Verified
          </div>
          <h4 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
            Alexander Vance <span className="font-mono text-[9px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">A+ Blood Group</span>
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-slate-755 bg-slate-50 p-3 rounded-xl border border-slate-200/60 leading-relaxed font-sans shadow-3xs">
          <div>
            <span className="text-slate-400 block font-mono text-[9px] uppercase tracking-wider font-bold">Chronic States</span>
            <span className="font-bold text-slate-800">Mild Hypertension</span>
          </div>
          <div>
            <span className="text-slate-400 block font-mono text-[9px] uppercase tracking-wider font-bold">Known Allergies</span>
            <span className="font-bold text-rose-700">Penicillin, Sulfa</span>
          </div>
          <div className="col-span-2 pt-1 border-t border-slate-200/80 mt-1">
            <span className="text-slate-400 block font-mono text-[9px] uppercase tracking-wider font-bold">Regular Prescriptions</span>
            <span className="font-bold text-slate-800 text-[11px]">Ramipril 5mg QD (Vessel safety)</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={copyPassportSummary}
            className="px-3.5 py-1.5 text-[9px] rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 cursor-pointer shadow-3xs"
            id="copy-passport-record-btn"
          >
            <span className="p-0.5 rounded bg-white/20"><ShieldCheck className="w-3" /></span>
            {copied ? "COPIED DISPATCH RECORD!" : "COPY EMERGENCY RECORD"}
          </button>
          
          <span className="text-[10px] text-slate-500 font-mono font-medium flex items-center gap-1 bg-slate-150 border border-slate-200 px-2.5 py-1 rounded-lg">
            <User className="w-3 text-cyan-700" /> Sarah Vance (Spouse) Primary Contact
          </span>
        </div>
      </div>
    </div>
  );
}
