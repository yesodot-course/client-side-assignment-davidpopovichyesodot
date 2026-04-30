import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product } from "../types";

interface CartState {
    items: CartItem[];
    totalQuantity: number;
    totalPrice: number;
}

const initialState: CartState = {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<{ product: Product; quantity: number }>) => {
            const { product, quantity } = action.payload;
            const existingItem = state.items.find((item) => item.id === product.id);

            // Rule: Every order can have a maximum of 10 unique items.
            if (!existingItem && state.items.length >= 10) {
                throw new Error("Maximum of 10 unique items per order allowed.");
            }

            // Rule: A customer can order a maximum of 50 items in total.
            const currentTotalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
            if (currentTotalQuantity + quantity > 50) {
                throw new Error("Maximum of 50 items total per order allowed.");
            }

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                state.items.push({ ...product, quantity });
            }

            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
            state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
            state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        },
        updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
            const { productId, quantity } = action.payload;
            const existingItem = state.items.find((item) => item.id === productId);

            if (existingItem) {
                const diff = quantity - existingItem.quantity;

                // Check total limit
                const currentTotalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
                if (currentTotalQuantity + diff > 50) {
                    // We might want to handle this in the UI better, but for now just don't update if it exceeds
                    return;
                }

                existingItem.quantity = quantity;
                if (existingItem.quantity <= 0) {
                    state.items = state.items.filter((item) => item.id !== productId);
                }
            }

            state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0);
            state.totalPrice = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
        },
        clearCart: (state) => {
            state.items = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;
        },
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
