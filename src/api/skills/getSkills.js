import api from "../axios";

export const getMySkills = async () => {
  const { data } = await api.get("/api/skills/mine");
  // السيرفر يُرجع قائمة المهارات داخل data.data بالحقول:
  // { id, kind: "OFFER" | "WANT", description, isPrimary, seasonId, category }
  return data.data;
};