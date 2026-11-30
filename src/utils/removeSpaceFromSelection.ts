import type { Editor } from 'obsidian';

import { SPACE_REGEX } from 'const/constants';

export function removeSpaceFromSelection(
	editor: Editor,
	selection: string,
): void {
	editor.replaceSelection(selection.replace(SPACE_REGEX, ''));
}
