import type JADOU from 'main';
import { getSegments } from './getSegments';

export function getDifferenceMap(
	stringA: string,
	stringB: string,
	plugin: JADOU,
): Map<string, string> {
	const differenceMap: Map<string, string> = new Map<string, string>();
	if (stringA.length !== stringB.length) {
		return differenceMap;
	}
	const aCharacters: string[] = getSegments(
		plugin.characterSegmenter,
		stringA,
	);
	const bCharacters: string[] = getSegments(
		plugin.characterSegmenter,
		stringB,
	);

	for (let i = 0; i < aCharacters.length; i++) {
		if (aCharacters[i] !== bCharacters[i]) {
			differenceMap.set(aCharacters[i] ?? '', bCharacters[i] ?? '');
		}
	}

	return differenceMap;
}
