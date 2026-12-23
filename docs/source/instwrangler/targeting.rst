.. _targeting:

=========
Targeting
=========

With **Use Target** on, :doc:`advancedcopy` puts your copy **into an existing object** instead of creating a new one next to the source. Use it to swap placeholders for finished assets, update every instance of an asset at once, or replace parts of a hierarchy.

How to Use
----------

#. Select what you want to copy, and make the source the **active** object.
#. In the Advanced Copy panel, tick the checkbox in front of the target button (**Use Target**), and pick a mode with the three icons to its right (see below).
#. Click **Linked Copy**, **Unlinked Copy**, **Merged Copy** or **H Merge**. The copy replaces the target, at the target's position.

.. dropdown:: What exactly is copied, and where does it land?

   The same rules hold in all three modes:

   * **Source:** the active object's hierarchy: the root of its selected hierarchy, plus the selected objects below it (with :ref:`Include Children <hierarchy>`, all objects below it).
   * **Placement:** the copy of the **active object** lands on the target, and the rest of the copied hierarchy keeps its offset from it. If the active object is the root, the root lands on the target; if it is a child, that child lands on the target.
   * **Target's children:** whenever children are copied, the target's own children are replaced by them. When only the root is copied, the target keeps its children (see `Replace Parents`_).
   * **Apply Multi Transform** stays available with a target and transforms the copied children (see :ref:`Apply Multi Transform <transformation>`).

Which Mode Do I Need?
---------------------

.. list-table::
   :header-rows: 1
   :widths: 22 38 40

   * - Mode
     - You choose the target by
     - Good for
   * - |icon_tm_sel| `Selection <Selection Target_>`_
     - selecting it together with the source
     - replacing a few placeholders you can click on
   * - |icon_tm_set| `Set Target <Manual Target (Set Target)_>`_
     - storing one object with **Set Target**
     - updating the same object or proxy again and again
   * - |icon_tm_find| `Find <Find Target (Search)_>`_
     - typing a name or pattern
     - many targets at once, LODs, or syncing every instance of an asset

Selection Target
----------------

Select the objects to replace, then :kbd:`Shift`-click the source so it is the active object, and run a copy. Every selected hierarchy other than the source's is a target:

* **Linked Copy / Unlinked Copy:** each target hierarchy is removed and replaced with a linked (or unlinked) copy of the source, at the target's position, rotation and scale.
* **H Merge:** a merged copy of the source is placed at each target's position. The source hierarchy stays as it is.
* **Merged Copy** is not available in this mode: use :ref:`H Merge <H Merge>` instead.

*Example:* placeholders mark where a modular shelf should go. Make the shelf the active object, select all the placeholders, and run **Linked Copy**: each placeholder becomes a linked copy of the shelf. With **H Merge** instead, each placeholder gets a merged proxy of the shelf.

.. dropdown:: What happens when only one hierarchy is selected?

   With no other hierarchy selected, the selection targets itself:

   * **Linked / Unlinked Copy:** the same as `Find Target (Search)`_ with an empty search: all other instances sharing the source's data-block are replaced with new copies and children. The source itself is unchanged. Be careful with **Unlinked Copy**: the other instances are updated, but as unlinked copies, which breaks the link.
   * **H Merge:** a destructive self-merge. The selected hierarchy is permanently replaced with a merged copy. With :ref:`Skip Active <Skip Active>` on, the root object is kept and the merged result becomes its new child; with it off, the root itself gets the merged mesh data.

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

Make the object you want to replace active and click **Set Target** (or the eyedropper icon). The button then shows **T: {object name}**, with an **X** to clear it. Now select the source and run a copy:

* **Linked Copy / Unlinked Copy:** the target is removed, and a copy of the source takes its place, with the target's parent.
* **Merged Copy:** the target keeps its place, but its mesh is replaced by the merged result, and every other object sharing that mesh updates with it. Use this to update a game-ready proxy: adjust the source objects, merge again, and every instance shows the new geometry.
* **H Merge** doesn't work with a set target; it cancels with a warning.

.. note::
   The redo/F9 panel doesn't work while a target is set: choose the settings in the panel (sidebar or :kbd:`Ctrl+Y` popup) before you copy.

.. dropdown:: What if the target is the source itself?

   With **Linked Copy** or **Unlinked Copy**, every other instance in the scene that shares the source's data-block is replaced with a fresh copy of the source. This syncs all linked instances at once.

.. dropdown:: Renaming, undo, Name and Clear Parents

   * The target stays set when you rename it, and after a copy it points at the object that replaced it, so you can copy to the same target again.
   * Undoing a copy brings the original target back into the slot. Deleting the target clears it.
   * The **Name** field sets the name of the replaced data-block (the wildcard ``*`` works); left empty, the data-block keeps its name.
   * :ref:`Clear Parents <Clear Parents>` has no effect in this mode.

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

Type a name or pattern in the **Search** field; every object that matches is a target. The ``*`` and ``%`` buttons next to the field insert the wildcards:

* **A name:** finds objects whose name contains it (not case-sensitive).
* ``*`` stands for the **source object's name**: ``*_LOD0`` finds ``Cube_LOD0`` when the source is ``Cube``.
* ``%`` stands for **any text**: ``Prop_%`` finds ``Prop_Cube``, ``Prop_001``, ``Prop_Rock`` and so on.
* **Empty search** with **Linked Copy**: every other object sharing the source's data-block is a target. Use this to update all instances of an asset after you changed it.

*Examples:*

* You added child objects to a spaceship, but its other instances don't have them. Leave the search empty and run **Linked Copy**: every other instance is replaced with a fresh linked copy of the updated spaceship.
* You have 10 assembled spaceships and placeholders named ``Spaceship1_LOD0``, ``Spaceship2_LOD0`` and so on. Select all 10 assemblies, type ``*_LOD0`` and run **H Merge**: each assembly is merged and placed at its own placeholder.

.. dropdown:: What does each copy button do in Find mode?

   Linked Copy
      Replaces each found object with a linked copy of the source at its position. With an empty search, all other objects in the scene sharing the source's data-block are targeted.

   Unlinked Copy
      Replaces the found object with an unlinked copy of the source at its position. With an empty search, the source object's own name is used as the search term.

   Merged Copy
      With an empty search, uses the resolved output name (e.g. ``SourceName_Merged``) as the search term. For mesh targets: swaps the merged data-block into all objects sharing the old one (all updated in place). For non-mesh targets: the target object is replaced with a new mesh object.

   H Merge
      Per hierarchy group, each group independently searches for a target by the root's name and swaps the merged data-block into all matching instances.

.. dropdown:: Can I copy several sources in one go?

   Yes. With several hierarchy groups selected, each root searches for its own target based on its own name. **Linked Copy**, **Unlinked Copy** and **H Merge** all work this way: for example ``Cube`` finds ``Cube_Target`` and ``Sphere`` finds ``Sphere_Target``, in one operation.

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

.. |icon_tm_sel| image:: images/Icon_TargetMode_Selection.png
   :height: 30px
   :width: 30px
   :align: middle

.. |icon_tm_set| image:: images/Icon_TargetMode_SetTarget.png
   :height: 30px
   :width: 30px
   :align: middle

.. |icon_tm_find| image:: images/Icon_TargetMode_Find.png
   :height: 30px
   :width: 30px
   :align: middle
