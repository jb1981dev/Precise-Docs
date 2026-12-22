==============
Advanced Copy
==============

.. image:: images/IW_UI_Panel_AdvancedCopy.png
   :width: 297px
   :align: left
   :class: iw-panel-image
   :alt: The Advanced Copy panel: Linked, Unlinked and Merged Copy, H Merge, Merge options, Target settings, Name and Collection

The **Advanced Copy** toolkit provides four powerful operators for creating and merging objects:

* **Linked Copy** — creates new linked duplicates (instances) of your selection, with advanced options for placement and hierarchy.
* **Unlinked Copy** — creates new unlinked duplicates (copies) of your selection, with advanced options for placement and hierarchy.
* **Merged Copy** — creates a single, new game-ready mesh from a selection of multiple objects by joining and applying modifiers.
* **H Merge** — (Hierarchical Merge) batch operation that creates one merged mesh per top-level parent in the selection.

All four operators share a set of common options for controlling `transformation`_, `targeting`_, `Naming`_, `hierarchy`_, and `Target Collection`_.

.. The clear makes the video start below the panel image instead of next to it.
.. raw:: html

   <div style="clear: both;"></div>
   <iframe width="700" height="395" src="https://www.youtube.com/embed/qatFMOQRPq0?si=e2IZhFL9TTKon3Xk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

.. tip::
   **Demo videos:** :ref:`acdemos` shows Advanced Copy in action — :ref:`patterns built with Multi Transform <acdemos-patterns>` and every :ref:`Target Mode <acdemos-targetmode>`.

.. dropdown:: Animation: Overview
   :open:

   .. figure:: images/advancedCopy_Overview.gif
      :align: left

   *Advanced copy will effortlessly copy or merge any type of object with ultimate control over the newly created object.*

.. Sidebar: the demo page is a child of this page.
.. toctree::
   :hidden:

   acdemos

Core Operators
==============

Linked Copy & Unlinked Copy
---------------------------

* **Linked Copy** creates new **linked duplicates** (:kbd:`Alt+D` instances) of your selection. It is a non-destructive way to create more instances while keeping them linked to the same underlying object data.
* **Unlinked Copy** creates new **unlinked duplicates** (:kbd:`Shift+D` copies) of your selection. These are simple duplicates which are no longer related to their originals.

Both operators support `targeting`_, `Naming`_, and `hierarchy`_ options — see the  `Common Settings`_ section below.

Merged Copy
-----------

The **Merged Copy** operator creates a **single, clean, game-ready mesh** from a selection of multiple, potentially diverse objects (meshes, curves, surfaces, grease pencil and text objects). It automates the process of duplicating, converting, joining, and positioning objects. This is ideal for creating simplified proxy models, preparing assets for game engines, or combining parts for 3D printing.

**Key behaviors:**

* All modifiers on source objects are permanently applied (baked) during the merge process.
* Objects that cannot be converted to mesh — such as empties, lights, and cameras — are automatically excluded from the result.
* The origin of the new merged object is determined by the active object's world-space location. If no valid active object exists, the origin is set to the center of the new mesh's bounding box.
* Metaballs are merged like other objects: the copied metaballs form one surface of their own, without the originals' surface.

.. dropdown:: Animation: Merged pivot
   :open:

   .. figure:: images/advancedCopy_Merged_Pivot.gif
      :align: left

   *The pivot is determined by the active object or the bounding box center.*

.. _H Merge:

Hierarchical Merge (H Merge)
----------------------------

**H Merge** is a batch variant of `Merged Copy`_ designed to handle multiple hierarchies efficiently. When you select multiple hierarchy groups, it creates one merged mesh per top-level parent. Each result is named after its root. Its origin is the active object if that is part of the group, otherwise the root.

A selected object belongs to the hierarchy of its highest selected ancestor, also when unselected objects sit in between, so a gap in the selection never splits a hierarchy into two results.

.. note::
   Each hierarchy is merged on its own. Metaballs in different hierarchies therefore become separate surfaces, even when they would fuse in the scene. Use **Merged Copy** to merge them into one surface.

**Use case:** You have ten separate rig groups in your scene, each with dozens of bones and armor pieces. Select all, click **H Merge**, and get ten optimized proxy meshes — one per rig — ready for export.

Smart Numbering
---------------

Every mode will attempt to increment new object names in an elegant way, following the pattern of the source object's name. 

* If the source object's name ends in a number (e.g. ``Name_LOD0``, ``object_001``), the copy is automatically named by incrementing that number — ``Name_LOD0`` becomes ``Name_LOD1``, ``object_001`` becomes ``object_002``. If no trailing number is found, Blender's default naming applies.
* For merged copies, a ``_Merged`` suffix is added. If that name already exists, a numbered suffix is appended (e.g. ``Cube_Merged.001``, ``Cube_Merged.002``).
* If set name is enabled, Smart Numbering applies as usual as long as the resolved name ends in a number.

Merge Options
------------------------------------------

These controls appear on the same row and control how merged meshes handle their data. They are only relevant for `Merged Copy`_ and `H Merge`_.

**Clean Geometry** |icon_clean|
    When enabled, the operator welds overlapping vertices and removes loose geometry from the merged mesh. Useful for cleaning up complex source selections.

**Unify Normals** |icon_normals|
    .. container:: iw-side-by-side

       .. container:: iw-side-text

          When enabled, recalculates the normals of the final mesh to all point outwards. Useful for ensuring consistent shading before export (though Blender's recalculation is not always perfectly reliable — verify results).

          The animation shows Unify Normals in action. It was recorded in version 1.1, so the panel in it is outdated: the Unify Normals toggle has since moved to the merge options row (the icon above).

       .. figure:: images/advancedCopy_Merged_Normals.gif
          :width: 350px
          :alt: Merged Copy with and without Unify Normals

**Apply Rotation & Scale** |icon_rotscale|
    When enabled (default), the rotation and scale of every source object are baked into the merged mesh before joining, so the result has clean transforms: a rotation of 0° and a scale of 1. When disabled, the merged mesh takes on the rotation and scale of the active object instead. The position is not affected either way.

**Keep Target Modifiers** |icon_modifiers|
    When enabled, if a target object is used, any modifiers on the target are preserved and applied on top of the merged result. This allows you to maintain non-destructive modifier setups on the target while still updating the underlying mesh with new merged geometry.    

**UV Merge Mode**
    Controls how UV channels from different objects are combined during merge:

    * **Merge by Name** (default) — keeps original channel names; channels with matching names are merged. Unmatched channels are kept separately (result may have more channels than any input).
    * **Merge by Match** — merges by name but discards any channel not present on *every* object before joining (guarantees no partial UV channels).
    * **Merge by Index** — renames all channels by position (UVMap, UVMap.001, etc.) before joining. Channels match by slot number regardless of original names.

.. |icon_clean| image:: images/Icon_Clean.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_normals| image:: images/Icon_Normals.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_rotscale| image:: images/Icon_ApplyTransforms.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_modifiers| image:: images/Icon_Modifiers.png
   :height: 30px
   :width: 30px
   :align: middle   

.. _Common Settings:

Common Settings
===============

.. image:: images/IW_UI_Panel_AdvancedCopy_Common.png
   :width: 297px
   :align: left
   :class: iw-panel-image
   :alt: The common settings row of the Advanced Copy panel: Multi Transform, Include Children, Select New, Skip Active, Clear Parents and Make Child

Advanced copy operators share a common set of options for controlling the behavior of the copy or merge process. These settings are designed to give you ultimate control over how new objects are created, named, transformed, and organized in your scene.

.. The clear starts the first setting below the panel image.
.. raw:: html

   <div style="clear: both;"></div>

.. _transformation:

Apply Multi Transform
---------------------

When enabled, the Position, Rotation, and Scale values currently set in the **Multi Transform** panel are applied to the newly created objects immediately after they are created.

* **ON (Default):** Transforms from the Multi Transform panel are applied. Only transform types that are **included** (via the Pos / Rot / Scale toggles) are applied — disabled types are left as-is.
* **OFF:** The new objects are created at the exact location of the originals (or the merged pivot) without any additional transformation.

The copies always come out as if you had first run **Multi Transform** on the originals and then copied them, in every copy mode and with every Multi Transform setting (**Relative**, **Active Leads**, **Bypass Children**):

* **Without Active Leads:** each top-level copy is transformed around its own origin while its hierarchy is still intact, and its children follow. This happens before parents are cleared (Linked / Unlinked Copy) and before the pieces are joined (Merged Copy / H Merge).
* **With Active Leads:** the active object's copy leads and the other copies move, orbit and scale with it, also when the active object is a child inside a copied hierarchy.
* **Bypass Children off:** selected children get their own transform as well, on top of what they inherit from their parent, just like in Multi Transform.
* **With a target:** the copy is placed on the target, so the top-level transform is not used. Child copies are still transformed (with Bypass Children off), so you can offset the copied children on the target.

.. note::
   Before 1.2, Merged Copy transformed the merged result as a whole after joining. It now transforms the pieces before joining, so the result matches Multi Transform. When you merge several separate objects with a rotation or scale, each now turns or scales around its own origin. Turn on **Active Leads** to transform them as one group around the active object.

**See it in action:** :ref:`acdemos-patterns` — spirals, wings and other patterns built by repeating a copy with Apply Multi Transform.

.. _hierarchy:

Include Children
----------------

When enabled, the operator will automatically expand your selection to include all (recursive) children of every selected object before running.

With Include Children off, only the selected objects are copied. A selected child keeps its place in the copied hierarchy: its copy is parented to the copy of its highest selected ancestor, also when unselected objects sit in between, and keeps its position relative to it.

.. dropdown:: Animation: Include Children
   :open:

   .. figure:: images/advancedCopy_IncludeChildren.gif
      :align: left

   *Include children makes it very easy to duplicate hierarchies.*

Select New
----------

This toggle controls the final selection state after the operation is complete.

* **ON (Default):** The newly created object(s) will be selected.
* **OFF:** The original selection will be restored.

Skip Active
-----------

This option is useful when you want to use the active object as a reference point (pivot) for the operation, but do not want to duplicate the object itself.

* **ON:** The active object is used to calculate the center of the operation, but is excluded from the final copies. Only the active object is left out, in every mode — its parents and children are still copied.
    * **Parenting Behavior:** If **Skip Active** and `Include Children`_ are both enabled, the newly created copies will be automatically parented to the *original* active object.
    * **H Merge:** only the hierarchy that holds the active object skips it; the other hierarchies are merged in full.
* **OFF (Default):** The active object is treated as a normal part of the selection and is copied/merged along with everything else.

.. note::
   If **Skip Active** is on and the active object is the only thing that would be copied (it is the only selected object, and `Include Children`_ is off or it has no children), the copy would be empty. Instead of creating nothing, a confirmation appears: **Disable & Continue** runs the copy with Skip Active turned off for that run.

Clear Parents
-------------

This toggle controls how parent-child relationships are handled for the newly created objects. It behaves differently for each operator.

* **For Merged Copy**:
    * **ON (Default):** The final merged object will have no parent.
    * **OFF:** The operator will attempt to re-parent the final merged object to the parent of the original selection (e.g., the parent of the original active object, or a parent common to all selected objects).

* **For Linked Copy & Unlinked Copy**:
    * **ON (Default):** The new duplicates are unparented from each other, creating a 'flat' selection of new instances.
    * **OFF:** The original parent-child hierarchy is preserved in the duplicated set.

.. dropdown:: Animation: Clear Parents
   :open:

   .. figure:: images/advancedCopy_ClearParents.gif
      :align: left

   *Toggling clear parents will either flatten or maintain a hierarchical structure on new copies.*

.. note::
   **Clear Parents** and `Make Child`_ are greyed out and not used when **Use Target** is on: the copies then take the target's place in its hierarchy.

.. _Make Child:

Make Child
----------

Parents each new copy to the object it was copied from. The copy doesn't move, and its Location, Rotation and Scale values don't change. This is handy for building up a structure step by step, or for keeping variations together with their source in the Outliner.

* **For Linked Copy & Unlinked Copy**:
    * **Clear Parents OFF:** only the top-level copies are parented to their originals; the rest of each copied hierarchy comes along as their children.
    * **Clear Parents ON:** every copy becomes a direct child of its own original.
* **For Merged Copy & H Merge**: the merged result is parented to the active object (H Merge: the active object in its group, otherwise the group's root).

**Off** by default. Not used with a target.
.. _modifiers:

Modifiers & Booleans
--------------------

Advanced Copy handles modifiers and boolean setups automatically so your copies and
merges stay correct:

* **Baked on merge:** **Merged Copy** and **H Merge** permanently apply (bake) every
  modifier on the source objects before joining. The result is a single, game-ready
  mesh with no leftover modifier stack.
* **Boolean cutters excluded:** Objects used as a Boolean modifier's *Object* target
  are treated as cutters and are automatically left out of the merged result instead
  of being absorbed into it.
* **Modifier object references remapped:** When **Linked Copy** or **Unlinked Copy**
  duplicates a hierarchy, any modifier that points at another object in that
  hierarchy (Mirror, Boolean, Array, Lattice, Shrinkwrap, Data Transfer, etc.) is
  re-pointed at the corresponding new copy, so the duplicated modifiers keep working
  on the new objects.
* **Keep Target Modifiers:** When targeting a mesh object (**Merged Copy** / **H
  Merge** data-block swap), this toggle keeps the target's existing modifiers after
  its mesh data is replaced. Disable it to strip the target's modifier stack. Enabled
  by default.

.. note::
   Modifiers live on the object, while UVs, vertex groups, and shape keys live on the
   mesh data-block. When a target's mesh data is swapped in place, only the
   object-level modifiers need managing — the rest follows the new data-block
   automatically.

Target Settings
===============

Target Settings allow you how the new copies or merged meshes are placed in the scene, whether they replace existing objects, which collection they go in to and how the objects are named. These settings work together to give you precise control over the final result of your copy or merge operation.

.. _targeting:

Target Mode
-----------

**Targeting** allows you to place or merge copies into an existing object or selection instead of creating entirely new objects at the source location.

The **Use Target** toggle (checkbox) enables or disables targeting. When disabled, all copy operations work directly on the selection without any target object.

When targeting is enabled, three target mode icons appear:

* **Select Icon** — **Selection** mode (left)
* **Eyedropper** — **Manual (Set Target)** mode (center)
* **Magnifying Glass** — **Find** mode (right)

**What is copied and where it lands** (all three target modes):

* **Source:** the active object's hierarchy — the root of its selected hierarchy, plus the selected objects below it (with `Include Children`_, all objects below it).
* **Placement:** the copy of the **active object** lands on the target, and the rest of the copied hierarchy keeps its offset from it. If the active object is the root, the root lands on the target; if it is a child, that child lands on the target.
* **Target's children:** whenever children are copied, the target's own children are replaced by them. When only the root is copied, the target keeps its children (see `Replace Parents`_).
* **Apply Multi Transform** stays available with a target and transforms the copied children (see `Apply Multi Transform`_).

**See it in action:** :ref:`acdemos-targetmode` — a video for each target mode and the Special Ops.

Selection Target
^^^^^^^^^^^^^^^^

In **Selection** target mode, the active object's hierarchy is treated as the **source**; all other selected hierarchies are treated as **targets**. Select multiple separate hierarchies, keep one as the active object, and run the copy operation — the result replaces each target hierarchy in-place at its position.

**Per-Operator Behavior:**

* **Linked Copy:** Creates a new linked copy of the source. Each target hierarchy is removed and replaced with that copy at the target's position, rotation, and scale.
* **Unlinked Copy:** Creates a new unlinked copy of the source. Each target hierarchy is removed and replaced with that copy.
* **Merged Copy:** **Not available** in this mode. Use `H Merge`_ instead.
* **H Merge:** The source hierarchy is preserved (not merged). A merged copy of the source is created and placed at each target's world position; the source hierarchy remains in place.

**Self-target:** If only one hierarchy is selected (no other targets), the selection is treated as a self-target:

* **Linked/Unlinked Copy:** Same as `Find Target (Search)`_ with an empty search — all other instances sharing the source's data-block are replaced with new copies and children. Only other instances are affected; the source object itself is unchanged. Be careful when using Unlinked copy, as this will update other instances but will do so as unlinked copies, essentially breaking the link.
* **H Merge:** A destructive self-merge. The selected hierarchy is permanently replaced with a merged copy. If `Skip Active`_ is enabled, the root object is preserved and its children are replaced with the merged result as a new child. When `Skip Active`_ is off, the root itself is replaced with the merged mesh data.

**Use cases:**

* *Linked Copy:* You have a modular shelf hierarchy and placeholder hierarchies scattered around your scene marking where it should appear. Make the shelf the active object, select all the placeholders, and run **Linked Copy** with Selection Target — each placeholder is replaced with a linked instance of the shelf at its exact position.

* *H Merge:* You have a detailed vehicle hierarchy and marker hierarchies placed where a merged proxy should go. Make the vehicle the active object, select all the markers, and run **H Merge** with Selection Target — a merged proxy is placed at each marker's position while the original assembly stays intact.

**See it in action:** :ref:`acdemo-selection`

Manual Target (Set Target)
^^^^^^^^^^^^^^^^^^^^^^^^^^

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
   The redo/F9 panel is not compatible when a manual target is set. Settings are read from the last values set in the sidebar or popup. `Clear Parents`_ has no effect in this mode. The **Name** field controls the name of the replaced data-block (wildcard ``*`` is supported).

**See it in action:** :ref:`acdemo-set`

Find Target (Search)
^^^^^^^^^^^^^^^^^^^^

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

**See it in action:** :ref:`acdemo-find-basics`, :ref:`acdemo-find-adv` and :ref:`acdemo-sync` (keeping instanced groups in sync).

.. _Special Ops:

Special Ops
-----------

Recipes built on top of the targeting options above.

Replace Parents
^^^^^^^^^^^^^^^

Swap an existing parent object for a new copy while keeping its children in place.
Enable **Use Target**, set the source and target, and run **Linked Copy** or
**Unlinked Copy** with `Include Children`_ **off** and only the source parent selected (no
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
Copy** with `Skip Active`_ and `Include Children`_ **on**. The target parent stays in
place while its children are removed and rebuilt from the source's children.

* *Example:* You've added armor plates and greebles to your source rig. Point the
  source at your other rigs and run **Linked Copy** with `Skip Active`_ and `Include
  Children`_ on — each target keeps its root, but its children are replaced with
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

**See it in action:** :ref:`acdemo-advops-1` and :ref:`acdemo-advops-2`

Naming
------

The **Name** field controls how newly created objects are named. Enable the **Set Name** checkbox to activate it; when disabled, default naming applies automatically.

**Default naming (Set Name off)**

* **Linked Copy & Unlinked Copy:** Smart Numbering increments the trailing number in each source object's name (e.g. ``Cube_01`` → ``Cube_02``). See `Smart Numbering`_ above for details.
* **Merged Copy & H Merge:** The result is named ``{source}_Merged``. If that name already exists, Smart Numbering finds the next available slot.

**Custom name patterns**

* **Plain text:** Used as the name for all new objects. If Smart Numbering is enabled and the name already exists with a trailing number, the next free slot is used instead of letting Blender append ``.001``.
* **Wildcard** ``*`` **:** Replaced with each source object's name at copy time. Example: ``Prop_*_LOD0`` on ``Cube`` → ``Prop_Cube_LOD0``. Smart Numbering applies to the final expanded name.

.. note::
   If a wildcard pattern's prefix or suffix is already present in the source name, the duplicate part is automatically dropped and Smart Numbering is applied instead — preventing names like ``New_New_Cube`` (from ``New_*`` on ``New_Cube``) or ``Cube_02_01`` (from ``*_01`` on ``Cube_02``).

* **Manual Target mode (Merged Copy):** The Name field applies to the replaced data-block rather than a new object. Wildcard ``*`` is supported. If left empty, the data-block keeps its original name.

.. dropdown:: Animation: Naming
   :open:

   .. figure:: images/advancedCopy_Name.gif
      :align: left

   *Different ways of setting the name of the newly copied objects.*

.. _Target Collection:

Target Collection
-----------------

The **Collection** checkbox and dropdown control which collection the newly created object(s) are placed in.

* **Checkbox off (Default):** The operator automatically determines the most logical collection based on your original selection:
    * For **Merged Copy** and **H Merge**, the new mesh is placed in the collection of the original active object (or the Scene Collection if no active object exists).
    * For **Linked Copy** and **Unlinked Copy**, each new duplicate is placed in the **same collection(s) as its original counterpart**, preserving your scene's organization.

* **Checkbox on:** The dropdown becomes active — select any collection in the scene to force all new objects into that specific collection.

.. dropdown:: Animation: Target Collection
   :open:

   .. figure:: images/advancedCopy_Collections.gif
      :align: left

   *You can target collections for the new copies or handle it automatically in a reliable way.*
