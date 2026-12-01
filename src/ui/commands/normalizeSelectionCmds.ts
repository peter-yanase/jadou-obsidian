import { type Editor, type Menu, type Plugin } from 'obsidian';

import { ICONS, NAMES } from 'const/constants';
import { normalizeSelection } from 'utils/normalizeSelection';

export const normalizeSelectionCmds = [
	cmdnormalizeSelection,
	clicknormalizeSelection,
];

function cmdnormalizeSelection(plugin: Plugin): void {
	plugin.addCommand({
		id: 'normalize',
		name: NAMES.normalize ?? '',
		icon: ICONS.normalize,
		editorCheckCallback: (checking: boolean, editor: Editor) => {
			if (!checking) {
				const selection: string = editor.getSelection();
				if (!selection) return false;
				normalizeSelection(editor, selection);
			}
			return true;
		},
	});
}

function clicknormalizeSelection(plugin: Plugin): void {
	plugin.registerEvent(
		plugin.app.workspace.on(
			'editor-menu',
			(menu: Menu, editor: Editor, _) => {
				const selection: string = editor.getSelection();
				if (!selection) return;
				menu.addItem((item) => {
					item.setTitle(NAMES.normalize ?? '')
						.setIcon(ICONS.normalize ?? '')
						.onClick(() => {
							normalizeSelection(editor, selection);
						});
				});
			},
		),
	);
}
