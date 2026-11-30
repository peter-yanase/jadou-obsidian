import { CSS_UNITS, CSS_VARIABLE_MAP } from 'const/constants';
import type { Settings } from 'const/types';
import type JADOU from 'main';

export async function updateSetting<K extends keyof Settings>(
	plugin: JADOU,
	key: K,
	value: Settings[K],
	unit: string = CSS_UNITS[key] ?? '',
): Promise<void> {
	plugin.settings[key] = value;
	await plugin.saveSettings();
	document.body.setCssProps({
		[CSS_VARIABLE_MAP[key] ?? '']: `${value.toString()}${unit}`,
	});
}
