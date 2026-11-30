import { execSync } from 'child_process';
import fs from 'node:fs/promises';

const sourcesToRemove = [
        "https://store.steampowered.com/curator/46307989/sale/GamesWithoutAI",
        "https://web.archive.org/web/20260000000000*/https://store.steampowered.com/curator/46307989/sale/GamesWithoutAI"
];

const GAMES_FOLDER = 'data/games/'
const files = await fs.readdir(GAMES_FOLDER);
for (const file of files) {
    const filePath = `data/games/${file}`;
    const res = await fs.readFile(filePath);
    const obj = JSON.parse(res);

    obj.sources = obj.sources.filter((s) => !sourcesToRemove.includes(s));

    if (obj.sources.length === 0) {
        await fs.unlink(filePath);
    } else {
        await fs.writeFile(filePath, JSON.stringify(obj, null, 4));
    }
}