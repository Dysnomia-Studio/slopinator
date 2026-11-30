import SteamAppListBeforeGpt from '../entrypoints/steam_app_before_gpt';
import SteamAppData from '../entrypoints/steam_app_data';
import getMetadataFromStorePage from './getMetadataFromStorePage';
import isAIDisclosed from './isAIDisclosed';
import { STATUS_TYPES_UNKNOWN } from './constants.js';

export default async function getStatusForAppAndType(appId: number, type: string): Promise<number> {
	globalThis.appMetadata[appId] = await getMetadataFromStorePage(appId);

	const localAppId = globalThis.appMetadata[appId].parentAppId ?? appId;

	if (!SteamAppData?.[localAppId]) {
		if (await isAIDisclosed(localAppId)) {
			return STATUS_TYPES_WARNING;
		}

		if (SteamAppListBeforeGpt.includes(appId) && type !== 'marketing') {
			return STATUS_TYPES_HUMAN;
		}

		return STATUS_TYPES_UNKNOWN;
	}

	if (typeof SteamAppData[localAppId][type] !== 'number') {
		return STATUS_TYPES_UNKNOWN;
	}

	return SteamAppData[localAppId][type];
}