import { describe, expect, it } from "vitest";
import {
  formatBerlinDate,
  formatBerlinDateTime,
  formatExportTimestamp,
} from "@/lib/berlin-time.ts";

describe("Berlin time formatting", () => {
  it("formats winter times as MEZ (UTC+1)", () => {
    expect(formatBerlinDateTime("2026-12-13T13:30:00Z")).toBe("13.12.2026, 14:30");
  });

  it("formats summer times as MESZ (UTC+2), rolling over the date", () => {
    expect(formatBerlinDateTime(new Date("2026-07-01T22:05:00Z"))).toBe("02.07.2026, 00:05");
    expect(formatBerlinDate("2026-07-01T22:05:00Z")).toBe("02.07.2026");
  });

  it("builds the German export timestamp", () => {
    expect(formatExportTimestamp(new Date("2026-12-31T23:30:00Z"))).toBe("01.01.2027, 00:30 Uhr");
  });

  it("returns unparseable input unchanged", () => {
    expect(formatBerlinDateTime("kein Datum")).toBe("kein Datum");
    expect(formatBerlinDate("")).toBe("");
  });
});
