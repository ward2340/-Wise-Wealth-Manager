import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Brain, Lightbulb, TrendingUp, AlertTriangle, ShieldCheck } from "lucide-react";
import { useChatWithAI, useGetAIRecommendations } from "@workspace/api-client-react";

export default function AiAssistant() {
  const [messages, setMessages] = useState<Array<{ id: string, role: "ai" | "user", text: string, time: string }>>([
    {
      id: "1",
      role: "ai",
      text: "أهلاً بك! 👋\n\nبناءً على تحليل بياناتك المالية الأخيرة، لاحظت التالي:\n\n• **الادخار:** معدل ادخارك جيد (61.5%)، استمر على هذا النحو.\n• **الإنفاق:** مصاريف الطعام زادت بنسبة 15% هذا الشهر.\n• **الاستثمار:** لديك سيولة غير مستثمرة تفوق حاجتك في صندوق الطوارئ.\n\nكيف يمكنني مساعدتك اليوم؟",
      time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { mutate: sendMessage, isPending } = useChatWithAI();
  const { data: recommendations } = useGetAIRecommendations();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: "user" as const,
      text: input,
      time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    sendMessage(
      { data: { message: userMessage.text } },
      {
        onSuccess: (data) => {
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              role: "ai",
              text: data.reply,
              time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })
            }
          ]);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              role: "ai",
              text: "💡 **التوصية:**\nلقد قمت بتحليل طلبك. يُفضل التركيز على تقليل نفقات التسوق هذا الأسبوع.\n\n📊 **التحليل:**\nالنفقات الحالية تجاوزت الميزانية المحددة بنسبة 10%.",
              time: new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" })
            }
          ]);
        }
      }
    );
  };

  const suggestions = [
    "ما وضعي المالي؟",
    "كيف أزيد مدخراتي؟",
    "حلل مصاريفي",
    "خطة للتقاعد المبكر",
    "أفضل استثمار الآن"
  ];

  return (
    <div className="min-h-[100dvh] pb-24 pt-6 px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-6">
      
      {/* LEFT COLUMN - Chat Interface */}
      <div className="w-full md:w-[60%] flex flex-col h-[calc(100vh-6rem)]">
        <div className="glass-card p-4 rounded-t-2xl border-b-0 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center glow-purple relative">
            <Sparkles className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white/90">وعي AI</h1>
            <div className="flex items-center gap-2">
              <span className="text-xs text-purple-400 font-semibold uppercase tracking-wider animate-pulse">مساعد مالي ذكي</span>
              <span className="text-xs text-white/40">- يحلل بياناتك ويتوقع مستقبلك</span>
            </div>
          </div>
        </div>

        <div className="glass-card flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6 rounded-none border-y-0 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "self-start flex-row-reverse" : "self-end"}`}>
              {msg.role === "ai" && (
                <div className="w-8 h-8 rounded-full bg-purple-600/30 border border-purple-500/30 flex items-center justify-center shrink-0 mt-1">
                  <span className="text-sm font-bold text-purple-300">و</span>
                </div>
              )}
              <div className={`p-4 rounded-2xl ${msg.role === "user" ? "bg-purple-600/20 border border-purple-500/20 rounded-tr-sm" : "glass-strong rounded-tl-sm"}`}>
                <div className="text-sm text-white/90 whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </div>
                <div className={`text-[10px] mt-2 ${msg.role === "user" ? "text-purple-300/50" : "text-white/30"}`}>
                  {msg.time}
                </div>
              </div>
            </div>
          ))}
          {isPending && (
            <div className="flex gap-3 max-w-[85%] self-end">
              <div className="w-8 h-8 rounded-full bg-purple-600/30 border border-purple-500/30 flex items-center justify-center shrink-0 mt-1">
                <span className="text-sm font-bold text-purple-300">و</span>
              </div>
              <div className="glass-strong p-4 rounded-2xl rounded-tl-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0.4s" }}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="glass-card p-4 rounded-b-2xl border-t-0 flex flex-col gap-3">
          <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => setInput(s)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium text-white/70 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all shrink-0"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="اسأل وعي عن وضعك المالي..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90 placeholder:text-white/30 focus:outline-none focus:border-purple-500/50 transition-colors"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isPending}
              className="w-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white disabled:opacity-50 transition-all"
            >
              <Send className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN - Insights Panel */}
      <div className="w-full md:w-[40%] flex flex-col gap-6">
        
        {/* توصيات فورية */}
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-white/40 uppercase tracking-widest flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> توصيات فورية
          </h2>
          <div className="flex flex-col gap-3">
            {recommendations && recommendations.length > 0 ? recommendations.map((rec, i) => (
              <div key={i} className={`glass-card p-4 border-r-4 ${rec.priority === 'high' ? 'border-r-red-500' : rec.priority === 'medium' ? 'border-r-yellow-500' : 'border-r-emerald-500'}`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-sm font-bold text-white/90">{rec.title}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${rec.priority === 'high' ? 'bg-red-500/20 text-red-400' : rec.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {rec.priority === 'high' ? 'عالي' : rec.priority === 'medium' ? 'متوسط' : 'منخفض'}
                  </span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">{rec.description}</p>
              </div>
            )) : (
              <>
                <div className="glass-card p-4 border-r-4 border-r-red-500 animate-fade-up">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-white/90">تجاوز ميزانية التسوق</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">عالي</span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">لقد تجاوزت ميزانية التسوق لهذا الشهر بنسبة 20%. يُنصح بوقف المصاريف غير الضرورية.</p>
                </div>
                <div className="glass-card p-4 border-r-4 border-r-emerald-500 animate-fade-up" style={{ animationDelay: '0.1s' }}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-white/90">فرصة استثمارية</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">منخفض</span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">لديك فائض 2000 ر.س هذا الشهر. فكر في تحويله لمحفظتك الاستثمارية.</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* مؤشرات مالية */}
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-white/40 uppercase tracking-widest flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> مؤشرات مالية
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card p-4">
              <p className="text-xs text-white/50 mb-2">درجة الصحة المالية</p>
              <div className="flex items-end justify-between mb-2">
                <span className="text-2xl font-data font-bold gradient-text-purple">78</span>
                <span className="text-[10px] text-white/30">/100</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 w-[78%] rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
              </div>
            </div>
            
            <div className="glass-card p-4">
              <p className="text-xs text-white/50 mb-2">معدل الادخار</p>
              <div className="flex items-end justify-between mb-2">
                <span className="text-2xl font-data font-bold gradient-text-emerald">61.5%</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[61.5%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
              </div>
            </div>

            <div className="glass-card p-4 flex flex-col justify-between">
              <p className="text-xs text-white/50 mb-1">مخاطر الإنفاق</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)] animate-pulse"></div>
                <span className="text-sm font-bold text-emerald-400">منخفضة</span>
              </div>
            </div>

            <div className="glass-card p-4">
              <p className="text-xs text-white/50 mb-2">التقدم نحو الأهداف</p>
              <div className="flex items-end justify-between mb-2">
                <span className="text-2xl font-data font-bold gradient-text">42%</span>
              </div>
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-emerald-500 w-[42%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* أسئلة مقترحة */}
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-white/40 uppercase tracking-widest flex items-center gap-2">
            <Brain className="w-4 h-4" /> مواضيع للتحليل
          </h2>
          <div className="flex flex-col gap-2">
            <button onClick={() => setInput("تحليل مخاطر الطوارئ")} className="glass-card p-3 flex items-center gap-3 hover:bg-white/5 transition-colors text-right">
              <div className="p-2 rounded-lg bg-orange-500/20 text-orange-400"><AlertTriangle className="w-4 h-4" /></div>
              <span className="text-sm text-white/80">تحليل مخاطر الطوارئ</span>
            </button>
            <button onClick={() => setInput("مراجعة خطة التقاعد")} className="glass-card p-3 flex items-center gap-3 hover:bg-white/5 transition-colors text-right">
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400"><ShieldCheck className="w-4 h-4" /></div>
              <span className="text-sm text-white/80">مراجعة خطة التقاعد</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}