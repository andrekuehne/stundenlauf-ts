/**
 * Zustand store for export preferences shared by all export buttons
 * (Saison and Wertung views), persisted in localStorage.
 *
 * Reference: F-TS08 (Standings and Results Export)
 */

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ExportOrientation } from "@/api/contracts/index.ts";

export const DEFAULT_UI_EXPORT_ORIENTATION: ExportOrientation = "landscape";

interface ExportPreferencesState {
  orientation: ExportOrientation;
  setOrientation: (orientation: ExportOrientation) => void;
}

export const useExportPreferencesStore = create<ExportPreferencesState>()(
  persist(
    (set) => ({
      orientation: DEFAULT_UI_EXPORT_ORIENTATION,
      setOrientation: (orientation) => {
        set({ orientation });
      },
    }),
    {
      name: "stundenlauf.export-preferences",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ orientation: state.orientation }),
    },
  ),
);
