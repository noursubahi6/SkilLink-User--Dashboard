import { Clock, Lock, CheckCircle, Star } from "lucide-react";
import { useOverview } from "../hooks/dashboard/useOverview";
import { useMySwaps, useSwapMutations } from "../hooks/dashboard/useSwaps";
import DashboardHero from "./overview/components/DashboardHero";
import StatCard from "../components/common/StatCard";
import ExpandableSwapCard from "./overview/components/ExpandableSwapCard";

export default function OverviewPage() {
  const { data: overview, isLoading } = useOverview();
  const { data: swaps = [] } = useMySwaps();
  const { respondMutation, confirmCompletionMutation } = useSwapMutations();

  if (isLoading) {
    return (
      <div className="p-8 text-center font-sans text-text-secondary">
        جاري تحميل بيانات لوحة التحكم...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <DashboardHero userName={overview?.user?.first_name || "ريم"} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="الرصيد المتاح في البنك"
          value={`${overview?.user?.available_hours ?? 5} ساعات`}
          subtitle="يشمل 3 ساعات ترحيبية"
          icon={Clock}
          accentClass="bg-golden-yellow/25 text-primary-navy"
        />
        <StatCard
          title="الساعات المحجوزة حالياً"
          value={`${overview?.user?.reserved_hours ?? 2} ساعات`}
          subtitle="معلّقة لاتفاقيات جارية"
          icon={Lock}
          accentClass="bg-sky-blue/25 text-primary-navy"
        />
        <StatCard
          title="الاتفاقيات المكتملة"
          value={overview?.stats?.completed_swaps ?? 12}
          subtitle="جلسة تبادل ناجحة"
          icon={CheckCircle}
          accentClass="bg-primary-navy/10 text-primary-navy"
        />
        <StatCard
          title="متوسط التقييم العام"
          value={`${overview?.user?.rating ?? 4.9} / 5`}
          subtitle={overview?.user?.badge || "عضو موثوق"}
          icon={Star}
          accentClass="bg-golden-yellow/25 text-primary-navy"
        />
      </div>

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-lg font-bold text-text-primary m-0">
            اتفاقيات التبادل الأخيرة
          </h3>
          <span className="font-sans text-xs text-text-muted">
            اضغطي على السهم لعرض التفاصيل وتأكيد الإتمام
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {swaps.map((swap) => (
            <ExpandableSwapCard
              key={swap.id}
              swap={swap}
              onRespond={respondMutation.mutate}
              onConfirmComplete={confirmCompletionMutation.mutate}
              isUpdating={
                respondMutation.isPending ||
                confirmCompletionMutation.isPending
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}