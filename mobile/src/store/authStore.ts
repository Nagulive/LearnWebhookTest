import { create } from 'zustand';

interface AuthState {
  token: string | null;
  name: string | null;
  role: string | null;
  login: (token: string, name: string, role: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  name: null,
  role: null,

  login: (token, name, role) => set({ token, name, role }),

  logout: () => set({ token: null, name: null, role: null }),
}));
