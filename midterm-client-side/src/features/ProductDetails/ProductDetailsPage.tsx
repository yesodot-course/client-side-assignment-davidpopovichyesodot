import { useParams, useNavigate } from "react-router-dom";
import { Typography, Grid, Box, Button, TextField, Chip, Divider, Paper, CircularProgress } from "@mui/material";
import { ArrowBack, AddShoppingCart } from "@mui/icons-material";
import { useProduct } from "../../hooks/useProducts";
import { useSuppliers } from "../../hooks/useSuppliers";
import { useAddToCartAction } from "../../components/ProductCard/useAddToCartAction";

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: product, isLoading: pLoading } = useProduct(id!);
    const { suppliers, isLoading: sLoading } = useSuppliers();
    const { quantity, setQuantity, handleAddToCart } = useAddToCartAction(product!);

    if (pLoading || sLoading)
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    if (!product) return <Typography>Product not found</Typography>;

    const supplier = suppliers.find((s) => s.id === product.supplierId);
    return (
        <Box>
            <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
                Back
            </Button>
            <Paper sx={{ p: { xs: 2, md: 4 } }}>
                <Grid container spacing={4}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            component="img"
                            src={product.image}
                            sx={{ width: "100%", borderRadius: 2, boxShadow: 3 }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
                            {product.name}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                            <Chip label={product.category} color="primary" variant="outlined" />
                            <Chip label={supplier?.name || "Unknown Supplier"} variant="outlined" />
                        </Box>
                        <Typography variant="h4" color="primary" sx={{ mb: 2, fontWeight: "bold" }}>
                            ${product.price}
                        </Typography>
                        <Divider sx={{ mb: 3 }} />
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, display: "block" }}>
                            {product.description}
                        </Typography>
                        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                            <TextField
                                type="number"
                                label="Quantity"
                                size="small"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                slotProps={{ htmlInput: { min: 1, max: product.stock } }}
                                sx={{ width: 100 }}
                            />
                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<AddShoppingCart />}
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                                fullWidth
                            >
                                {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
                            </Button>
                        </Box>
                        <Typography
                            variant="body2"
                            sx={{ mt: 2, color: product.stock < 5 ? "error.main" : "text.secondary" }}
                        >
                            Only {product.stock} items available
                        </Typography>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    );
};
export default ProductDetailsPage;
