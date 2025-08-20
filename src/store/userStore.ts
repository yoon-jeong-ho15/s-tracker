import { create } from "zustand";

interface UserState {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

const useUserStore = create<UserState>((set) => ({
  isLoggedIn: false,
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
}));

export default useUserStore;
