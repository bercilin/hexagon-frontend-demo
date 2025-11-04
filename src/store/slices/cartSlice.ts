import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "@/types/api";
import { cartAPI } from "@/services/api";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: cartAPI.get(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<CartItem>) => {
      const existing = state.items.find(
        (i) => i.id === action.payload.id && i.size === action.payload.size && i.color === action.payload.color
      );
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      cartAPI.save(state.items);
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      cartAPI.save(state.items);
    },
    removeFromCart: (state, action: PayloadAction<{ id: string; size?: string; color?: string }>) => {
      state.items = state.items.filter(
        (item) => !(item.id === action.payload.id && item.size === action.payload.size && item.color === action.payload.color)
      );
      cartAPI.save(state.items);
    },
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item && action.payload.quantity >= 1) {
        item.quantity = action.payload.quantity;
        cartAPI.save(state.items);
      }
    },
    clearCart: (state) => {
      state.items = [];
      cartAPI.save(state.items);
    },
  },
});

export const { addItem, removeItem, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
