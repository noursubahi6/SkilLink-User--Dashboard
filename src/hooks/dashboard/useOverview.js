import { useQuery } from "@tanstack/react-query";
import { getDashboardOverview } from "../../api/dashboard/overviewApi";

export function useOverview() {
  return useQuery({
    queryKey: ["dashboard-overview"],
    queryFn: getDashboardOverview,
  });
}