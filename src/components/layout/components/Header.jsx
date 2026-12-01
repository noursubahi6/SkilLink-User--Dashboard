import { Menu, Clock, Lock, Sun, Moon, BadgeCheck } from "lucide-react";
import { useThemeStore } from "../../../store/useThemeStore";

export default function Header({ onOpenSidebar, user }) {
const { theme, toggleTheme } = useThemeStore  ();

  return (
    <header className="h-20 shrink-0 bg-surface-elevated border-b border-border-subtle px-4 sm:px-8 flex items-center justify-between gap-4 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-xl border border-border-subtle text-text-primary hover:bg-bg-neutral"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-heading text-base sm:text-lg font-bold text-text-primary m-0">
            لوحة تحكم العضو
          </h2>
          <p className="hidden sm:block font-sans text-xs text-text-muted m-0">
            أهلاً بك، {user?.full_name || "عضو SKILLINK"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-4">
        <div className="inline-flex items-center gap-1.5 bg-golden-yellow/20 border border-golden-yellow px-3 py-1.5 rounded-full">
          <Clock className="w-4 h-4 text-primary-navy shrink-0" />
          <span className="font-sans text-xs sm:text-sm font-bold text-primary-navy">
            {user?.available_hours ?? 3} ساعات متاحة
          </span>
        </div>

        <div className="hidden md:inline-flex items-center gap-1.5 bg-sky-blue/20 border border-sky-blue px-3 py-1.5 rounded-full">
          <Lock className="w-3.5 h-3.5 text-primary-navy shrink-0" />
          <span className="font-sans text-xs font-semibold text-primary-navy">
            {user?.reserved_hours ?? 0} محجوزة
          </span>
        </div>

        <button
          onClick={toggleTheme}
          aria-label="تبديل المظهر"
          className="p-2.5 rounded-xl bg-bg-neutral text-text-primary hover:opacity-80 transition-opacity cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-golden-yellow" />
          ) : (
            <Moon className="w-4 h-4 text-primary-navy" />
          )}
        </button>

        <div className="flex items-center gap-2 pr-2 border-r border-border-subtle">
          <div className="w-10 h-10 rounded-full bg-primary-navy text-white font-sans font-bold text-sm flex items-center justify-center shrink-0">
            {user?.initials || "ر ق"}
          </div>
          <div className="hidden sm:block text-right">
            <div className="flex items-center gap-1">
              <span className="font-sans text-xs font-bold text-text-primary">
                {user?.full_name || "ريم القحطاني"}
              </span>
              <BadgeCheck className="w-4 h-4 fill-primary-navy text-white shrink-0" />
            </div>
            <span className="block font-sans text-[11px] text-text-muted">
              {user?.badge || "عضو موثوق"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}