// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { CartItemType, ProductType } from '../types';

// interface CartState {
//   items: CartItemType[];
// }

// const initialState: CartState = {
//   items: [],
// };

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState,
//   reducers: {
//     addToCart: (state, action: PayloadAction<ProductType>) => {
//       const existingItem = state.items.find(item => item.product.id === action.payload.id);
//       if (existingItem) {
//         existingItem.quantity += 1;
//       } else {
//         state.items.push({ product: action.payload, quantity: 1 });
//       }
//     },
//     removeFromCart: (state, action: PayloadAction<string>) => {
//       const existingItem = state.items.find(item => item.product.id === action.payload);
//       if (existingItem) {
//         if (existingItem.quantity > 1) {
//           existingItem.quantity -= 1;
//         } else {
//           state.items = state.items.filter(item => item.product.id !== action.payload);
//         }
//       }
//     },
//     clearCart: (state) => {
//       state.items = [];
//     },
//   },
// });

// export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
// export default cartSlice.reducer;



import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItemType, ProductType } from '../types';

interface CartState {
  items: CartItemType[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ProductType>) => {
      const existingItem = state.items.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product: action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const existingItem = state.items.find(item => item.product.id === action.payload);
      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.items = state.items.filter(item => item.product.id !== action.payload);
        }
      }
    },
    deleteFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.product.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, deleteFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
