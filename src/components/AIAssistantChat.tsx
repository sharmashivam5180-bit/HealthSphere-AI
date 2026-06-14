import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, AlertCircle, Bot, ShoppingBag, Salad, Zap, Moon } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "assistant",
      text: "Welcome to HealthSphere AI Care Coordination desk. I have parsed your emergency health summary, wearable statistics, and lab records. How can I assist you with symptom explanations, dietary targets, or drug safety checklists today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggestions list mapping
  const recommendations = [
    { type: "diet", icon: Salad, text: "Diet Guidelines", detail: "Suggest a low-sodium, heart-healthy dietary plan aligning with my blood serum scores." },
    { type: "sleep", icon: Moon, text: "Sleep Strategy", detail: "Optimize my sleep stages using my Garmin/Fitbit metrics." },
    { type: "guideline", icon: Zap, text: "Drug Interaction Check", detail: "Check if Ramipril clashes with Paracetamol or common painkillers." },
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "patient",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputMessage("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({
            role: m.sender === "assistant" ? "model" : "user",
            content: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Chat service responded with failure index");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: `assist-${Date.now()}`,
        sender: "assistant",
        text: data.response || "No clinical advisory processed.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI chatbot error:", err);
      // Fallback response
      const errorMsg: ChatMessage = {
        id: `assist-fail-${Date.now()}`,
        sender: "assistant",
        text: "I am having temporary latency accessing premium multi-agent reasoning logs. Heuristically, please maintain your prescribed Ramipril dose once daily and drink ample fluid.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 flex flex-col h-[520px] shadow-xs overflow-hidden" id="healthsphere-assistant-chat">
      {/* Header */}
      <div className="p-4 bg-white border-b border-slate-100 text-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center border border-cyan-500/10">
            <Bot className="w-4 text-cyan-700" />
          </div>
          <div>
            <h4 className="font-bold text-xs leading-tight text-slate-900 flex items-center gap-1">
              Care Coordinator <Sparkles className="w-3 text-cyan-600 animate-pulse" />
            </h4>
            <span className="text-[9px] text-slate-400 font-mono">Continuous Active Clinical LLM</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="text-[9px] font-bold font-mono text-slate-400 uppercase">ACTIVE</span>
        </div>
      </div>

      {/* Suggestion triggers */}
      <div className="p-3 bg-slate-50 border-b border-slate-100">
        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 mb-1.5 block font-mono">Suggested Clinical Inquiries</span>
        <div className="flex flex-wrap gap-1.5">
          {recommendations.map((rec) => {
            const Icon = rec.icon;
            return (
              <button
                key={rec.type}
                onClick={() => handleSendMessage(rec.detail)}
                className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-cyan-700 hover:border-cyan-500/40 hover:bg-cyan-50/40 transition-all text-left flex items-center gap-1.5 cursor-pointer shadow-3xs"
                id={`chat-suggestion-${rec.type}`}
              >
                <Icon className="w-3.5 text-cyan-600" />
                <span className="font-medium text-[11px]">{rec.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/30 backdrop-inner">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "patient" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3 shadow-3xs ${
                msg.sender === "patient"
                  ? "bg-slate-800 text-white rounded-tr-none"
                  : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
              }`}
            >
              <div className="text-[9px] font-mono mb-1 text-slate-400 uppercase tracking-widest flex justify-between gap-4">
                <span className="font-bold">{msg.sender === "patient" ? "Patient (You)" : "Care Desk Agent"}</span>
                <span>{msg.timestamp}</span>
              </div>
              <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-tl-none p-3 border border-slate-100 flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 bg-cyan-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Action Input Form */}
      <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Consult with summary coordinator..."
          className="flex-1 bg-slate-50 text-xs text-slate-800 rounded-xl px-3.5 py-2.5 border border-slate-200 focus:outline-none focus:border-cyan-600 focus:bg-white transition-colors"
          id="chat-input-box"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputMessage.trim()}
          className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white disabled:opacity-40 transition-all shadow-xs cursor-pointer"
          id="chat-submit-btn"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="bg-slate-50 p-2 border-t border-slate-200/40 text-center flex items-center justify-center gap-1">
        <AlertCircle className="w-3 text-amber-600" />
        <span className="text-[9px] text-slate-500 font-medium">I provide preventative guidelines. For absolute emergencies direct call 911 immediately.</span>
      </div>
    </div>
  );
}
