# openstreetmap.gander.pl

My OpenStreetMap work as [GanderPL](https://www.openstreetmap.org/user/GanderPL), in English (`/`) and Polish (`/pl`).
Built with [Astro Starlight](https://starlight.astro.build/) and the
[terminal theme](https://madlinux7.github.io/starlight-theme-terminal/), hosted on
[Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/).

## Run

Requires Node.js 26 (see `.nvmrc`).

```bash
npm ci
npm run dev
```

| Command           | Description                                      |
|-------------------|--------------------------------------------------|
| `npm run dev`     | Start the Astro dev server                       |
| `npm run build`   | Build the site into `dist/`                      |
| `npm run preview` | Serve `dist/` with Wrangler (build first)        |
| `npm run check`   | Type-check                                       |
| `npm test`        | Test the data aggregation                        |
| `npm run data`    | Refresh `src/data/stats.json` from the OSM API   |
| `npm run mapillary` | Refresh `src/data/mapillary.json` from the Mapillary API |

Restart `npm run preview` after a rebuild.

## Refresh data

```bash
npm run data
```

The script downloads the changeset list into `.cache/` (git-ignored) and writes aggregates to
`src/data/stats.json`, which is committed. The first run takes about a minute; later runs fetch only recent
changesets. Delete `.cache/` to download everything again.

Countries and voivodeships come from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)
boundaries (public domain), downloaded once (about 40 MB) into `.cache/`. Areas with fewer than 10 changesets
are not named (`MIN_AREA_CHANGESETS` in `scripts/aggregate.ts`).

Tag categories group the StreetComplete and SCEE quest types (`scripts/categories.ts`). When `npm run data`
warns about a missing quest type, add it there; until then it counts as "Other".

The [OSM API usage policy](https://operations.osmfoundation.org/policies/api/) says the API is meant for
editing. Keep the use light: one thread, an identifying User-Agent, no frequent full downloads.

Data © OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright).

### Privacy

This repository is public. Changesets show where the mapper has been, so:

- commit aggregates only: no coordinates, bounding boxes, changeset IDs or comments;
- no location finer than a voivodeship;
- nothing finer than a month, and never the current month;
- never commit `.cache/`.

`npm test` checks that the output contains none of these.

## Refresh Mapillary data

```bash
printf 'MAPILLARY_TOKEN=MLY|...\nMAPILLARY_USERNAME=...\n' > .env   # once; .env is git-ignored
npm run mapillary
```

The [Mapillary API](https://www.mapillary.com/developer/api-documentation) needs a client token: register an app
at [mapillary.com/dashboard/developers](https://www.mapillary.com/dashboard/developers) (read scope is enough) and
copy the app's **Access Token** (the client token, starts with `MLY|`). The App ID, Client secret and URLs are not
needed. Never commit the token. The Mapillary username is kept out of the repository and the site on purpose, so
it comes only from `MAPILLARY_USERNAME`.

The script pages through all public images of the user in `MAPILLARY_USERNAME` (2000 per request, one request per second) and writes
aggregates to `src/data/mapillary.json`, which is committed. The API has no statistics endpoint, so distance is
the sum of the steps between consecutive images of each sequence; steps longer than 1 km (`MAX_STEP_KM` in
`scripts/mapillary.ts`) count as GPS jumps. Areas use the same Natural Earth boundaries as the OSM data and need
at least 1 km to be named (`MIN_AREA_KM`).

Until the first run, `mapillary.json` holds the totals copied by hand from the Mapillary profile (`"source": "profile"`),
and the page shows only those.

The same privacy rules apply: no coordinates, image or sequence IDs, and nothing finer than a year or a voivodeship.
Imagery © Mapillary contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) (see the [Mapillary terms](https://www.mapillary.com/terms)).

## Deploy

```bash
npm run build
npm run deploy:prod
```

`cloudflare.config.ts` attaches the Worker to `openstreetmap.gander.pl` as a custom domain. If that hostname already
has a DNS record, delete it before the first deploy.

### Redirect `osm.gander.pl`

A Cloudflare Redirect Rule sends the alias to the canonical domain with a 301, keeping path and query.
In the dashboard, select the `gander.pl` zone.

1. **DNS > Records > Add record**: type `AAAA`, name `osm`, IPv6 address `100::`, proxy status **Proxied**.
2. **Rules > Overview > Create rule > Redirect Rule**.
3. Rule name: `osm to openstreetmap`.
4. **When incoming requests match**: **Custom filter expression**. Field `Hostname`, operator `equals`,
   value `osm.gander.pl`.
5. **Then**: type `Dynamic`, expression `concat("https://openstreetmap.gander.pl", http.request.uri.path)`,
   status code `301`, **Preserve query string** enabled.
6. **Deploy**.

Check it:

```bash
curl -sI 'https://osm.gander.pl/pl/mapillary?a=1' | grep -iE '^(HTTP|location)'
```

Expected: status `301` and `location: https://openstreetmap.gander.pl/pl/mapillary?a=1`.

## Analytics

[Medama](https://oss.medama.io/), self-hosted. The Worker (`worker/index.js`) appends the tracker to the
`<head>` of every HTML page, including 404, on the production hostname only (`openstreetmap.gander.pl`):
the tracker has no domain filter of its own.

| Variable     | Value in `cloudflare.config.ts`           |
|--------------|-------------------------------------------|
| `MEDAMA_SRC` | `https://medama.gander.tools/script.js`   |

It is a runtime variable of the Worker, so the build does not see it. Without it no tracker is added.
A deploy deletes plain-text dashboard variables (there is no `keep_vars`): keep a value that is not in
`cloudflare.config.ts` as a secret.

The session recorder (`https://mws03-53341.wykr.es/recorder.js`, `RECORDER_TAG` in `worker/index.js`) is appended the same way, on the production hostname only. It needs no variable.

Tracked (`src/components/Footer.astro`):

- page views, with `section` and `lang` properties;
- clicks on links (without query strings), social icons, buttons and collapsible groups;
- theme and language changes.

Form values and search terms are not sent as event properties.

Enable **Click Events** and **Page View Events** in the Medama tracker settings.

Every page shows a privacy notice bar (`src/components/Footer.astro`). Its text is in
`src/content/i18n/{en,pl}.json` (`privacyNotice.*`). Check that the claim still holds when adding a tracker,
cookie or embed.

## License

[MIT](LICENSE)
