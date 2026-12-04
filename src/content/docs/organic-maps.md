---
title: Organic Maps
description: Why I use Organic Maps, how to set it up for walking and cycling, and how to fix the map, starting with stairs.
---

[Organic Maps](https://organicmaps.app/) is a free, open-source map and navigation app for Android and iOS. It works fully offline, has no ads, and does not track you. The maps come from OpenStreetMap, so every road, path and staircase in the app was drawn by a volunteer who walked there or traced it from an aerial photo.

I recommend it to anyone who is tired of a map that needs a connection, an account and a pile of permissions just to show the way to the shop. And because the data is OpenStreetMap, anything wrong in the app can be fixed at the source.

## Why use it

- **Offline by default.** You download the regions you need once, and the app works without any network, in the mountains or abroad without roaming.
- **No tracking.** No ads, no analytics and no data collection. The project says so on its [GitHub page](https://github.com/organicmaps/organicmaps), and the source code lets you check.
- **Navigation for cars, on foot and by bike.** Cycling has its own routing, with bike routes, and the option to avoid unpaved roads, ferries and stairs. Hiking trails and recorded tracks are first-class citizens too.
- **Tracks and bookmarks.** Record a track, import GPX or KML files, and share them.
- **Editing built in.** Opening hours, a missing shop or a wrong name can be fixed from inside the app, and the change goes to OpenStreetMap.

## Get started

1. Install it from [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), the [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/), or as an APK from [GitHub releases](https://github.com/organicmaps/organicmaps/releases).
2. Download the maps of your country or region while you are on Wi-Fi.
3. Open **Navigation settings** and choose what the router should avoid for each way of travelling.
4. Plan a route, or record a track on your next walk.

## What is new in the December release

The Android release [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android) matters most to people who walk and ride a bike:

- avoid stairs when walking or cycling, and cyclists can also avoid unpaved roads,
- walking routes mark difficult trails, so you can choose to avoid them,
- pick a starting point on the map or the elevation chart, and follow a saved track in either direction,
- improved address search in the US and Canada, and faster search everywhere,
- improved track recording and GPS recovery, Android Auto fixes, and smoother map animations,
- OpenStreetMap data as of December 2.

The avoidance options have a separate tab for each way of travelling: car, walking and bike. On the screenshots the interface is in Polish.

![Organic Maps navigation settings in Polish: three screens for car (avoid toll roads, unpaved roads, ferries and motorways), walking (avoid ferries, stairs and difficult trails) and bike (avoid unpaved roads, ferries and stairs)](../../assets/organic-maps-navigation-settings.png)

## How it got here: 2026 releases

Most of what makes Organic Maps good for walkers and cyclists arrived this year. Dates are the month of the update, from the [project news](https://organicmaps.app/news/):

- **June.** Public transport routing by subway, light rail, bus and tram. Alternate routes: besides the fastest route, the app also shows the shortest one. Walking and cycling routes warn about steps, gates and lift gates along the way. Any colour for bookmarks, and an experimental satellite imagery layer.
- **July.** Route warnings (tolls, ferries, unpaved roads, steps) are shown for every alternate route, and handling of dead ends and of start and finish points on restricted roads improved.
- **August.** Hide individual tracks on the map, delete, move and recolour many bookmarks and tracks at once, a CarPlay dashboard, and readable share links. The map also got bird hides and natural arches.
- **September.** A setting to optimize the order of intermediate route stops, better alternate routes, and intermittent water shown with its own pattern.
- **November.** 3D terrain, ocean depths and contour lines in metres or feet. Import and display of KML, KMZ and GeoJSON areas, direction arrows on tracks, a button to reverse a route with all its stops, and separate avoidance settings for driving, cycling and walking. On Android: full-screen public transport directions with boarding stops, transfers and exits, a redesigned speed limit display, a home screen widget for recording tracks, and altitude relative to mean sea level.
- **December.** Avoiding stairs, as described above.

Notice the order. In June the app began to warn about steps on a walking or cycling route, and six months later it can avoid them. Both depend on the same OpenStreetMap data.

## Why I fix the map myself

Google Maps navigation in my area has serious errors. In one place it routed me toward a drop, along a path that does not exist. I tried to fix it and reported it with photos as documentation, and the navigation kept leading there anyway.

OpenStreetMap works differently: I corrected the roads and paths there myself, and the fix is on the map for everyone. Organic Maps does not lead me into a drop, because it uses that corrected data. You cannot do the same with a map you can only send reports to.

The same trip in both apps. Left: Google Maps. Right: Organic Maps.

![Two navigation screens in Polish for the same start and destination: Google Maps on the left and Organic Maps on the right](../../assets/organic-maps-vs-google-maps.png)

## Stairs are only as good as the data

Organic Maps does not know where the stairs are. It knows what OpenStreetMap says, and a staircase is there only if somebody mapped it, as a way tagged [`highway=steps`](https://wiki.openstreetmap.org/wiki/Tag:highway=steps). Where nobody did, the router happily sends you up the stairs, and "avoid stairs" cannot help.

Here is what it does when the stairs are on the map. A walking route between the same two points, with stairs allowed on the left (7 min, 490 m) and with **Avoid stairs** switched on the right (10 min, 750 m). The router takes the longer way around.

![Two walking routes in Organic Maps between the same points: a shorter one over stairs on the left and a longer one avoiding them on the right](../../assets/organic-maps-avoid-stairs.png)

I have to admit that I haven't added stairs to the map for a long time. Now I have a reason to: the setting is only useful if the stairs are on the map.

### How to map stairs

1. Pick a place you know well, such as your daily route.
2. Check whether the stairs you use are on the map. If not, draw a way along them and tag it `highway=steps`.
3. Add what you can see:
   - `step_count=*`: the number of steps,
   - `handrail=yes` or `no`: whether there is a handrail,
   - `ramp=yes`: there is a ramp next to the stairs,
   - `incline=up` or `down`: the direction of the way relative to the slope, if you know it.
4. Save the changes with a short comment. Your edit shows up in Organic Maps with the next map update.

Simple points are easy to fix in the Organic Maps editor, but ways are easier to draw in the [iD editor](https://www.openstreetmap.org/edit) in a browser. The [OSM wiki page](https://wiki.openstreetmap.org/wiki/Tag:highway=steps) lists every optional tag, and my [links page](/links) has the other editors I use.

The more people use a map, the more mistakes they find, and the more people fix them, the better the map becomes for everyone, including the next person who selects "avoid stairs".

## An easier way to improve the map: StreetComplete

Organic Maps is for using the map and fixing the odd mistake. For improving the data systematically, [StreetComplete](https://streetcomplete.app/) is a better fit. It is a free surveyor app for Android and, since version 64.0, iOS. It finds missing data around you and shows it on the map as quests. You walk to the place, answer a simple question, for example whether a street is lit, and the answer goes to OpenStreetMap in your name, with no other editor needed. It is made for beginners, so you do not have to know any tags.

Its overlays also let you review whole layers, such as surfaces, sidewalks and bike paths, which are exactly what walking and cycling routing relies on. There is even a quest for stairs that asks which way they go up. It does not draw new ways, so a missing staircase is still a job for the iD editor, but once the stairs are on the map, a daily walk with StreetComplete fills in the details around them. The expert edition, [SCEE](https://github.com/Helium314/SCEE), is on my [links page](/links) together with the other editors.

On the left, quests around me on the map. On the right, one of them: which way do these stairs go up?

![StreetComplete in Polish: a map full of quest pins on the left, and a stairs quest asking in which direction the stairs go up on the right](../../assets/streetcomplete-stairs-quest.png)
