import api from "../axios";

export const getSwapsList = async () => {
  try {
    const { data } = await api.get("/api/swaps");
    return data.data;
  } catch {
    return [
      {
        id: "SW-201",
        partnerName: "سامر الراوي",
        offeredSkill: "تدريس محادثة إنجليزية",
        requestedSkill: "تصميم شعار وهوية بصرية",
        hours: 2,
        status: "ACTIVE",
        deliveryDate: "2026-12-05",
      },
      {
        id: "SW-202",
        partnerName: "ليلى حسن",
        offeredSkill: "مراجعة واجهات UI/UX",
        requestedSkill: "خطة تسويق بالمحتوى",
        hours: 3,
        status: "PENDING",
        deliveryDate: "2026-12-10",
      },
      {
        id: "SW-200",
        partnerName: "طارق العلي",
        offeredSkill: "تدريب مقابلات عمل",
        requestedSkill: "أساسيات React",
        hours: 3.5,
        status: "COMPLETED",
        deliveryDate: "2026-11-18",
      },
    ];
  }
};