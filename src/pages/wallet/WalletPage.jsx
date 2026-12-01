import { Wallet, Lock, CheckCircle2 } from "lucide-react";
import StatCard from "../../components/common/StatCard";
import TransactionsTable from "./components/TransactionsTable";
import { useWallet } from "../../hooks/hoursBank/useWallet";

export default function WalletPage() {
  const { data, isLoading } = useWallet();

  if (isLoading) {
    return (
      <div className="p-8 text-center font-sans text-text-secondary">
        جاري تحميل بيانات بنك الساعات...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-text-primary m-0">
          بنك الساعات والمحفظة
        </h1>
        <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1">
          تابع رصيدك المتاح، الساعات المحجوزة في الاتفاقيات الجارية، وسجل التبادلات.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="الرصيد المتاح للتبادل"
          value={`${data?.availableBalance ?? 0} ساعة`}
          icon={CheckCircle2}
          accentColor="text-success"
        />
        <StatCard
          title="ساعات محجوزة (Escrow)"
          value={`${data?.reservedHours ?? 0} ساعة`}
          icon={Lock}
          accentColor="text-accent-orange"
        />
        <StatCard
          title="إجمالي الرصيد الكلي"
          value={`${data?.totalBalance ?? 0} ساعة`}
          icon={Wallet}
          accentColor="text-primary-blue"
        />
      </div>

      <TransactionsTable transactions={data?.transactions || []} />
    </div>
  );
}