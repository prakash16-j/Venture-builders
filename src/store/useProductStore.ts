import { create } from 'zustand';
import axios from 'axios';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
  images: string[];
  stock: number;
  brand: string;
  warrantyInformation?: string;
  returnPolicy?: string;
}

interface ProductState {
  products: Product[];
  categories: string[];
  total: number;
  loading: boolean;
  error: string | null;
  currentProduct: Product | null;
  fetchProducts: (limit: number, skip: number, query?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  cache: Record<string, { data: Product[], total: number, timestamp: number }>;
}

const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  categories: [],
  total: 0,
  loading: false,
  error: null,
  currentProduct: null,
  cache: {},

  fetchProducts: async (limit, skip, query = '', category = '') => {
    const cacheKey = `${limit}-${skip}-${query}-${category}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      set({ products: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      let url = '';
      if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      } else if (query) {
        url = `https://dummyjson.com/products/search?q=${query}&limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }
      
      const res = await axios.get(url);
      const { products, total } = res.data;

      set((state) => ({
        products,
        total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: products, total, timestamp: Date.now() }
        }
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products/category-list');
      set({ categories: res.data });
    } catch (err: any) {
      console.error("Failed to fetch categories", err);
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      set({ currentProduct: res.data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
