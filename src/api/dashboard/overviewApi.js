import api from "../axios";

export const getDashboardOverview = async () => {
  // 📌 استبدلي الرابط الحقيقي من الباك إند هنا (أزيلي التعليق واحذفي الـ return بالأسفل):
  // const { data } = await api.get("/dashboard/overview");
  // return data;

  return {
    user: {
      full_name: "ريم القحطاني",
      first_name: "ريم",
      initials: "ر ق",
      city: "دمشق",
      available_hours: 5,
      reserved_hours: 2,
      rating: 4.9,
      badge: "عضو موثوق",
    },
    stats: {
      completed_swaps: 12,
      active_skills: 4,
    },
  };
};