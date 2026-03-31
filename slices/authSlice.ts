// src/store/slices/authSlice.ts
import { StateCreator } from "zustand";

export interface AuthSlice {
  isRegistered: boolean;
  register: () => void;
  logout: () => void;
}

export const createAuthSlice: StateCreator<AuthSlice> = (set) => ({
  isRegistered: false,
  register: () => set({ isRegistered: true }),
  logout: () => set({ isRegistered: false }),
});
