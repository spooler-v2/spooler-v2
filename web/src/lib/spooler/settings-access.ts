// The permission and feature each settings page's own API demands (httpd/ answers 403 without them).
// The sidebar, the overview list and the page guard all read the section definition, so they cannot disagree.
import { SETTINGS_ITEMS, isSettingsPathActive } from './settings-sections';

function itemFor(pathname: string) {
	return SETTINGS_ITEMS.find((item) => isSettingsPathActive(pathname, item.path));
}

export function settingsNeeds(pathname: string): string | null {
	return itemFor(pathname)?.permission ?? null;
}

export function settingsFeature(pathname: string): string | null {
	return itemFor(pathname)?.feature ?? null;
}

export function canOpenSettings(pathname: string, perms: string[], featureOn?: (key: string) => boolean): boolean {
	const need = settingsNeeds(pathname);
	if (need !== null && !perms.includes(need)) return false;
	const feature = settingsFeature(pathname);
	return feature === null || !featureOn || featureOn(feature);
}
