import type JADOU from 'main';
import { getSegments } from './getSegments';

export function convertToStandardKanji(text: string, plugin: JADOU) {
	return getSegments(plugin.characterSegmenter, text)
		.map((character) => plugin.kanjiProcessor.convertToParent(character))
		.join('');
}
