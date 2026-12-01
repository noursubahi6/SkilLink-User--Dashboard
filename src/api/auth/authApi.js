import api from "../axios";

export const loginUser = async (credentials) => {
  // 📌 استبدلي الرابط الحقيقي من الباك إند هنا (أزيلي التعليق واحذفي الـ return التجريبي بالأسفل):
  // const { data } = await api.post("/auth/login", credentials);
  // return data; // يجب أن يعيد { token, user: { id, full_name, email, role } }

  // محاكاة تسجيل الدخول مؤقتاً حتى يصلك الباك إند:
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (!credentials.email || !credentials.password) {
    throw new Error("يرجى إدخال البريد الإلكتروني وكلمة المرور");
  }

  return {
    token: "mock-jwt-token-skillink-2026",
    user: {
      id: 1,
      full_name: "ريم القحطاني",
      email: credentials.email,
      role: "member", // أو "admin" في داشبورد الأدمن
      badge: "عضو موثوق",
    },
  };
};

export const verifyAuthToken = async () => {
  // 📌 استبدلي الرابط الحقيقي لفحص التوكن وصلاحية الحساب من الباك إند هنا:
  // const { data } = await api.get("/auth/me");
  // return data;

  const token = localStorage.getItem("skillink_token");
  if (!token) throw new Error("غير مصرح بالدخول");
  return { valid: true };
};