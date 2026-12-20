---
title: "OSM Overpass MCP"
description: "An MCP server that lets AI agents run Overpass QL queries against OpenStreetMap and get raw or GeoJSON results."
---

## Description

A [Model Context Protocol](https://modelcontextprotocol.io) server that sits between AI agents and the
[Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) used by [Overpass Turbo](https://overpass-turbo.eu/),
because direct connections from AI are rejected. It exposes a single tool, `overpass_query`: an agent sends an
Overpass QL query and gets back the raw response or a GeoJSON `FeatureCollection`.

When Overpass is busy (HTTP 429, 502 or 504), the server waits and retries before it returns an error.
Results over 200,000 characters are refused.
You need an MCP client, such as claude.ai, Claude Desktop or Claude Code.

## Map view

In clients that support [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview), such as claude.ai and
Claude Desktop, results can be shown on a map. The query needs `[out:json]` and geometry in the output. Select a
feature to see its tags. Other clients, such as Claude Code, get a text result.

The screenshots below show claude.ai looking for 24/7 pharmacies in Saska Kępa, a neighbourhood of Warsaw. The
conversation was held in Polish; its text is translated into English in the first image.

![A claude.ai conversation, translated from Polish: the question, the Overpass query tool call with the map opened in another pane, and an answer naming one pharmacy open around the clock](../../../assets/osm-overpass-mcp-chat-en.png)

![The map view: pharmacies marked on an OpenStreetMap map of Warsaw, with a popup listing the tags of the selected one, including its name, address and opening hours](../../../assets/osm-overpass-mcp-map.png)

The map loads its libraries from `cdn.jsdelivr.net` and its tiles from `tile.openstreetmap.org`. Your client sends
these requests, so both services see your IP address, and the tile server learns which area you look at.

## Public server

No installation needed. Add the public server to Claude Code:

```bash
claude mcp add --transport http overpass https://osm-overpass-mcp.gander.tools/mcp
```

Other MCP clients use the URL `https://osm-overpass-mcp.gander.tools/mcp`. The server has no authentication and no availability
guarantee. Your queries pass through it, so do not put private data in them.

## Local installation

To run the server on your own computer (Node.js 26 or newer, or Bun with `bunx --bun` instead of `npx -y`):

```bash
claude mcp add overpass -- npx -y @gander-mcp/osm-overpass-mcp
```

It works over stdio or Streamable HTTP, and `OVERPASS_ENDPOINT` points it at another Overpass API instance.

## How to ask

Ask in plain language. You do not need to know Overpass QL: the model writes the query and calls `overpass_query`.
Name what you are looking for, where, and which details you want back. For example:

+ "Find pharmacies in Gdańsk"
+ "List the pharmacies in central Warsaw with their names and addresses."

## Documentation and source code

+ [Documentation](https://gander-mcp.github.io/osm-overpass-mcp/)
+ [gander-mcp/osm-overpass-mcp](https://github.com/gander-mcp/osm-overpass-mcp) (AGPL-3.0)
