import fs from 'node:fs/promises';
import { GENAI_BADGES, STATUS_TYPES, STATUS_TYPES_UNKNOWN } from '../utils/constants.js';

GENAI_BADGES.sort((a, b) => a.localeCompare(b));

const GAMES_FOLDER = 'data/games/'
const files = await fs.readdir(GAMES_FOLDER);
const output = {};
for (const file of files) {
	const filePath = `data/games/${file}`;
	if ((await fs.stat(filePath)).isDirectory()) {
		continue;
	}

	const res = await fs.readFile(filePath);
	const obj = JSON.parse(res);


	if (!obj.steamStoreAppId) {
		console.log(`${file} has no steamStoreAppId, skipping.`);
		continue;
	}

	output[obj.steamStoreAppId] = {};

	for (const iconType of GENAI_BADGES) {
		const status = STATUS_TYPES.indexOf(obj.aiFlags[iconType]);
		if (status === STATUS_TYPES_UNKNOWN) {
			continue;
		}

		output[obj.steamStoreAppId][iconType] = STATUS_TYPES.indexOf(obj.aiFlags[iconType]);
	}

	output[obj.steamStoreAppId].sources = obj.sources;
}


const outputKeys = Object.keys(output);
outputKeys.sort((a, b) => a.localeCompare(b));

const newData = {};
for (const key of outputKeys) {
	newData[key] = output[key];
}

await fs.writeFile('entrypoints/steam_app_data.json', JSON.stringify(newData, null, 4));