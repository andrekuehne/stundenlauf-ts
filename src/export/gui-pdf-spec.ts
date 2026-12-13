import type { SeasonState } from "@/domain/types.ts";
import { splitCategoryKeysEinzelPaare, sortCategoryKeysForExport } from "./formatting.ts";
import { effectiveCategoryKeys } from "./projection.ts";
import {
  createExportSpec,
  DEFAULT_EXPORT_ORIENTATION,
  normalizePdfLayoutPreset,
  type ExportSpec,
  type PageOrientation,
} from "./spec.ts";

export function buildLaufuebersichtGuiSpec(
  categories: readonly string[],
  options: {
    readonly sectionNumberStart: number;
    readonly layoutPreset?: string | null;
    readonly orientation?: PageOrientation;
  },
): ExportSpec {
  const normalizedPreset = normalizePdfLayoutPreset(options.layoutPreset ?? "compact");
  return createExportSpec({
    format: "pdf",
    categories,
    columns: ["laufuebersicht_board"],
    rows: { eligibility: "eligible_only" },
    pdf: {
      pageSize: "A4",
      orientation: options.orientation ?? DEFAULT_EXPORT_ORIENTATION,
      tableLayout: "laufuebersicht",
      pageBreakBeforeEachCategory: true,
      layoutPreset: normalizedPreset,
      laufuebersichtSectionNumberStart: options.sectionNumberStart,
    },
  });
}

export function buildGuiLaufuebersichtDualSpecs(
  state: SeasonState,
  options: {
    readonly layoutPreset?: string | null;
    readonly orientation?: PageOrientation;
  } = {},
): { einzel: ExportSpec | null; paare: ExportSpec | null } {
  const categoryKeys = sortCategoryKeysForExport(effectiveCategoryKeys(state));
  if (categoryKeys.length === 0) {
    throw new Error("Keine Läufe in der Saison; PDF-Export ist nicht möglich.");
  }
  const [einzelKeys, paareKeys] = splitCategoryKeysEinzelPaare(categoryKeys);
  return {
    einzel:
      einzelKeys.length > 0
        ? buildLaufuebersichtGuiSpec(einzelKeys, {
            sectionNumberStart: 1,
            layoutPreset: options.layoutPreset,
            orientation: options.orientation,
          })
        : null,
    paare:
      paareKeys.length > 0
        ? buildLaufuebersichtGuiSpec(paareKeys, {
            sectionNumberStart: einzelKeys.length + 1,
            layoutPreset: options.layoutPreset,
            orientation: options.orientation,
          })
        : null,
  };
}
