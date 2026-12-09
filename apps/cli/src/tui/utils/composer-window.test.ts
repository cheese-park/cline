import { describe, expect, it } from "vitest";
import { composerMaxLines } from "./composer-window";

describe("composerMaxLines", () => {
	it("grows with the terminal and stays at least 5 rows", () => {
		expect(composerMaxLines(36)).toBe(28);
		expect(composerMaxLines(24)).toBe(16);
		expect(composerMaxLines(10)).toBe(5);
		expect(composerMaxLines(0)).toBe(5);
		expect(composerMaxLines(Number.NaN)).toBe(5);
	});
});
