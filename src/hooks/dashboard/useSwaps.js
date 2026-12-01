import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getMySwaps,
  respondToSwap,
  confirmSwapCompletion,
} from "../../api/dashboard/swapsApi";

export function useMySwaps() {
  return useQuery({
    queryKey: ["my-swaps"],
    queryFn: getMySwaps,
  });
}

export function useSwapMutations() {
  const queryClient = useQueryClient();

  const respondMutation = useMutation({
    mutationFn: respondToSwap,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-swaps"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-overview"] });
    },
  });

  const confirmCompletionMutation = useMutation({
    mutationFn: confirmSwapCompletion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-swaps"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-overview"] });
    },
  });

  return { respondMutation, confirmCompletionMutation };
}