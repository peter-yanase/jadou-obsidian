import {
	type DecorationSet,
	type EditorView,
	type PluginValue,
	type ViewUpdate,
} from '@codemirror/view';

import { getSpaceDecorations } from 'utils/getSpaceDecorations';

export class SpaceHighlightingViewPlugin implements PluginValue {
	decorations: DecorationSet;

	constructor(view: EditorView) {
		this.decorations = getSpaceDecorations(view);
	}

	update(update: ViewUpdate): void {
		const view: EditorView = update.view;
		// Rebuild if document, viewport, or focus changed
		if (
			update.docChanged ||
			update.viewportChanged ||
			update.focusChanged
		) {
			this.decorations = getSpaceDecorations(view);
		}
	}
}
