export function getSegments(
	granularity: 'grapheme' | 'sentence',
	text: string,
) {
	const segmenter = new Intl.Segmenter('ja', { granularity: granularity });
	const segments = [...segmenter.segment(text)].map((item) => item.segment);
	return segments;
}
