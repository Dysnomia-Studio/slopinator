SELECT "SteamAppId"
FROM public."Apps"
WHERE "Type" NOT IN ('unknown', 'demo', 'dlc', 'beta', 'music', 'video', 'config', 'series', 'advertising', 'hardware', 'episode', 'guide', 'media')
AND "SteamAppId" < '7905951'
ORDER BY 1 ASC