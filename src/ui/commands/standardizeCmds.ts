import { type Editor, type Menu } from 'obsidian';

import { ICONS, NAMES } from 'const/constants';
import { standardize } from 'utils/standardize';
import type JADOU from 'main';

export const standardizeCmds = [cmdStandardize, clickStandardize];

function cmdStandardize(plugin: JADOU): void {
	plugin.addCommand({
		id: 'standardize',
		name: NAMES.standardize ?? '',
		icon: ICONS.standardize,
		editorCheckCallback: (checking: boolean, editor: Editor) => {
			if (!checking) {
				const selection: string = editor.getSelection();
				if (!selection) return false;
				standardize(editor, selection, plugin);
			}
			return true;
		},
	});
}

function clickStandardize(plugin: JADOU): void {
	plugin.registerEvent(
		plugin.app.workspace.on(
			'editor-menu',
			(menu: Menu, editor: Editor, _) => {
				const selection: string = editor.getSelection();
				if (!selection) return;
				menu.addItem((item) => {
					item.setTitle(NAMES.standardize ?? '')
						.setIcon(ICONS.standardize ?? '')
						.onClick(() => {
							standardize(editor, selection, plugin);
						});
				});
			},
		),
	);
}
