import api from "../axios";

export const getWalletDetails = async () => {
  try {
    const { data } = await api.get("/api/wallet");
    return data.data;
  } catch {
    return {
      totalBalance: 14.5,
      reservedHours: 2.0,
      availableBalance: 12.5,
      transactions: [
        {
          id: "TX-104",
          date: "2026-11-28",
          type: "EARNED",
          title: "تدريس محادثة إنجليزية — مع سامر الراوي",
          hours: "+2.0",
          status: "COMPLETED",
        },
        {
          id: "TX-103",
          date: "2026-11-24",
          type: "RESERVED",
          title: "حجز جلسة تصميم شعار — مع ليلى حسن",
          hours: "-2.0",
          status: "ESCROW",
        },
        {
          id: "TX-102",
          date: "2026-11-18",
          type: "SPENT",
          title: "تعلم أساسيات React — مع طارق العلي",
          hours: "-3.5",
          status: "COMPLETED",
        },
        {
          id: "TX-101",
          date: "2026-11-10",
          type: "GIFT",
          title: "هدية الانضمام الترحيبية للمنصة",
          hours: "+2.0",
          status: "COMPLETED",
        },
      ],
    };
  }
};