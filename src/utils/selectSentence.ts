import { type EditorPosition, type Editor } from 'obsidian';

import type JADOU from 'main';
import { MD_LIST_START_REGEX } from 'const/constants';

export function selectSentence(editor: Editor, plugin: JADOU): void {
	const cursor: EditorPosition = editor.getCursor();
	const line: string = editor.getLine(cursor.line);
	const cursorPosition: number = cursor.ch;

	const lineText = line.replace(MD_LIST_START_REGEX, '');
	const offset = line.match(MD_LIST_START_REGEX)?.[0].length ?? 0;

	const sentenceSegments = plugin.sentenceSegmenter.segment(lineText);

	for (const sentenceSegment of sentenceSegments) {
		let sentenceStart = sentenceSegment.index + offset;
		if (cursorPosition <= sentenceStart) continue;
		const sentenceEnd =
			sentenceStart + sentenceSegment.segment.trimEnd().length;
		if (cursorPosition >= sentenceEnd) continue;

		editor.setSelection(
			{ line: cursor.line, ch: sentenceStart },
			{ line: cursor.line, ch: sentenceEnd },
		);
	}
}
