import { describe, expect, it } from "vitest";
import { cleanOceanPixels } from "../components/atlas/clean-ocean";

describe("ocean tile cleanup", () => {
  it("removes maritime outlines and shallow coastal tint connected to water", () => {
    const pixels = new Uint8ClampedArray([170, 211, 223, 255, 155, 155, 181, 255, 220, 237, 242, 255]);
    cleanOceanPixels(pixels, 3, 1);
    expect(Array.from(pixels)).toEqual([170, 211, 223, 255, 170, 211, 223, 255, 170, 211, 223, 255]);
  });

  it("removes grey-purple, grey-green and dark blue maritime lines connected to water", () => {
    const pixels = new Uint8ClampedArray([
      170, 211, 223, 255,
      219, 230, 230, 255,
      155, 149, 178, 255,
      129, 191, 169, 255,
      137, 158, 238, 255,
      170, 211, 223, 255,
    ]);
    cleanOceanPixels(pixels, 6, 1);
    expect(Array.from(pixels)).toEqual([
      170, 211, 223, 255,
      170, 211, 223, 255,
      170, 211, 223, 255,
      170, 211, 223, 255,
      170, 211, 223, 255,
      170, 211, 223, 255,
    ]);
  });

  it("preserves land and isolated land labels in the same colour as maritime outlines", () => {
    const pixels = new Uint8ClampedArray([170, 211, 223, 255, 242, 239, 232, 255, 155, 155, 181, 255]);
    const original = pixels.slice();
    cleanOceanPixels(pixels, 3, 1);
    expect(pixels).toEqual(original);
  });

  it("preserves warm coastline and green land vegetation touching water", () => {
    const pixels = new Uint8ClampedArray([170, 211, 223, 255, 242, 239, 232, 255, 200, 224, 180, 255]);
    const original = pixels.slice();
    cleanOceanPixels(pixels, 3, 1);
    expect(pixels).toEqual(original);
  });
});