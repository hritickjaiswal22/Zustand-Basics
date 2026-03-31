// src/store/slices/userSlice.ts
import { StateCreator } from "zustand";

export interface UserData {
  name: string;
  email: string;
}

export interface UserSlice {
  user: UserData | null;
  setUser: (data: UserData) => void;
  updateUser: (data: Partial<UserData>) => void;
  clearUser: () => void;
}

export const createUserSlice: StateCreator<UserSlice> = (set) => ({
  user: null,
  setUser: (data) => set({ user: data }),
  updateUser: (data) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    })),
  clearUser: () => set({ user: null }),
});
