import { type Editor, type Menu, type Plugin } from 'obsidian';

import { ICONS, NAMES } from 'const/constants';
import { removeSpaceFromSelection } from 'utils/removeSpaceFromSelection';

export const removeSpaceCmds = [cmdRemoveSpace, clickRemoveSpace];

function cmdRemoveSpace(plugin: Plugin): void {
	plugin.addCommand({
		id: 'remove-space',
		name: NAMES.removeSpace ?? '',
		icon: ICONS.removeSpace,
		editorCheckCallback: (checking: boolean, editor: Editor) => {
			if (!checking) {
				const selection: string = editor.getSelection();
				if (!selection) return false;
				removeSpaceFromSelection(editor, selection);
			}
			return true;
		},
	});
}

function clickRemoveSpace(plugin: Plugin): void {
	plugin.registerEvent(
		plugin.app.workspace.on(
			'editor-menu',
			(menu: Menu, editor: Editor, _) => {
				const selection: string = editor.getSelection();
				if (!selection) return;
				menu.addItem((item) => {
					item.setTitle(NAMES.removeSpace ?? '')
						.setIcon(ICONS.removeSpace ?? '')
						.onClick(() => {
							removeSpaceFromSelection(editor, selection);
						});
				});
			},
		),
	);
}
