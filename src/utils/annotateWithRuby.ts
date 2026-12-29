import { MD_RUBY_SYNTAX } from 'const/constants';
import { convertToStandardKanji } from './convertToStandardKanji';
import type JADOU from 'main';
import { getDifferenceMap } from './getDifferenceMap';

export function annotateWithRuby(
	surface: string,
	kanjiReadingMap: Map<string, string>,
	plugin: JADOU,
): string {
	const originalString: string = surface;
	const standardizedString: string = convertToStandardKanji(
		originalString,
		plugin,
	);
	let result: string = standardizedString;

	for (const [kanji, reading] of kanjiReadingMap) {
		result = result.replace(
			kanji,
			`${MD_RUBY_SYNTAX.head}${kanji}${MD_RUBY_SYNTAX.divider}${reading}${MD_RUBY_SYNTAX.tail}`,
		);
	}

	if (standardizedString !== originalString) {
		const differenceMap = getDifferenceMap(
			standardizedString,
			originalString,
			plugin,
		);
		for (const [k, v] of differenceMap) {
			result = result.replace(k, v);
		}
	}

	return result;
}
