import { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { toast } from "react-toastify";
import type { Product } from "../../types";

export const useAddToCartAction = (product: Product) => {
    const [quantity, setQuantity] = useState(1);
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        try {
            if (product.stock === 0) return toast.error("Item is out of stock.");
            if (quantity > product.stock) return toast.error(`Only ${product.stock} items left.`);
            dispatch(addToCart({ product, quantity }));
            toast.success(`${product.name} added to cart!`);
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    return { quantity, setQuantity, handleAddToCart };
};
