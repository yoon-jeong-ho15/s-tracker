import { create } from "zustand";

interface TrackerState {
  isVisible: boolean;
  open: () => void;
  close: () => void;
}

const useTrackerStore = create<TrackerState>((set) => ({
  isVisible: true,
  open: () => set({ isVisible: true }),
  close: () => set({ isVisible: false }),
}));

export default useTrackerStore;
