import type { Editor } from 'obsidian';

import { convertToStandardKanji } from './convertToStandardKanji';
import JADOU from 'main';

export function standardize(
	editor: Editor,
	selection: string,
	plugin: JADOU,
): void {
	editor.replaceSelection(convertToStandardKanji(selection, plugin));
}
