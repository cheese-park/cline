import { describe, expect, it } from "vitest";
import {
	countPastedTextLines,
	createUniquePastedTextSnippetMarker,
	expandPastedTextSnippets,
	formatPastedTextSnippetMarker,
	shouldCompactPastedText,
} from "./pasted-snippets";

describe("pasted text snippet helpers", () => {
	it("counts pasted lines across newline formats", () => {
		expect(countPastedTextLines("one\ntwo\r\nthree\rfour")).toBe(4);
		expect(countPastedTextLines("one\ntwo\nthree\nfour\n")).toBe(4);
	});

	it("compacts pastes above 1000 code points", () => {
		const thumbsUp = "\u{1F44D}";
		expect(thumbsUp).toHaveLength(2);
		expect(shouldCompactPastedText("a".repeat(1000))).toBe(false);
		expect(shouldCompactPastedText("a".repeat(1001))).toBe(true);
		expect(shouldCompactPastedText(thumbsUp.repeat(1000))).toBe(false);
		expect(shouldCompactPastedText(thumbsUp.repeat(1001))).toBe(true);
		expect(shouldCompactPastedText("one\ntwo\nthree\nfour")).toBe(false);
		expect(shouldCompactPastedText("one\ntwo\nthree\nfour\n")).toBe(false);
		expect(shouldCompactPastedText("one\ntwo\nthree\nfour\nfive")).toBe(false);
		expect(shouldCompactPastedText("one\ntwo\nthree\nfour\nfive\nsix")).toBe(
			false,
		);
	});

	it("formats a compact single-line marker with preview text", () => {
		expect(formatPastedTextSnippetMarker("alpha\nbeta\ngamma")).toBe(
			"[alpha beta gamma... Pasted +3 lines]",
		);
	});

	it("keeps markers unique when previews collide", () => {
		const marker = formatPastedTextSnippetMarker("alpha\nbeta\ngamma");

		expect(
			createUniquePastedTextSnippetMarker("alpha\nbeta\ngamma", [marker]),
		).toBe("[alpha beta gamma... Pasted +3 lines #2]");
	});

	it("expands pasted snippet markers before submission", () => {
		expect(
			expandPastedTextSnippets("before [snippet] after", [
				{ marker: "[snippet]", text: "line 1\nline 2" },
			]),
		).toBe("before line 1\nline 2 after");
	});
});
