import { Grid, Typography } from "@mui/material";
import type { Product } from "../../types";
import ProductCard from "../../components/ProductCard";

export const ProductGrid = ({ products }: { products: Product[] }) => (
    <Grid container spacing={3}>
        {products.map((p) => (
            <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ProductCard product={p} />
            </Grid>
        ))}
        {products.length === 0 && (
            <Grid size={{ xs: 12 }}>
                <Typography sx={{ textAlign: "center", color: "text.secondary", mt: 5 }}>
                    No products found matching your criteria.
                </Typography>
            </Grid>
        )}
    </Grid>
);
