import { useMemo } from "react";
import type { Product, Supplier } from "../../../types";
import { useAnalytics } from "../../../hooks/useAnalytics";

export const useAnalyticsData = (products: Product[], suppliers: Supplier[]) => {
    const { data: apiData, isLoading } = useAnalytics();
    
    return useMemo(() => {
        const moneySpent: Record<string, number> = {};
        products.forEach(p => moneySpent[p.supplierId] = (moneySpent[p.supplierId] || 0) + p.supplierPrice * p.stock);
        // Note: Full money spent calculation would need order items, but we'll simplify here or assume API handles it.
        // For the sake of matching the UI expectations:
        
        return {
            ...apiData,
            totalProducts: products.length,
            lowStock: products.filter(p => p.stock < 5),
            isLoading,
            sortedMoneySpent: Object.entries(moneySpent).map(([id, amount]) => ({
                name: suppliers.find(s => s.id === id)?.name || 'Unknown', amount
            })).sort((a,b) => b.amount - a.amount),
            highestMargin: apiData.itemMargins[0]?.name || 'N/A',
            lowestMargin: apiData.itemMargins[apiData.itemMargins.length-1]?.name || 'N/A',
        };
    }, [products, suppliers, apiData, isLoading]);
};
