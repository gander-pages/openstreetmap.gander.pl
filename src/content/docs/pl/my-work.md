---
title: Moje projekty
description: Projekty i narzędzia, które zrobiłem wokół danych OpenStreetMap.
---

## OSM Tagging Schema MCP Server

Serwer [Model Context Protocol](https://modelcontextprotocol.io), dzięki któremu asystenci AI mogą pracować ze
schematem tagowania OpenStreetMap: sprawdzać tagi, wyszukiwać wartości i presety oraz proponować poprawki.

Odpowiada na podstawie danych z [id-tagging-schema](https://github.com/openstreetmap/id-tagging-schema).
Nie odpytuje OpenStreetMap i nie ma w sobie AI: to asystent wywołuje jego narzędzia i interpretuje wyniki.
Nie ma własnego interfejsu użytkownika.

:::caution[Wersja koncepcyjna (proof of concept)]
Ma znane braki, na przykład w wykrywaniu przestarzałych tagów i w wyszukiwaniu. Co działa, a co nie, opisuje
[README](https://github.com/gander-mcp/osm-tagging-schema-mcp#what-works-and-what-doesnt) (po angielsku).
:::

:::note[Co dalej]
Trwają prace nad proof of concept nowej koncepcji tego serwera. Daty jeszcze nie ma.
:::

Dodanie do Claude Code:

```bash
claude mcp add --transport stdio osm-tagging-schema -- npx -y @gander-mcp/osm-tagging-schema-mcp
```

- Kod: [gander-mcp/osm-tagging-schema-mcp](https://github.com/gander-mcp/osm-tagging-schema-mcp)
- Napisany w TypeScripcie, licencja GPL-3.0.
