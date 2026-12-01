import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Clock, CheckCircle2, ArrowLeftRight, Calendar } from "lucide-react";
import Button from "../../components/ui/Button";
import { getSwapsList } from "../../api/swaps/getSwaps";

export default function SwapsPage() {
  const [activeTab, setActiveTab] = useState("ALL");
  const { data: swaps = [], isLoading } = useQuery({
    queryKey: ["swaps-list"],
    queryFn: getSwapsList,
  });

  const filteredSwaps =
    activeTab === "ALL"
      ? swaps
      : swaps.filter((item) => item.status === activeTab);

  const statusLabels = {
    PENDING: {
      text: "بانتظار الموافقة",
      badge: "bg-golden-yellow/25 text-text-primary",
    },
    ACTIVE: {
      text: "جارية التنفيذ",
      badge: "bg-secondary-blue/20 text-primary-blue",
    },
    COMPLETED: {
      text: "مكتملة",
      badge: "bg-success/15 text-success",
    },
  };

  if (isLoading) {
    return (
      <div className="p-8 text-center font-sans text-text-secondary">
        جاري تحميل اتفاقيات التبادل...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-text-primary m-0">
          اتفاقيات التبادل
        </h1>
        <p className="font-sans text-xs sm:text-sm text-text-secondary m-0 mt-1">
          إدارة طلبات التبادل الواردة والصادرة ومتابعة تسليم الساعات.
        </p>
      </div>

      {/* أزرار التصفية حسب الحالة */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "ALL", label: "الكل" },
          { key: "PENDING", label: "بانتظار الموافقة" },
          { key: "ACTIVE", label: "جارية" },
          { key: "COMPLETED", label: "مكتملة" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-xl font-sans text-xs font-bold transition-colors cursor-pointer ${
              activeTab === tab.key
                ? "bg-primary-blue text-white"
                : "bg-surface-elevated text-text-secondary border border-border-subtle hover:bg-surface"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* قائمة بطاقات الاتفاقيات */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSwaps.map((swap) => {
          const st = statusLabels[swap.status] || statusLabels.PENDING;
          return (
            <div
              key={swap.id}
              className="bg-surface-elevated border border-border-subtle rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-xs font-bold text-text-muted">
                    #{swap.id} • مع {swap.partnerName}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-sans text-xs font-bold ${st.badge}`}
                  >
                    {st.text}
                  </span>
                </div>

                <div className="bg-surface rounded-xl p-3 flex items-center justify-between gap-2 text-xs font-sans">
                  <div>
                    <span className="text-text-muted block">تقدّم:</span>
                    <strong className="text-text-primary">
                      {swap.offeredSkill}
                    </strong>
                  </div>
                  <ArrowLeftRight className="w-4 h-4 text-primary-blue shrink-0" />
                  <div className="text-left">
                    <span className="text-text-muted block">تكتسب:</span>
                    <strong className="text-text-primary">
                      {swap.requestedSkill}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border-subtle text-xs font-sans text-text-secondary">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 font-bold text-text-primary">
                    <Clock className="w-3.5 h-3.5 text-golden-yellow" />
                    {swap.hours} ساعات
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {swap.deliveryDate}
                  </span>
                </div>

                {swap.status === "ACTIVE" && (
                  <Button
                    size="sm"
                    className="bg-success text-white hover:opacity-90"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>تأكيد الاستلام</span>
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}