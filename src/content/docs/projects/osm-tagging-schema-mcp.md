---
title: OSM Tagging Schema MCP
description: An MCP server that gives AI assistants tools for the OpenStreetMap tagging schema.
---

A [Model Context Protocol](https://modelcontextprotocol.io) server that lets AI assistants work with the
OpenStreetMap tagging schema: validate tags, look up values and presets, and suggest improvements.

It answers from the data in [id-tagging-schema](https://github.com/openstreetmap/id-tagging-schema).
It does not query OpenStreetMap and has no AI inside: the assistant calls its tools and interprets the results.
It has no user interface of its own.

:::caution[Proof of concept]
It has known gaps, for example in detecting deprecated tags and in search. The
[README](https://github.com/gander-mcp/osm-tagging-schema-mcp#what-works-and-what-doesnt) lists what works
and what does not.
:::

:::note[What is next]
Work is under way on a proof of concept of a new approach to this server. No date yet.
:::

Add it to Claude Code:

```bash
claude mcp add --transport stdio osm-tagging-schema -- npx -y @gander-mcp/osm-tagging-schema-mcp
```

- Source: [gander-mcp/osm-tagging-schema-mcp](https://github.com/gander-mcp/osm-tagging-schema-mcp)
- Written in TypeScript, licensed under GPL-3.0.
