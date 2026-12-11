import { describe, expect, it } from "vitest";
import { cleanOceanPixels } from "../components/atlas/clean-ocean";

describe("ocean tile cleanup", () => {
  it("removes maritime outlines and shallow coastal tint connected to water", () => {
    const pixels = new Uint8ClampedArray([170, 211, 223, 255, 155, 155, 181, 255, 220, 237, 242, 255]);
    cleanOceanPixels(pixels, 3, 1);
    expect(Array.from(pixels)).toEqual([170, 211, 223, 255, 170, 211, 223, 255, 170, 211, 223, 255]);
  });

  it("preserves land and isolated land labels in the same colour as maritime outlines", () => {
    const pixels = new Uint8ClampedArray([170, 211, 223, 255, 242, 239, 232, 255, 155, 155, 181, 255]);
    const original = pixels.slice();
    cleanOceanPixels(pixels, 3, 1);
    expect(pixels).toEqual(original);
  });
});