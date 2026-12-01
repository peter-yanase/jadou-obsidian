import { Notice } from 'obsidian';

import type { Tokenizer } from 'const/types';
import { convertToStandardKanji } from 'utils/convertToStandardKanji';
import type JADOU from 'main';

export function tryMorphed(
	keystring: string,
	tokenizer: Tokenizer,
	worker: Worker,
	plugin: JADOU,
): void {
	let newKeystring: string = '';

	// 1. Try standardizing the kanji
	const standardized: string = convertToStandardKanji(keystring, plugin);
	if (standardized !== keystring) {
		newKeystring = standardized;
	}
	// 2. Try tokenizing the string
	else {
		const tokenized: string | undefined =
			tokenizer.tokenize(keystring)[0]?.basic_form;
		if (tokenized && tokenized !== '*' && tokenized !== keystring) {
			newKeystring = tokenized;
		}
	}

	if (newKeystring !== '') {
		new Notice(`${keystring} → ${newKeystring}`);
		worker.postMessage({
			type: 'lookup',
			keystring: newKeystring,
		});
	} else {
		new Notice('Nothing found');
		return;
	}
}
