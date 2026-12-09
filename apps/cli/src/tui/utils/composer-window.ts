export const COMPOSER_MIN_LINES = 5;

const COMPOSER_RESERVED_ROWS = 8;

export function composerMaxLines(terminalRows: number): number {
	const rows = Number.isFinite(terminalRows) ? Math.floor(terminalRows) : 0;
	return Math.max(COMPOSER_MIN_LINES, rows - COMPOSER_RESERVED_ROWS);
}
