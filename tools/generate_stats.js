import fs from 'node:fs/promises';
import { GENAI_BADGES, STATUS_TYPES } from '../utils/constants.js';

const allApps = JSON.parse(await fs.readFile("tools/GenerateNotUpdatedAppsList/steam_app_before_gpt.json", "utf8"));
const preGptApps = JSON.parse(await fs.readFile("entrypoints/steam_app_before_gpt.json", "utf8"));
const taggedApps = JSON.parse(await fs.readFile("entrypoints/steam_app_data.json", "utf8"));
const disclosureApps = []; // TODO

const taggedAppsAmount = Object.keys(taggedApps).length;

function countTaggedAppsForBadgeAndUsage(badge, usage) {
	if (usage === 'pregpt') {
		return preGptApps.length;
	}
	if (usage === 'unknown') {
		const taggedForBadgeAmount = Object.values(taggedApps).filter((x) => x[badge] !== undefined).length;
		return allApps.length - taggedForBadgeAmount - preGptApps.length - disclosureApps.length;
	}
	if (usage === 'disclosure') {
		return disclosureApps.length;
	}
	const usageId = STATUS_TYPES.indexOf(usage);
	return Object.values(taggedApps).filter((x) => x[badge] === usageId).length;
}

const typesCategories = [['pregpt'], ['human'], ['unknown'], ['past', 'warning', 'disclosure'], ['ai']];
const sum = [allApps.length, allApps.length, allApps.length, allApps.length, allApps.length, allApps.length, allApps.length];

let taggedString = '';
for (const types of typesCategories) {
	taggedString += `%% ${types.join(',')}
	bar [`
	for (const badge of GENAI_BADGES) {
		let curr = countTaggedAppsForBadgeAndUsage(badge, types[0]);
		if (types[1]) {
			curr += countTaggedAppsForBadgeAndUsage(badge, types[1]);
		}

		taggedString += sum[GENAI_BADGES.indexOf(badge)] + ',';
		sum[GENAI_BADGES.indexOf(badge)] -= curr;
	}
	taggedString = taggedString.substring(0, taggedString.length - 1);
	taggedString += ']\n';
}

const stats = `

**Total games & apps known on Steam**: ${allApps.length}  
**Games and apps not updated since Chat GPT release:** ${preGptApps.length} (${Math.round(preGptApps.length / allApps.length * 100)}%)  
**Tagged apps with a source (except GPT):** ${taggedAppsAmount} (${Math.round(taggedAppsAmount / allApps.length * 100)}%)  

\`\`\`mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: 'darkgreen, green, grey, orange, red'
---
xychart horizontal
title "AI Usage in Steam Games and apps"
x-axis "categoriesX" ["Code", "Visual Arts", "Localization", "Marketing", "Sounds/Music", "Voice", "Writing"]
y-axis "valuesY" 0 --> ${allApps.length} 
${taggedString}
\`\`\`

Red: AI Assisted/AI Generated  
Orange: Unsure/Past Usage/Disclosure 
Grey: Unknown  
Green: Human  
Dark green: Pre-GPT (human)  

`;

// Update README
const README_FILENAME = 'README.md';
const FIRST_SEPARATOR = '## Statistics';
const SECOND_SEPARATOR = '# Support me';
const readme = await fs.readFile(README_FILENAME, "utf8");

let [firstPart, other] = readme.split(FIRST_SEPARATOR); 
let [_, lastPart] = other.split(SECOND_SEPARATOR);

fs.writeFile(README_FILENAME, [firstPart, FIRST_SEPARATOR, stats, SECOND_SEPARATOR, lastPart].join(''));