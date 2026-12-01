import { useForm } from "react-hook-form";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";
import Input from "../../components/ui/Inout";
import Button from "../../components/ui/Button";
import Logo from "../../assets/Logo.svg";
import { useLogin } from "../../hooks/auth/useLogin";

export default function LoginPage() {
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

  const { mutate: login, isPending, isError, error } = useLogin();

  const onSubmit = (formData) => {
    login(formData);
  };

  // استخراج رسالة الخطأ الدقيقة من السيرفر (مثل 401 أو 429)
  const serverErrorMessage =
    error?.response?.data?.message ||
    "تعذر تسجيل الدخول، تأكد من البريد الإلكتروني وكلمة المرور.";

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-bg-neutral flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md bg-surface-elevated border border-border-subtle rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
        {/* الشعار والعنوان */}
        <div className="flex flex-col items-center text-center gap-2">
          <img src={Logo} alt="SKILLINK" className="h-12 w-auto mb-1" />
          <h1 className="font-heading text-2xl font-bold text-text-primary m-0">
            تسجيل الدخول إلى لوحة التحكم
          </h1>
          <p className="font-sans text-xs sm:text-sm text-text-secondary m-0">
            أدخل بيانات حسابك للوصول إلى بنك الساعات ومهاراتك
          </p>
        </div>

        {/* تنبيه خطأ السيرفر إن وجد */}
        {isError && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-error/10 border border-error/30 text-error font-sans text-xs font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{serverErrorMessage}</span>
          </div>
        )}

        {/* نموذج تسجيل الدخول */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="البريد الإلكتروني"
            type="email"
            icon={Mail}
            placeholder="reem@demo.local"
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
            size="lg"
            disabled={isPending}
            className="w-full bg-[#3730AA] text-white hover:opacity-90 mt-2"
          >
            <LogIn className="w-4 h-4 shrink-0" />
            <span>{isPending ? "جاري التحقق..." : "دخول"}</span>
          </Button>
        </form>

        {/* بيانات تجريبية سريعة للمساعدة أثناء التطوير */}
        <div className="pt-3 border-t border-border-subtle text-center font-sans text-xs text-text-muted">
          حساب تجريبي: <span className="font-bold text-text-primary">reem@demo.local</span> /{" "}
          <span className="font-bold text-text-primary">Demo@12345</span>
        </div>
      </div>
    </div>
  );
}