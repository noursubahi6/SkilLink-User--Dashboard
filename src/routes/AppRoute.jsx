import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import DashboardLayout from "../components/layout/DashboardLayout";
import OverviewPage from "../pages/OverviewPage";
import MySkillsPage from "../pages/skills/MySkillsPage";
import WalletPage from "../pages/wallet/WalletPage";
import SwapsPage from "../pages/swaps/SwapsPage";

export default function AppRoute() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      {/* مسارات الداشبورد مفتوحة مؤقتاً للمعاينة وبناء الواجهات */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="skills" element={<MySkillsPage />} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="swaps" element={<SwapsPage />} />
        <Route path="*" element={<OverviewPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}