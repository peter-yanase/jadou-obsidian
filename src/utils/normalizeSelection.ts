import type { Editor } from 'obsidian';

export function normalizeSelection(editor: Editor, selection: string): void {
	editor.replaceSelection(selection.normalize('NFKC'));
}
