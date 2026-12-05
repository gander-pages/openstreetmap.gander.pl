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

Gdy Overpass ogranicza liczbę zapytań, serwer czeka i ponawia próbę, zanim zwróci błąd.
Nie ma interfejsu użytkownika, więc potrzebny jest klient MCP, np. Claude Code.

## Instalacja

Dodaj serwer do Claude Code:

```bash
claude mcp add --transport stdio osm-overpass -- npx -y @gander-mcp/osm-overpass-mcp
```

## Kod źródłowy

+ [gander-mcp/osm-overpass-mcp](https://github.com/gander-mcp/osm-overpass-mcp) (AGPL-3.0)
