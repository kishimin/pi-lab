import { describe, expect, test } from "vitest";
import { getPiDayMessage } from "./pi-day";

describe("記念日の表示", () => {
  test.each([[3, 14], [7, 22]])("%i月の対象日にπの日を表示する", (month, day) => {
    expect(getPiDayMessage(new Date(2026, month - 1, day))).toBe("今日はπの日です");
  });
  test("6月28日にτの日を表示する", () => {
    expect(getPiDayMessage(new Date(2026, 5, 28))).toBe("今日はτの日です");
  });
  test.each([[2, 13], [2, 15], [5, 27], [5, 29], [6, 21], [6, 23]])("対象日の前後には記念日を表示しない", (month, day) => {
    expect(getPiDayMessage(new Date(2026, month, day))).toBeNull();
  });
});
