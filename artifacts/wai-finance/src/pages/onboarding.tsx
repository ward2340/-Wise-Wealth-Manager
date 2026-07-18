import { useState } from "react";
import { useLocation } from "wouter";
import { User, Building2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function OnboardingPage(props: { onComplete?: () => void }) {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<1 | 2>(1);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    salary: "",
    gender: "male"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("wai-user-profile", JSON.stringify(formData));
      localStorage.setItem("wai-onboarding-complete", "true");
      props.onComplete?.();
      setLocation("/");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#04030a] text-white dot-grid-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-4xl z-10 flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="mb-12 flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center glow-purple relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/30 animate-pulse"></div>
            <span className="text-4xl font-black text-white relative z-10">و</span>
          </div>
          <span className="text-4xl font-black tracking-tight gradient-text-purple">وعي</span>
        </div>

        {step === 1 ? (
          <div className="w-full max-w-3xl flex flex-col gap-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold">مرحباً بك في وعي</h1>
              <p className="text-muted-foreground text-lg">اختر نوع الحساب للبدء في رحلتك المالية</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div 
                className="glass-card-hover p-8 flex flex-col items-center text-center gap-4 cursor-pointer"
                onClick={() => setStep(2)}
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center text-primary glow-purple">
                  <User className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold">حساب فردي</h3>
                <p className="text-muted-foreground">مجاني، ابدأ فوراً وتحكم في مسارك المالي الشخصي</p>
                <Button className="w-full mt-4 bg-primary text-white hover:bg-primary/90">
                  اختيار الحساب الفردي
                </Button>
              </div>

              <div 
                className="glass-card-hover p-8 flex flex-col items-center text-center gap-4 cursor-pointer"
                onClick={() => setLocation("/institution-register")}
              >
                <div className="w-20 h-20 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary glow-green">
                  <Building2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold">حساب مؤسسي</h3>
                <p className="text-muted-foreground">اشتراك شهري، للشركات التي تهتم بالوعي المالي لموظفيها</p>
                <Button variant="outline" className="w-full mt-4 border-secondary/50 text-secondary hover:bg-secondary/10">
                  اختيار الحساب المؤسسي
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-xl glass-card p-8 animate-in fade-in zoom-in-95 duration-500">
            <button 
              onClick={() => setStep(1)} 
              className="flex items-center gap-2 text-muted-foreground hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>العودة</span>
            </button>

            <div className="mb-8">
              <h2 className="text-2xl font-bold">إنشاء حساب فردي</h2>
              <p className="text-muted-foreground mt-2">أدخل بياناتك للبدء بتجربة وعي</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">الاسم الكامل</label>
                  <Input 
                    required 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground h-12"
                    placeholder="محمد عبدالله"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">البريد الإلكتروني</label>
                  <Input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground h-12"
                    placeholder="mohamed@example.com"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">كلمة المرور</label>
                  <Input 
                    type="password" 
                    required
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground h-12"
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium">الراتب الشهري</label>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">مطلوب</span>
                  </div>
                  <Input 
                    type="text" 
                    inputMode="numeric"
                    required
                    value={formData.salary}
                    onChange={e => {
                      const val = e.target.value.replace(/\D/g, "");
                      setFormData({...formData, salary: val});
                    }}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground h-12"
                    placeholder="مثال: 15000"
                  />
                  <p className="text-xs text-muted-foreground mt-2">يستخدمه الذكاء الاصطناعي لتخصيص توصياتك المالية</p>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">الجنس</label>
                  <div className="grid grid-cols-2 gap-4">
                    <div 
                      className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                        formData.gender === 'male' ? 'border-primary bg-primary/10 text-primary glow-purple' : 'border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10'
                      }`}
                      onClick={() => setFormData({...formData, gender: 'male'})}
                    >
                      ذكر
                    </div>
                    <div 
                      className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                        formData.gender === 'female' ? 'border-primary bg-primary/10 text-primary glow-purple' : 'border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10'
                      }`}
                      onClick={() => setFormData({...formData, gender: 'female'})}
                    >
                      أنثى
                    </div>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full h-12 text-lg font-bold bg-primary hover:bg-primary/90 text-white glow-purple mt-8">
                ابدأ رحلتك
              </Button>
            </form>
          </div>
        )}

        <div className="mt-12 flex gap-2">
          <div className={`w-2 h-2 rounded-full ${step === 1 ? 'bg-primary' : 'bg-white/20'}`}></div>
          <div className={`w-2 h-2 rounded-full ${step === 2 ? 'bg-primary' : 'bg-white/20'}`}></div>
        </div>
      </div>
    </div>
  );
}
