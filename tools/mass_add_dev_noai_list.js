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
    'https://store.steampowered.com/curator/46221620/sale/lowbudgetbigheart',
    'https://web.archive.org/web/20260000000000*/https://store.steampowered.com/curator/46221620/sale/lowbudgetbigheart',
];

const appIds = [
    "3657320",
    "4739500",
    "4259360",
    "3558600",
    "2678990",
    "4195110",
    "3376990",
    "1473060",
    "2292650",
    "4197890",
    "3441280",
    "2922570",
    "3113690",
    "3570070",
    "1404850",
    "3634710",
    "3048840",
    "4772820",
    "4580860",
    "1769200",
    "4694360",
    "2636710",
    "2776770",
    "2836100",
    "1683860",
    "726840",
    "3547270",
    "3895480",
    "1889810",
    "3438850",
    "3475110",
    "3458180",
    "3617620",
    "4755930",
    "4529130",
    "4220820",
    "3400310",
    "4585340",
    "2862540",
    "3807220",
    "3925760",
    "2263360",
    "2666920",
    "3512280",
    "3191170",
    "3246880",
    "4304900",
    "1756730",
    "2424650",
    "2967670",
    "2466130",
    "2387560",
    "3531630",
    "4256130",
    "2216660",
    "3385370",
    "1097530",
    "1650860",
    "4095490",
    "4247760",
    "2711190",
    "4960360",
    "3727410",
    "4272020",
    "4820140",
    "4344480",
    "4297760",
    "3684810",
    "1197260",
    "3957890",
    "3577630",
    "2794330",
    "2914960",
    "3749110",
    "4901140",
    "2726450",
    "3239360",
    "3930480",
    "3011440",
    "3875530",
    "2531570",
    "4096810",
    "4210010",
    "2963540",
    "4807630",
    "3979710",
    "4145780",
    "3120000",
    "311800",
    "3877830",
    "4058190",
    "4739820",
    "5259290",
    "4974580",
    "4534800",
    "4857520",
    "4195130",
    "5050450",
    "4778700",
    "3493560",
    "4659480",
    "2548410",
    "3814270",
    "3967230",
    "2244700",
    "3542500",
    "2278950",
    "4105540",
    "4603230",
    "2537270",
    "3212500",
    "3182050",
    "4425140",
    "4551870",
    "4537820",
    "4458440",
    "3234820",
    "4580030",
    "4079320",
    "3717830",
    "3369020",
    "3327000",
    "4013410",
    "1643800",
    "3617120",
    "3664840",
    "4438850",
    "4450440",
    "4656880",
    "1839980",
    "4253280",
    "4253020",
    "3692670",
    "3018500",
    "3975250",
    "3703750",
    "4311980",
    "3562370",
    "3489070",
    "2482980",
    "3223030",
    "4028760",
    "3424940",
    "4006300",
    "3398670",
    "3624840",
    "1966400",
    "2837590",
    "3538440",
    "2073330",
    "3448130",
    "2720230",
    "1812250",
    "3851280",
    "4686060",
    "3434420",
    "3166130",
    "4100770",
    "3973590",
    "2757950",
    "4381390",
    "4632310",
    "2097950",
    "4286510",
    "3605570",
    "3383610",
    "3581900",
    "1438450",
    "3907260",
    "2614840",
    "3291120",
    "2621770",
    "4351990",
    "2406810",
    "4142360",
    "4414490",
    "3732610",
    "1355000",
    "4131100",
    "4057180",
    "2794730",
    "3856780",
    "3711540",
    "3961090",
    "3001110",
    "4225110",
    "3045690",
    "4232750",
    "3908680",
    "4694460",
    "3136530",
    "4210100",
    "2944610",
    "1535810",
    "3805400",
    "3414020",
    "4268720",
    "3549760",
    "4232720",
    "3443710",
    "4889850",
    "5032440",
    "2416930",
    "3416360",
    "4862230",
    "2958730",
    "3970040",
    "4003260",
    "5217770",
    "3602990",
    "3507690",
    "3928180",
    "3946640",
    "4074760",
    "4841510",
    "3137050",
    "4732790",
    "4076590",
    "4097620",
    "4837550",
    "3005340",
    "4462980",
    "3119170",
    "4612510",
    "4303180",
    "4934940",
    "4307380",
    "4891420",
    "4522180",
    "4245400",
    "3674070",
    "3096460",
    "5037200",
    "4475970",
    "3116230",
    "4646650",
    "3855530",
    "4255640",
    "3041750",
    "2831170",
    "4143420",
    "3851680",
    "2559690",
    "3503300",
    "4655600",
    "4587710",
    "2836740",
    "1070500",
    "2271270",
    "3914400",
    "4458840",
    "4082490",
    "3724710",
    "3375490",
    "4444510",
    "4401370",
    "4180990",
    "4696610",
    "4733520",
    "4047160",
    "4611140",
    "3723750",
    "3976150",
    "3440260",
    "2809660",
    "2945150",
    "3784760",
    "2768420",
    "2415050",
    "4066780",
    "4263470",
    "2276040",
    "3482510",
    "3446430",
    "893710",
    "1858950",
    "3337660",
    "3655610",
    "3047510",
    "3036350",
    "3865480",
    "3656660",
    "3412620",
    "2840590",
    "2741780",
    "3257310",
    "3209920",
    "2544100",
    "2850490",
    "3011060",
    "3121470",
    "1822240",
    "2815500",
    "2163160",
    "2201150",
    "2939470",
    "2849980",
    "2607060",
    "1481910",
    "2604920",
    "2297650",
    "2158650",
    "1464220",
    "2161110",
    "1843110",
    "814880",
    "2128560",
    "1934800",
    "1688580",
    "1414020",
    "1299430",
    "1096060",
    "738860",
    "611710"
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
