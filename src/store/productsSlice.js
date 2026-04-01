import { createSlice } from "@reduxjs/toolkit";
import products from "../data/products";

const initialState = {
  allProducts: products,
  filteredProducts: products,
  filters: {
    category: [],
    subcategory: [],
    brand: [],
    priceRange: [0, 10000],
    discount: 0,
  },
  sortBy: "popularity",
  searchQuery: "",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    toggleCategory(state, action) {
      const cat = action.payload;
      const idx = state.filters.category.indexOf(cat);
      if (idx >= 0) state.filters.category.splice(idx, 1);
      else state.filters.category.push(cat);
      applyFilters(state);
    },
    toggleSubcategory(state, action) {
      const sub = action.payload;
      const idx = state.filters.subcategory.indexOf(sub);
      if (idx >= 0) state.filters.subcategory.splice(idx, 1);
      else state.filters.subcategory.push(sub);
      applyFilters(state);
    },
    toggleBrand(state, action) {
      const brand = action.payload;
      const idx = state.filters.brand.indexOf(brand);
      if (idx >= 0) state.filters.brand.splice(idx, 1);
      else state.filters.brand.push(brand);
      applyFilters(state);
    },
    setPriceRange(state, action) {
      state.filters.priceRange = action.payload;
      applyFilters(state);
    },
    setDiscount(state, action) {
      state.filters.discount = action.payload;
      applyFilters(state);
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
      applyFilters(state);
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
      applyFilters(state);
    },
    resetFilters(state) {
      state.filters = { ...initialState.filters, category: [], subcategory: [], brand: [], priceRange: [0, 10000], discount: 0 };
      state.sortBy = "popularity";
      state.searchQuery = "";
      state.filteredProducts = [...state.allProducts];
    },
  },
});

function applyFilters(state) {
  let result = [...state.allProducts];

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
    );
  }

  if (state.filters.category.length > 0) {
    result = result.filter((p) => state.filters.category.includes(p.category));
  }

  if (state.filters.subcategory.length > 0) {
    result = result.filter((p) => state.filters.subcategory.includes(p.subcategory));
  }

  if (state.filters.brand.length > 0) {
    result = result.filter((p) => state.filters.brand.includes(p.brand));
  }

  result = result.filter(
    (p) => p.price >= state.filters.priceRange[0] && p.price <= state.filters.priceRange[1]
  );

  if (state.filters.discount > 0) {
    result = result.filter((p) => p.discount >= state.filters.discount);
  }

  switch (state.sortBy) {
    case "price_low":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price_high":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "discount":
      result.sort((a, b) => b.discount - a.discount);
      break;
    case "new":
      result.sort((a, b) => b.id - a.id);
      break;
    default:
      result.sort((a, b) => b.reviews - a.reviews);
  }

  state.filteredProducts = result;
}

export const {
  toggleCategory,
  toggleSubcategory,
  toggleBrand,
  setPriceRange,
  setDiscount,
  setSortBy,
  setSearchQuery,
  resetFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
