---
title: Organic Maps
description: Why I use Organic Maps, how it navigates on foot, by bike, by car and by public transport, and how you can help improve the map.
---

[Organic Maps](https://organicmaps.app/) is a free, open-source map and navigation app for Android and iOS. It works fully offline, has no ads, and does not track you. The maps come from OpenStreetMap, where roads, paths and buildings are added by volunteers, people like me. It works a bit like Wikipedia: anyone can add something of their own.

I recommend it to anyone who is tired of a map that needs a connection, an account and a pile of permissions just to show the way to the shop. And because the data is OpenStreetMap, anything wrong in the app can be fixed at the source.

## Why use it

- **Offline by default.** You download the regions you need once, and the app works without any network, in the mountains or abroad without roaming.
- **No tracking.** No ads, no analytics and no data collection. The project says so on its [GitHub page](https://github.com/organicmaps/organicmaps), and the source code lets you check.
- **Four ways to get around.** On foot, by bike, by car and by public transport, each with its own routing (see below). Hiking trails and recorded tracks are first-class citizens too.
- **Tracks and bookmarks.** Record a track, import GPX or KML files, and share them.
- **Editing built in.** Opening hours, a missing shop or a wrong name can be fixed from inside the app, and the change goes to OpenStreetMap.

## Navigation for everyone

Organic Maps plans routes for four ways of travelling:

- **On foot.** Walking routes can avoid stairs, ferries and difficult trails, and warn about steps, gates and lift gates on the way.
- **By bike.** Cycling has its own routing, with bike paths, and the option to avoid unpaved roads, ferries and stairs.
- **By car.** Turn-by-turn voice navigation with speed limits and alternate routes. It avoids tolls, unpaved roads, ferries and motorways on request, and works with Android Auto and CarPlay.
- **By public transport.** Since June 2026 the app plans trips by subway, light rail, bus and tram, with boarding stops, transfers and exits.

The avoidance options have a separate tab for each way of travelling. On the screenshot the interface is in Polish.

![Organic Maps navigation settings in Polish: three screens for car (avoid toll roads, unpaved roads, ferries and motorways), walking (avoid ferries, stairs and difficult trails) and bike (avoid unpaved roads, ferries and stairs)](../../assets/organic-maps-navigation-settings.png)

## Get started

1. Install it from [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), the [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/), or as an APK from [GitHub releases](https://github.com/organicmaps/organicmaps/releases).
2. Download the maps of your country or region while you are on Wi-Fi.
3. Open **Navigation settings** and choose what the router should avoid for each way of travelling.
4. Plan a route, or record a track on your next walk.

## Milestones: from 2021 to today

Organic Maps is young, and most of what makes it good for walkers and cyclists arrived in the last two years. The milestones below come from the [project news](https://organicmaps.app/news/).

- **2021: the start.** The app went live in June 2021, made by the founders of MAPS.ME, with no ads, no tracking and no registration.
- **2023: the first million users.** GPX import, a ruler tool, an outdoors map style and background voice directions arrived, and the project counted its first million users.
- **2024: the car and the trail.** Android Auto reached Google Play in January, followed by better elevation data, bookmark sorting and GPX export.
- **2025: planning and openness.** Planned routes can be saved as tracks, GeoJSON can be imported, and on iOS in the EU the app can be set as the default navigation app.
- **2026: pedestrians, cyclists and public transport.** In June came public transport routing, alternate routes, and warnings about steps and gates on foot and by bike. Later in the year came a CarPlay dashboard, selecting many bookmarks and tracks at once, route stop optimization, 3D terrain, and separate avoidance settings for driving, cycling and walking. In November the project passed 12 million installs. The latest Android release, [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android), lets pedestrians and cyclists avoid stairs and lets walkers avoid difficult trails.

## Why I fix the map myself

I am a volunteer, and I fix the map in my own time. Google Maps navigation in my area has serious errors. In one place it routed me toward a drop, along a path that does not exist. I tried to fix it and reported it with photos as documentation, and the navigation kept leading there anyway.

OpenStreetMap works differently: I corrected the roads and paths there myself, and the fix is on the map for everyone. Organic Maps does not lead me into a drop, because it uses that corrected data. You cannot do the same with a map you can only send reports to.

The same trip in both apps. Left: Google Maps. Right: Organic Maps.

![Two navigation screens in Polish for the same start and destination: Google Maps on the left and Organic Maps on the right](../../assets/organic-maps-vs-google-maps.png)

## Avoiding stairs

This is a feature people waited a long time for. I use it when I travel on holiday with a suitcase: I want a shortcut, but I do not want to risk stairs. With **Avoid stairs** switched on, the router finds another way.

The same walking route with stairs allowed on the left (7 min, 490 m) and with **Avoid stairs** on the right (10 min, 750 m). The router takes the longer way around.

![Two walking routes in Organic Maps between the same points: a shorter one over stairs on the left and a longer one avoiding them on the right](../../assets/organic-maps-avoid-stairs.png)

## How to help improve the map

Organic Maps is for using the map and fixing the odd mistake. If you want to do more, I recommend starting with [StreetComplete](https://streetcomplete.app/). It is a free app for Android and, since version 64.0, iOS. It finds missing data around you and shows it on the map as quests. Each quest is a simple question, for example whether a street is lit. You walk to the place, answer, and the answer goes to OpenStreetMap in your name, with no other editor needed. It is made for beginners, so you do not have to know any tags.

On the left, quests around me on the map. On the right, one of them.

![StreetComplete in Polish: a map full of quest pins on the left, and a quest asking in which direction a set of stairs goes up on the right](../../assets/streetcomplete-stairs-quest.png)

When you want to go further, the [iD editor](https://www.openstreetmap.org/edit) in the browser and [JOSM](https://josm.openstreetmap.de/) take more practice and persistence, but they are worth it. My [links page](/links) lists the other editors I use, including the expert edition of StreetComplete, [SCEE](https://github.com/Helium314/SCEE).
