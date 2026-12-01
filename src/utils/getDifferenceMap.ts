import { getSegments } from './getSegments';

export function getDifferenceMap(
	stringA: string,
	stringB: string,
): Map<string, string> {
	const differenceMap: Map<string, string> = new Map<string, string>();
	if (stringA.length !== stringB.length) {
		return differenceMap;
	}
	const aCharacters: string[] = getSegments('grapheme', stringA);
	const bCharacters: string[] = getSegments('grapheme', stringB);

	for (let i = 0; i < aCharacters.length; i++) {
		if (aCharacters[i] !== bCharacters[i]) {
			differenceMap.set(aCharacters[i] ?? '', bCharacters[i] ?? '');
		}
	}

	return differenceMap;
}
