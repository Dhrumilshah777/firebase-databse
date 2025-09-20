import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../../firebase";
import {
  ref,
  get,
  set,
  update,
  remove,
  onValue,
} from "firebase/database";

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  return new Promise((resolve) => {
    const productsRef = ref(db, "/"); 
    onValue(productsRef, (snapshot) => {
      const data = snapshot.val() || {};
      const formatted = Object.entries(data).map(([id, value]) => ({
        id, 
        ...value,
      }));
      resolve(formatted);
    });
  });
});

export const addProduct = createAsyncThunk(
  "products/add",
  async (newProduct) => {
    const productsRef = ref(db, "/");
    const snapshot = await get(productsRef);
    const data = snapshot.val() || {};
    const nextIndex = Object.keys(data).length; 
    await set(ref(db, `/${nextIndex}`), newProduct);
    return { id: String(nextIndex), ...newProduct };
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, updatedData }) => {
    const productRef = ref(db, `/${id}`);
    await update(productRef, updatedData);
    return { id, ...updatedData };
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id) => {
    const productRef = ref(db, `/${id}`);
    await remove(productRef);
    return id;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
   
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((p) => p.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = { ...state.items[index], ...action.payload };
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;
