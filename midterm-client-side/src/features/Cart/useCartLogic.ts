import { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../store";
import { useProducts } from "../../hooks/useProducts";
import { useOrders } from "../../hooks/useOrders";
import { clearCart } from "../../store/cartSlice";
import { toast } from "react-toastify";

export const useCartLogic = () => {
    const cart = useSelector((state: RootState) => state.cart);
    const { products } = useProducts();
    const { placeOrder } = useOrders();
    const dispatch = useDispatch();

    const recommendations = useMemo(() => {
        if (cart.items.length === 0) return products.slice(0, 4);
        const cats = new Set(cart.items.map((i) => i.category));
        const ids = new Set(cart.items.map((i) => i.id));
        return products
            .filter((p) => cats.has(p.category) && !ids.has(p.id))
            .sort(() => Math.random() - 0.5)
            .slice(0, 4);
    }, [cart.items, products]);

    const handleCheckout = async (address: string) => {
        try {
            await placeOrder({ items: cart.items.map((i) => ({ productId: i.id, quantity: i.quantity })), address });
            dispatch(clearCart());
            toast.success("Order placed successfully!");
        } catch (e: any) {
            toast.error(e.message);
        }
    };

    return { cart, recommendations, handleCheckout };
};
