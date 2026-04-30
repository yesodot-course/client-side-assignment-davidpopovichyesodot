import { Card, CardMedia, CardContent, Typography, CardActions, Button, TextField, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { AddShoppingCart } from "@mui/icons-material";
import type { Product } from "../types";
import { useAddToCartAction } from "./ProductCard/useAddToCartAction";

const ProductCard = ({ product }: { product: Product }) => {
    const { quantity, setQuantity, handleAddToCart } = useAddToCartAction(product);
    return (
        <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <CardMedia component="img" height="200" image={product.image} alt={product.name} />
                <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" noWrap>
                        {product.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ height: "3em", overflow: "hidden" }}>
                        {product.description}
                    </Typography>
                    <Typography variant="h6" color="primary">
                        ${product.price}
                    </Typography>
                    <Typography variant="body2" color={product.stock > 0 ? "success.main" : "error.main"}>
                        {product.stock > 0 ? `${product.stock} in stock` : "Out of Stock"}
                    </Typography>
                </CardContent>
            </Link>
            <CardActions sx={{ flexDirection: "column", alignItems: "stretch", px: 2, pb: 2 }}>
                <Box sx={{ display: "flex", gap: 1 }}>
                    <TextField
                        type="number"
                        size="small"
                        label="Qty"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        slotProps={{ htmlInput: { min: 1, max: product.stock } }}
                    />
                    <Button
                        variant="contained"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        startIcon={<AddShoppingCart />}
                    >
                        Add
                    </Button>
                </Box>
            </CardActions>
        </Card>
    );
};

export default ProductCard;
