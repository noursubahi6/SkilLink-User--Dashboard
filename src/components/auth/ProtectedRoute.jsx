import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export default function ProtectedRoute({ allowedRoles = [] }) {
  const { isAuthenticated, token, user } = useAuthStore();
  const location = useLocation();

  // 1. إذا لم يكن هناك توكن أو غير مسجل دخول -> توجيه لصفحة تسجيل الدخول
  if (!isAuthenticated || !token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. إذا تم تحديد صلاحيات معينة (مثل member أو admin) وتم فحص دور الحساب
  if (allowedRoles.length > 0 && user?.role && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}