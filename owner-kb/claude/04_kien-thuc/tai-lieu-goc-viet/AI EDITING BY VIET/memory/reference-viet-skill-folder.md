---
name: reference-viet-skill-folder
description: Where Việt keeps exported skills/memory (G:\Duc Viet\MagentX\skill ai\ai editing) and where they are staged
metadata:
  node_type: memory
  type: reference
  originSessionId: 5cfa973b-28dd-4504-ba28-38698422f634
  modified: 2026-11-08T12:53:27.685Z
---

Việt keeps his AI-editing skills and the exported memory in `G:\Duc Viet\MagentX\skill ai\ai editing`.
- That folder is outside the session's allowed working directory. Stage the export in `G:\Duc Viet\CLAUDE CODE\export\ai editing\` first.
- Then copy it across only after he runs `/add-dir`, or give him a `!` robocopy command to run himself.

The live copy Claude Code actually loads is `G:\Duc Viet\CLAUDE CODE\.claude\skills\<skill>`. After you change a skill, re-export it.

See [[project-typography-skill]].
