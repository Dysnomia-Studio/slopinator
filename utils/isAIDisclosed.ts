import SteamAppListPreCookedAIDisclosures from '../entrypoints/steam_app_precooked_ai_disclosures.ts';
import getMetadataFromStorePage from "./getMetadataFromStorePage";

export default async function isAIDisclosed(appId: number) {
	if (SteamAppListPreCookedAIDisclosures.includes(appId)) {
		return true;
	}

	if (appMetadata[appId]?.aiDisclosed !== undefined) {
		return appMetadata[appId]?.aiDisclosed;
	}

	appMetadata[appId] = await getMetadataFromStorePage(appId);

	return appMetadata[appId]?.aiDisclosed ?? false;
}
