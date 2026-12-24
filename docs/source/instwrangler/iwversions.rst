Version History
===============

.. _version_1_2_1:

Version 1.2.1
-------------

A major feature release adding new access points, new operators, and significant improvements across existing tools.

Multi Transform
^^^^^^^^^^^^^^^

* **Include toggles (Pos / Rot / Scale):** Control which transform types are affected by **Set All** and Advanced Copy's **Apply Multi Transform**.
* **Modifier keys on Set buttons:** :kbd:`Ctrl` reads the active object's transform into the value fields. :kbd:`Alt` resets the selected objects' transforms, to the world origin or (with **Relative** on) to their parent.
* **Modifier keys on axis/column toggles:** :kbd:`Shift` rounds, :kbd:`Ctrl` inverts (sign flip), :kbd:`Alt` resets the associated values.
* **Bypass Children toggle:** When a parent and its children are both selected, Set only transforms the parent and the children follow it. On by default; an icon button next to Active Leads turns it off. With it off, Absolute position puts every selected object on the world coordinate, children included.
* **Active Leads with a nested active object:** the active object leads also when it is a child of another selected object.
* **Right-click menus on the buttons:** The Set buttons (Get / Reset) and the X / Y / Z and Pos / Rot / Scale toggles (Round / Invert / Reset) offer their modifier-key functions in their right-click menu, with the key shown.
* **Redo / F9 panel:** Axis toggles, include toggles, and values are now recorded for post-run adjustment.

Advanced Copy
^^^^^^^^^^^^^

* **Target Merge Mode:** Nominate an existing object as a target; Merged Copy replaces its data-block in-place and updates all linked instances automatically.
* **Auto Target (Search):** Search for a target by name or pattern instead of manually setting one. Supports plain text, ``*`` (source name placeholder), and ``%`` (wildcard).
* **Selection Target:** Use the active object's hierarchy as the source and every other selected hierarchy as a target, enabling batch in-place replacement in one operation.
* **Apply Multi Transform** now respects the Pos / Rot / Scale include toggles.
* **Redo / F9 panel:** All Advanced Copy settings are now recorded for post-run adjustment.
* **Wildcard repetition prevention:** Duplicate prefixes or suffixes in the resolved name are automatically dropped.
* **Skip Active guard:** When Skip Active would leave nothing to copy, a confirmation offers to run the copy with Skip Active turned off.
* **Make Child (new):** Parents each new copy to the object it was copied from, without moving it. With Clear Parents, every copy becomes a direct child of its own original; merged results go under the active object.
* **Consistent Multi Transform:** In every copy mode, the copies now come out as if Multi Transform had been run on the originals before copying, including Active Leads and Bypass Children. Merged Copy now transforms the pieces before joining instead of the merged result afterwards.
* **Apply Multi Transform with a target:** No longer greyed out; it transforms the copied children while the copy sits on the target.
* **Placement on targets:** The active object's copy is what lands on the target, in every target mode. Targeted copies take the whole selected hierarchy of the active object as the source.
* **Selection gaps:** A selected object whose parent isn't selected is copied as part of the hierarchy of its highest selected ancestor, in every mode.
* **H Merge:** The origin of each result is the active object if it is in that group (the root still gives the name). Skip Active only leaves out the active object, instead of every group's root.
* **Faster Merged Copy and H Merge:** About twice as fast on heavy scenes, so repeating them (:kbd:`Shift+R`) is smoother. The results are the same.

Apply Transforms
^^^^^^^^^^^^^^^^

* **Ctrl — Selective Reset:** Resets the toggled transform channels on non-leader instances in the group.
* **Hidden instance handling:** Instances that are hidden or in excluded collections are temporarily revealed to complete the apply, then hidden again. Instances that only exist in another scene are reported with a clear message instead of being skipped silently.

Instance Management (new operators)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

* **Find Unlinked Duplicates:** Scans the scene for objects sharing the same geometry as the selection but not currently linked to them. Matching objects are added to the selection, ready for **Link Selected**. UV, material, and attribute comparisons are individually toggleable.
* **Find Unlinked finds transformed copies:** Copies that were moved, rotated or scaled and then had their transforms applied are found too, including non-uniform scale (up to **Max Stretch** in the redo/F9 panel, default 1.33), copies applied on objects with non-uniform scale, flat meshes, and parts that were joined into another mesh and separated again (any vertex order). On by default (**Xform**, the axes icon next to Find Unlinked, also in the redo/F9 panel). See :ref:`findunlinked-transformed`.
* **Find and Link (Ctrl):** :kbd:`Ctrl` + click **Find Unlinked** links the found objects to the active object's data in one step, keeping their geometry and children in place. If their modifiers differ, a popup asks whether to keep, remove or sync them. See :ref:`findunlinked-link`.
* **Deactivate Selected:** Clears the active object slot without affecting the current selection. :kbd:`Ctrl` also removes the previously active object from the selection.
* **Select Children:** Additively selects all recursive children of every selected object, across multiple hierarchies at once. :kbd:`Ctrl` walks up to the root ancestor first, then selects the full subtree.
* **Link Selected with an Empty:** When the active object has no data-block to share (e.g. an Empty), the selected objects are replaced by copies of it, keeping their name, transform, parent and children.

Data Ops (renamed from Data Cycler)
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

* **Toolset renamed** from Data Cycler to **Data Ops** to reflect its expanded scope.
* **Deep Rename (new):** Renames selected objects and their underlying datablocks simultaneously using a pattern with ``*`` (original name) and ``#`` / ``##`` / ``###`` (index) tokens.
* **Deep Delete (new):** Deletes selected objects and removes any orphaned datablocks. :kbd:`Ctrl` also deletes all other objects in the scene sharing the same datablocks.

New Access Points
^^^^^^^^^^^^^^^^^

* **Popup Menu (:kbd:`Ctrl+Y`):** A floating popup with all toolsets, accessible anywhere in the 3D Viewport.
* **Right-Click Context Menus:** All major operators are available in the Object Mode right-click menu. The Edit Mode menu holds the tools that are safe while editing: Unlink (stays in Edit Mode), Select Linked and Copy Name.
* **Header Toolbar:** An IW logo button in the tool header toggles inline icon buttons; each opens a popover panel for its toolset.
* **Help links:** A **?** button at the right of each toolset header opens its page of this documentation (hide them with **Show Help Buttons** in the preferences). Right-click any Instance Wrangler button or setting and choose **Online Manual** (or hover and press :kbd:`F1`) to open the page and section that explains it.

Preferences
^^^^^^^^^^^

* **Toolset visibility and ordering:** Control show/hide in the N-panel and popup, display order, and default expanded state per toolset.
* **Custom icons:** Each toolset has a dedicated icon used throughout the UI.

Fixes
^^^^^

* **Get rotation** (:kbd:`Ctrl`-click and right-click Get) now works for objects using quaternion or axis-angle rotation, instead of returning 0.
* **Unlinked Copy** always gives copies their own data, even when Blender's *Preferences > Editing > Duplicate Data* would share it, and no longer renames the original's data.
* **Link Selected** keeps the full transform of replaced objects and their children, in any rotation mode.
* **Find Unlinked (Attr)** ignores Blender's internal attributes and UV maps, so identical meshes are no longer missed.
* **Find Unlinked** finds duplicates whose vertices are stored in a different order (e.g. the same asset built or imported in a different way), ignores tiny float differences, and is much faster on heavy meshes.
* **Advanced Copy with a target** no longer stops halfway when a target's child is in an excluded collection.
* **Include Children with a target** is much faster on large scenes (100 targets with 20 children: seconds instead of minutes). Children that share a mesh keep sharing one new mesh in unlinked copies, like :kbd:`Shift+D`.
* **Linked / Unlinked / Merged Copy** name each copy after its own original, also when objects are in several collections (before, names like ``*_copy`` could be swapped between copies).
* **Manual target** stays set when it is renamed, after a target copy, and after undoing one.
* **Copying onto a non-mesh manual target** could crash Blender afterwards; fixed.
* **Merged Copy and H Merge with metaballs** no longer fail with an error. The copied metaballs form their own surface and no leftover metaball data is kept.
* **Apply Transforms** returns to Local View after applying, instead of leaving it.
* **Cycle Data** now cycles NURBS curves (e.g. *Path*) together with other curves instead of with surfaces.
* **Cycle Data** and **Deep Delete** support Grease Pencil objects in Blender 4.3–4.5.
* The right-click Set / Get / Round / Invert / Reset items only appear on Instance Wrangler's own value fields, not on Blender fields with the same name.

.. _version_1_1_30:

Version 1.1.30
--------------

*Released: February 1, 2026*

This is the latest stable release of the **Instance Wrangler** addon. This version provides a complete toolkit for advanced instance and transform management directly in the 3D Viewport.

Key Features
^^^^^^^^^^^^

**Multi Transform**
   * Precisely edit Position, Rotation, and Scale for multiple objects at once using an intuitive, axis-driven grid.
   * Use **Standard Mode** for simple absolute or relative changes to each object.
   * Use the powerful **Active Leads Mode** to treat the active object as a "fake parent," allowing you to transform an entire selection as a single, cohesive group.

**Advanced Copy**
   * **Merged Copy:** Creates a single, clean, joined mesh from a diverse selection of objects, with advanced control over the final pivot point and parenting.
   * **Linked Copy:** Creates new linked duplicates with powerful options for offsetting and preserving or clearing parent-child hierarchies.
   * **Unlinked Copy:** Creates independent copies (Shift+D style) while utilizing the full suite of placement and hierarchy options.
   * **Apply Multi-Transform:** Advanced Copy can directly utilize the Multi Transform values for positioning and scaling new copies.
   * **Skip Active:** Lets you use the active object as a pivot reference without duplicating it in the final result.

**Instance Management**
   * A comprehensive suite of tools for managing linked duplicates:
   * **Modifier Sync:** Sync modifier stacks from a leader object to its instances, either globally or limited to a selection.
   * **Apply Modifiers:** A robust tool that bakes modifiers by converting objects to meshes, while intelligently handling instance groups.
   * **Apply Transforms:** Solves a core Blender limitation by allowing you to apply transforms to instanced objects without breaking their data links.
   * **Link/Unlink Tools:** Includes a powerful **Link Selected** operator that can convert object types on the fly, and two unlinking operators (**Make Single User** and **Make Group Unique**) for breaking links individually or as a group.

**Data Cycler**
   * Rapidly audition different assets or LODs in-place with the **Cycle Data** (**Next/Prev**) and **Randomize Data** tools.
   * Use the **Filter** field to instantly narrow down the list of available data-blocks to cycle through.
