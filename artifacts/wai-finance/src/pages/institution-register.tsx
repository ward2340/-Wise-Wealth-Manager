import { useState } from "react";
import { useLocation } from "wouter";
import { Building2, Check, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InstitutionRegisterPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      try {
        localStorage.setItem("wai-institution-complete", "true");
        setLocation("/institution-dashboard");
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#04030a] text-white dot-grid-bg flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl flex flex-col items-center">
        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-secondary/20 border border-secondary/50 flex items-center justify-center glow-green relative overflow-hidden">
            <Building2 className="w-8 h-8 text-secondary relative z-10" />
          </div>
          <span className="text-3xl font-black tracking-tight text-white">تسجيل مؤسسة</span>
        </div>

        {/* Progress */}
        <div className="w-full flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 right-0 top-1/2 h-1 bg-white/10 -z-10 -translate-y-1/2"></div>
          <div className="absolute right-0 top-1/2 h-1 bg-secondary transition-all duration-500 -z-10 -translate-y-1/2" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
          
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-300 ${
              s < step ? 'bg-secondary border-secondary text-white glow-green' :
              s === step ? 'bg-[#04030a] border-secondary text-secondary glow-green' :
              'bg-[#04030a] border-white/20 text-muted-foreground'
            }`}>
              {s < step ? <Check className="w-5 h-5" /> : s}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="w-full">
          {step === 1 && (
            <div className="glass-card p-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6">بيانات المؤسسة</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">اسم المؤسسة</label>
                  <Input required className="bg-white/5 border-white/10 h-12 text-white" placeholder="شركة التقنية المتقدمة" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">رقم السجل التجاري</label>
                  <Input required className="bg-white/5 border-white/10 h-12 text-white" placeholder="1010xxxxxx" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">عدد الموظفين</label>
                  <select required className="w-full bg-[#04030a] border border-white/10 text-white rounded-md h-12 px-3 focus:outline-none focus:ring-2 focus:ring-secondary appearance-none">
                    <option value="">اختر العدد</option>
                    <option value="1-10">1-10</option>
                    <option value="11-50">11-50</option>
                    <option value="51-200">51-200</option>
                    <option value="201-500">201-500</option>
                    <option value="+500">+500</option>
                  </select>
                </div>
              </div>
              <Button type="submit" className="w-full mt-8 bg-secondary hover:bg-secondary/90 text-white h-12 text-lg">التالي</Button>
            </div>
          )}

          {step === 2 && (
            <div className="glass-card p-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6">بيانات التواصل</h2>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">اسم المسؤول</label>
                  <Input required className="bg-white/5 border-white/10 h-12 text-white" placeholder="أحمد محمد" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">البريد الإلكتروني المهني</label>
                  <Input type="email" required className="bg-white/5 border-white/10 h-12 text-white" placeholder="ahmed@company.com" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">رقم الجوال</label>
                  <Input type="tel" required className="bg-white/5 border-white/10 h-12 text-white" placeholder="05xxxxxxxx" />
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 h-12 border-white/10 text-white">السابق</Button>
                <Button type="submit" className="flex-[2] bg-secondary hover:bg-secondary/90 text-white h-12 text-lg">التالي</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6 text-center">اختيار الخطة</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div 
                  className={`glass-card p-6 cursor-pointer transition-all ${plan === 'starter' ? 'border-secondary bg-secondary/10 glow-green' : 'hover:border-white/30'}`}
                  onClick={() => setPlan('starter')}
                >
                  <h3 className="text-xl font-bold mb-2">الأساسية</h3>
                  <div className="text-2xl font-black mb-4">299 <span className="text-sm text-muted-foreground">ر.س/شهر</span></div>
                  <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                    <li>• حتى 50 موظف</li>
                    <li>• تقارير أساسية</li>
                    <li>• دعم عبر البريد</li>
                  </ul>
                </div>
                
                <div 
                  className={`glass-card p-6 cursor-pointer transition-all relative ${plan === 'growth' ? 'border-primary bg-primary/10 glow-purple' : 'border-white/10'}`}
                  onClick={() => setPlan('growth')}
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#F59E0B] to-[#FCD34D] text-black text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                    الأكثر شعبية
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${plan === 'growth' ? 'text-primary' : 'text-white'}`}>النمو</h3>
                  <div className="text-2xl font-black mb-4">799 <span className="text-sm text-muted-foreground">ر.س/شهر</span></div>
                  <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                    <li>• حتى 200 موظف</li>
                    <li>• تحليلات متقدمة + AI</li>
                    <li>• دعم ذو أولوية</li>
                  </ul>
                </div>

                <div 
                  className={`glass-card p-6 cursor-pointer transition-all ${plan === 'enterprise' ? 'border-secondary bg-secondary/10 glow-green' : 'hover:border-white/30'}`}
                  onClick={() => setPlan('enterprise')}
                >
                  <h3 className="text-xl font-bold mb-2">الشركات الكبرى</h3>
                  <div className="text-2xl font-black mb-4">تواصل معنا</div>
                  <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                    <li>• موظفون غير محدودون</li>
                    <li>• لوحة مخصصة</li>
                    <li>• مدير حساب مخصص</li>
                  </ul>
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1 h-12 border-white/10 text-white">السابق</Button>
                <Button type="submit" disabled={!plan} className="flex-[2] bg-secondary hover:bg-secondary/90 text-white h-12 text-lg">التالي</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="glass-card p-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-bold mb-6">تأكيد البيانات</h2>
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-4 mb-8">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-muted-foreground">الخطة المختارة</span>
                  <span className="font-bold text-secondary">{plan === 'starter' ? 'الأساسية' : plan === 'growth' ? 'النمو' : 'الشركات الكبرى'}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-muted-foreground">اسم المؤسسة</span>
                  <span className="font-bold">شركة التقنية المتقدمة</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-muted-foreground">المسؤول</span>
                  <span className="font-bold">أحمد محمد</span>
                </div>
              </div>
              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setStep(3)} className="flex-1 h-12 border-white/10 text-white">السابق</Button>
                <Button type="submit" className="flex-[2] bg-primary hover:bg-primary/90 text-white h-12 text-lg glow-purple">إتمام الاشتراك</Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
