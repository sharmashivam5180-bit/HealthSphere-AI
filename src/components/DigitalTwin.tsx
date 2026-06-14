import { useState } from "react";
import { motion } from "motion/react";
import { Heart, ShieldCheck, Activity, TrendingUp, Sparkles, User, RefreshCw, Layers } from "lucide-react";

export default function DigitalTwin() {
  const [targetAge, setTargetAge] = useState<number>(42); // current age is ~38-42
  
  // Calculate dynamic decline markers based on projection slider
  const getDynamicMetrics = (age: number) => {
    const ageOffset = Math.max(0, age - 40);
    const cardiacEfficiency = Math.max(45, Math.ceil(88 - (ageOffset * 0.8)));
    const metabolicIndex = Math.max(50, Math.ceil(82 - (ageOffset * 0.5)));
    const cellularAge = Math.ceil(age + (ageOffset * 0.15));
    const cumulativeTensionScore = Math.min(95, Math.ceil(22 + (ageOffset * 1.2)));

    return {
      cardiacEfficiency,
      metabolicIndex,
      cellularAge,
      cumulativeTensionScore,
      riskZone: cumulativeTensionScore > 70 ? "HIGH CRITICAL" : cumulativeTensionScore > 45 ? "MODERATE MONITORING" : "NORMAL EXCELLENT"
    };
  };

  const metrics = getDynamicMetrics(targetAge);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs relative overflow-hidden" id="digital-health-twin-portal">
      <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-100/30 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 px-2.5 rounded-full bg-cyan-50 text-cyan-700 text-[10px] font-mono font-bold tracking-wide flex items-center gap-1.5 border border-cyan-500/10">
              <Sparkles className="w-3" /> Biometric Identity Matching
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
            Digital Health Twin Portal
          </h3>
          <p className="text-slate-500 text-xs leading-relaxed max-w-xl">
            Your twin aggregates active wearability feeds, CT organ logs, and metabolic history to generate a real-time cellular health projection. Compare current indices against predictive aging curves.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Twin Render Column */}
        <div className="lg:col-span-4 bg-slate-50/50 border border-slate-200/80 rounded-2xl p-4 aspect-square flex flex-col justify-between relative overflow-hidden group shadow-inner">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-50/20 to-slate-50 pointer-events-none" />
          
          <div className="flex justify-between items-center text-[9px] font-mono font-bold text-slate-400 z-10">
            <span>BIO-TWIN RENDER ID: HS_7902</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> SYNCED
            </span>
          </div>

          {/* Glowing Schematic Avatar */}
          <div className="flex-1 flex justify-center items-center relative py-6">
            <svg viewBox="0 0 100 100" className="w-[80%] h-full">
              <defs>
                <radialGradient id="portal-backdrop" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#fafafa" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background Core Wireframe Grid */}
              <circle cx="50" cy="50" r="38" fill="url(#portal-backdrop)" />
              <circle cx="50" cy="50" r="32" fill="none" stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="2 2" />
              <circle cx="50" cy="50" r="22" fill="none" stroke="#cbd5e1" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="10" fill="none" stroke="#94a3b8" strokeWidth="0.5" strokeDasharray="1 3" />
              
              {/* Premium Vector 3D Contour body silhouette */}
              <path
                d="M 50 14 C 54 14, 55 18, 54 22 C 54 23.5, 56 24.5, 58 26 C 60 27.5, 64 27.5, 66 30 C 67.5 31.5, 68 35.5, 68 38 C 68 41, 65.5 43.5, 64 45 C 62.5 46.5, 60 47, 58.5 49 C 57 51.5, 56 57, 56 65 C 56 71.5, 57.5 77, 56.5 82 L 53 82 C 52.5 77, 51.2 71.5, 51.2 65 C 51.2 61.5, 48.8 61.5, 48.8 65 C 48.8 71.5, 47.5 77, 47 82 L 43.5 82 C 42.5 77, 43.8 71.5, 43.8 65 C 43.8 57, 43 51.5, 41.2 49 C 39.5 47, 37 46.5, 35.5 45 C 34 43.5, 31.5 41, 31.5 38 C 31.5 35.5, 32 31.5, 33.5 30 C 35 27.5, 39 27.5, 41.5 26 C 43.8 24.5, 45.4 23.5, 45.4 22 C 44.5 18, 46 14, 50 14 Z"
                fill="none"
                stroke="#0e7490"
                strokeWidth="1.2"
                strokeOpacity="0.8"
                strokeDasharray="4 1"
              />
              
              {/* Bio-circuits under skin contours */}
              <path
                d="M 50 25 L 50 50 M 50 35 L 58 35 M 50 38 L 42 38"
                stroke="#0891b2"
                strokeWidth="0.6"
                strokeOpacity="0.6"
              />

              {/* Biological Pulse Centers */}
              <circle cx="50" cy="20" r="2.5" fill="#14b8a6" opacity="0.9" className="animate-pulse" />
              <circle cx="50" cy="35" r="4.2" fill="#0db4cc" fillOpacity="0.3" stroke="#0e7490" strokeWidth="0.8" />
              {/* Pulsing Cardiovascular Outflow node */}
              <circle cx="48.5" cy="37" r="2" fill="#ef4444" className="animate-[ping_1.5s_infinite]" />
              <circle cx="48.5" cy="37" r="1.5" fill="#ef4444" />
              <circle cx="51" cy="46" r="2" fill="#f59e0b" opacity="0.9" />

              {/* Dynamic Scanning Laser line sweep */}
              <line 
                x1="12" 
                y1="50" 
                x2="88" 
                y2="50" 
                stroke="#22d3ee" 
                strokeWidth="0.8" 
                strokeOpacity="0.9" 
                strokeDasharray="2 1.5" 
                className="animate-[bounce_5s_infinite]" 
              />
            </svg>

            {/* Float values */}
            <div className="absolute right-2 top-10 text-[9px] font-mono text-cyan-800 text-right bg-white p-1.5 rounded-lg border border-slate-200 shadow-2xs font-bold">
              <span className="block text-slate-400 font-bold uppercase text-[8px]">CELL AGE:</span>
              {metrics.cellularAge} yrs
            </div>
            <div className="absolute left-2 bottom-10 text-[9px] font-mono text-red-700 text-left bg-white p-1.5 rounded-lg border border-slate-200 shadow-2xs font-bold">
              <span className="block text-slate-400 font-bold uppercase text-[8px]">TENSION:</span>
              {metrics.cumulativeTensionScore}%
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-2.5 rounded-xl text-center shadow-3xs">
            <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold">ESTIMATED CELLULAR AGE</span>
            <span className="text-slate-800 text-sm font-bold">{metrics.cellularAge} Years</span>
          </div>
        </div>

        {/* Dynamic Analytics & Slider Column */}
        <div className="lg:col-span-8 space-y-5">
          {/* Timeline Risk projection slider */}
          <div className="bg-slate-50 p-4 border border-slate-200/60 rounded-2xl">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-slate-800 uppercase font-mono tracking-wider">Predictive Future Decline Projection</h4>
              <span className="text-cyan-800 font-bold font-mono text-xs bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded">
                Age Target: {targetAge} Years
              </span>
            </div>

            <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
              Drag the age projection slider downstream. HealthSphere's models automatically estimate progressive organic vascular degradation based on your cumulative blood serum record historical biomarkers.
            </p>

            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-450 font-mono">30</span>
              <input
                type="range"
                min="30"
                max="80"
                value={targetAge}
                onChange={(e) => setTargetAge(Number(e.target.value))}
                className="flex-1 accent-cyan-700 h-1.5 bg-slate-200 rounded-lg cursor-pointer transition-all"
                id="age-decline-slider"
              />
              <span className="text-xs font-bold text-slate-450 font-mono">80</span>
            </div>

            {/* Warning indicator matching projection */}
            {targetAge >= 60 && (
              <div className="mt-3.5 p-3 rounded-xl bg-amber-50 border border-amber-200/60 flex gap-2.5 items-center text-[11px] text-amber-800 leading-relaxed">
                <span className="font-bold font-mono text-xs whitespace-nowrap bg-amber-100 text-amber-800 px-2 py-0.5 rounded">60+ YEAR CRITICAL WARN</span>
                <span>Calculated decline hazard curve points. Hypercholesterolemia traces could trigger critical vessel wall lipid calcification. Recommend systemic checkup.</span>
              </div>
            )}
          </div>

          {/* Comparative twin statistics grids */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl">
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider">Cardiac Yield</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-lg font-bold text-slate-800">{metrics.cardiacEfficiency}%</span>
                <span className="text-[10px] text-slate-400">efficiency</span>
              </div>
              <div className="w-full h-1 bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-cyan-700 transition-all duration-300" style={{ width: `${metrics.cardiacEfficiency}%` }} />
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl">
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider">Metabolic Pace</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-lg font-bold text-slate-800">{metrics.metabolicIndex}%</span>
                <span className="text-[10px] text-slate-400 font-medium">index</span>
              </div>
              <div className="w-full h-1 bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-teal-600 transition-all duration-300" style={{ width: `${metrics.metabolicIndex}%` }} />
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl">
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider">Organ Vascular Load</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-lg font-bold text-slate-800">{metrics.cumulativeTensionScore}%</span>
                <span className="text-[10px] text-amber-600 font-bold">stress</span>
              </div>
              <div className="w-full h-1 bg-slate-200 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-indigo-500 transition-all duration-300" style={{ width: `${metrics.cumulativeTensionScore}%` }} />
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl">
              <span className="text-[10px] font-mono text-slate-400 block font-bold uppercase tracking-wider">Projected Zone</span>
              <span className={`block text-xs font-bold font-mono tracking-wide mt-2 px-2 py-0.5 rounded border text-center ${
                metrics.cumulativeTensionScore > 65
                  ? "bg-rose-50 border-rose-200 text-rose-800"
                  : "bg-emerald-50 border-emerald-200 text-emerald-800"
              }`}>
                {metrics.riskZone.split(" ")[0]}
              </span>
            </div>
          </div>

          <div className="p-4 bg-cyan-50/30 border border-cyan-100 rounded-2xl">
            <h4 className="text-xs font-bold text-cyan-800 flex items-center gap-1.5 mb-1.5 uppercase font-mono tracking-wider">
              <Activity className="w-4" /> Corrective Twin Recommendations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed text-slate-600">
              <div className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-3xs">
                <span className="w-5 h-5 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-500/10 flex items-center justify-center font-bold text-xs font-mono">1</span>
                <div>
                  <span className="font-bold text-slate-850 block text-[11px]">Vessel Protection Routine</span>
                  Initiate daily cardiovascular walk targets (35 min at 115-120bpm) to lower baseline vascular strain accumulation.
                </div>
              </div>
              <div className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-3xs">
                <span className="w-5 h-5 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-500/10 flex items-center justify-center font-bold text-xs font-mono">2</span>
                <div>
                  <span className="font-bold text-slate-850 block text-[11px]">Hydration Recovery Target</span>
                  Establish standard 2.7L daily mineralized water tracking to preserve high glomerular filtration clearance curves.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
