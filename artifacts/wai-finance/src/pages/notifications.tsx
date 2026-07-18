import { useState } from "react";
import { 
  Bell, 
  AlertTriangle, 
  Lightbulb, 
  Trophy, 
  FileText, 
  Settings,
  X,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type NotificationType = "alert" | "insight" | "achievement" | "report" | "system";

interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  read: boolean;
  action?: { label: string; onClick: () => void };
  hasAi?: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "alert",
    title: "تجاوزت ميزانية الطعام 85%",
    description: "لقد أنفقت 1,700 من أصل 2,000 ر.س المخصصة للمطاعم هذا الشهر.",
    time: "منذ 2 ساعة",
    read: false,
    action: { label: "عرض الميزانية", onClick: () => {} }
  },
  {
    id: "2",
    type: "insight",
    title: "يمكنك توفير 1,200 ر.س إضافية هذا الشهر",
    description: "بناءً على نمط إنفاقك الحالي، يمكنك زيادة معدل ادخارك بسهولة عن طريق تقليل مصاريف الترفيه.",
    time: "منذ 5 ساعات",
    read: false,
    hasAi: true
  },
  {
    id: "3",
    type: "achievement",
    title: "حصلت على إنجاز: أسبوع بدون مطاعم",
    description: "رائع! لقد أكملت 7 أيام متتالية دون الإنفاق على المطاعم.",
    time: "منذ يوم",
    read: false
  },
  {
    id: "4",
    type: "report",
    title: "تقرير يوليو 2026 جاهز للتحميل",
    description: "تم إصدار التقرير الشهري لميزانيتك واستثماراتك.",
    time: "منذ 3 أيام",
    read: false,
    action: { label: "تحميل", onClick: () => {} }
  },
  {
    id: "5",
    type: "alert",
    title: "موعد تجديد الاشتراك خلال 7 أيام",
    description: "سيتم خصم 150 ر.س لاشتراك النادي الرياضي.",
    time: "منذ 3 أيام",
    read: false
  },
  {
    id: "6",
    type: "insight",
    title: "التوأم المالي: مسار الحياة الذكية يناسبك",
    description: "حدثنا التوقعات المستقبلية لثروتك بناءً على معدل ادخارك الأخير.",
    time: "منذ 4 أيام",
    read: true,
    hasAi: true
  },
  {
    id: "7",
    type: "achievement",
    title: "أكملت دورة أساسيات إدارة المال",
    description: "حصلت على 150 XP وشهادة معتمدة لإكمالك الدورة بنجاح.",
    time: "منذ أسبوع",
    read: true
  },
  {
    id: "8",
    type: "system",
    title: "تحديث المنصة: ميزات جديدة متاحة",
    description: "اكتشف الواجهة الجديدة لآلة الزمن في التوأم المالي.",
    time: "منذ أسبوع",
    read: true
  },
  {
    id: "9",
    type: "alert",
    title: "نصيحة: الادخار هذا الشهر أقل من المعتاد",
    description: "ادخارك لهذا الشهر أقل بـ 15% من متوسط الأشهر الثلاثة الماضية.",
    time: "منذ أسبوعين",
    read: true
  },
  {
    id: "10",
    type: "report",
    title: "التقرير الربعي Q1 2026 جاهز",
    description: "الملخص التنفيذي وأداء المحفظة الاستثمارية للربع الأول.",
    time: "منذ شهر",
    read: true
  }
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<"all" | NotificationType>("all");

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const dismiss = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => filter === "all" || n.type === filter);

  return (
    <div className="space-y-8 animate-fade-up pb-10 max-w-4xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-black tracking-tight text-white">الإشعارات</h1>
          {unreadCount > 0 && (
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold border border-primary/30 font-data">
              {unreadCount} غير مقروءة
            </span>
          )}
        </div>
        <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white/70 gap-2" onClick={handleMarkAllRead}>
          <Bell className="w-4 h-4" />
          تحديد الكل كمقروء
        </Button>
      </div>

      {/* FILTER TABS */}
      <div className="flex overflow-x-auto pb-2 scrollbar-hide">
        <div className="glass-card p-1 rounded-full inline-flex border border-white/10">
          <FilterTab active={filter === "all"} onClick={() => setFilter("all")} label="الكل" />
          <FilterTab active={filter === "alert"} onClick={() => setFilter("alert")} label="تنبيهات" />
          <FilterTab active={filter === "insight"} onClick={() => setFilter("insight")} label="توصيات" />
          <FilterTab active={filter === "achievement"} onClick={() => setFilter("achievement")} label="إنجازات" />
          <FilterTab active={filter === "report"} onClick={() => setFilter("report")} label="تقارير" />
          <FilterTab active={filter === "system"} onClick={() => setFilter("system")} label="نظام" />
        </div>
      </div>

      {/* NOTIFICATION FEED */}
      <div className="glass-card overflow-hidden">
        {filteredNotifications.length > 0 ? (
          <div className="divide-y divide-white/5">
            {filteredNotifications.map((notif) => (
              <NotificationRow 
                key={notif.id} 
                notif={notif} 
                onToggle={() => toggleRead(notif.id)}
                onDismiss={(e) => dismiss(notif.id, e)}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-white/40 flex flex-col items-center justify-center">
            <Bell className="w-12 h-12 mb-4 opacity-20" />
            <p>لا توجد إشعارات في هذا القسم.</p>
          </div>
        )}
      </div>

      {/* SETTINGS MINI-CARD */}
      <div className="glass-card p-6 border-t-2 border-t-white/10">
        <div className="flex items-center gap-2 mb-6">
          <Settings className="w-5 h-5 text-white/50" />
          <h3 className="text-lg font-bold text-white">إعدادات الإشعارات</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <SettingToggle label="تنبيهات الميزانية" defaultChecked />
          <SettingToggle label="توصيات الذكاء الاصطناعي (AI)" defaultChecked />
          <SettingToggle label="الإنجازات والمكافآت" defaultChecked />
          <SettingToggle label="التقارير الشهرية والربعية" defaultChecked />
        </div>
      </div>
    </div>
  );
}

function FilterTab({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
        ${active 
          ? 'bg-white/10 text-white' 
          : 'text-white/50 hover:text-white hover:bg-white/5'
        }
      `}
    >
      {label}
    </button>
  );
}

function NotificationRow({ notif, onToggle, onDismiss }: { notif: Notification, onToggle: () => void, onDismiss: (e: React.MouseEvent) => void }) {
  const typeConfig = {
    alert: { icon: AlertTriangle, color: "red", bg: "bg-red-500/10", text: "text-red-400", dot: "bg-red-400" },
    insight: { icon: Lightbulb, color: "primary", bg: "bg-primary/10", text: "text-primary", dot: "bg-primary" },
    achievement: { icon: Trophy, color: "amber", bg: "bg-amber-500/10", text: "text-amber-400", dot: "bg-amber-400" },
    report: { icon: FileText, color: "blue", bg: "bg-blue-500/10", text: "text-blue-400", dot: "bg-blue-400" },
    system: { icon: Bell, color: "gray", bg: "bg-white/10", text: "text-white/60", dot: "bg-white/40" },
  };

  const config = typeConfig[notif.type];
  const Icon = config.icon;

  return (
    <div 
      className={`
        p-4 sm:p-5 flex gap-4 cursor-pointer transition-colors relative group
        ${notif.read ? 'hover:bg-white/[0.02]' : 'bg-primary/5 hover:bg-primary/10'}
      `}
      onClick={onToggle}
    >
      {/* Read Status Dot */}
      <div className="absolute top-1/2 -translate-y-1/2 right-2 flex items-center justify-center w-2 h-2">
        {!notif.read && <div className={`w-2 h-2 rounded-full ${config.dot} shadow-[0_0_8px_currentColor]`}></div>}
      </div>

      {/* Icon */}
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${config.bg} ${notif.read ? 'opacity-70' : ''}`}>
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${config.text}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pr-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
          <div className="flex items-center gap-2">
            <h4 className={`text-sm sm:text-base font-bold truncate ${notif.read ? 'text-white/70' : 'text-white'}`}>
              {notif.title}
            </h4>
            {notif.hasAi && (
              <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded border border-primary/30 flex items-center gap-0.5 font-bold">
                <Sparkles className="w-3 h-3" />
                AI
              </span>
            )}
          </div>
          <span className="text-xs text-white/40 font-data whitespace-nowrap">{notif.time}</span>
        </div>
        <p className={`text-sm mb-3 ${notif.read ? 'text-white/40' : 'text-white/60'}`}>{notif.description}</p>
        
        {/* Action Button */}
        {notif.action && (
          <Button 
            size="sm" 
            variant="outline" 
            className="h-8 text-xs border-white/10 bg-white/5 hover:bg-white/10"
            onClick={(e) => {
              e.stopPropagation();
              notif.action?.onClick();
            }}
          >
            {notif.action.label}
          </Button>
        )}
      </div>

      {/* Dismiss */}
      <button 
        className="w-8 h-8 flex items-center justify-center rounded-lg text-white/20 hover:text-white/60 hover:bg-white/5 opacity-0 group-hover:opacity-100 transition-all absolute top-4 left-4"
        onClick={onDismiss}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function SettingToggle({ label, defaultChecked = false }: { label: string, defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02]">
      <span className="text-sm font-medium text-white/80">{label}</span>
      <Switch checked={checked} onCheckedChange={setChecked} />
    </div>
  );
}
