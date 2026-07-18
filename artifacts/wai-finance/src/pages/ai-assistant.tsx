import { useState, useRef, useEffect } from "react";
import { useChatWithAI } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, Sparkles } from "lucide-react";

type Message = {
  role: "user" | "ai";
  content: string;
  suggestions?: string[];
};

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content: "أهلاً بك! أنا مساعدك المالي الذكي من وعي. كيف يمكنني مساعدتك في إدارة أموالك اليوم؟ يمكنك سؤالي عن ميزانيتك، نصائح للتوفير، أو تحليل مصاريفك.",
      suggestions: ["كيف يمكنني تقليل مصاريفي هذا الشهر؟", "حلل لي نمط إنفاقي الأخير", "ما هي أفضل طريقة للادخار للتقاعد؟"]
    }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const chatMutation = useChatWithAI();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim() || chatMutation.isPending) return;

    // Add user message
    const userMsg: Message = { role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Call API
    chatMutation.mutate(
      { data: { message: text } },
      {
        onSuccess: (res) => {
          setMessages(prev => [...prev, {
            role: "ai",
            content: res.reply,
            suggestions: res.suggestions
          }]);
        },
        onError: () => {
          setMessages(prev => [...prev, {
            role: "ai",
            content: "عذراً، حدث خطأ أثناء معالجة طلبك. يرجى المحاولة مرة أخرى."
          }]);
        }
      }
    );
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
          <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
            <Bot className="w-6 h-6" />
          </div>
          المساعد الذكي
        </h2>
        <p className="text-muted-foreground mt-2 font-medium">مستشارك المالي الخاص، متوفر على مدار الساعة.</p>
      </div>

      <Card className="flex-1 border-none shadow-xl shadow-primary/5 flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm">
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-4 max-w-[85%] ${msg.role === "user" ? "mr-auto flex-row-reverse" : "ml-auto"}`}>
                <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${
                  msg.role === "user" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground shadow-md"
                }`}>
                  {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                
                <div className="space-y-3">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-accent text-accent-foreground rounded-tr-none" 
                      : "bg-background border border-border shadow-sm rounded-tl-none"
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {msg.suggestions.map((suggestion, j) => (
                        <button
                          key={j}
                          onClick={() => handleSend(suggestion)}
                          disabled={chatMutation.isPending}
                          className="text-xs font-bold bg-primary/10 text-primary hover:bg-primary hover:text-white px-3 py-1.5 rounded-full transition-colors flex items-center gap-1 border border-primary/20"
                        >
                          <Sparkles className="w-3 h-3" />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {chatMutation.isPending && (
              <div className="flex gap-4 max-w-[85%] ml-auto">
                <div className="w-10 h-10 shrink-0 rounded-full bg-primary text-primary-foreground shadow-md flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="p-4 rounded-2xl bg-background border border-border shadow-sm rounded-tl-none flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-primary/60 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 bg-background border-t border-border">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="flex gap-2 relative"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اطرح سؤالاً على مساعدك المالي..."
              className="flex-1 h-14 pl-14 text-base rounded-2xl border-border focus-visible:ring-primary bg-accent/30"
              disabled={chatMutation.isPending}
            />
            <Button 
              type="submit" 
              size="icon" 
              className="absolute left-2 top-2 w-10 h-10 rounded-xl"
              disabled={!input.trim() || chatMutation.isPending}
            >
              <Send className="w-5 h-5 rotate-180" /> {/* rotate for RTL */}
            </Button>
          </form>
          <p className="text-center text-[10px] text-muted-foreground mt-3 font-medium">
            الذكاء الاصطناعي قد يخطئ في بعض الأحيان. يرجى مراجعة القرارات المالية المهمة.
          </p>
        </div>
      </Card>
    </div>
  );
}