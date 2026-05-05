import { create } from 'zustand';
import axios from 'axios';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  phone: string;
  company: {
    name: string;
  };
  image: string;
}

interface UserState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  currentUser: User | null;
  fetchUsers: (limit: number, skip: number, query?: string) => Promise<void>;
  fetchUserById: (id: string) => Promise<void>;
  cache: Record<string, { data: User[], total: number, timestamp: number }>;
}

const CACHE_DURATION = 1000 * 60 * 5; // 5 minutes

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  currentUser: null,
  cache: {},

  fetchUsers: async (limit, skip, query = '') => {
    const cacheKey = `${limit}-${skip}-${query}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      set({ users: cached.data, total: cached.total, loading: false });
      return;
    }

    set({ loading: true, error: null });
    try {
      const url = query 
        ? `https://dummyjson.com/users/search?q=${query}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
      
      const res = await axios.get(url);
      const { users, total } = res.data;

      set((state) => ({
        users,
        total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { data: users, total, timestamp: Date.now() }
        }
      }));
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchUserById: async (id) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.get(`https://dummyjson.com/users/${id}`);
      set({ currentUser: res.data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
