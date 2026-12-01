import api from "../axios";

export const getMySwaps = async () => {
  // 📌 استبدلي الرابط الحقيقي من الباك إند هنا:
  // const { data } = await api.get("/swaps");
  // return data;

  return [
    {
      id: 101,
      skill_title: "تدريس محادثة اللغة الإنجليزية",
      student_name: "سامر الراوي",
      provider_name: "ريم القحطاني",
      partner_initials: "س ر",
      hours: 2,
      scheduled_at: "الخميس 5 ديسمبر - 07:00 مساءً",
      meeting_link: "https://meet.google.com/abc-defg-hij",
      notes: "التدريب على أسئلة المقابلات الوظيفية التقنية.",
      status: "accepted", // pending | accepted | completed | rejected
    },
    {
      id: 102,
      skill_title: "تصميم هوية بصرية وشعار",
      student_name: "ريم القحطاني",
      provider_name: "ليلى حسن",
      partner_initials: "ل ح",
      hours: 3,
      scheduled_at: "الأحد 8 ديسمبر - 05:00 مساءً",
      meeting_link: "",
      notes: "تسليم الشعار بصيغة SVG مع دليل الألوان.",
      status: "pending",
    },
  ];
};

export const respondToSwap = async ({ swapId, action }) => {
  // 📌 استبدلي الرابط الحقيقي من الباك إند هنا:
  // const { data } = await api.patch(`/swaps/${swapId}/respond`, { status: action });
  // return data;

  return { id: swapId, status: action };
};

export const confirmSwapCompletion = async (swapId) => {
  // 📌 استبدلي الرابط الحقيقي من الباك إند هنا:
  // const { data } = await api.post(`/swaps/${swapId}/confirm-completion`);
  // return data;

  return { id: swapId, status: "completed" };
};