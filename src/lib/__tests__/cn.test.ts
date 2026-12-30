import { describe, expect, test } from "bun:test";
import { cn } from "../cn";

describe("cn", () => {
  test("merges conflicting Tailwind utilities", () => {
    expect(cn("px-2 py-1 bg-white", "px-4 bg-primary")).toBe("py-1 px-4 bg-primary");
  });

  test("filters falsy values", () => {
    expect(cn("text-sm", false && "hidden", undefined, null, "font-semibold")).toBe(
      "text-sm font-semibold",
    );
  });
});
