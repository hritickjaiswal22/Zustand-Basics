// src/store/index.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { createUserSlice, UserSlice } from "./slices/userSlice";
import { createAuthSlice, AuthSlice } from "./slices/authSlice";

export type StoreState = UserSlice & AuthSlice;

const cookieStorage = {
  getItem: (name: string) => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
    return match ? decodeURIComponent(match[2]) : null;
  },
  setItem: (name: string, value: string) => {
    document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=2592000`;
  },
  removeItem: (name: string) => {
    document.cookie = `${name}=; path=/; max-age=0`;
  },
};

export const useStore = create<StoreState>()(
  persist(
    (...a) => ({
      ...createUserSlice(...a),
      ...createAuthSlice(...a),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => cookieStorage),
    },
  ),
);
