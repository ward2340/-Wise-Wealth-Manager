import { useState } from "react";
import { 
  GraduationCap, 
  BookOpen, 
  Star, 
  Play, 
  CheckCircle2, 
  Lock, 
  Clock, 
  Award, 
  ChevronLeft,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AcademyPage() {
  const [activeTab, setActiveTab] = useState("beginner");
  const [showLessonSheet, setShowLessonSheet] = useState(false);

  return (
    <div className="space-y-8 animate-fade-up pb-10">
      {/* HERO HEADER */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight gradient-text">أكاديمية وعي</h1>
        <p className="text-lg text-white/60">طريقك إلى الحرية المالية</p>
        
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <div className="glass-strong px-6 py-2 rounded-full border border-white/10 flex items-center gap-2">
            <span className="font-data font-bold text-white">6</span>
            <span className="text-sm text-white/50">دورات</span>
          </div>
          <div className="glass-strong px-6 py-2 rounded-full border border-white/10 flex items-center gap-2">
            <span className="font-data font-bold text-white">+2,400</span>
            <span className="text-sm text-white/50">متعلم</span>
          </div>
          <div className="glass-strong px-6 py-2 rounded-full border border-gold/30 flex items-center gap-2 glow-gold">
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-400">شهادات معتمدة</span>
          </div>
        </div>
      </div>

      {/* PROGRESS OVERVIEW CARD */}
      <div className="glass-card p-6 border-l-4 border-l-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex-1 space-y-3">
            <div className="flex justify-between items-end">
              <h3 className="text-lg font-bold text-white">تقدمك التعليمي</h3>
              <span className="text-sm text-white/50 font-data">33% (2/6 مكتمل)</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-l from-primary to-emerald-500 w-1/3 rounded-full"></div>
            </div>
            <p className="text-sm text-white/60">
              الشهادة القادمة: <span className="text-primary font-bold">ادخار ذكي</span> — متبقي 40%
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center glow-gold border border-amber-500/30">
              <Star className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-white/40 uppercase mb-1">نقاط التعلم (XP)</p>
              <p className="text-2xl font-data font-bold text-amber-400">850</p>
            </div>
          </div>
        </div>
      </div>

      {/* TABS & COURSES */}
      <div>
        <Tabs defaultValue="beginner" className="w-full" onValueChange={setActiveTab}>
          <div className="flex justify-center mb-8">
            <TabsList className="glass-strong border border-white/10 p-1 rounded-xl">
              <TabsTrigger value="beginner" className="px-8 py-2 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">مبتدئ</TabsTrigger>
              <TabsTrigger value="intermediate" className="px-8 py-2 rounded-lg data-[state=active]:bg-blue-500 data-[state=active]:text-white">متوسط</TabsTrigger>
              <TabsTrigger value="advanced" className="px-8 py-2 rounded-lg data-[state=active]:bg-amber-500 data-[state=active]:text-white">متقدم</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="beginner" className="mt-0 outline-none animate-fade-up">
            <div className="grid md:grid-cols-2 gap-6">
              <CourseCard 
                title="أساسيات إدارة المال"
                lessons={8}
                duration="45"
                progress={100}
                status="complete"
                color="primary"
                icon={BookOpen}
                onClick={() => {}}
              />
              <CourseCard 
                title="فن الادخار الذكي"
                lessons={6}
                duration="30"
                progress={60}
                status="progress"
                color="primary"
                icon={GraduationCap}
                onClick={() => setShowLessonSheet(true)}
              />
            </div>
          </TabsContent>

          <TabsContent value="intermediate" className="mt-0 outline-none animate-fade-up">
            <div className="grid md:grid-cols-2 gap-6">
              <CourseCard 
                title="الاستثمار للمبتدئين"
                lessons={10}
                duration="60"
                progress={0}
                status="start"
                color="blue"
                icon={BookOpen}
                onClick={() => {}}
              />
              <CourseCard 
                title="التخطيط للتقاعد"
                lessons={8}
                duration="50"
                progress={0}
                status="locked"
                color="blue"
                icon={GraduationCap}
                onClick={() => {}}
              />
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="mt-0 outline-none animate-fade-up">
            <div className="grid md:grid-cols-2 gap-6">
              <CourseCard 
                title="محافظ الاستثمار المتقدمة"
                lessons={12}
                duration="90"
                progress={0}
                status="locked"
                color="amber"
                icon={BookOpen}
                onClick={() => {}}
              />
              <CourseCard 
                title="ريادة الأعمال والتمويل"
                lessons={10}
                duration="75"
                progress={0}
                status="locked"
                color="amber"
                icon={GraduationCap}
                onClick={() => {}}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* CERTIFICATES SECTION */}
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Award className="text-amber-400 w-6 h-6" />
          شهاداتك
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
          <div className="glass-card min-w-[300px] p-5 border-t-2 border-t-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)] flex items-center gap-4 snap-start">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
              <Award className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">أساسيات إدارة المال</h4>
              <p className="text-sm text-white/50 font-data">يناير 2026</p>
            </div>
          </div>
          
          <div className="glass-card min-w-[300px] p-5 border border-white/5 opacity-50 flex items-center gap-4 snap-start border-dashed">
            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6 text-white/20" />
            </div>
            <div>
              <h4 className="font-bold text-white/40 mb-1">فن الادخار الذكي</h4>
              <p className="text-sm text-white/30">أكمل الدورة للحصول عليها</p>
            </div>
          </div>
        </div>
      </div>

      {/* LESSON DETAIL MODAL/SHEET (Custom implementation to avoid missing components) */}
      {showLessonSheet && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div 
            className="w-full max-w-lg bg-[#05091F] sm:rounded-2xl border border-white/10 shadow-2xl flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-4 duration-300 rounded-t-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">فن الادخار الذكي</h3>
              </div>
              <button 
                onClick={() => setShowLessonSheet(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              <LessonRow title="مقدمة في الادخار" duration="5" completed />
              <LessonRow title="قاعدة 50/30/20" duration="8" completed />
              <LessonRow title="أتمتة المدخرات" duration="6" completed />
              <LessonRow title="صندوق الطوارئ" duration="7" current />
              <LessonRow title="تحديات الادخار الشائعة" duration="4" locked />
            </div>
            
            <div className="p-6 border-t border-white/10 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-400">
                <Star className="w-5 h-5" />
                <span className="font-bold text-sm">+50 XP للدرس القادم</span>
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-white gap-2 pl-6">
                ابدأ الدرس التالي
                <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CourseCard({ title, lessons, duration, progress, status, color, icon: Icon, onClick }: any) {
  const colors = {
    primary: "from-primary/40 to-primary/5 text-primary border-primary",
    blue: "from-blue-500/40 to-blue-500/5 text-blue-400 border-blue-500",
    amber: "from-amber-500/40 to-amber-500/5 text-amber-400 border-amber-500",
  };
  
  const bgGradient = colors[color as keyof typeof colors].split(" ")[0] + " " + colors[color as keyof typeof colors].split(" ")[1];
  const iconColor = colors[color as keyof typeof colors].split(" ")[2];
  
  const isLocked = status === 'locked';
  const isComplete = status === 'complete';
  const isProgress = status === 'progress';

  return (
    <div className={`glass-card overflow-hidden flex flex-col relative ${isLocked ? 'opacity-70 grayscale' : ''}`}>
      {/* Header Area */}
      <div className={`h-24 bg-gradient-to-br ${bgGradient} p-5 flex justify-between items-start`}>
        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        {isComplete && (
          <div className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30 flex items-center gap-1">
            <Award className="w-3 h-3" />
            شهادة مكتسبة
          </div>
        )}
      </div>
      
      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
        
        <div className="flex gap-4 mb-5">
          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <BookOpen className="w-3.5 h-3.5" />
            <span className="font-data">{lessons} دروس</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-white/50">
            <Clock className="w-3.5 h-3.5" />
            <span className="font-data">{duration} دقيقة</span>
          </div>
        </div>
        
        {/* Progress Bar */}
        {(isComplete || isProgress) && (
          <div className="mb-5 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-white/40 font-data">مكتمل {progress}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${isComplete ? 'bg-amber-400' : 'bg-primary'}`} 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        
        <div className="mt-auto pt-4">
          {isComplete && (
            <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white/70" onClick={onClick}>
              مراجعة الدورة
            </Button>
          )}
          {isProgress && (
            <Button className="w-full bg-primary hover:bg-primary/90 text-white glow-purple" onClick={onClick}>
              متابعة التعلم
            </Button>
          )}
          {status === 'start' && (
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white glow-blue" onClick={onClick}>
              ابدأ الآن
            </Button>
          )}
          {isLocked && (
            <Button variant="outline" disabled className="w-full border-white/5 bg-white/5 text-white/30 flex gap-2">
              <Lock className="w-4 h-4" />
              مقفل
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function LessonRow({ title, duration, completed, current, locked }: any) {
  return (
    <div className={`
      flex items-center p-4 rounded-xl border transition-colors
      ${completed ? 'bg-white/5 border-white/10' : ''}
      ${current ? 'bg-primary/10 border-primary/30' : ''}
      ${locked ? 'bg-transparent border-transparent opacity-50' : ''}
    `}>
      <div className="mr-4 flex-shrink-0">
        {completed && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
        {current && (
          <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center relative">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          </div>
        )}
        {locked && <Lock className="w-5 h-5 text-white/30 ml-0.5" />}
      </div>
      
      <div className="flex-1">
        <h4 className={`font-medium ${completed || current ? 'text-white' : 'text-white/50'}`}>{title}</h4>
        <div className="flex items-center gap-1 text-xs text-white/40 mt-1">
          <Clock className="w-3 h-3" />
          <span className="font-data">{duration} دقيقة</span>
        </div>
      </div>
      
      {current && (
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0">
          <Play className="w-4 h-4 ml-0.5" fill="currentColor" />
        </div>
      )}
    </div>
  );
}
