import { create } from "zustand";
import { DEFAULT_COUNTRY_CODE } from "@/config/countries";

interface UiState {
  countryCode: string;
  setCountry: (code: string) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
}

/** Global UI state. Domain data will move to API-backed stores in Phase 02. */
export const useUiStore = create<UiState>()((set) => ({
  countryCode: DEFAULT_COUNTRY_CODE,
  setCountry: (code) => set({ countryCode: code }),
  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));
