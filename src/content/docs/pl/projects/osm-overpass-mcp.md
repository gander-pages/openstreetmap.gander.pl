---
title: "OSM Overpass MCP"
description: "Serwer MCP, który pozwala agentom AI wykonywać zapytania Overpass QL do OpenStreetMap i zwraca surową odpowiedź lub GeoJSON."
---

## Opis

Serwer [Model Context Protocol](https://modelcontextprotocol.io), który pośredniczy między agentami AI a
[Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API), z którego korzysta
[Overpass Turbo](https://overpass-turbo.eu/), ponieważ bezpośrednie połączenia od AI są odrzucane.
Udostępnia jedno narzędzie, `overpass_query`: agent wysyła zapytanie Overpass QL i dostaje surową odpowiedź
albo `FeatureCollection` w formacie GeoJSON.

Gdy Overpass jest przeciążony (HTTP 429, 502 lub 504), serwer czeka i ponawia próbę, zanim zwróci błąd.
Wyniki dłuższe niż 200 000 znaków są odrzucane.
Potrzebny jest klient MCP, np. claude.ai, Claude Desktop lub Claude Code.

## Podgląd na mapie

W klientach obsługujących [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview), takich jak claude.ai
i Claude Desktop, wyniki można zobaczyć na mapie. Zapytanie musi mieć `[out:json]` i zwracać geometrię. Wybierz
obiekt, aby zobaczyć jego tagi. Inne klienty, np. Claude Code, dostają wynik tekstowy.

Zrzuty ekranu poniżej pokazują claude.ai odpowiadający na pytanie „znajdź apteki całodobowe na Saskiej Kępie”.

![Rozmowa w claude.ai: pytanie, wywołanie narzędzia Overpass query z mapą otwartą w osobnym panelu i odpowiedź wskazująca jedną aptekę całodobową](../../../../assets/osm-overpass-mcp-chat.png)

![Podgląd na mapie: apteki zaznaczone na mapie OpenStreetMap w Warszawie i dymek z tagami wybranej, m.in. nazwą, adresem i godzinami otwarcia](../../../../assets/osm-overpass-mcp-map.png)

Mapa pobiera biblioteki z `cdn.jsdelivr.net`, a kafelki z `tile.openstreetmap.org`. Te żądania wysyła Twój klient,
więc obie usługi widzą Twój adres IP, a serwer kafelków dowiaduje się, jaki obszar oglądasz.

## Publiczny serwer

Nie trzeba niczego instalować. Dodaj publiczny serwer do Claude Code:

```bash
claude mcp add --transport http overpass https://osm-overpass-mcp.gander.tools/mcp
```

Inne klienty MCP używają adresu `https://osm-overpass-mcp.gander.tools/mcp`. Serwer nie ma uwierzytelniania i nie gwarantuje
dostępności. Zapytania przez niego przechodzą, więc nie umieszczaj w nich prywatnych danych.

## Instalacja lokalna

Aby uruchomić serwer na własnym komputerze (Node.js 26 lub nowszy albo Bun z `bunx --bun` zamiast `npx -y`):

```bash
claude mcp add overpass -- npx -y @gander-mcp/osm-overpass-mcp
```

Działa przez stdio lub Streamable HTTP, a `OVERPASS_ENDPOINT` kieruje go na inną instancję Overpass API.

## Jak pytać

Pytaj zwykłym językiem. Nie musisz znać Overpass QL: model sam pisze zapytanie i wywołuje `overpass_query`.
Napisz, czego szukasz, gdzie i jakie szczegóły chcesz dostać. Na przykład:

+ „Znajdź apteki w Gdańsku”
+ „Wypisz apteki w centrum Warszawy z nazwami i adresami.”

## Dokumentacja i kod źródłowy

+ [Dokumentacja](https://gander-mcp.github.io/osm-overpass-mcp/)
+ [gander-mcp/osm-overpass-mcp](https://github.com/gander-mcp/osm-overpass-mcp) (AGPL-3.0)
