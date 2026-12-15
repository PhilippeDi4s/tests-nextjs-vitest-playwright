import { sanitizeString } from "./sanitize-string";

describe("sanitizeString (unit)", () => {
  test("returns an empty string for null input", () => {
    // @ts-expect-error testando a função sem parâmetros
    expect(sanitizeString()).toBe("");
  });

  test("returns an empty string for numeric input", () => {
    // @ts-expect-error testando a função com tipagem incorreta
    expect(sanitizeString(123)).toBe("");
  });

  test("trims whitespace from string input", () => {
    expect(sanitizeString("   a   ")).toBe("a");
  });

  test("normalizes string input using NFC", () => {
    const original = "e\u0301";
    const expected = "é";
    expect(expected).toBe(sanitizeString(original));
  });
});
