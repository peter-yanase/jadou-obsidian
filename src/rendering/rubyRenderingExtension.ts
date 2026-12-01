import { ViewPlugin } from '@codemirror/view';

import { RubyRenderingViewPlugin } from './RubyRenderingViewPlugin';

export const rubyRenderingExtension = ViewPlugin.fromClass(
	RubyRenderingViewPlugin,
	{
		decorations: (value: RubyRenderingViewPlugin) => value.decorations,
	},
);
