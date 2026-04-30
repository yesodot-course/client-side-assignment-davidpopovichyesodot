import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";

export const useOrders = () => {
    const queryClient = useQueryClient();

    const ordersQuery = useQuery({
        queryKey: ["orders"],
        queryFn: api.getOrders,
    });

    const placeOrderMutation = useMutation({
        mutationFn: ({ items, address }: { items: { productId: string; quantity: number }[]; address: string }) =>
            api.placeOrder(items, address),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
        },
    });

    return {
        orders: ordersQuery.data ?? [],
        isLoading: ordersQuery.isLoading,
        isError: ordersQuery.isError,
        placeOrder: placeOrderMutation.mutateAsync,
    };
};
