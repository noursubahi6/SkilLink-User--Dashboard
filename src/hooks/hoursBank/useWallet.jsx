import { useQuery } from "@tanstack/react-query";
import { getWalletDetails } from "../../api/hoursBank/getWallet";

export function useWallet() {
  return useQuery({
    queryKey: ["wallet-details"],
    queryFn: getWalletDetails,
  });
}