import { useState, useEffect } from "react";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

async function fetchAuthStatus(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/me`, { credentials: "include" });
    if (!res.ok) return false;
    const data = await res.json();
    return data.authenticated === true;
  } catch {
    return false;
  }
}

async function doLogin(password: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ password }),
    });
    if (res.ok) return { ok: true };
    const data = await res.json().catch(() => ({}));
    return { ok: false, error: data.error ?? "كلمة المرور غير صحيحة" };
  } catch {
    return { ok: false, error: "تعذّر الاتصال بالخادم" };
  }
}

interface AuthGateProps {
  children: React.ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const [status, setStatus] = useState<"loading" | "authed" | "unauthed">("loading");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAuthStatus().then((authed) => {
      setStatus(authed ? "authed" : "unauthed");
    });
  }, []);

  if (status === "loading") {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        dir="rtl"
        style={{ background: "#05091F" }}
      >
        <div className="text-center animate-pulse">
          <div
            className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,#8B5CF6,#10B981)" }}
          >
            <span className="text-2xl font-black text-white">و</span>
          </div>
          <p style={{ color: "rgba(255,255,255,0.4)" }}>جارٍ التحقق...</p>
        </div>
      </div>
    );
  }

  if (status === "authed") return <>{children}</>;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password) return;
    setSubmitting(true);
    setError(null);
    const result = await doLogin(password);
    setSubmitting(false);
    if (result.ok) {
      setStatus("authed");
    } else {
      setError(result.error ?? "خطأ غير متوقع");
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      dir="rtl"
      style={{ background: "#05091F" }}
    >
      {/* Aurora orbs */}
      <div
        className="pointer-events-none absolute"
        style={{
          top: "-200px", right: "-130px", width: "520px", height: "520px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="pointer-events-none absolute"
        style={{
          bottom: "-160px", left: "-110px", width: "460px", height: "460px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div className="fixed inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-20 h-20 rounded-2xl mb-4 flex items-center justify-center shadow-2xl"
            style={{
              background: "linear-gradient(135deg,#8B5CF6,#10B981)",
              boxShadow: "0 0 48px rgba(139,92,246,0.4)",
            }}
          >
            <span className="text-3xl font-black text-white">و</span>
          </div>
          <h1 className="text-2xl font-black" style={{ color: "#fff" }}>
            وعي
          </h1>
          <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            منصة الذكاء المالي الشخصي
          </p>
        </div>

        {/* Login card */}
        <div
          className="rounded-2xl p-6"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Lock className="w-4 h-4" style={{ color: "#8B5CF6" }} />
            <span className="font-bold text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
              تسجيل الدخول
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                className="block text-xs mb-1.5 text-right"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                كلمة المرور
              </label>
              <Input
                type="password"
                autoFocus
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 text-right"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: error
                    ? "1px solid rgba(239,68,68,0.6)"
                    : "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                }}
                placeholder="••••••••"
                disabled={submitting}
              />
              {error && (
                <p className="text-xs mt-1.5 text-right" style={{ color: "#EF4444" }}>
                  {error}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={submitting || !password}
              className="h-11 font-bold border-none"
              style={{
                background: "linear-gradient(135deg,#8B5CF6,#6D28D9)",
                color: "#fff",
                opacity: submitting || !password ? 0.6 : 1,
              }}
            >
              {submitting ? "جارٍ التحقق..." : "دخول ←"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
