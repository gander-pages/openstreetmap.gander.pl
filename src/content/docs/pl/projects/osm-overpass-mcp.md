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
Nie ma interfejsu użytkownika, więc potrzebny jest klient MCP, np. Claude Code.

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
