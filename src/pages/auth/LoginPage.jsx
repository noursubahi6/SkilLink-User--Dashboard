import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";
import Input from "../../components/ui/Inout";
import Button from "../../components/ui/Button";
import { loginUser } from "../../api/auth/authApi";
import { useAuthStore } from "../../store/useAuthStore";
import logoSvg from "../../assets/logo.svg";

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData) => {
    setServerError("");
    setIsSubmitting(true);
    try {
      const response = await loginUser(formData);
      login({
        token: response.token,
        user: response.user,
      });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(
        err?.response?.data?.message ||
          err.message ||
          "فشل تسجيل الدخول، تأكدي من البيانات المدخلة"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-bg-neutral flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-surface-elevated border border-border-subtle rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        {/* شعار الفريق والعنوان */}
        <div className="flex flex-col items-center text-center gap-2.5">
          <div className="w-16 h-16 rounded-2xl bg-bg-neutral/70 border border-border-subtle p-2.5 flex items-center justify-center shadow-2xs">
            <img
              src={logoSvg}
              alt="شعار SKILLINK"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-bold text-primary-navy m-0">
              SKILLINK | مهارة بمهارة
            </h1>
            <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1">
              سجّل دخولك للوصول إلى لوحة التحكم وبنك الساعات
            </p>
          </div>
        </div>

        {/* رسالة خطأ في حال فشل التحقق */}
        {serverError && (
          <div className="flex items-center gap-2 bg-error/10 border border-error/30 text-error px-4 py-3 rounded-xl font-sans text-xs font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {/* نموذج تسجيل الدخول */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="البريد الإلكتروني"
            type="email"
            icon={Mail}
            placeholder="name@example.com"
            error={errors.email?.message}
            {...register("email", {
              required: "البريد الإلكتروني مطلوب",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "صيغة البريد الإلكتروني غير صحيحة",
              },
            })}
          />

          <Input
            label="كلمة المرور"
            type="password"
            icon={Lock}
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password", {
              required: "كلمة المرور مطلوبة",
              minLength: {
                value: 6,
                message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
              },
            })}
          />

          <Button
            type="submit"
            size="md"
            disabled={isSubmitting}
            className="mt-2 w-full bg-primary-navy text-white hover:opacity-95"
          >
            <LogIn className="w-4 h-4 shrink-0" />
            <span>{isSubmitting ? "جاري التحقق..." : "تسجيل الدخول"}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}