import { PlusCircle, Sparkles } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function DashboardHero({ userName = "ريم" }) {
  return (
    <div className="bg-primary-navy text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm relative overflow-hidden">
      <div
        aria-hidden="true"
        className="w-48 h-48 rounded-full bg-sky-blue/15 absolute -left-10 -bottom-16 pointer-events-none"
      />

      <div className="flex flex-col gap-2 relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-sky-blue/20 text-sky-blue px-3 py-1 rounded-full text-xs font-bold w-fit">
          <Sparkles className="w-3.5 h-3.5" />
          <span>بنك الساعات التفاعلي</span>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold m-0 text-white">
          مرحباً بعودتك، {userName}!
        </h1>
        <p className="font-sans text-sm text-white/80 max-w-xl m-0">
          شارك مهاراتك التي تتقنها لكسب ساعات إضافية في رصيدك، أو استثمر رصيدك
          الحالي في تعلم مهارات جديدة من أعضاء المجتمع.
        </p>
      </div>

      <Button
        to="/dashboard/skills"
        size="md"
        className="relative z-10 bg-golden-yellow text-primary-navy hover:opacity-90 shrink-0"
      >
        <PlusCircle className="w-5 h-5 shrink-0" />
        <span>إضافة مهارة جديدة</span>
      </Button>
    </div>
  );
}