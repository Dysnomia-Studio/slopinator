import SteamAppListBeforeGpt from '../entrypoints/steam_app_before_gpt';
import SteamAppData from '../entrypoints/steam_app_data';
import SteamAppListPreCookedParentApps from '../entrypoints/steam_app_precooked_parent_apps.ts';
import { STATUS_TYPES_UNKNOWN } from './constants.js';
import getMetadataFromStorePage from './getMetadataFromStorePage';
import isAIDisclosed from './isAIDisclosed';

export default async function getStatusForAppAndType(appId: number, type: string): Promise<number> {
	let localAppId: number = Number.parseInt(SteamAppListPreCookedParentApps[appId.toString()] ?? '', 10);
	if (Number.isNaN(localAppId)) {
		globalThis.appMetadata[appId] = await getMetadataFromStorePage(appId);

		localAppId = globalThis.appMetadata[appId].parentAppId ?? appId;
	}

	const appData = SteamAppData[localAppId];
	if (!appData) {
		if (await isAIDisclosed(localAppId)) {
			return STATUS_TYPES_WARNING;
		}

		if (SteamAppListBeforeGpt.includes(appId) && type !== 'marketing') {
			return STATUS_TYPES_HUMAN;
		}

		return STATUS_TYPES_UNKNOWN;
	}

	if (typeof appData[type] !== 'number') {
		return STATUS_TYPES_UNKNOWN;
	}

	return appData[type];
}