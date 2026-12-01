import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Sparkles,
  ArrowLeftRight,
  Clock,
  UserCheck,
  LogOut,
  X,
  Repeat,
} from "lucide-react";
import { useAuthStore } from "../../../store/useAuthStore";
import Button from "../../ui/Button";

const navItems = [
  { to: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard, end: true },
  { to: "/dashboard/skills", label: "مهاراتي (أقدم / أطلب)", icon: Sparkles },
  { to: "/dashboard/swaps", label: "اتفاقيات التبادل", icon: ArrowLeftRight },
  { to: "/dashboard/wallet", label: "بنك الساعات", icon: Clock },
  { to: "/dashboard/profile", label: "الملف الشخصي والشارات", icon: UserCheck },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 right-0 z-40 w-64 h-screen shrink-0 bg-surface-elevated border-l border-border-subtle flex flex-col justify-between overflow-y-auto transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          <div className="h-20 px-5 flex items-center justify-between border-b border-border-subtle shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-navy text-golden-yellow flex items-center justify-center shrink-0">
                <Repeat className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-heading font-bold text-lg text-primary-navy leading-none">
                  SKILLINK
                </span>
                <span className="block font-sans text-xs text-text-muted mt-1">
                  مهارة بمهارة
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-text-secondary hover:bg-bg-neutral"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-primary-navy text-white shadow-sm"
                        : "text-text-secondary hover:bg-bg-neutral hover:text-primary-navy"
                    }`
                  }
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-border-subtle shrink-0">
          <Button
            onClick={handleLogout}
            size="md"
            className="w-full justify-start px-4 bg-transparent text-error hover:bg-error/10"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span>تسجيل الخروج</span>
          </Button>
        </div>
      </aside>
    </>
  );
}