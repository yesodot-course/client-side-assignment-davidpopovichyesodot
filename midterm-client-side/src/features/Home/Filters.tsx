import { Box, MenuItem, Select, FormControl, InputLabel, Typography, Slider, Grid } from "@mui/material";
import type { Supplier } from "../../types";

interface FiltersProps {
    categories: string[];
    suppliers: Supplier[];
    selectedCategory: string;
    selectedSupplier: string;
    priceRange: [number, number];
    sortBy: string;
    onCategoryChange: (v: string) => void;
    onSupplierChange: (v: string) => void;
    onPriceChange: (v: [number, number]) => void;
    onSortChange: (v: string) => void;
}

const Filters = ({
    categories,
    suppliers,
    selectedCategory,
    selectedSupplier,
    priceRange,
    sortBy,
    onCategoryChange,
    onSupplierChange,
    onPriceChange,
    onSortChange,
}: FiltersProps) => (
    <Box sx={{ p: 3, bgcolor: "white", borderRadius: 2, boxShadow: 1, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
            Filters & Sorting
        </Typography>
        <Grid container spacing={3} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth size="small">
                    <InputLabel>Category</InputLabel>
                    <Select
                        value={selectedCategory}
                        label="Category"
                        onChange={(e) => onCategoryChange(e.target.value)}
                    >
                        <MenuItem value="">All</MenuItem>
                        {categories.map((c) => (
                            <MenuItem key={c} value={c}>
                                {c}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth size="small">
                    <InputLabel>Supplier</InputLabel>
                    <Select
                        value={selectedSupplier}
                        label="Supplier"
                        onChange={(e) => onSupplierChange(e.target.value)}
                    >
                        <MenuItem value="">All</MenuItem>
                        {suppliers.map((s) => (
                            <MenuItem key={s.id} value={s.id}>
                                {s.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <FormControl fullWidth size="small">
                    <InputLabel>Sort By</InputLabel>
                    <Select value={sortBy} label="Sort By" onChange={(e) => onSortChange(e.target.value)}>
                        <MenuItem value="name-asc">A-Z</MenuItem>
                        <MenuItem value="name-desc">Z-A</MenuItem>
                        <MenuItem value="price-asc">Price L-H</MenuItem>
                        <MenuItem value="price-desc">Price H-L</MenuItem>
                    </Select>
                </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Typography variant="caption">
                    Price: ${priceRange[0]} - ${priceRange[1]}
                </Typography>
                <Slider
                    value={priceRange}
                    onChange={(_, v) => onPriceChange(v as [number, number])}
                    valueLabelDisplay="auto"
                    min={0}
                    max={1000}
                    size="small"
                />
            </Grid>
        </Grid>
    </Box>
);

export default Filters;
