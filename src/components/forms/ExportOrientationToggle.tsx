import type { ExportOrientation } from "@/api/contracts/index.ts";
import { STR } from "@/app/strings.ts";
import { useExportPreferencesStore } from "@/stores/export-preferences.ts";

const OPTIONS: readonly { value: ExportOrientation; label: string }[] = [
  { value: "landscape", label: STR.exportOrientation.landscape },
  { value: "portrait", label: STR.exportOrientation.portrait },
];

/** Shared page-orientation switch for PDF and Excel exports. */
export function ExportOrientationToggle({ className }: { className?: string }) {
  const orientation = useExportPreferencesStore((state) => state.orientation);
  const setOrientation = useExportPreferencesStore((state) => state.setOrientation);

  return (
    <div
      className={["export-orientation-toggle", className].filter(Boolean).join(" ")}
      role="radiogroup"
      aria-label={STR.exportOrientation.label}
    >
      <span className="export-orientation-toggle__label">{STR.exportOrientation.label}</span>
      <div className="export-orientation-toggle__options">
        {OPTIONS.map((option) => {
          const active = option.value === orientation;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              className={["export-orientation-toggle__option", active ? "is-active" : ""]
                .filter(Boolean)
                .join(" ")}
              onClick={() => {
                setOrientation(option.value);
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
