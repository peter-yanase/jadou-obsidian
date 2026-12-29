export function getSegments(segmenter: Intl.Segmenter, text: string) {
	const segments = [...segmenter.segment(text)].map((item) => item.segment);
	return segments;
}
