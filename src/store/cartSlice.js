import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((i) => i.id === product.id && i.selectedSize === product.selectedSize);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
      recalcTotals(state);
    },
    removeFromCart(state, action) {
      const { id, selectedSize } = action.payload;
      state.items = state.items.filter((i) => !(i.id === id && i.selectedSize === selectedSize));
      recalcTotals(state);
    },
    updateQuantity(state, action) {
      const { id, selectedSize, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id && i.selectedSize === selectedSize);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
      recalcTotals(state);
    },
    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

function recalcTotals(state) {
  state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
  state.totalAmount = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
