import { Typography, Box, Grid, Paper, Button, Divider, List } from "@mui/material";
import { ShoppingCartCheckout, ShoppingCart as ShoppingCartIcon } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { useCartLogic } from "./useCartLogic";
import { CartItemRow } from "./CartItemRow";
import ProductCard from "../../components/ProductCard";

const CartPage = () => {
    const { cart, recommendations, handleCheckout } = useCartLogic();
    if (cart.items.length === 0)
        return (
            <Box sx={{ textAlign: "center", mt: 10 }}>
                <ShoppingCartIcon sx={{ fontSize: 100, color: "text.secondary", mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                    Your cart is empty
                </Typography>
                <Button variant="contained" component={Link} to="/" sx={{ mt: 2 }}>
                    Back to Shop
                </Button>
                <Box sx={{ mt: 8 }}>
                    <Typography variant="h6" gutterBottom sx={{ textAlign: "left" }}>
                        Popular Products
                    </Typography>
                    <Grid container spacing={3}>
                        {recommendations.map((p) => (
                            <Grid key={p.id} size={{ xs: 12, sm: 6, md: 3 }}>
                                <ProductCard product={p} />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            </Box>
        );

    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
                Shopping Cart
            </Typography>
            <Grid container spacing={4} sx={{ mt: 1 }}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Paper sx={{ p: 2 }}>
                        <List>
                            {cart.items.map((item) => (
                                <CartItemRow key={item.id} item={item} />
                            ))}
                        </List>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 3, bgcolor: "primary.main", color: "white" }}>
                        <Typography variant="h6" gutterBottom>
                            Order Summary
                        </Typography>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                            <Typography>Items ({cart.totalQuantity})</Typography>
                            <Typography>${cart.totalPrice.toFixed(2)}</Typography>
                        </Box>
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                            <Typography>Shipping</Typography>
                            <Typography>FREE</Typography>
                        </Box>
                        <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", mb: 2 }} />
                        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                            <Typography variant="h5">Total</Typography>
                            <Typography variant="h5">${cart.totalPrice.toFixed(2)}</Typography>
                        </Box>
                        <Button
                            variant="contained"
                            fullWidth
                            size="large"
                            sx={{
                                bgcolor: "white",
                                color: "primary.main",
                                "&:hover": { bgcolor: "rgba(255,255,255,0.9)" },
                            }}
                            startIcon={<ShoppingCartCheckout />}
                            onClick={() => handleCheckout("123 Mock Address")}
                        >
                            Checkout
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
            <Box sx={{ mt: 8 }}>
                <Typography variant="h6" gutterBottom sx={{ textAlign: "left" }}>
                    Recommended for you
                </Typography>
                <Grid container spacing={3}>
                    {recommendations.map((p) => (
                        <Grid key={p.id} size={{ xs: 12, sm: 6, md: 3 }}>
                            <ProductCard product={p} />
                        </Grid>
                    ))}
                </Grid>
            </Box>
        </Box>
    );
};
export default CartPage;
