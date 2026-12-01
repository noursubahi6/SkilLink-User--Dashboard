import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import OverviewPage from "../pages/OverviewPage";
import DashboardLayout from "../components/layout/DashboardLayout";


export default function AppRoute() {
  return (
    <Routes>
      {/* صفحة تسجيل الدخول متاحة للزوار */}
      <Route path="/login" element={<LoginPage />} />

      {/* مسارات الداشبورد محمية بالتوكن والصلاحية */}
      <Route element={<ProtectedRoute allowedRoles={["member", "admin"]} />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="*" element={<OverviewPage />} />

        </Route>
      </Route>

      {/* أي مسار آخر يوجه للداشبورد (الذي سيفحص التوكن ويوجه لـ /login تلقائياً إن لم يوجد) */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}