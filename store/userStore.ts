// src/store/userStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserData {
  name: string;
  email: string;
}

interface UserStore {
  user: UserData | null;
  isRegistered: boolean;
  register: (data: UserData) => void;
  updateUser: (data: Partial<UserData>) => void; // ← add this
  logout: () => void;
}

// Cookie-based storage so middleware can read it
const cookieStorage = {
  getItem: (name: string) => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
    return match ? decodeURIComponent(match[2]) : null;
  },
  setItem: (name: string, value: string) => {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=2592000`; // 30 days
  },
  removeItem: (name: string) => {
    document.cookie = `${name}=; path=/; max-age=0`;
  },
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      isRegistered: false,
      register: (data) => set({ user: data, isRegistered: true }),
      updateUser: (data) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
      logout: () => set({ user: null, isRegistered: false }),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => cookieStorage),
    },
  ),
);
