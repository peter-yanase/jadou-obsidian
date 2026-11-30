import { RangeSetBuilder } from '@codemirror/state';
import {
	Decoration,
	type DecorationSet,
	type EditorView,
} from '@codemirror/view';

import { SPACE_REGEX } from 'const/constants';

export function getSpaceDecorations(view: EditorView): DecorationSet {
	// Ensure that only the active leaf gets decorated
	const leaf = view.dom.closest('div.workspace-leaf');
	if (!leaf?.classList.contains('mod-active')) {
		return Decoration.none;
	}

	const builder: RangeSetBuilder<Decoration> =
		new RangeSetBuilder<Decoration>();
	for (const { from, to } of view.visibleRanges) {
		const documentSlice: string = view.state.sliceDoc(from, to);

		for (const match of documentSlice.matchAll(SPACE_REGEX)) {
			const start: number = from + match.index;
			builder.add(
				start,
				start + match.length,
				Decoration.mark({ class: 'space' }),
			);
		}
	}

	return builder.finish();
}
