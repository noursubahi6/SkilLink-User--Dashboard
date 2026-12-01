export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accentClass = "bg-primary-navy/10 text-primary-navy",
}) {
  return (
    <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-5 flex items-start justify-between gap-4 shadow-xs">
      <div className="flex flex-col gap-1">
        <span className="font-sans text-xs sm:text-sm font-medium text-text-secondary">
          {title}
        </span>
        <span className="font-sans text-2xl sm:text-3xl font-extrabold text-text-primary">
          {value}
        </span>
        {subtitle && (
          <span className="font-sans text-xs text-text-muted mt-0.5">
            {subtitle}
          </span>
        )}
      </div>

      {Icon && (
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${accentClass}`}
        >
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}