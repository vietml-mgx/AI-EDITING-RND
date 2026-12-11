---
name: project-typography-skill
description: "Skill /viet-typo-capcut v2 (finalised 2026-11-08) — CapCut typo from auto captions + Việt's presets; full control of the named project; open items"
metadata:
  node_type: memory
  type: project
  originSessionId: 5cfa973b-28dd-4504-ba28-38698422f634
  modified: 2026-11-08T13:11:23.574Z
---

On 2026-11-08 Việt finalised ("CHỐT") the skill `viet-typo-capcut` at `G:\Duc Viet\CLAUDE CODE\.claude\skills\viet-typo-capcut`. A copy is exported to `G:\Duc Viet\MagentX\skill ai\ai editing`.
- **How it is invoked:** `/viet-typo-capcut <project> [notes]`, or "DỰNG TYPO: <project>". The command itself is his permission: run the whole pipeline in-session without asking for step approvals. He keeps editing OTHER CapCut projects in parallel.
- **Scope:** typography only. Motion graphics, SFX and Whisper are dropped. The project already has footage plus CapCut auto captions; timing comes from those captions (`read_captions.js`).
- **Presets:** "drag" his My Preset presets by name, using them as he made them. He will keep adding presets; the built-in `main`/`sec` templates are the default.
- **Output:** a new timeline that is a full copy of the caption timeline (nested compounds included, captions removed) plus text tracks.
- **Install:** `install_typo.ps1` is additive only, keeps a ledger and writes a rollback script.

**Why:** he wants to just name a project and get his own POUND style typography, built from his presets, while he works on something else.

**How to apply:**
- Touch only the named project. The preset library is read-only.
- If access is blocked, point him to `work\SETUP-QUYEN.md`. The classifier forbids Claude editing settings.json, so he must copy `settings.new.json` himself and then restart the session.
- Open items:
  - `PX_PER_UNIT=6.4` still needs calibrating from a screenshot.
  - The auto-caption `words` timing format is untested on a real caption project.
  - Timeline 03 has not yet been confirmed to open in CapCut.

See [[user-viet-editor]] and [[reference-viet-skill-folder]].
