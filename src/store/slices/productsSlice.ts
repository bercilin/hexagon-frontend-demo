import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { productsAPI } from "@/services/api";
import { Product } from "@/types/api";

interface ProductsState {
  items: Product[];
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  isLoading: false,
  error: null,
};

export const fetchProductsAsync = createAsyncThunk("products/fetchAll", async () => {
  const response = await productsAPI.getAll();
  if (!response.status) throw new Error(response.message);
  return response.data;
});

export const createProductAsync = createAsyncThunk(
  "products/create",
  async (product: Omit<Product, "id">) => {
    const response = await productsAPI.create(product);
    if (!response.status) throw new Error(response.message);
    return response.data;
  }
);

export const updateProductAsync = createAsyncThunk(
  "products/update",
  async ({ id, updates }: { id: string; updates: Partial<Product> }) => {
    const response = await productsAPI.update(id, updates);
    if (!response.status) throw new Error(response.message);
    return response.data;
  }
);

export const deleteProductAsync = createAsyncThunk("products/delete", async (id: string) => {
  const response = await productsAPI.delete(id);
  if (!response.status) throw new Error(response.message);
  return id;
});

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all
      .addCase(fetchProductsAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductsAsync.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchProductsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to fetch products";
      })
      // Create
      .addCase(createProductAsync.fulfilled, (state, action: PayloadAction<Product>) => {
        state.items.push(action.payload);
      })
      // Update
      .addCase(updateProductAsync.fulfilled, (state, action: PayloadAction<Product>) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      // Delete
      .addCase(deleteProductAsync.fulfilled, (state, action: PayloadAction<string>) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export const { clearError } = productsSlice.actions;
export default productsSlice.reducer;
