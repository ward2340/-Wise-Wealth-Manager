import { useState, useMemo } from "react";
import {
  Scale, Coins, Home, TrendingUp, Landmark, Gem,
  ShoppingBag, Car, CheckCircle2, Info, Download, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

// 1 gram gold ≈ SAR 230 | Nisab = 85g gold
const GOLD_PRICE_PER_GRAM = 230;
const NISAB_GRAMS = 85;
const NISAB_SAR = GOLD_PRICE_PER_GRAM * NISAB_GRAMS; // ≈ 19,550 SAR
const ZAKAT_RATE = 0.025; // 2.5%
const HIJRI_MONTHS = 12;

type AssetCategory = {
  id: string;
  label: string;
  sublabel: string;
  icon: typeof Coins;
  iconColor: string;
  iconBg: string;
  zakatable: boolean;
  note?: string;
};

const ASSET_CATEGORIES: AssetCategory[] = [
  { id: "cash",       label: "النقد والأرصدة البنكية",   sublabel: "ما تملكه من كاش ورصيد في البنوك",      icon: Landmark,   iconColor: "text-purple-400", iconBg: "bg-purple-500/15", zakatable: true },
  { id: "gold",       label: "الذهب والمجوهرات",          sublabel: "ذهب الاستثمار (الحلي المستخدم معفى)",   icon: Gem,        iconColor: "text-yellow-400", iconBg: "bg-yellow-500/15", zakatable: true, note: "حلي المرأة المستخدمة للزينة معفاة من الزكاة" },
  { id: "stocks",     label: "الأسهم والمحافظ",           sublabel: "القيمة السوقية الحالية لاستثماراتك",    icon: TrendingUp, iconColor: "text-emerald-400", iconBg: "bg-emerald-500/15", zakatable: true },
  { id: "receivable", label: "الديون المتوقعة السداد",   sublabel: "ما يدين لك به الآخرون ومتوقع سداده",    icon: Coins,      iconColor: "text-blue-400", iconBg: "bg-blue-500/15", zakatable: true },
  { id: "business",  label: "البضاعة والمخزون التجاري",  sublabel: "قيمة البضاعة إن كنت تاجراً",            icon: ShoppingBag, iconColor: "text-pink-400", iconBg: "bg-pink-500/15", zakatable: true },
  { id: "property",  label: "العقار للتجارة",            sublabel: "العقار المعدّ للبيع (ليس للسكن)",         icon: Home,       iconColor: "text-orange-400", iconBg: "bg-orange-500/15", zakatable: true, note: "عقار السكن الشخصي غير خاضع للزكاة" },
  { id: "car",       label: "سيارة للاستخدام الشخصي",   sublabel: "السيارة الشخصية معفاة من الزكاة",        icon: Car,        iconColor: "text-gray-400", iconBg: "bg-gray-500/10", zakatable: false },
  { id: "home_use",  label: "عقار للسكن الشخصي",         sublabel: "منزل السكن غير خاضع للزكاة",             icon: Home,       iconColor: "text-gray-400", iconBg: "bg-gray-500/10", zakatable: false },
];

const DEDUCTIONS = [
  { id: "debts",     label: "الديون والقروض المستحقة",  sublabel: "ما عليك من ديون واجبة الأداء الآن"  },
  { id: "expenses",  label: "نفقات الشهر القادم",       sublabel: "المصاريف الأساسية المتوقعة"          },
  { id: "zakat_due", label: "زكاة مستحقة سابقاً",      sublabel: "زكاة لم تُدفع من سنوات سابقة"      },
];

export default function Zakat() {
  const { toast } = useToast();
  const [assets, setAssets]      = useState<Record<string, string>>({});
  const [deductions, setDeds]    = useState<Record<string, string>>({});
  const [goldUsed, setGoldUsed]  = useState(false);
  const [calculated, setCalculated] = useState(false);

  const totalZakatable = useMemo(() => {
    return ASSET_CATEGORIES
      .filter(c => c.zakatable)
      .reduce((sum, c) => sum + (parseFloat(assets[c.id] || "0") || 0), 0);
  }, [assets]);

  const totalDeductions = useMemo(() => {
    return DEDUCTIONS.reduce((sum, d) => sum + (parseFloat(deductions[d.id] || "0") || 0), 0);
  }, [deductions]);

  const netZakatable = Math.max(0, totalZakatable - totalDeductions);
  const aboveNisab   = netZakatable >= NISAB_SAR;
  const zakatAmount  = aboveNisab ? netZakatable * ZAKAT_RATE : 0;
  const nisabPercent = Math.min(100, (netZakatable / NISAB_SAR) * 100);

  const fmt = (n: number) =>
    n.toLocaleString("ar-SA", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      {/* ── Header ── */}
      <div className="animate-fade-up">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/15 flex items-center justify-center">
            <Scale className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white/92">حاسبة الزكاة</h1>
            <p className="text-sm text-white/45">بناءً على الفقه الإسلامي وفتاوى هيئة كبار العلماء</p>
          </div>
        </div>
      </div>

      {/* ── Nisab Info Banner ── */}
      <div className="glass rounded-2xl p-5 border border-yellow-500/20 animate-fade-up" style={{ animationDelay: "0.05s" }}>
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-semibold text-yellow-300">حد النصاب الحالي</span>
            </div>
            <p className="text-white/60 text-sm">النصاب = ٨٥ جرام ذهب × سعر الجرام ({fmt(GOLD_PRICE_PER_GRAM)} ر.س) = <strong className="text-yellow-300">{fmt(NISAB_SAR)} ر.س</strong></p>
            <p className="text-white/40 text-xs mt-1">إذا بلغت أموالك النصاب وحال عليها الحول (سنة هجرية) وجبت الزكاة بنسبة 2.5%</p>
          </div>
          <div className="md:text-right">
            <p className="text-xs text-white/40 mb-1">سعر الذهب المرجعي</p>
            <p className="text-2xl font-data font-bold text-yellow-400">{fmt(GOLD_PRICE_PER_GRAM)} ر.س/جرام</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Assets Input ── */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-base font-bold text-white/90 mb-1">الأصول الخاضعة للزكاة</h2>
            <p className="text-xs text-white/40 mb-5">أدخل قيمة كل أصل تملكه الآن (ر.س)</p>
            <div className="space-y-3">
              {ASSET_CATEGORIES.map((cat) => (
                <div key={cat.id} className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${cat.zakatable ? "border-white/6 hover:border-purple-500/20 bg-white/2" : "border-white/3 bg-white/1 opacity-60"}`}>
                  <div className={`w-9 h-9 rounded-lg ${cat.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <cat.icon className={`w-4 h-4 ${cat.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-white/85 truncate">{cat.label}</p>
                      {!cat.zakatable && <span className="text-[10px] bg-gray-500/20 text-gray-400 rounded px-1.5 py-0.5">معفى</span>}
                    </div>
                    <p className="text-[11px] text-white/35 truncate">{cat.sublabel}</p>
                    {cat.note && <p className="text-[10px] text-yellow-400/70 mt-0.5">{cat.note}</p>}
                  </div>
                  {cat.zakatable ? (
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <Input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={assets[cat.id] || ""}
                        onChange={e => setAssets(prev => ({ ...prev, [cat.id]: e.target.value }))}
                        className="w-32 h-8 text-sm text-left font-data bg-white/5 border-white/10 text-white focus:border-purple-500/40"
                      />
                      <span className="text-xs text-white/30 flex-shrink-0">ر.س</span>
                    </div>
                  ) : (
                    <span className="text-xs text-white/25 flex-shrink-0">—</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Deductions */}
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <h2 className="text-base font-bold text-white/90 mb-1">الخصومات</h2>
            <p className="text-xs text-white/40 mb-5">تُطرح من وعاء الزكاة الالتزامات المستحقة الأداء</p>
            <div className="space-y-3">
              {DEDUCTIONS.map(d => (
                <div key={d.id} className="flex items-center gap-3 p-3.5 rounded-xl border border-red-500/10 bg-red-500/3 hover:border-red-500/20 transition-all">
                  <div className="w-9 h-9 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0">
                    <Scale className="w-4 h-4 text-red-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/85">{d.label}</p>
                    <p className="text-[11px] text-white/35">{d.sublabel}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <Input
                      type="number"
                      min="0"
                      placeholder="0"
                      value={deductions[d.id] || ""}
                      onChange={e => setDeds(prev => ({ ...prev, [d.id]: e.target.value }))}
                      className="w-32 h-8 text-sm text-left font-data bg-white/5 border-white/10 text-white focus:border-red-500/40"
                    />
                    <span className="text-xs text-white/30">ر.س</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Results Panel ── */}
        <div className="space-y-4">
          {/* Live Summary */}
          <div className="glass-card p-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-base font-bold text-white/90 mb-4">ملخص الزكاة</h2>
            
            {/* Nisab meter */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-white/45">وعاء الزكاة</span>
                <span className={`text-xs font-semibold ${aboveNisab ? "text-emerald-400" : "text-yellow-400"}`}>
                  {aboveNisab ? "بلغ النصاب ✓" : "لم يبلغ النصاب"}
                </span>
              </div>
              <div className="h-2.5 bg-white/8 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${nisabPercent}%`,
                    background: aboveNisab
                      ? "linear-gradient(90deg, #10B981, #34D399)"
                      : "linear-gradient(90deg, #F59E0B, #FCD34D)"
                  }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-white/30 mt-1">
                <span>0</span>
                <span className="text-yellow-400/70">النصاب {fmt(NISAB_SAR)}</span>
              </div>
            </div>

            <div className="separator-gradient mb-4" />
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-white/55">إجمالي الأصول الخاضعة</span>
                <span className="text-sm font-data font-semibold text-white/90">{fmt(totalZakatable)} ر.س</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-white/55">إجمالي الخصومات</span>
                <span className="text-sm font-data font-semibold text-red-400">- {fmt(totalDeductions)} ر.س</span>
              </div>
              <div className="separator-gradient" />
              <div className="flex justify-between">
                <span className="text-sm font-semibold text-white/75">صافي وعاء الزكاة</span>
                <span className="text-sm font-data font-bold text-white">{fmt(netZakatable)} ر.س</span>
              </div>
            </div>

            {/* Zakat Amount */}
            <div className="mt-5 rounded-xl p-4 text-center" style={{ background: aboveNisab ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.04)", border: `1px solid ${aboveNisab ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.07)"}` }}>
              <p className="text-xs text-white/45 mb-1">مقدار الزكاة المستحقة (2.5%)</p>
              <p className={`text-4xl font-data font-black mb-1 ${aboveNisab ? "gradient-text-emerald" : "text-white/25"}`}>
                {fmt(zakatAmount)}
              </p>
              <p className="text-sm text-white/50">ريال سعودي</p>
            </div>

            <div className="mt-4 space-y-2">
              <Button
                className="w-full gradient-btn text-white font-bold rounded-xl h-11"
                onClick={() => {
                  setCalculated(true);
                  toast({ title: "تم الحساب بنجاح", description: `زكاتك المستحقة: ${fmt(zakatAmount)} ر.س` });
                }}
              >
                <Scale className="w-4 h-4 ml-2" />
                احسب الزكاة
              </Button>
              <Button
                variant="outline"
                className="w-full border-white/10 text-white/60 hover:text-white hover:bg-white/5 rounded-xl h-10 text-sm"
                onClick={() => {
                  setAssets({});
                  setDeds({});
                  setCalculated(false);
                }}
              >
                <RefreshCw className="w-3.5 h-3.5 ml-1.5" />
                إعادة الحساب
              </Button>
            </div>
          </div>

          {/* Zakat Info Card */}
          <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: "0.25s" }}>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white/85">مسارع إخراج الزكاة</h3>
            </div>
            <div className="space-y-2 text-xs text-white/50">
              <div className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                <span>تأكد من حول الحول الهجري على أموالك قبل إخراج الزكاة</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                <span>يمكن إخراج الزكاة نقداً أو عيناً ما يعادلها للمستحقين</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                <span>استشر أهل العلم في الحالات الخاصة كزكاة الشركات والمستثمرين</span>
              </div>
            </div>
            <div className="separator-gradient my-3" />
            <p className="text-[10px] text-white/25 text-center">
              الحسابات للاسترشاد فقط. استشر عالماً شرعياً للتحقق من الزكاة الواجبة.
            </p>
          </div>

          {/* Quick Links */}
          <div className="glass-card p-5 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-sm font-semibold text-white/85 mb-3">قنوات موثوقة لإخراج الزكاة</h3>
            <div className="space-y-2">
              {["هيئة الهلال الأحمر السعودي", "بنك الطعام السعودي", "صندوق تنمية الموارد البشرية", "جمعية البر المحلية"].map(org => (
                <div key={org} className="flex items-center justify-between py-1.5 border-b border-white/4 last:border-0">
                  <span className="text-xs text-white/60">{org}</span>
                  <span className="text-[10px] text-purple-400 cursor-pointer hover:underline">زيارة ←</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Educational Section ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-up" style={{ animationDelay: "0.35s" }}>
        {[
          { title: "ما هي الزكاة؟", body: "الزكاة ركن من أركان الإسلام الخمسة. وهي حق معلوم في المال يجب أداؤه لمستحقيه من الفقراء والمساكين وغيرهم ممن ذكرهم الله في القرآن الكريم.", color: "border-purple-500/20" },
          { title: "شروط وجوب الزكاة", body: "يشترط لوجوب الزكاة: الإسلام، والحرية، وملك النصاب كاملاً، وحولان الحول الهجري على المال، وأن يكون المال نامياً أو في حكم النامي.", color: "border-yellow-500/20" },
          { title: "مصارف الزكاة الثمانية", body: "الفقراء، المساكين، العاملون عليها، المؤلفة قلوبهم، في الرقاب، الغارمون، في سبيل الله، ابن السبيل. (سورة التوبة: ٦٠)", color: "border-emerald-500/20" },
        ].map(card => (
          <div key={card.title} className={`glass-card p-5 border ${card.color}`}>
            <h3 className="text-sm font-bold text-white/90 mb-2">{card.title}</h3>
            <p className="text-xs text-white/50 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
