.. _targeting:

=========
Targeting
=========

With **Use Target** on, :doc:`advancedcopy` places or merges your copies into existing objects instead of creating new ones next to the source. Use it to swap placeholders for finished assets, update every instance of an asset at once, or replace parts of a hierarchy.

How Targeting Works
-------------------

The **Use Target** toggle (checkbox) enables or disables targeting. When disabled, all copy operations work directly on the selection without any target object.

When targeting is enabled, three target mode icons appear:

* **Select Icon** — **Selection** mode (left)
* **Eyedropper** — **Manual (Set Target)** mode (center)
* **Magnifying Glass** — **Find** mode (right)

**What is copied and where it lands** (all three target modes):

* **Source:** the active object's hierarchy — the root of its selected hierarchy, plus the selected objects below it (with :ref:`Include Children <hierarchy>`, all objects below it).
* **Placement:** the copy of the **active object** lands on the target, and the rest of the copied hierarchy keeps its offset from it. If the active object is the root, the root lands on the target; if it is a child, that child lands on the target.
* **Target's children:** whenever children are copied, the target's own children are replaced by them. When only the root is copied, the target keeps its children (see `Replace Parents`_).
* **Apply Multi Transform** stays available with a target and transforms the copied children (see :ref:`Apply Multi Transform <transformation>`).

Selection Target
----------------

In **Selection** target mode, the active object's hierarchy is treated as the **source**; all other selected hierarchies are treated as **targets**. Select multiple separate hierarchies, keep one as the active object, and run the copy operation — the result replaces each target hierarchy in-place at its position.

**Per-Operator Behavior:**

* **Linked Copy:** Creates a new linked copy of the source. Each target hierarchy is removed and replaced with that copy at the target's position, rotation, and scale.
* **Unlinked Copy:** Creates a new unlinked copy of the source. Each target hierarchy is removed and replaced with that copy.
* **Merged Copy:** **Not available** in this mode. Use :ref:`H Merge <H Merge>` instead.
* **H Merge:** The source hierarchy is preserved (not merged). A merged copy of the source is created and placed at each target's world position; the source hierarchy remains in place.

**Self-target:** If only one hierarchy is selected (no other targets), the selection is treated as a self-target:

* **Linked/Unlinked Copy:** Same as `Find Target (Search)`_ with an empty search — all other instances sharing the source's data-block are replaced with new copies and children. Only other instances are affected; the source object itself is unchanged. Be careful when using Unlinked copy, as this will update other instances but will do so as unlinked copies, essentially breaking the link.
* **H Merge:** A destructive self-merge. The selected hierarchy is permanently replaced with a merged copy. If :ref:`Skip Active <Skip Active>` is enabled, the root object is preserved and its children are replaced with the merged result as a new child. When :ref:`Skip Active <Skip Active>` is off, the root itself is replaced with the merged mesh data.

**Use cases:**

* *Linked Copy:* You have a modular shelf hierarchy and placeholder hierarchies scattered around your scene marking where it should appear. Make the shelf the active object, select all the placeholders, and run **Linked Copy** with Selection Target — each placeholder is replaced with a linked instance of the shelf at its exact position.

* *H Merge:* You have a detailed vehicle hierarchy and marker hierarchies placed where a merged proxy should go. Make the vehicle the active object, select all the markers, and run **H Merge** with Selection Target — a merged proxy is placed at each marker's position while the original assembly stays intact.

.. _acdemo-selection:

.. dropdown:: Video: Selection Target
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 884; height: auto;"
             poster="../_static/videos/posters/ac_target_selection.jpg">
        <source src="../_static/videos/ac_target_selection.mp4" type="video/mp4">
      </video>

   **Selection** mode: select the objects to replace, then :kbd:`Shift`-click the source so it is active. Each selected object is replaced with a linked copy of the source hierarchy, or with a merged copy.

Manual Target (Set Target)
--------------------------

Before running a copy operation, click the **Set Target** button (or eyedropper icon) to store the currently active object as the target. Once set, the button shows **T: {object name}** and an **X** button to clear the target.

The target stays set when you rename it, and after a copy it points at the object that replaced it, so you can copy to the same target again. Undoing a copy brings the original target back into the slot. Deleting the target clears it.

**For Linked Copy and Unlinked Copy:**

The stored target object is **removed** from the scene. A new duplicate of the source is created and placed at the target's world position, inheriting its parent relationship.

If the target is the **same object as the source** (self-target), the operator will replace every other instance in the scene sharing the source's data-block with a fresh copy of the source. This syncs all linked instances at once.

**For Merged Copy:**

The merged mesh **data-block** is swapped into the target object. The target itself is not moved or removed — only its mesh data is replaced. All other objects in the scene sharing that same data-block are automatically updated to use the new mesh, in-place without moving or renaming.

**For H Merge:**

Not supported. The operator cancels with a warning when a manual target is set.

**Use cases:**

* Replace a specific object in-place with a copy of the source (Linked/Unlinked Copy).
* Update a game-ready proxy mesh in-place: adjust your source objects, re-merge into the existing target, and all instances instantly reflect the new geometry (Merged Copy).

.. note::
   The redo/F9 panel is not compatible when a manual target is set. Settings are read from the last values set in the sidebar or popup. :ref:`Clear Parents <Clear Parents>` has no effect in this mode. The **Name** field controls the name of the replaced data-block (wildcard ``*`` is supported); if left empty, the data-block keeps its original name.

.. _acdemo-set:

.. dropdown:: Video: Set Target
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 884; height: auto;"
             poster="../_static/videos/posters/ac_target_set.jpg">
        <source src="../_static/videos/ac_target_set.mp4" type="video/mp4">
      </video>

   **Set** mode: pick one object as the target. A Linked Copy replaces it with a linked copy of the selected group (parenting, booleans and modifiers included); a Merged Copy replaces the target and all its instances with one merged mesh.

Find Target (Search)
--------------------

In **Find** mode, the operator searches for a target object by name or pattern. The **Search** field lets you specify what to look for. Two small buttons next to the search field — ``*`` and ``%`` — insert the corresponding wildcard tokens, each with a descriptive tooltip explaining its behavior.

**Per-Operator Behavior:**

Linked Copy
   Replaces each found object with a linked copy of the source at its position. With an empty search, all other objects in the scene sharing the source's data-block are targeted.

Unlinked Copy
   Replaces the found object with an unlinked copy of the source at its position. With an empty search, the source object's own name is used as the search term.

Merged Copy
   With an empty search, uses the resolved output name (e.g. ``SourceName_Merged``) as the search term. For mesh targets: swaps the merged data-block into all objects sharing the old one (all updated in-place). For non-mesh targets: the target object is replaced with a new mesh object.

H Merge
   Per hierarchy group, each group independently searches for a target by the root's name and swaps the merged data-block into all matching instances.

**Search Syntax:**

* **Exact Name:** Enter the exact name of an object (case-insensitive partial match).
* **Wildcard** ``*`` **:** Use ``*`` as a placeholder for the source object's name. For example, ``*_LOD0`` finds the LOD0 version of each object (e.g., ``Cube_LOD0`` when source is ``Cube``).
* **Wildcard** ``%`` **:** Use ``%`` as a placeholder for any sequence of characters. For example, ``Prop_%`` finds ``Prop_Cube``, ``Prop_001``, ``Prop_Rock``, etc.

**Multi-Group Handling:** When you have multiple hierarchy groups selected, each group targets independently — each root searches for its own target based on its name. This enables merging or replacing multiple hierarchies in one operation:

* **Linked Copy** and **Unlinked Copy** apply Find Target per group — each root searches independently for its own target (e.g., ``Cube`` finds ``Cube_Target``, ``Sphere`` finds ``Sphere_Target``).
* **H Merge** also applies per group — each hierarchy group's merged result targets independently.

**Use cases:**

* You updated a spaceship asset by adding child objects to the original, but the other instances in your scene don't reflect those changes. Leave the search empty and run **Linked Copy** with Find Target — all other objects sharing the same data-block are replaced with fresh linked copies of the updated source.
* Use a name pattern to replace multiple scene objects with a merged copy of your source in one click — useful for pushing a merged result into a set of existing placeholders.
* You have 10 assembled spaceships and matching placeholder meshes named ``Spaceship1_LOD0``, ``Spaceship2_LOD0``, etc. Select all 10 assemblies, run **H Merge** with Find Target, and enter ``*_LOD0`` as the search pattern — each assembly is merged and placed at its corresponding placeholder in one operation.

.. _acdemo-find-basics:

.. dropdown:: Video: Find Target: Basics
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 884; height: auto;"
             poster="../_static/videos/posters/ac_target_find_basics.jpg">
        <source src="../_static/videos/ac_target_find_basics.mp4" type="video/mp4">
      </video>

   **Find** mode searches targets by name. With ``Spaceship_%``, every object whose name matches is replaced, whatever its type; the hierarchy is duplicated and the copies stay linked.

.. _acdemo-find-adv:

.. dropdown:: Video: Find Target: Multiple Sources
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 884; height: auto;"
             poster="../_static/videos/posters/ac_target_find_adv.jpg">
        <source src="../_static/videos/ac_target_find_adv.mp4" type="video/mp4">
      </video>

   Replace many targets from several sources in one go. With a pattern like ``Fleet_*_%``, each source finds its own targets by name; the result is a set of linked groups, or a merged mesh per group with **H-Merge**.

.. _acdemo-sync:

.. dropdown:: Video: Sync Instance Groups
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 900; height: auto;"
             poster="../_static/videos/posters/ac_sync.jpg">
        <source src="../_static/videos/ac_sync.mp4" type="video/mp4">
      </video>

   Keep instanced groups in sync: after editing one group, a Linked Copy in Target Mode updates every other instance. Set a target with the eyedropper to sync just one group, or use **Find** mode with an empty search to sync them all.

.. _Special Ops:

Special Ops
-----------

Recipes built on top of the targeting options above.

Replace Parents
^^^^^^^^^^^^^^^

Swap an existing parent object for a new copy while keeping its children in place.
Enable **Use Target**, set the source and target, and run **Linked Copy** or
**Unlinked Copy** with :ref:`Include Children <hierarchy>` **off** and only the source parent selected (no
selected children). The target parent is replaced by
a copy of the source, and the target's original children are automatically
re-parented to the new object with their world transforms preserved.

* *Example:* You've re-modeled a landing-gear strut. Set the new strut as the source
  and the old strut as the target, then run **Linked Copy** — every wheel and door
  parented to the old strut is now parented to the new one without moving.

Replace Children
^^^^^^^^^^^^^^^^

Update the children of a target hierarchy while keeping its parent. Enable
**Use Target**, set the source and target, and run **Linked Copy** or **Unlinked
Copy** with :ref:`Skip Active <Skip Active>` and :ref:`Include Children <hierarchy>` **on**. The target parent stays in
place while its children are removed and rebuilt from the source's children.

* *Example:* You've added armor plates and greebles to your source rig. Point the
  source at your other rigs and run **Linked Copy** with :ref:`Skip Active <Skip Active>` and :ref:`Include Children <hierarchy>` on — each target keeps its root, but its children are replaced with
  duplicates of the updated source's children.

Destructive Merge
^^^^^^^^^^^^^^^^^

Collapse a hierarchy into a single, game-ready mesh that replaces the original. Run
**Merged Copy** (or **H Merge** per hierarchy) with **Use Target** enabled and a mesh
target set: the target's data-block is swapped for the merged result, and every
object sharing that data-block updates in place. The original multi-object hierarchy
is reduced to one mesh with all modifiers baked.

* *Example:* You have a detailed character assembly and matching proxy placeholders.
  Select the assembly, set a placeholder as the target, and run **Merged Copy** — the
  placeholder becomes a single merged proxy, and every other instance of that
  placeholder updates at once.

.. _acdemo-specialops-1:

.. dropdown:: Video: Special Ops: Parents and Children
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 900; height: auto;"
             poster="../_static/videos/posters/ac_target_advancedops_1.jpg">
        <source src="../_static/videos/ac_target_advancedops_1.mp4" type="video/mp4">
      </video>

   Target any part of a hierarchy: turn off **Include Children** to replace only the parents, turn on **Skip Active** and **Include Children** to replace only the children, or target a child to replace part of a hierarchy.

.. _acdemo-specialops-2:

.. dropdown:: Video: Special Ops: Destructive Merge
   :open:

   .. raw:: html

      <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
             style="aspect-ratio: 1080 / 900; height: auto;"
             poster="../_static/videos/posters/ac_target_advancedops_2.jpg">
        <source src="../_static/videos/ac_target_advancedops_2.mp4" type="video/mp4">
      </video>

   Merge a group into itself: **H-Merge** with **Include Children** replaces the original group with a merged copy. In **Set** mode the merge also replaces all instances of the target.

.. Plays one video at a time, the one most in view (see _static/js/demo-videos.js).

.. raw:: html

   <script src="../_static/js/demo-videos.js"></script>
