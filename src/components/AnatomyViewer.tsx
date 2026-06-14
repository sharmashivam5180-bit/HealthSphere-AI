import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Eye, 
  ShieldAlert, 
  Heart, 
  Layers, 
  Activity, 
  Play, 
  Pause, 
  Zap,
  Sparkles,
  Info
} from "lucide-react";

interface AnatomyViewerProps {
  onHotspotClick: (hotspot: any) => void;
}

export default function AnatomyViewer({ onHotspotClick }: AnatomyViewerProps) {
  const [activeLayer, setActiveLayer] = useState<"skin" | "muscles" | "skeleton" | "organs" | "vascular" | "nervous">("organs");
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [selectedOrganGroup, setSelectedOrganGroup] = useState<string>("Body");
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [modelMode, setModelMode] = useState<"holographic" | "scintillating" | "solid">("holographic");

  // Dynamic telemetry streams for biometric visualization feedback
  const [metricsPulse, setMetricsPulse] = useState({
    nervousConductivity: "98.4%",
    vascularPressure: "120/80",
    metabolicRatio: "1.04",
    lymphFlowRate: "4.8 ml/h",
  });

  const [sensorStatus, setSensorStatus] = useState({
    coreTemp: 36.8,
    synapticRate: 112,
    respiratoryVolume: 4.2,
    oxygenSpO2: 98,
  });

  const rotateManual = () => {
    setIsAutoRotating(false);
    setRotationAngle((prev) => (prev + 90) % 360);
  };

  // Cycle telemetry feeds
  useEffect(() => {
    const sensorTimer = setInterval(() => {
      setSensorStatus(prev => ({
        coreTemp: Number((36.5 + Math.random() * 0.5).toFixed(1)),
        synapticRate: Math.floor(108 + Math.random() * 8),
        respiratoryVolume: Number((4.0 + Math.random() * 0.5).toFixed(1)),
        oxygenSpO2: Math.random() > 0.8 ? (Math.random() > 0.5 ? 99 : 97) : prev.oxygenSpO2,
      }));
    }, 2000);
    return () => clearInterval(sensorTimer);
  }, []);
  useEffect(() => {
    const intv = setInterval(() => {
      setMetricsPulse({
        nervousConductivity: (97.8 + Math.random() * 1.5).toFixed(1) + "%",
        vascularPressure: `${Math.floor(118 + Math.random() * 5)}/${Math.floor(78 + Math.random() * 4)}`,
        metabolicRatio: (1.01 + Math.random() * 0.06).toFixed(2),
        lymphFlowRate: (4.5 + Math.random() * 0.6).toFixed(1) + " ml/h",
      });
    }, 2500);
    return () => clearInterval(intv);
  }, []);

  // Self rotation interval
  useEffect(() => {
    let intervalId: any;
    if (isAutoRotating) {
      intervalId = setInterval(() => {
        setRotationAngle((prev) => (prev + 3) % 360);
      }, 80); // ultra-smooth slow rot
    }
    return () => clearInterval(intervalId);
  }, [isAutoRotating]);

  // Medical hotspots metadata
  const hotspots = [
    {
      id: "brain",
      name: "Vestibular Nerve Pathway",
      organ: "Brain",
      status: "orange", // orange = monitoring required
      x: 50,
      y: 12,
      details: "Sagittal scan indicates left vestibular pathway hyperintensity. Mild vestibular symptoms require tracking.",
      date: "May 2026",
      reportLink: "MRI_Brain_003.jpg",
    },
    {
      id: "heart",
      name: "Cardiovascular Outflow",
      organ: "Heart",
      status: "red", // red = critical/monitoring high
      x: 48,
      y: 32,
      details: "Systolic load (134/85). Chronic history of mild hypertension. Compensating with standard ramipril.",
      date: "Jan 2026",
      reportLink: "Cardio_Report_921.pdf",
    },
    {
      id: "liver",
      name: "Hepatic Lipid Clearance",
      organ: "Liver",
      status: "yellow", // yellow = historical condition
      x: 42,
      y: 44,
      details: "Historic serum lipid elevation (Cholesterol 245 mg/dL). High triglycerides (190 mg/dL). Baseline monitoring.",
      date: "Mar 2026",
      reportLink: "Lab_Serum_02A.pdf",
    },
    {
      id: "knees",
      name: "Patella Joint Fluid",
      organ: "Joints",
      status: "green", // green = healthy
      x: 45,
      y: 78,
      details: "Bilateral tracking scan demonstrates complete patellar tendon healing. Elastic index normal.",
      date: "Nov 2025",
      reportLink: "Ultrasound_Knee_9901.jpg",
    }
  ];

  // Organ drilldown groups definition
  const anatomyHierarchy: Record<string, string[]> = {
    "Body": ["Head", "Chest", "Abdomen", "Limbs"],
    "Head": ["Brain", "Eyes", "Ears", "Core Sinus"],
    "Chest": ["Heart", "Lungs", "Trachea", "Esophagus"],
    "Abdomen": ["Liver", "Stomach", "Kidneys", "Intestines"],
    "Limbs": ["Bones", "Joints", "Muscles", "Nerves"]
  };

  const handleOrganGroupClick = (group: string) => {
    if (anatomyHierarchy[group]) {
      setSelectedOrganGroup(group);
    } else {
      const match = hotspots.find(h => h.organ.toLowerCase() === group.toLowerCase());
      if (match) onHotspotClick(match);
    }
  };

  // Human high-definition vector contour formula
  const hdBodySilhouette = `
    M 50 4 
    C 54 4, 56 10, 55 15 
    C 55 17, 57 18, 60 20
    C 63 22, 68 22, 70 25
    C 72 27, 72.5 32, 72.5 35
    C 72.5 39, 69.5 42, 67.5 44
    C 65.5 46, 62.5 47, 60.5 50
    C 58.5 53, 57.5 60, 57.5 70
    C 57.5 78, 59 85, 58 91
    L 53.5 91 
    C 53 85, 51.5 78, 51.5 70
    C 51.5 66, 48.5 66, 48.5 70
    C 48.5 78, 47 85, 46.5 91
    L 42 91
    C 41 85, 42.5 78, 42.5 70
    C 42.5 60, 41.5 53, 39.5 50
    C 37.5 47, 34.5 46, 32.5 44
    C 30.5 42, 27.5 39, 27.5 35
    C 27.5 32, 28 27, 30 25
    C 32 22, 37 22, 40 20
    C 43 18, 45 17, 45 15
    C 44 10, 46 4, 50 4 Z
  `;

  // Colors for selected modelModes
  const getGlowColor = () => {
    if (modelMode === "scintillating") return "#13b65a";
    if (modelMode === "solid") return "#6366f1";
    return "#06b6d4"; // holographic cyan
  };

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/80 text-slate-800 flex flex-col xl:flex-row gap-6 relative overflow-hidden shadow-md" id="anatomy-system-core">
      {/* Decorative premium cross-mesh clinical grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#0ea5e9_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-[0.035] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(14,116,144,0.015)_1px,transparent_1px)] pointer-events-none" />

      {/* LEFT COLUMN: Controls & Interactive Navigation */}
      <div className="flex-1 flex flex-col justify-between z-10 space-y-6">
        <div>
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="p-1 px-3 rounded-full bg-cyan-50 text-cyan-700 text-[10px] font-mono font-bold tracking-wide flex items-center gap-1.5 border border-cyan-500/15 shadow-2xs">
              <Sparkles className="w-3 h-3 text-cyan-600 animate-spin" style={{ animationDuration: "6s" }} /> 
              Super-Resolution Holographic Engine v3.2
            </span>
            <span className="p-1 px-2.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-mono font-bold tracking-wide border border-indigo-500/10 hidden sm:inline-block">
              Interactive 3D Rotator
            </span>
          </div>
          
          <h3 className="text-[22px] font-sans font-medium tracking-tight text-slate-900 mb-2 text-left">
            Digital Anatomy Laboratory
          </h3>
          <p className="text-slate-500 text-xs leading-relaxed max-w-md mb-5 text-left">
            Examine the patients bio-coordinate layers instantly. Toggle musculoskeletal, nervous, or vascular views. Drag, zoom, and test real-time functional stress benchmarks.
          </p>

          {/* Drill down Navigation Hierarchy - Clean interactive cards */}
          <div className="mb-5 bg-[#f8fafc]/90 backdrop-blur-xs border border-[#e2e8f0] rounded-2xl p-4 text-left">
            <div className="text-slate-400 text-[9px] font-mono tracking-wider uppercase mb-2 flex justify-between items-center font-bold">
              <span>Holographic Drill-Down</span>
              {selectedOrganGroup !== "Body" && (
                <button 
                  onClick={() => {
                    setSelectedOrganGroup("Body");
                    showToast("Returned scope to main organic body system.");
                  }}
                  className="text-cyan-700 hover:text-cyan-600 transition-all font-sans font-bold flex items-center gap-1 cursor-pointer"
                >
                  ← Reset Focus
                </button>
              )}
            </div>
            
            <div className="text-xs font-bold mb-3 text-cyan-800 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
              Active Subsystem: <span className="text-slate-800 font-extrabold">{selectedOrganGroup}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {anatomyHierarchy[selectedOrganGroup]?.map((child) => (
                <button
                  key={child}
                  onClick={() => {
                    handleOrganGroupClick(child);
                    showToast(`Scanned subsystem coordinate: ${child.toUpperCase()}`);
                  }}
                  className="px-2.5 py-2 text-[11px] rounded-lg font-semibold bg-white hover:bg-slate-50 border border-slate-205 text-slate-700 hover:text-slate-950 hover:border-slate-400 transition-all cursor-pointer shadow-3xs flex items-center justify-center gap-1"
                  id={`anatomy-group-btn-${child.toLowerCase()}`}
                >
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  {child}
                </button>
              ))}
            </div>
          </div>

          {/* Layer Controls with Live Icon Prefixes */}
          <div className="mb-5 text-left">
            <h4 className="text-slate-400 font-mono text-[9px] uppercase font-bold tracking-widest mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-cyan-600 animate-pulse" /> Advanced Diagnostic Layers
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              {([
                { id: "skin", name: "Integumentary", desc: "Epidermal dermis layer" },
                { id: "muscles", name: "Musculoskeletal", desc: "Muscle fiber striations" },
                { id: "skeleton", name: "Structural Skeletal", desc: "High-density calcified bones" },
                { id: "organs", name: "Organic Systems", desc: "Core viscerals and lungs" },
                { id: "vascular", name: "Vascular Arterial", desc: "Cardio blood circuit" },
                { id: "nervous", name: "Central Nervous", desc: "Synaptic spinal networks" },
              ] as const).map((layer) => {
                const isActive = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => {
                      setActiveLayer(layer.id);
                      showToast(`Hologram layer switched to ${layer.name}.`);
                    }}
                    className={`px-3.5 py-3 text-left rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer group ${
                      isActive
                        ? "bg-[#ecfafd] dark:bg-sky-950/20 text-cyan-800 border-cyan-300 shadow-sm font-bold ring-1 ring-cyan-500/10"
                        : "bg-white hover:bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-350"
                    }`}
                    id={`layer-toggle-${layer.id}`}
                  >
                    <div>
                      <span className="text-xs font-bold block">{layer.name}</span>
                      <span className="text-[9px] text-slate-400 font-medium block mt-0.5 group-hover:text-slate-500">{layer.desc}</span>
                    </div>
                    {isActive ? (
                      <div className="w-5 h-5 rounded-full bg-cyan-650 flex items-center justify-center animate-pulse">
                        <Eye className="w-3 h-3 text-white" />
                      </div>
                    ) : (
                      <Eye className="w-3.5 h-3.5 text-slate-320 group-hover:text-slate-500 transition-colors" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Legend for Clinical Stages */}
        <div className="bg-[#fcfdfd] border border-cyan-500/10 p-4 rounded-xl text-left">
          <h4 className="text-slate-400 font-mono text-[9px] uppercase tracking-wider mb-2.5 font-bold flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-cyan-600 shrink-0" /> Real-time Diagnostic Hotspots
          </h4>
          <div className="grid grid-cols-2 gap-3 text-[11px]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm animate-pulse" />
              <div className="leading-none">
                <span className="text-slate-800 font-bold block">Healthy System</span>
                <span className="text-[9px] text-slate-405 font-mono">Stage: Baseline Optimal</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm" />
              <div className="leading-none">
                <span className="text-slate-800 font-bold block">Historical Flag</span>
                <span className="text-[9px] text-slate-405 font-mono">Stage: Static Control</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-sm animate-pulse" />
              <div className="leading-none">
                <span className="text-slate-800 font-bold block">Observation Desk</span>
                <span className="text-[9px] text-slate-405 font-mono">Stage: Continuous Monitor</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ef4444] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ef4444] shadow-sm"></span>
              </span>
              <div className="leading-none">
                <span className="text-slate-800 font-bold block">Critical Urgency</span>
                <span className="text-[9px] text-slate-450 font-mono">Stage: Urgent Clinical Review</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Holographic Simulated 3D Medical Screen */}
      <div className="w-full xl:w-96 relative bg-[#010915] border border-cyan-500/25 rounded-3xl overflow-hidden flex flex-col justify-between p-4 min-h-[520px] transition-all duration-300 shadow-2xl">
        
        {/* Glowing holographic radar-grid lines overlaying the dark viewport */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.06)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Neon laser scope corners */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-cyan-500/40" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-cyan-500/40" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-cyan-500/40" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-cyan-500/40" />

        {/* Upper clinical status header panel */}
        <div className="flex justify-between items-start z-20 pb-2 border-b border-cyan-900/40">
          <div className="text-left">
            <span className="font-mono text-[9px] block text-cyan-400 font-bold uppercase tracking-widest animate-pulse flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              LIVE COORDINATE RENDER
            </span>
            <span className="text-white font-mono text-[10px] font-bold mt-0.5">
              PERSPECTIVE: {rotationAngle}° {rotationAngle === 0 ? "FRONTAL" : rotationAngle === 180 ? "POSTERIOR" : "LATERAL ORIENTATION"}
            </span>
          </div>
          
          <div className="flex gap-2.5">
            {/* Model Mode Preset Selector */}
            <div className="flex items-center gap-1 bg-cyan-950/40 border border-cyan-800/40 p-0.5 rounded-lg">
              {(["holographic", "scintillating", "solid"] as const).map((md) => (
                <button
                  key={md}
                  onClick={() => {
                    setModelMode(md);
                    showToast(`Visualization filter adjusted to: ${md.toUpperCase()}`);
                  }}
                  className={`px-1.5 py-0.5 rounded font-mono text-[8px] uppercase font-bold transition-all ${
                    modelMode === md 
                      ? "bg-cyan-500 text-slate-950 font-black shadow-xs" 
                      : "text-cyan-400/60 hover:text-cyan-300"
                  }`}
                >
                  {md.slice(0, 4)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Anatomy Canvas */}
        <div className="flex-1 flex items-center justify-center relative overflow-hidden my-4 py-2 min-h-[300px]">
          
          {/* Neon scanline sweeps the hologram screen vertically */}
          <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_#22d3ee] z-20 animate-[scan_4s_linear_infinite]" style={{
            keyframes: `
              @keyframes scan {
                0% { top: 0%; }
                50% { top: 100%; }
                100% { top: 0%; }
              }
            `
          }} />

          {/* Glowing orbital background metric circles */}
          <div className="absolute w-72 h-72 border border-cyan-900/20 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite] pointer-events-none">
            <div className="w-56 h-56 border border-dashed border-cyan-500/10 rounded-full flex items-center justify-center">
              <div className="w-36 h-36 border border-cyan-400/5 rounded-full" />
            </div>
          </div>

          <motion.div
            style={{ scale: zoomLevel }}
            animate={{ rotateY: rotationAngle }}
            transition={{ type: "spring", stiffness: 60, damping: 25 }}
            className="w-full h-full relative flex items-center justify-center transform-gpu cursor-grab active:cursor-grabbing"
            id="3d-rotation-wrapper"
          >
            {/* Base SVG Graphic with exquisite detail enhancement */}
            <svg viewBox="0 0 100 100" className="w-full h-[95%] select-none drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <defs>
                <radialGradient id="holo-glow-canvas" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={getGlowColor()} stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#010915" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="arteryGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="veinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="nerveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="1" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              {/* Central glowing core sphere */}
              <circle cx="50" cy="50" r="44" fill="url(#holo-glow-canvas)" />

              {/* Skin Outline layer with smooth, high-contract cyan blueprint */}
              {activeLayer === "skin" && (
                <path
                  d={hdBodySilhouette}
                  fill="url(#holo-glow-canvas)"
                  stroke={getGlowColor()}
                  strokeWidth="1.2"
                  strokeDasharray="3 1.5"
                  className="transition-all duration-300"
                />
              )}

              {/* Enhanced Musculoskeletal Fiber layer */}
              {activeLayer === "muscles" && (
                <g stroke="#14b8a6" strokeWidth="0.8" fill="none" opacity="0.85">
                  <path d={hdBodySilhouette} stroke="#14b8a6" strokeWidth="0.5" strokeOpacity="0.3" />
                  {/* Facial Muscles lines */}
                  <path d="M 47 11 Q 50 14 53 11 M 46 14 Q 50 16 54 14" />
                  {/* Trapezius curves */}
                  <path d="M 43 19 C 45 21, 48 23, 50 23 C 52 23, 55 21, 57 19" />
                  {/* Complex pectoralis fiber pathways */}
                  <path d="M 39 26 Q 45 30 50 26 Q 55 30 61 26" />
                  <path d="M 38 29 Q 45 33 50 29 Q 55 33 62 29" />
                  <path d="M 39 31 Q 45 35 50 31 Q 55 35 61 31" />
                  {/* Rectus Abdominis / Core Matrix */}
                  <rect x="43" y="34" width="14" height="20" rx="3" stroke="#0d9488" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
                  <line x1="50" y1="34" x2="50" y2="54" strokeWidth="1" />
                  <line x1="43" y1="39" x2="57" y2="39" />
                  <line x1="43" y1="44" x2="57" y2="44" />
                  <line x1="44" y1="49" x2="56" y2="49" />
                  {/* External oblique muscle bands */}
                  <path d="M 39 36 Q 44 42 43 48 M 61 36 Q 56 42 57 48" stroke="#0d9488" />
                  {/* Quadriceps and femoral muscle networks */}
                  <path d="M 43 55 L 43 72" />
                  <path d="M 45 55 L 44 72" />
                  <path d="M 57 55 L 57 72" stroke="#0d9488" />
                  <path d="M 55 55 L 56 72" stroke="#0d9488" />
                  {/* Calves muscle fibers */}
                  <path d="M 43 74 Q 45 82 45 88" strokeWidth="0.6" />
                  <path d="M 57 74 Q 55 82 55 88" strokeWidth="0.6" />
                </g>
              )}

              {/* Stylized premium skeletal architecture model */}
              {activeLayer === "skeleton" && (
                <g stroke="#94a3b8" strokeWidth="1.2" fill="none" opacity="0.9">
                  <path d={hdBodySilhouette} stroke="#64748b" strokeWidth="0.4" strokeOpacity="0.2" />
                  {/* Skull details */}
                  <path d="M 46.5 10 C 46.5 7, 53.5 7, 53.5 10 M 46.5 12.5 Q 50 14 53.5 12.5 Z" strokeWidth="1.5" />
                  <ellipse cx="50" cy="9.5" rx="3.5" ry="3" strokeWidth="1" />
                  {/* Spine core column */}
                  <path d="M 50 14.5 L 50 54" strokeWidth="2.5" strokeDasharray="3 1.5" className="animate-pulse" />
                  {/* Premium Ribcage design */}
                  {[20, 23, 26, 29, 32, 35].map((yVal, i) => (
                    <path key={yVal} d={`M ${42.5 - i * 0.4} ${yVal} C 44 ${yVal + 1.5}, 56 ${yVal + 1.5}, ${57.5 + i * 0.4} ${yVal}`} strokeWidth="0.9" />
                  ))}
                  {/* Bone pelvic girdle */}
                  <path d="M 42 52 L 58 52 C 57 56, 55 57, 50 57 C 45 57, 43 56, 42 52 Z" fill="#475569" fillOpacity="0.3" strokeWidth="1.5" />
                  {/* Femur left & right */}
                  <line x1="45" y1="55" x2="44.5" y2="72" strokeWidth="2.2" />
                  <line x1="55" y1="55" x2="55.5" y2="72" strokeWidth="2.2" />
                  {/* Knee Joints caps */}
                  <circle cx="44.5" cy="73.5" r="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.8" />
                  <circle cx="55.5" cy="73.5" r="2" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="0.8" />
                  {/* Tibia & Fibula shin bones */}
                  <line x1="44" y1="75.5" x2="44.2" y2="89.5" strokeWidth="1.2" />
                  <line x1="45" y1="75.5" x2="45" y2="89.5" strokeWidth="0.7" />
                  <line x1="56" y1="75.5" x2="55.8" y2="89.5" strokeWidth="1.2" />
                  <line x1="55" y1="75.5" x2="55" y2="89.5" strokeWidth="0.7" />
                </g>
              )}

              {/* Luminous Organic Systems (Brain, heart lungs, liver etc.) with high-tech look */}
              {activeLayer === "organs" && (
                <g className="transition-all duration-300">
                  <path d={hdBodySilhouette} stroke="#0ea5e9" strokeWidth="0.4" strokeOpacity="0.2" fill="none" />
                  
                  {/* High Quality Brain Map */}
                  <path
                    d="M 46 11 C 44 9, 44 6, 50 6 C 56 6, 56 9, 54 11 C 54 12, 46 12, 46 11 Z"
                    fill="#ec4899"
                    fillOpacity="0.45"
                    stroke="#f472b6"
                    strokeWidth="1.2"
                    className="animate-pulse"
                  />
                  {/* Trachea tube */}
                  <line x1="50" y1="13" x2="50" y2="21" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="1.5 1" />
                  
                  {/* Dynamic Pulmonary Lungs */}
                  <g opacity="0.8">
                    {/* Left Lung */}
                    <path d="M 42 22 C 39 22, 38 27, 45 32 C 45.5 31, 45.5 25, 42 22 Z" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1" />
                    {/* Right Lung */}
                    <path d="M 58 22 C 61 22, 62 27, 55 32 C 54.5 31, 54.5 25, 58 22 Z" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1" />
                  </g>
                  
                  {/* Heart with realistic ventricles & real-time custom tag pulse! */}
                  <g className="animate-[pulse_1s_infinite]">
                    <path d="M 48.2 25 Q 50 29.5 51.8 26.5 Q 50 23.5 48.2 25 Z" fill="#ef4444" fillOpacity="0.85" stroke="#f43f5e" strokeWidth="1.5" />
                    {/* Aorta arc */}
                    <path d="M 50.2 24.5 A 1.5 1.5 0 0 0 49 23" fill="none" stroke="#ef4444" strokeWidth="0.9" />
                  </g>
                  
                  {/* Liver */}
                  <path d="M 42 36 L 49.5 36.5 L 48 40.5 C 44 41, 42 39, 42 36 Z" fill="#f59e0b" fillOpacity="0.5" stroke="#f59e0b" strokeWidth="0.9" />
                  
                  {/* Stomach with digestive arc */}
                  <path d="M 51 37.5 C 54.5 37.5, 55 41, 49.5 42.5 C 48 42, 48.5 39.5, 51 37.5 Z" fill="#10b981" fillOpacity="0.55" stroke="#10b981" strokeWidth="0.9" />
                  
                  {/* Kidneys Pair */}
                  <path d="M 43.5 44 A 1.5 2.5 0 0 0 45 46.5 M 56.5 44 A 1.5 2.5 0 0 1 55 46.5" fill="none" stroke="#6366f1" strokeWidth="2.2" />
                  
                  {/* Intestinal tract center */}
                  <path d="M 45 49 M 45 49 C 45 46, 55 46, 55 49 C 55 52, 45 52, 45 54 L 55 54" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="2 1" />
                </g>
              )}

              {/* Pulsing Vascular Grid of branching veins and arteries */}
              {activeLayer === "vascular" && (
                <g className="transition-all duration-300">
                  <path d={hdBodySilhouette} stroke="#f43f5e" strokeWidth="0.3" strokeOpacity="0.1" fill="none" />
                  {/* Spinal aorta */}
                  <line x1="49.8" y1="26" x2="49.8" y2="53" stroke="url(#arteryGrad)" strokeWidth="1.5" />
                  <line x1="50.6" y1="26" x2="50.6" y2="53" stroke="url(#veinGrad)" strokeWidth="1" />
                  {/* Carotid arteries upward */}
                  <path d="M 49 20 C 47 16, 47 14, 46.8 10 M 51 20 C 53 16, 53 14, 53.2 10" fill="none" stroke="#ef4444" strokeWidth="0.9" />
                  {/* Left & Right subclavian shoulder veins */}
                  <path d="M 49.8 26 C 44 26, 38 23, 33 24.5 M 49.8 26 C 56 26, 62 23, 67 24.5" fill="none" stroke="url(#veinGrad)" strokeWidth="1" />
                  {/* Left & Right subclavian cardiovascular arteries */}
                  <path d="M 49.8 27 C 44 27, 36 24, 30 26 M 49.8 27 C 56 27, 64 24, 70 26" fill="none" stroke="url(#arteryGrad)" strokeWidth="1" />
                  {/* Dual iliac limb arteries down to femoral network */}
                  <path d="M 49.8 53 C 45 57, 42.5 68, 43 85" fill="none" stroke="url(#arteryGrad)" strokeWidth="1" />
                  <path d="M 50.6 53 C 55 57, 57.5 68, 57 85" fill="none" stroke="url(#arteryGrad)" strokeWidth="1" />
                  {/* Minor capillaries detailing */}
                  <path d="M 43 65 Q 40 70 41.5 73 M 57 65 Q 60 70 58.5 73" fill="none" stroke="url(#veinGrad)" strokeWidth="0.6" />
                </g>
              )}

              {/* Bioelectric neural pathways grid resembling fiber circuit board */}
              {activeLayer === "nervous" && (
                <g stroke="url(#nerveGrad)" strokeWidth="0.7" fill="none" className="transition-all duration-300">
                  <path d={hdBodySilhouette} stroke="#10b981" strokeWidth="0.3" strokeOpacity="0.1" fill="none" />
                  {/* Spinal primary column */}
                  <line x1="50" y1="12" x2="50" y2="55" strokeWidth="2" strokeDasharray="4 1" />
                  
                  {/* Synaptic nerve branches firing */}
                  {[15, 18, 22, 26, 30, 34, 38, 42, 46, 50, 54].map((y, i) => (
                    <g key={y}>
                      <path d={`M 50 ${y} Q ${41 - i * 0.5} ${y + 2.5} ${32 - i} ${y + 8.5}`} />
                      <path d={`M 50 ${y} Q ${59 + i * 0.5} ${y + 2.5} ${68 + i} ${y + 8.5}`} />
                      {/* Interactive little glowing synapses */}
                      <circle cx={32 - i} cy={y + 8.5} r="0.5" fill="#34d399" className="animate-ping" />
                      <circle cx={68 + i} cy={y + 8.5} r="0.5" fill="#34d399" className="animate-ping" />
                    </g>
                  ))}
                  {/* Sciatic major terminal nerves */}
                  <path d="M 50 55 Q 46.2 64 43.8 82 M 50 55 Q 53.8 64 56.2 82" strokeWidth="1" />
                </g>
              )}

              {/* Interactive Hotspot Nodes overlay */}
              <g className="cursor-pointer">
                {hotspots.map((pt) => {
                  const isCritical = pt.status === "red";
                  const isMonitoring = pt.status === "orange";
                  
                  const dotColor = 
                    pt.status === "green" ? "#22c55e" :
                    pt.status === "yellow" ? "#f59e0b" :
                    pt.status === "orange" ? "#f97316" : "#ef4444";
                    
                  return (
                    <g 
                      key={pt.id} 
                      transform={`translate(${pt.x}, ${pt.y})`}
                      onClick={() => onHotspotClick(pt)}
                      className="group/tag"
                      id={`hotspot-node-${pt.id}`}
                    >
                      {/* Pulsating safety halo ring */}
                      <circle 
                        cx="0" 
                        cy="0" 
                        r={isCritical ? "6" : "4.5"} 
                        fill={dotColor} 
                        opacity="0.32" 
                        className={isCritical ? "animate-[ping_1.5s_infinite]" : "hover:animate-ping"} 
                      />
                      
                      {/* Secondary scanning circuit indicator */}
                      {isCritical && (
                        <circle cx="0" cy="0" r="10" fill="none" stroke="#ef4444" strokeWidth="0.4" strokeDasharray="2 1.5" className="animate-[spin_4s_linear_infinite]" />
                      )}

                      {/* Clinical Center Node */}
                      <circle 
                        cx="0" 
                        cy="0" 
                        r="2.8" 
                        fill={dotColor} 
                        className="stroke-slate-900 stroke-[1px] hover:scale-130 transition-transform shadow-[0_0_10px_rgba(255,255,255,0.8)]" 
                      />
                      
                      {/* Informative clinical tag hover flag */}
                      <g className="opacity-0 group-hover/tag:opacity-100 transition-opacity duration-300 pointer-events-none transform -translate-y-4.5 z-40">
                        <rect x="-42" y="-20" width="84" height="14" rx="4" fill="#030712" stroke={dotColor} strokeWidth="1" />
                        <text x="0" y="-11" textAnchor="middle" fill="#22d3ee" fontSize="5" fontFamily="monospace" fontWeight="extrabold">
                          {pt.name.toUpperCase()}
                        </text>
                        <text x="0" y="-5" textAnchor="middle" fill="#ffffff" fontSize="4.2" fontFamily="sans-serif">
                          Click: view diagnostics
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>
            </svg>
          </motion.div>

          {/* Floating real-time HUD overlays for high-fidelity visualization perspective */}
          <div className="absolute left-3.5 bottom-3 text-left font-mono text-[8.5px] text-cyan-400 bg-slate-950/80 p-2.5 rounded-lg border border-cyan-800/25 pointer-events-none leading-relaxed shadow-xs">
            <span className="text-cyan-400 font-bold block border-b border-cyan-900/40 pb-1 mb-1">BIOMETRIC FEED</span>
            <div className="space-y-0.5">
              <div>Core Temp: <span className="text-white">{sensorStatus.coreTemp || "36.8"}°C</span></div>
              <div>Synaptic Rate: <span className="text-white">{sensorStatus.synapticRate || "112"} Hz</span></div>
              <div>Respiratory Vol. <span className="text-white">{sensorStatus.respiratoryVolume || "4.1"} L</span></div>
              <div>Glomerular Cap: <span className="text-white">99.2%</span></div>
            </div>
          </div>

          <div className="absolute right-3.5 bottom-3 text-right font-mono text-[8.5px] text-cyan-400 bg-slate-950/80 p-2.5 rounded-lg border border-cyan-800/25 pointer-events-none leading-relaxed shadow-xs">
            <span className="text-cyan-400 font-bold block border-b border-cyan-900/40 pb-1 mb-1">TELEMETRY</span>
            <div className="space-y-0.5">
              <div>Pulse Cond. <span className="text-white">{metricsPulse.nervousConductivity}</span></div>
              <div>Art. Press: <span className="text-white">{metricsPulse.vascularPressure}</span></div>
              <div>Metab Pace: <span className="text-white">x{metricsPulse.metabolicRatio}</span></div>
              <div>Lymph Return: <span className="text-white">{metricsPulse.lymphFlowRate}</span></div>
            </div>
          </div>
        </div>

        {/* Lower console menu controls */}
        <div className="z-20 w-full bg-slate-950/95 border border-cyan-800/35 px-3 py-2.5 rounded-xl flex items-center justify-between text-xs mt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsAutoRotating(!isAutoRotating);
                showToast(isAutoRotating ? "Self-rotation paused." : "Continuous 3D scanning rotation activated.");
              }}
              className={`p-2 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                isAutoRotating 
                  ? "bg-rose-500 hover:bg-rose-600 text-white shadow-xs" 
                  : "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold"
              }`}
              title={isAutoRotating ? "Pause Auto-Rotation" : "Start Auto-Rotation"}
            >
              {isAutoRotating ? <Pause className="w-4 h-4 shrink-0" /> : <Play className="w-4 h-4 shrink-0" />}
            </button>
            <span className="text-[9px] text-cyan-400 font-mono font-bold tracking-wider hidden sm:inline-block">3D ORBIT</span>
          </div>

          <div className="flex gap-1.5">
            <button 
              onClick={() => {
                setZoomLevel(prev => Math.min(prev + 0.2, 1.8));
                showToast("Scanning focus magnified.");
              }}
              className="p-1 px-2.5 text-cyan-400 hover:text-white hover:bg-cyan-900/40 border border-cyan-800/30 rounded-lg transition-all"
              title="Magnify Twin Grid"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={() => {
                setZoomLevel(prev => Math.max(prev - 0.2, 0.8));
                showToast("Scanning focus expanded.");
              }}
              className="p-1 px-2.5 text-cyan-400 hover:text-white hover:bg-cyan-900/40 border border-cyan-800/30 rounded-lg transition-all"
              title="De-magnify Twin Grid"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={rotateManual}
              className="p-2 text-cyan-400 hover:text-white hover:bg-cyan-900/40 border border-cyan-800/30 rounded-lg transition-all"
              title="Manual Rotate 90°"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Global window toast fallback definition helper
function showToast(message: string) {
  // Try to dispatch a custom event that the parent App component listens to
  const event = new CustomEvent("show-toast", { detail: message });
  window.dispatchEvent(event);
}
