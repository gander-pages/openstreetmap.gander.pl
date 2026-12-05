---
title: "OSM Overpass MCP"
description: "An MCP server that lets AI agents run Overpass QL queries against OpenStreetMap and get raw or GeoJSON results."
---

## Description

A [Model Context Protocol](https://modelcontextprotocol.io) server that sits between AI agents and the
[Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API) used by [Overpass Turbo](https://overpass-turbo.eu/),
because direct connections from AI are rejected. It exposes a single tool, `overpass_query`: an agent sends an
Overpass QL query and gets back the raw response or a GeoJSON `FeatureCollection`.

When Overpass rate limits a request, the server waits and retries before it returns an error.
It has no user interface, so you need an MCP client such as Claude Code.

## Installation

Add the server to Claude Code:

```bash
claude mcp add --transport stdio osm-overpass -- npx -y @gander-mcp/osm-overpass-mcp
```

## Source code

+ [gander-mcp/osm-overpass-mcp](https://github.com/gander-mcp/osm-overpass-mcp) (AGPL-3.0)
