import { execSync } from 'child_process';
import fs from 'node:fs/promises';

// Get All steam links in a page:
// Array.from(document.querySelectorAll('a')).map((x) => x.href).filter((x) => x.includes('store.steampowered.com'))

// Get All app ids in a page:
// Array.from(new Set(Array.from(document.querySelectorAll('a')).map((x) => x.href).filter((x) => x.includes('store.steampowered.com/app/')).map((x) => x.split('/')[4].split('?')[0])))

// Regularly get app ids on a page:
// test = []
// intervalId = setInterval(() => { test.push(...Array.from(new Set(Array.from(document.querySelectorAll('a')).map((x) => x.href).filter((x) => x.includes('store.steampowered.com/app/')).map((x) => x.split('/')[4].split('?')[0])))); test = Array.from(new Set(test)); console.log(test.length); }, 200)
// console.log(test);
// clearInterval(intervalId);

const newSources = [
    'https://bsky.app/starter-pack/did:plc:awzktsjgx2irvp3lswzgx2cl/3muwoqu6xgf2o',
];

const appIds = [
    "2533600",
    "2393290",
    "2075460",
    "2409110",
    "4160590",
    "1150760",
    "4469370",
    "4903150",
    "1889810",
    "1889810",
    "3552090",
    "2882230",
    "3993140",
    "4173110",
    "2454350",
    "3191170",
    "3972660",
    "3548550",
    "2792470",
    "4720620",
    "5310190",
    "3495730",
    "3802990",
    "3778320",
    "2645770",
    "4696610",
    "1067040",
    "787260",
    "3419710",
    "3925340",
    "4029770",
    "2655840",
    "4988120",
    "3807220",
    "5268030",
    "3755680",
    "3563270",
    "3367620",
    "5146360",
    "4780410",
    "4222850",
    "5028220",
    "2263360",
    "3965430",
    "1003860",
    "2649940",
    "3551150",
    "4883320",
    "3019490",
    "2833910",
    "1135260",
    "4339280",
    "2278440",
    "290100",
    "2787170",
    "1434020",
    "3478410",
    "3165180",
    "3165190",
    "2789840",
    "2789830",
    "1516140",
    "5078290",
    "4652150",
    "4761490",
    "4425770",
    "4524700",
    "5044430",
    "2812890",
    "3104850",
    "926400",
    "2530870",
    "496300",
    "1372320",
    "760200",
    "368230",
    "509430",
    "4648890",
    "4735450",
    "3295710",
    "2516650",
    "4379230",
    "2997030",
    "5090350",
    "3830150",
    "662340",
    "3051070",
    "3071820",
    "4714860",
    "3693970",
    "4102670",
    "4601100",
    "3649930",
    "2788210",
    "5294850",
    "4824290",
    "3723750",
    "4269170",
    "4689350",
    "3584730",
    "4577670",
    "1507820",
    "4862570",
    "955010",
    "958050",
    "1635520",
    "533260",
    "4862570",
    "1768660",
    "1477290",
    "1061610",
    "969540",
    "933080",
    "375950",
    "286140",
    "3824630",
    "1629660",
    "3545170",
    "3618550",
    "3928180",
    "1730540",
    "1299430"
]
const doneIds = [];

function gitCommit(file, appName, appId) {
    execSync('git add ' + file, console.log);
    execSync(`git commit -m "Steam App Data: ${appName} (${appId})"`, console.log);
}

function simplifyName(name) {
    return (
        name
            .replaceAll(' ', '_')
            .replaceAll(':', '_')
            .replaceAll('?', '_')
            .replaceAll('&', '_')
            .replaceAll('/', '_')
            .replaceAll('\\', '_')
    );
}

const GAMES_FOLDER = 'data/games/'
const files = await fs.readdir(GAMES_FOLDER);
for (const file of files) {
    const filePath = `data/games/${file}`;
    const res = await fs.readFile(filePath);
    const obj = JSON.parse(res);

    if (!obj.steamStoreAppId) {
        console.log(`${file} has no steamStoreAppId, skipping.`);
        continue;
    }

    if (!appIds.includes(obj.steamStoreAppId)) {
        continue;
    }

    console.log(obj.steamStoreAppId, ' is already in the list!');
    doneIds.push(obj.steamStoreAppId);

    const oldLength = obj.sources.length;
    obj.sources = Array.from(new Set([...obj.sources, ...newSources]));

    if (oldLength === obj.sources.length) {
        continue;
    }

    for (const flagName in obj.aiFlags) {
        obj.aiFlags[flagName] = 'human';
    }

    await fs.writeFile(filePath, JSON.stringify(obj, null, 4));

    //gitCommit(filePath, obj.name, obj.steamStoreAppId);
}

for (const appId of appIds) {
    if (doneIds.includes(appId)) {
        continue;
    }

    const httpRes = await fetch('https://store.steampowered.com/api/appdetails/?&appids=' + appId);
    const jsonRes = await httpRes.json();
    const appData = jsonRes?.[appId].data;
    if (!appData) {
        console.warn('No data, rate-limited');
        throw new Error('No data, rate-limited');
    }
    if (appData.type !== 'game') {
        console.warn('Not a game, skipping.', appData.type);
        continue;
    }

    const simplifiedAppName = simplifyName(appData.name);
    const filePath = `data/games/${simplifiedAppName}.json`;

    const obj = {
        'name': appData.name,
        'steamStoreAppId': appId,
        'aiFlags': {
            'art': 'human',
            'code': 'human',
            'marketing': 'human',
            'sound': 'human',
            'translation': 'human',
            'voice': 'human',
            'writing': 'human'
        },
        'sources': [
            ...newSources,
        ]
    };

    await fs.writeFile(filePath, JSON.stringify(obj, null, 4));

    //gitCommit(filePath, obj.name, obj.steamStoreAppId);

    await new Promise((x) => setTimeout(x, 1000));
}
