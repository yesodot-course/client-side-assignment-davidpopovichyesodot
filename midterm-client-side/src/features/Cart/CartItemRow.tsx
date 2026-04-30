import { ListItem, ListItemAvatar, Avatar, ListItemText, Box, IconButton, Typography } from "@mui/material";
import { Add, Remove, Delete } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { updateQuantity, removeFromCart } from "../../store/cartSlice";
import type { CartItem } from "../../types";

export const CartItemRow = ({ item }: { item: CartItem }) => {
    const dispatch = useDispatch();
    return (
        <ListItem divider sx={{ py: 2 }}>
            <ListItemAvatar>
                <Avatar src={item.image} variant="rounded" sx={{ width: 60, height: 60, mr: 2 }} />
            </ListItemAvatar>
            <ListItemText primary={item.name} secondary={`Category: ${item.category} | Stock: ${item.stock}`} />
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton
                    size="small"
                    onClick={() => dispatch(updateQuantity({ productId: item.id, quantity: item.quantity - 1 }))}
                    disabled={item.quantity <= 1}
                >
                    <Remove />
                </IconButton>
                <Typography>{item.quantity}</Typography>
                <IconButton
                    size="small"
                    onClick={() => dispatch(updateQuantity({ productId: item.id, quantity: item.quantity + 1 }))}
                    disabled={item.quantity >= item.stock}
                >
                    <Add />
                </IconButton>
                <Typography sx={{ minWidth: 80, textAlign: "right", fontWeight: "bold" }}>
                    ${(item.price * item.quantity).toFixed(2)}
                </Typography>
                <IconButton color="error" onClick={() => dispatch(removeFromCart(item.id))}>
                    <Delete />
                </IconButton>
            </Box>
        </ListItem>
    );
};
