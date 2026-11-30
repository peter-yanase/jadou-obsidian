import { ViewPlugin } from '@codemirror/view';

import { SpaceHighlightingViewPlugin } from './SpaceHighlightingViewPlugin';

export const spaceHighlightingExtension = ViewPlugin.fromClass(
	SpaceHighlightingViewPlugin,
	{
		decorations: (value: SpaceHighlightingViewPlugin) => value.decorations,
	},
);
