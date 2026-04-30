import { useMemo } from "react";
import { Typography, Box, CircularProgress } from "@mui/material";
import { useProducts } from "../../hooks/useProducts";
import { useSuppliers } from "../../hooks/useSuppliers";
import { useProductFilters } from "./hooks/useProductFilters";
import { ProductGrid } from "./ProductGrid";
import Filters from "./Filters";

const HomePage = ({ searchQuery }: { searchQuery: string }) => {
    const { products, isLoading: pLoading } = useProducts();
    const { suppliers, isLoading: sLoading } = useSuppliers();
    const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), [products]);
    const filterProps = useProductFilters(products, searchQuery);

    if (pLoading || sLoading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                <CircularProgress />
            </Box>
        );

    return (
        <Box>
            <Filters
                {...filterProps}
                categories={categories}
                suppliers={suppliers}
                onCategoryChange={filterProps.setSelectedCategory}
                onSupplierChange={filterProps.setSelectedSupplier}
                onPriceChange={filterProps.setPriceRange}
                onSortChange={filterProps.setSortBy}
            />
            <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
                Products ({filterProps.filteredProducts.length})
            </Typography>
            <ProductGrid products={filterProps.filteredProducts} />
        </Box>
    );
};

export default HomePage;
