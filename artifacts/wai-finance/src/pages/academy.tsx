import { GraduationCap, BookOpen, PlayCircle, Clock, Award, Lock, ChevronLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function AcademyPage() {
  const [activeTab, setActiveTab] = useState("beginner");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const courses = {
    beginner: [
      { id: "c1", title: "أساسيات إدارة المال", lessons: 8, duration: "45 دقيقة", progress: 100, status: "completed", image: "from-blue-600 to-indigo-900", icon: BookOpen },
      { id: "c2", title: "فن الادخار الذكي", lessons: 6, duration: "30 دقيقة", progress: 60, status: "active", image: "from-emerald-600 to-teal-900", icon: Award }
    ],
    intermediate: [
      { id: "c3", title: "الاستثمار للمبتدئين", lessons: 10, duration: "60 دقيقة", progress: 0, status: "new", image: "from-purple-600 to-violet-900", icon: PlayCircle },
      { id: "c4", title: "التخطيط للتقاعد", lessons: 8, duration: "50 دقيقة", progress: 0, status: "locked", image: "from-orange-600 to-amber-900", icon: Clock }
    ],
    advanced: [
      { id: "c5", title: "محافظ الاستثمار المتقدمة", lessons: 12, duration: "90 دقيقة", progress: 0, status: "locked", image: "from-rose-600 to-red-900", icon: Lock },
      { id: "c6", title: "ريادة الأعمال والتمويل", lessons: 10, duration: "75 دقيقة", progress: 0, status: "locked", image: "from-cyan-600 to-blue-900", icon: Lock }
    ]
  };

  const courseList = courses[activeTab as keyof typeof courses];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
          <GraduationCap className="w-6 h-6 text-blue-500" />
        </div>
        <div>
          <h1 className="text-3xl font-black">أكاديمية وعي المالية</h1>
          <p className="text-muted-foreground mt-1">طريقك نحو الحرية المالية بأسلوب مبسط</p>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-white/5 rounded-xl w-fit">
        {[
          { id: "beginner", label: "مبتدئ" },
          { id: "intermediate", label: "متوسط" },
          { id: "advanced", label: "متقدم" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${
              activeTab === tab.id ? "bg-primary text-white shadow-lg glow-purple" : "text-muted-foreground hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courseList.map(course => (
          <div key={course.id} className={`glass-card overflow-hidden flex flex-col ${course.status === 'locked' ? 'opacity-70' : 'glass-card-hover cursor-pointer'}`} onClick={() => course.status !== 'locked' && setSelectedCourse(course.title)}>
            <div className={`h-40 bg-gradient-to-br ${course.image} relative p-4 flex items-end justify-start`}>
              <div className="absolute inset-0 bg-black/20"></div>
              {course.status === 'completed' && <div className="absolute top-4 left-4 bg-gold text-black text-xs font-bold px-2 py-1 rounded flex items-center gap-1"><Award className="w-3 h-3" /> شهادة</div>}
              {course.status === 'locked' && <div className="absolute top-4 left-4 bg-black/50 backdrop-blur text-white p-2 rounded-full"><Lock className="w-4 h-4" /></div>}
              <h3 className="text-xl font-bold text-white relative z-10">{course.title}</h3>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {course.lessons} دروس</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {course.duration}</span>
              </div>
              
              <div className="mt-auto pt-4 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>التقدم</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${course.progress === 100 ? 'bg-secondary' : 'bg-primary'}`} style={{ width: `${course.progress}%` }}></div>
                </div>
                
                <div className="pt-4 flex justify-between items-center">
                  <span className="text-sm font-bold text-muted-foreground">
                    {course.status === 'completed' ? 'مكتمل' : course.status === 'active' ? 'قيد التقدم' : course.status === 'new' ? 'غير مبدوء' : 'مقفل'}
                  </span>
                  {course.status !== 'locked' && (
                    <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 gap-1 p-0 px-3">
                      {course.status === 'completed' ? 'مراجعة' : course.status === 'active' ? 'متابعة' : 'ابدأ الدرس'}
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Award className="w-6 h-6 text-gold" /> شهاداتي</h3>
        <div className="glass-card p-6 border-gold/30 flex items-center gap-4 w-fit bg-gradient-to-r from-gold/10 to-[#04030a]">
          <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center glow-gold border border-gold/50">
            <Award className="w-8 h-8 text-gold" />
          </div>
          <div>
            <h4 className="font-bold text-lg text-white">أساسيات إدارة المال</h4>
            <p className="text-sm text-muted-foreground">اكتمل في 15 يناير 2026</p>
          </div>
        </div>
      </div>

      <Dialog open={!!selectedCourse} onOpenChange={(open) => !open && setSelectedCourse(null)}>
        <DialogContent className="bg-[#04030a] border-white/10 text-white max-w-md w-full">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">{selectedCourse}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {[
              { title: "ما هي الميزانية؟", time: "5 د", done: true },
              { title: "قاعدة 50/30/20", time: "8 د", done: true },
              { title: "تتبع المصاريف", time: "6 د", done: true },
              { title: "التعامل مع الطوارئ", time: "10 د", done: false },
              { title: "اختبار قصير", time: "3 د", done: false },
            ].map((lesson, i) => (
              <div key={i} className={`flex items-center justify-between p-3 rounded-lg border ${lesson.done ? 'border-secondary/30 bg-secondary/5' : 'border-white/10 bg-white/5'}`}>
                <div className="flex items-center gap-3">
                  {lesson.done ? <CheckCircle className="w-5 h-5 text-secondary" /> : <PlayCircle className="w-5 h-5 text-muted-foreground" />}
                  <span className={lesson.done ? 'text-white' : 'text-muted-foreground'}>{i+1}. {lesson.title}</span>
                </div>
                <span className="text-xs text-muted-foreground bg-black/50 px-2 py-1 rounded">{lesson.time}</span>
              </div>
            ))}
          </div>
          <Button className="w-full bg-primary hover:bg-primary/90 text-white glow-purple">
            ابدأ الدرس التالي
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
