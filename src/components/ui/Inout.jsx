import { forwardRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Input = forwardRef(function Input(
  {
    label,
    type = "text",
    icon: Icon,
    error,
    className = "",
    containerClassName = "",
    ...props
  },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`.trim()}>
      {label && (
        <label className="font-sans text-xs font-bold text-text-primary">
          {label}
        </label>
      )}

      <div className="relative">
        {Icon && (
          <Icon className="w-4 h-4 text-text-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        )}

        <input
          ref={ref}
          type={inputType}
          className={`w-full h-11 ${Icon ? "pr-10" : "pr-4"} ${
            isPassword ? "pl-10" : "pl-4"
          } rounded-xl bg-surface border ${
            error
              ? "border-error focus:border-error"
              : "border-border-subtle focus:border-primary-navy"
          } font-sans text-sm text-text-primary placeholder:text-text-muted/70 focus:outline-none transition-colors ${className}`.trim()}
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary-navy cursor-pointer p-1"
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        )}
      </div>

      {error && (
        <span className="font-sans text-xs font-medium text-error">
          {error}
        </span>
      )}
    </div>
  );
});

export default Input;