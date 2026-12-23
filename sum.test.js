import sum from "./sum.js";

describe("test suite 1", () => {
  test("answer of 2 + 2", () => {
    expect(sum(2, 2)).toBe(4);
  });
  test("answer of 0 + 2", () => {
    expect(sum(0, 2)).toBe(2);
  });
});
