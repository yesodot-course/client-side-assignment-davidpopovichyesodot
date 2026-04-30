import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";
import type { Product } from "../types";

export const useProducts = () => {
    const queryClient = useQueryClient();

    const productsQuery = useQuery({
        queryKey: ["products"],
        queryFn: api.getItems,
    });

    const addProductMutation = useMutation({
        mutationFn: api.addItem,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
        },
    });

    const updateProductMutation = useMutation({
        mutationFn: ({ id, updates }: { id: string; updates: Partial<Product> }) => api.updateItem(id, updates),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
        },
    });

    const deleteProductMutation = useMutation({
        mutationFn: api.deleteItem,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
        },
    });

    return {
        products: productsQuery.data ?? [],
        isLoading: productsQuery.isLoading,
        isError: productsQuery.isError,
        addProduct: addProductMutation.mutateAsync,
        updateProduct: updateProductMutation.mutateAsync,
        deleteProduct: deleteProductMutation.mutateAsync,
    };
};

export const useProduct = (id: string) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: () => api.getItem(id),
        enabled: !!id,
    });
};
