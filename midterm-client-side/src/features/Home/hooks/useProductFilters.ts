import { useState, useMemo } from "react";
import type { Product } from "../../../types";

export const useProductFilters = (products: Product[], searchQuery: string) => {
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedSupplier, setSelectedSupplier] = useState("");
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
    const [sortBy, setSortBy] = useState("name-asc");

    const filteredProducts = useMemo(() => {
        let result = products.filter(
            (p) =>
                (!searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())) &&
                (!selectedCategory || p.category === selectedCategory) &&
                (!selectedSupplier || p.supplierId === selectedSupplier) &&
                p.price >= priceRange[0] &&
                p.price <= priceRange[1]
        );

        result.sort((a, b) => {
            if (sortBy === "name-asc") return a.name.localeCompare(b.name);
            if (sortBy === "name-desc") return b.name.localeCompare(a.name);
            return sortBy === "price-asc" ? a.price - b.price : b.price - a.price;
        });

        return result;
    }, [products, searchQuery, selectedCategory, selectedSupplier, priceRange, sortBy]);

    return {
        selectedCategory,
        setSelectedCategory,
        selectedSupplier,
        setSelectedSupplier,
        priceRange,
        setPriceRange,
        sortBy,
        setSortBy,
        filteredProducts,
    };
};
