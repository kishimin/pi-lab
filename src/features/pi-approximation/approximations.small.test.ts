import { describe, expect, test } from "vitest";
import { differenceFromPi, matchingDecimalDigits, orderByAccuracy } from "./approximations";

describe("円周率の近似値", () => {
  test("πより小さい値も大きい値も差の大きさを比較できる", () => {
    expect(differenceFromPi(3.14)).toBeCloseTo(0.00159265, 8);
    expect(differenceFromPi(22 / 7)).toBeCloseTo(0.00126449, 8);
  });

  test("精度順ではπとの差が小さい値が先になる", () => {
    expect(orderByAccuracy([3.14, 22 / 7, 355 / 113])).toEqual([355 / 113, 22 / 7, 3.14]);
  });

  test("πと一致する小数の桁数を確認できる", () => {
    expect(matchingDecimalDigits(3.14)).toBe(2);
    expect(matchingDecimalDigits(22 / 7)).toBe(2);
    expect(matchingDecimalDigits(355 / 113)).toBe(6);
  });
});
