import { useState } from "react";
import { 
  FileText, 
  FileSpreadsheet, 
  Download, 
  Eye, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Wallet,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function ReportsPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("month");

  const handleDownload = (format: string, title: string) => {
    toast({
      title: "جارٍ تحميل التقرير...",
      description: `يتم تجهيز ${title} بصيغة ${format}`,
    });
  };

  return (
    <div className="space-y-8 animate-fade-up pb-10">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">مركز التقارير</h1>
          <p className="text-white/60">تقارير مالية شاملة لدعم قراراتك الاستثمارية</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none border-white/10 hover:bg-white/5 gap-2" onClick={() => handleDownload('PDF', 'كل التقارير')}>
            <FileText className="w-4 h-4 text-red-400" />
            تصدير PDF
          </Button>
          <Button variant="outline" className="flex-1 md:flex-none border-white/10 hover:bg-white/5 gap-2" onClick={() => handleDownload('Excel', 'كل التقارير')}>
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            تصدير Excel
          </Button>
        </div>
      </div>

      {/* PERIOD SELECTOR */}
      <div className="flex overflow-x-auto pb-2 scrollbar-hide">
        <div className="glass-card p-1 rounded-full inline-flex border border-white/10">
          {["هذا الشهر", "الربع الأول", "النصف الأول", "هذا العام"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                ${activeTab === tab 
                  ? 'bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* EXECUTIVE SUMMARY */}
      <div className="glass-strong p-6 md:p-8 relative overflow-hidden border border-primary/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="flex items-center gap-2 mb-8 relative z-10">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold text-white">ملخص تنفيذي — يوليو 2026</h2>
          <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full border border-primary/30 font-bold tracking-wider uppercase ml-2">AI</span>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative z-10">
          <div className="space-y-2 border-r border-white/10 pr-6 mr-6 first:border-0 first:pr-0 first:mr-0">
            <div className="flex items-center gap-2 text-white/50 mb-4">
              <Wallet className="w-4 h-4" />
              <h3 className="text-sm uppercase tracking-widest font-semibold">الأداء المالي</h3>
            </div>
            <div>
              <p className="text-xs text-white/40 mb-1">صافي الادخار</p>
              <p className="text-2xl font-data font-bold text-emerald-400">+5,961 ر.س</p>
            </div>
            <div>
              <p className="text-xs text-white/40 mb-1 mt-3">معدل الادخار</p>
              <p className="text-lg font-data font-bold text-white">61.5%</p>
            </div>
          </div>

          <div className="space-y-2 border-r border-white/10 pr-6 mr-6">
            <div className="flex items-center gap-2 text-white/50 mb-4">
              <ShieldCheck className="w-4 h-4" />
              <h3 className="text-sm uppercase tracking-widest font-semibold">المخاطر</h3>
            </div>
            <div>
              <p className="text-xs text-white/40 mb-1">درجة الصحة</p>
              <p className="text-2xl font-data font-bold text-white">72 <span className="text-sm text-white/30">/100</span></p>
            </div>
            <div className="mt-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                مخاطر منخفضة
              </span>
            </div>
          </div>

          <div className="space-y-2 border-r border-white/10 pr-6 mr-6">
            <div className="flex items-center gap-2 text-white/50 mb-4">
              <TrendingUp className="w-4 h-4" />
              <h3 className="text-sm uppercase tracking-widest font-semibold">التوقعات</h3>
            </div>
            <div>
              <p className="text-xs text-white/40 mb-1">الثروة المتوقعة 2030</p>
              <p className="text-2xl font-data font-bold text-primary">285,000 ر.س</p>
            </div>
            <div>
              <p className="text-xs text-white/40 mb-1 mt-3">معدل النمو السنوي</p>
              <p className="text-lg font-data font-bold text-white">8.3%</p>
            </div>
          </div>
        </div>
      </div>

      {/* REPORT CARDS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ReportCard 
          title="تقرير الميزانية الشهري"
          desc="مقارنة الميزانية بالمصاريف الفعلية"
          period="يوليو 2026"
          format="PDF"
          onDownload={() => handleDownload('PDF', 'تقرير الميزانية الشهري')}
        />
        <ReportCard 
          title="تقرير الثروة والنمو"
          desc="منحنى الثروة والتوقعات المستقبلية"
          period="يوليو 2026"
          format="Excel"
          onDownload={() => handleDownload('Excel', 'تقرير الثروة والنمو')}
        />
        <ReportCard 
          title="تحليل سلوك الإنفاق"
          desc="تصنيف المصاريف والأنماط الشهرية"
          period="يوليو 2026"
          format="PDF"
          onDownload={() => handleDownload('PDF', 'تحليل سلوك الإنفاق')}
        />
        <ReportCard 
          title="تقرير الاستثمارات"
          desc="أداء المحفظة والعوائد"
          period="Q2 2026"
          format="Excel"
          onDownload={() => handleDownload('Excel', 'تقرير الاستثمارات')}
        />
        <ReportCard 
          title="تقرير الأهداف المالية"
          desc="مستوى تحقق الأهداف والتوقعات"
          period="يوليو 2026"
          format="PDF"
          onDownload={() => handleDownload('PDF', 'تقرير الأهداف المالية')}
        />
        <ReportCard 
          title="الملخص التنفيذي الربعي"
          desc="تقرير شامل للربع الثاني"
          period="Q2 2026"
          format="PDF"
          onDownload={() => handleDownload('PDF', 'الملخص التنفيذي الربعي')}
        />
      </div>

      {/* RECENT REPORTS TABLE */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-6 text-white">آخر التقارير المُصدَرة</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-right">
            <thead>
              <tr className="text-white/40 uppercase tracking-wider font-semibold border-b border-white/10">
                <th className="pb-3 font-medium">التقرير</th>
                <th className="pb-3 font-medium">التاريخ</th>
                <th className="pb-3 font-medium">الصيغة</th>
                <th className="pb-3 font-medium">الحجم</th>
                <th className="pb-3 font-medium">الحالة</th>
                <th className="pb-3 font-medium">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <TableRow title="تقرير الأداء المالي — يونيو" date="01 يوليو 2026" format="PDF" size="2.4 MB" />
              <TableRow title="كشف حساب تفصيلي" date="28 يونيو 2026" format="Excel" size="1.1 MB" />
              <TableRow title="تحليل المصاريف للربع الأول" date="05 أبريل 2026" format="PDF" size="4.2 MB" />
              <TableRow title="تقرير أهداف الادخار" date="01 أبريل 2026" format="Excel" size="0.8 MB" />
              <TableRow title="الملخص التنفيذي الربعي Q1" date="01 أبريل 2026" format="PDF" size="3.5 MB" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ReportCard({ title, desc, period, format, onDownload }: any) {
  const isPDF = format === 'PDF';
  
  return (
    <div className="glass-card p-5 flex flex-col group hover:border-primary/30 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isPDF ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
          {isPDF ? <FileText className="w-6 h-6" /> : <FileSpreadsheet className="w-6 h-6" />}
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold font-data ${isPDF ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
          {format}
        </div>
      </div>
      
      <h3 className="font-bold text-white mb-1">{title}</h3>
      <p className="text-sm text-white/50 mb-4 flex-1">{desc}</p>
      
      <div className="flex items-center justify-between text-xs text-white/40 mb-5 font-data">
        <span>{period}</span>
      </div>
      
      <div className="flex gap-2 mt-auto">
        <Button onClick={onDownload} className="flex-1 bg-white/5 hover:bg-white/10 text-white border-white/10 gap-2">
          <Download className="w-4 h-4" />
          تحميل
        </Button>
        <Button variant="outline" className="px-3 border-white/10 hover:bg-white/5 text-white/70">
          <Eye className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function TableRow({ title, date, format, size }: any) {
  const isPDF = format === 'PDF';

  return (
    <tr className="hover:bg-white/5 transition-colors group">
      <td className="py-4 font-medium text-white">{title}</td>
      <td className="py-4 text-white/60 font-data">{date}</td>
      <td className="py-4">
        <span className={`inline-flex px-2 py-0.5 rounded text-xs font-bold font-data ${isPDF ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
          {format}
        </span>
      </td>
      <td className="py-4 text-white/50 font-data">{size}</td>
      <td className="py-4">
        <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
          <CheckCircle2 className="w-4 h-4" />
          مكتمل
        </div>
      </td>
      <td className="py-4">
        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1.5 rounded-md hover:bg-white/10 text-white/60 hover:text-white transition-colors">
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-1.5 rounded-md hover:bg-white/10 text-white/60 hover:text-white transition-colors">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}
