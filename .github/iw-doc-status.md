# Instance Wrangler Documentation Status

> Last audited: December 23, 2026
> Docs version: 1.2.1 (branch `iw-docs-1.2`)
> Addon version: **1.2.1** (branch `feat/find-unlinked-xform`; 1.2.0 was never released, so 1.2.1 is the first 1.2 release)

This file tracks which pages are up to date and what still needs to be made.
The text of every page matches the 1.2.1 addon; what remains is media.

---

## Page Status Overview

| Page | File | Status | Notes |
|---|---|---|---|
| Version History | `iwversions.rst` | ✅ Up to date | 1.2.1 entry (first 1.2 release) includes the release fixes and Find Unlinked transformed copies / Find and Link |
| Getting Started | `usingtheaddon.rst` | ✅ Up to date | Extension install, updating, access points (header toolbar shown in `user_interface.gif`), preferences with Toolset Management image |
| Multi Transform | `multitransform.rst` | ⚠️ Media missing | Text complete, incl. Alt Reset on Set buttons and Bypass Children. No GIF for include toggles, Set button modifier keys or Bypass Children |
| Advanced Copy | `advancedcopy.rst` | ⚠️ Media missing | Beginner page: operators, merge options, common settings (Apply MT details in a dropdown), naming, collection, next steps. No GIF for Make Child |
| Targeting | `targeting.rst` | ⚠️ Media missing | Child of Advanced Copy: how targeting works, Selection / Set / Find target, Special Ops, with the 7 Target Mode videos. No GIF for Target Merge Mode |
| Multi Transform Patterns | `acdemos.rst` | ✅ Up to date | Child of Advanced Copy: 9 pattern videos with thumbnails and descriptions |
| Instance Management | `instancemanagement.rst` | ✅ Up to date | Category page: panel image, description, links to its 10 tool pages (nested in the sidebar) |
| Data Ops | `dataops.rst` | ✅ Up to date | Category page: panel image, description, links to its 4 tool pages (nested in the sidebar) |
| Apply Transforms | `applytransforms.rst` | ⚠️ Media missing | Ctrl / Selective Reset GIF (commented out) |
| Modifier Sync | `modifiersync.rst` | ✅ Up to date | |
| Apply Modifiers | `applymodifiers.rst` | ✅ Up to date | |
| Select Linked | `selectlinked.rst` | ✅ Up to date | |
| Link Selected | `linkselected.rst` | ✅ Up to date | Empty as active object now documented |
| Unlink | `unlink.rst` | ✅ Up to date | |
| Group Unlink | `groupunlink.rst` | ✅ Up to date | |
| Find Unlinked Duplicates | `findunlinked.rst` | ⚠️ Media missing | Text incl. Transformed Copies, Max Stretch and Find and Link (Ctrl). Overview GIF and YouTube video (both commented out); no GIF for Find and Link |
| Deactivate Selected | `deactivateselected.rst` | ✅ Up to date | |
| Select Children | `selectchildren.rst` | ✅ Up to date | |
| Cycle Data | `cycledata.rst` | ✅ Up to date | |
| Deep Rename | `deeprename.rst` | ✅ Up to date | |
| Deep Delete | `deepdelete.rst` | ✅ Up to date | |
| Copy Name | `copyname.rst` | ✅ Up to date | |
| Blender Menus | `blendermenus.rst` | ✅ Up to date | |

---

## Media Needed

Commented-out placeholders are already in the pages; uncomment them when the file is added.
Without a placeholder, add a new `.. figure::` (inside a `.. dropdown::` like the other animations).

| Feature | Page | Suggested filename | Placeholder in page | Priority |
|---|---|---|---|---|
| Find Unlinked Duplicates in action | `findunlinked.rst` | `findunlinked_overview.gif` | Yes | High |
| Find Unlinked Duplicates video | `findunlinked.rst` | YouTube embed | Yes | High |
| Advanced Copy Target Merge Mode flow | `targeting.rst` | `advancedcopy_targetmerge.gif` | No | High |
| Advanced Copy Make Child | `advancedcopy.rst` | `advancedcopy_makechild.gif` | No | Medium |
| Multi Transform include toggles (Pos/Rot/Scale) | `multitransform.rst` | `multitransform_includetoggles.gif` | No | High |
| Set button modifier keys (Ctrl Get / Alt Reset) | `multitransform.rst` | `multitransform_modifierkeys.gif` | No | High |
| Apply Transforms Ctrl (Selective Reset) | `applytransforms.rst` | `apply_transform_ctrl.gif` | Yes | Medium |
| Deactivate Selected (page has no image yet) | `deactivateselected.rst` | `deactivateselected.gif` | No | Low |
| Select Children (page has no image yet) | `selectchildren.rst` | `selectchildren.gif` | No | Low |
| Blender Menus (page has no image yet) | `blendermenus.rst` | `blendermenus.png` | No | Low |

---

## Keeping This Up to Date

- Every addon change that alters behaviour described in the docs needs a docs change on the
  addon's docs branch, and a line in the version's entry in `iwversions.rst` (bug fixes under **Fixes**).
- Every addon change gets its own version number (see "Versioning" in the addon's `DEVELOPMENT.md`),
  so each version after 1.2.1 (the first 1.2 release) gets its own entry in `iwversions.rst`.
- Site-wide changes (CSS, `conf.py`, root `index.rst`) go on `main` first, then `main` is merged
  into `iw-docs-1.2` and `GAT_Release`.
- Pages are grouped by addon panel. A new tool page goes in its category page (`advancedcopy.rst`,
  `instancemanagement.rst` or `dataops.rst`): both its hidden toctree (sidebar) and its visible list.
  Also add it under its category in the grouped **Pages** list of `instwrangler/index.rst`. A new
  top-level page (e.g. a new panel) goes in the hidden toctree of `instwrangler/index.rst` and its **Pages** list.
- Panel images use `:align: left` and `:class: iw-panel-image` (on phones they move above the text).
  Image file names must not contain spaces: reST drops them from the path and the build fails.

---

## General Writing Notes

- Keep the same RST formatting style as existing pages (section headings, `.. figure::`, `.. note::`, `:kbd:` roles).
- Use `.. important::` for destructive operation warnings (see `applymodifiers.rst` for example).
- Every new subsection should ideally have a GIF. Add image needs to the **Media Needed** table above.
