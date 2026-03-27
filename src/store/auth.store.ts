import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface AuthStore {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, _password: string) => {
        // TODO: Conectar con backend real (Supabase/PostgreSQL)
        await new Promise((resolve) => setTimeout(resolve, 1200));

        const mockUser: AuthUser = {
          id: 'user-001',
          name: email.split('@')[0].replace(/[._-]/g, ' '),
          email,
        };

        set({ user: mockUser, isAuthenticated: true });
        return true;
      },

      register: async (name: string, email: string, _password: string) => {
        // TODO: Hashear contraseña e insertar en base de datos
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const mockUser: AuthUser = {
          id: `user-${Date.now()}`,
          name,
          email,
        };

        set({ user: mockUser, isAuthenticated: true });
        return true;
      },

      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: 'palacios-tech-auth' },
  ),
);
