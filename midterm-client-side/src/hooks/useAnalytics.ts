import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";

export const useAnalytics = () => {
    const monthlyRevenue = useQuery({ queryKey: ["analytics", "revenue"], queryFn: api.getMonthlyRevenue });
    const topCategory = useQuery({ queryKey: ["analytics", "top-category"], queryFn: api.getTopWeeklyCategory });
    const topItem = useQuery({ queryKey: ["analytics", "top-item"], queryFn: api.getTopDailyItem });
    const margins = useQuery({ queryKey: ["analytics", "margins"], queryFn: api.getItemMargins });
    const topSupplier = useQuery({ queryKey: ["analytics", "top-supplier"], queryFn: api.getTopProfitableSupplier });

    const isLoading = monthlyRevenue.isLoading || topCategory.isLoading || topItem.isLoading || margins.isLoading || topSupplier.isLoading;

    return {
        data: {
            monthlyRevenue: monthlyRevenue.data?.revenue ?? 0,
            mostProfitableCategory: topCategory.data?.category ?? "N/A",
            mostProfitableItem: topItem.data?.name ?? "N/A",
            itemMargins: margins.data ?? [],
            mostProfitableSupplier: topSupplier.data?.name ?? "N/A",
        },
        isLoading,
    };
};
