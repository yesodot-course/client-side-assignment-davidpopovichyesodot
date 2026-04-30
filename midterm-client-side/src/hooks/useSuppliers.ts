import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";

export const useSuppliers = () => {
    const queryClient = useQueryClient();

    const suppliersQuery = useQuery({
        queryKey: ["suppliers"],
        queryFn: api.getSuppliers,
    });

    const addSupplierMutation = useMutation({
        mutationFn: api.addSupplier,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["suppliers"] });
        },
    });

    const updateSupplierMutation = useMutation({
        mutationFn: ({ id, name }: { id: string; name: string }) => api.updateSupplier(id, name),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["suppliers"] });
        },
    });

    const deleteSupplierMutation = useMutation({
        mutationFn: api.deleteSupplier,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["suppliers"] });
            queryClient.invalidateQueries({ queryKey: ["products"] });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
        },
    });

    return {
        suppliers: suppliersQuery.data ?? [],
        isLoading: suppliersQuery.isLoading,
        isError: suppliersQuery.isError,
        addSupplier: addSupplierMutation.mutateAsync,
        updateSupplier: updateSupplierMutation.mutateAsync,
        deleteSupplier: deleteSupplierMutation.mutateAsync,
    };
};
