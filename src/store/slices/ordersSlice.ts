import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ordersAPI } from "@/services/api";
import { Order } from "@/types/api";

interface OrdersState {
  items: Order[];
  isLoading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  items: [],
  isLoading: false,
  error: null,
};

export const fetchOrdersAsync = createAsyncThunk("orders/fetchAll", async () => {
  const response = await ordersAPI.getAll();
  if (!response.status) throw new Error(response.message);
  return response.data;
});

export const createOrderAsync = createAsyncThunk(
  "orders/create",
  async (order: Omit<Order, "id" | "date">) => {
    const response = await ordersAPI.create(order);
    if (!response.status) throw new Error(response.message);
    return response.data;
  }
);

export const updateOrderStatusAsync = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, status }: { id: string; status: string }) => {
    const response = await ordersAPI.updateStatus(id, status);
    if (!response.status) throw new Error(response.message);
    return response.data;
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchOrdersAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrdersAsync.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchOrdersAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch orders";
      })
      // Create
      .addCase(createOrderAsync.fulfilled, (state, action: PayloadAction<Order>) => {
        state.items.unshift(action.payload);
      })
      // Update status
      .addCase(updateOrderStatusAsync.fulfilled, (state, action: PayloadAction<Order>) => {
        const index = state.items.findIndex((o) => o.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { clearError } = ordersSlice.actions;
export default ordersSlice.reducer;
