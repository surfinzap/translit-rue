import { describe, expect, it } from "vitest";
import { mapping } from "../src/constants.js";

describe("Mapping has no lookalike from the other script:\n", () => {
  for (const [name, group] of Object.entries(mapping)) {
    it(`${name}: Latin keys, Cyrillic values`, () => {
      const mixed = Object.entries(group).filter(
        ([latin, cyrillic]) =>
          /\p{Script=Cyrillic}/u.test(latin) ||
          /\p{Script=Latin}/u.test(cyrillic),
      );

      expect(mixed).toEqual([]);
    });
  }
});
