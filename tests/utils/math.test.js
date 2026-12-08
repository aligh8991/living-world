import { describe, expect, it } from "vitest";
import { clamp, distance2D, lerp } from "../../src/utils/math.js";

describe("math utilities", () => {
  it("clamps values to the requested range", () => {
    expect(clamp(12, 0, 10)).toBe(10);
    expect(clamp(-2, 0, 10)).toBe(0);
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("interpolates between two values", () => {
    expect(lerp(0, 10, 0.5)).toBe(5);
  });

  it("calculates two-dimensional distance", () => {
    expect(distance2D(0, 0, 3, 4)).toBe(5);
  });
});
