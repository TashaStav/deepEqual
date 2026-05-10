import { deepEqual } from "./index";
describe("deepEqual", () => {

  it("should return true for equal primitive numbers", () => {
    expect(deepEqual(5, 5)).toBe(true);
  });

  it("should return false for different primitive numbers", () => {
    expect(deepEqual(5, 8)).toBe(false);
  });

  it("should return true for equal types", () => {
    expect(deepEqual("a", "a")).toBe(true);
  });

    it("should return false for different types", () => {
    expect(deepEqual("5", 5)).toBe(false);
  });

  it("should return true for equal arrays", () => {
    expect(deepEqual([0, 5], [0, 5])).toBe(true);
  });

  it("Should return false if the array elements are different", () => {
    expect(deepEqual([0, 5], [5, 0])).toBe(false);
  });

  it("should return true for equal nested arrays", () => {
    expect(deepEqual([1, [2, 3]], [1, [2, 3]])).toBe(true);
  });

  it("should return true for equal objects", () => {
    expect(deepEqual({ a: 1 }, { a: 1 })).toBe(true);
  });

  it("should return false for objects with different values", () => {
    expect(deepEqual({ a: 1 }, { a: 2 })).toBe(false);
  });

  it("should return true for equal nested objects", () => {
    expect(deepEqual({ a: { b: 2 } }, { a: { b: 2 } })).toBe(true);
  });

  it("should return false for different nested objects", () => {
    expect(deepEqual({ a: { b: 1 } }, { a: { c: 2 } })).toBe(false);
  });

});