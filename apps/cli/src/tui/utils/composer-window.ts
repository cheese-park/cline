export const COMPOSER_MIN_LINES = 5;

const COMPOSER_RESERVED_ROWS = 8;

export const HOME_ROBOT_ROWS = 12;
const HOME_TITLE_ROWS = 3;
const HOME_HINT_ROWS = 2;
const HOME_INPUT_BORDER_ROWS = 2;
const HOME_MIN_LINES = 1;

export function composerMaxLines(terminalRows: number): number {
	const rows = Number.isFinite(terminalRows) ? Math.floor(terminalRows) : 0;
	return Math.max(COMPOSER_MIN_LINES, rows - COMPOSER_RESERVED_ROWS);
}

export function homeComposerMaxLines(
	terminalRows: number,
	belowInputRows: number,
): number {
	const rows = Number.isFinite(terminalRows) ? Math.floor(terminalRows) : 0;
	const below = Number.isFinite(belowInputRows)
		? Math.max(0, Math.floor(belowInputRows))
		: 0;
	const reserved =
		HOME_ROBOT_ROWS +
		HOME_TITLE_ROWS +
		HOME_HINT_ROWS +
		HOME_INPUT_BORDER_ROWS +
		below;
	return Math.max(HOME_MIN_LINES, rows - reserved);
}
