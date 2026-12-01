import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Calendar,
  Video,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import Button from "../../../components/ui/Button";

const statusMap = {
  pending: {
    label: "قيد الانتظار",
    classes: "bg-golden-yellow/25 text-primary-navy border-golden-yellow",
  },
  accepted: {
    label: "مقبولة",
    classes: "bg-sky-blue/25 text-primary-navy border-sky-blue",
  },
  completed: {
    label: "مكتملة",
    classes: "bg-success/15 text-success border-success/30",
  },
  rejected: {
    label: "مرفوضة",
    classes: "bg-error/15 text-error border-error/30",
  },
};

export default function ExpandableSwapCard({
  swap,
  onRespond,
  onConfirmComplete,
  isUpdating,
}) {
  const [expanded, setExpanded] = useState(false);
  const statusInfo = statusMap[swap.status] || statusMap.pending;

  return (
    <div className="bg-surface-elevated border border-border-subtle rounded-2xl p-4 sm:p-5 transition-all shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-primary-navy text-white font-sans font-bold text-sm flex items-center justify-center shrink-0">
            {swap.partner_initials}
          </div>
          <div>
            <h4 className="font-sans text-sm sm:text-base font-bold text-text-primary m-0">
              {swap.skill_title}
            </h4>
            <p className="font-sans text-xs text-text-secondary m-0 mt-0.5">
              الطالب: <strong>{swap.student_name}</strong> • المقدّم:{" "}
              <strong>{swap.provider_name}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-sans text-xs font-bold text-primary-navy bg-bg-neutral px-3 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5 text-golden-yellow" />
            {swap.hours} ساعات
          </span>

          <span
            className={`font-sans text-xs font-bold px-3 py-1 rounded-full border ${statusInfo.classes}`}
          >
            {statusInfo.label}
          </span>

          <Button
            size="sm"
            onClick={() => setExpanded(!expanded)}
            aria-label="توسيع تفاصيل الاتفاقية"
            className="px-2.5 bg-bg-neutral text-text-primary hover:opacity-80"
          >
            {expanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-2 text-xs text-text-secondary font-sans">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary-navy shrink-0" />
              <span>
                <strong>موعد الجلسة / التسليم:</strong> {swap.scheduled_at}
              </span>
            </div>

            {swap.meeting_link && (
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-sky-blue shrink-0" />
                <a
                  href={swap.meeting_link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary-navy underline font-semibold"
                >
                  رابط الاجتماع المباشر
                </a>
              </div>
            )}

            {swap.notes && (
              <p className="m-0 bg-bg-neutral/70 p-2.5 rounded-lg text-text-primary">
                <strong>ملاحظات:</strong> {swap.notes}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {swap.status === "pending" && (
              <>
                <Button
                  size="sm"
                  disabled={isUpdating}
                  onClick={() =>
                    onRespond?.({ swapId: swap.id, action: "accepted" })
                  }
                  className="bg-primary-navy text-white hover:opacity-90"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>قبول الاتفاقية</span>
                </Button>

                <Button
                  size="sm"
                  disabled={isUpdating}
                  onClick={() =>
                    onRespond?.({ swapId: swap.id, action: "rejected" })
                  }
                  className="bg-error/10 text-error hover:bg-error/20"
                >
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>رفض</span>
                </Button>
              </>
            )}

            {swap.status === "accepted" && (
              <Button
                size="sm"
                disabled={isUpdating}
                onClick={() => onConfirmComplete?.(swap.id)}
                className="bg-golden-yellow text-primary-navy hover:opacity-90 shadow-xs"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>تأكيد الإتمام المتبادل ({swap.hours} ساعات)</span>
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}