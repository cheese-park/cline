import { describe, expect, it } from "vitest";
import { FRAMES } from "../components/robot-frames";
import {
	composerMaxLines,
	HOME_ROBOT_ROWS,
	homeComposerMaxLines,
} from "./composer-window";

const HOME_BELOW_INPUT_ROWS = 10;

describe("composerMaxLines", () => {
	it("grows with the terminal and stays at least 5 rows", () => {
		expect(composerMaxLines(36)).toBe(28);
		expect(composerMaxLines(24)).toBe(16);
		expect(composerMaxLines(10)).toBe(5);
		expect(composerMaxLines(0)).toBe(5);
		expect(composerMaxLines(Number.NaN)).toBe(5);
	});
});

describe("homeComposerMaxLines", () => {
	it("reserves the full robot sprite plus the home chrome", () => {
		expect(FRAMES[0]?.rows.length).toBe(HOME_ROBOT_ROWS);
		expect(homeComposerMaxLines(36, HOME_BELOW_INPUT_ROWS)).toBe(7);
		expect(homeComposerMaxLines(40, HOME_BELOW_INPUT_ROWS)).toBe(11);
		expect(homeComposerMaxLines(24, HOME_BELOW_INPUT_ROWS)).toBe(1);
		expect(homeComposerMaxLines(0, HOME_BELOW_INPUT_ROWS)).toBe(1);
		expect(homeComposerMaxLines(Number.NaN, HOME_BELOW_INPUT_ROWS)).toBe(1);
		expect(homeComposerMaxLines(36, Number.NaN)).toBe(17);
	});
});
