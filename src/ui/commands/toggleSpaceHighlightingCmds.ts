import type JADOU from 'main';
import { ICONS, NAMES, SPACE_VISIBILITY_OPTIONS } from 'const/constants';
import { updateSetting } from 'utils/updateSettings';

export const toggleSpaceHighlightingCmds = [cmdtoggleSpaceHighlighting];

function cmdtoggleSpaceHighlighting(plugin: JADOU): void {
	plugin.addCommand({
		id: 'toggle-space-highlighting',
		name: NAMES.highlightSpace ?? '',
		icon: ICONS.highlightSpace,
		editorCheckCallback: (checking: boolean) => {
			if (!checking) {
				const options: string[] = Object.keys(SPACE_VISIBILITY_OPTIONS);
				const newSetting: string | undefined =
					plugin.settings.spaceColor === options[0]
						? options[1]
						: options[0];
				if (!newSetting) return;
				void updateSetting(plugin, 'spaceColor', newSetting);
			}
			return true;
		},
	});
}
