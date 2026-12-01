import { Link } from "react-router-dom";

function Button({
  children,
  type = "button",
  to,
  size = "md",
  className = "",
  ...props
}) {
  const sizes = {
    sm: "h-[36px] px-4 py-1.5 text-xs gap-1.5",
    md: "h-[44px] px-[24px] py-[10px] text-sm gap-[10px]",
    lg: "h-[52px] px-8 py-3 text-base gap-3",
  };

  const baseClasses =
    "inline-flex items-center justify-center rounded-xl font-sans font-bold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

  const combinedClasses = `${baseClasses} ${sizes[size] || sizes.md} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={combinedClasses} {...props}>
      {children}
    </button>
  );
}

export default Button;