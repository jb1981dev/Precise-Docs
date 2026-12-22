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

All four operators share a set of common options for controlling `transformation`_, `Naming`_, `hierarchy`_ and `Target Collection`_, and can replace existing objects with :ref:`targeting`.

.. The clear makes the video start below the panel image instead of next to it.
.. raw:: html

   <div style="clear: both;"></div>
   <iframe width="700" height="395" src="https://www.youtube.com/embed/qatFMOQRPq0?si=e2IZhFL9TTKon3Xk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

.. tip::
   **Demo videos:** :ref:`acdemos-patterns` shows patterns built with Multi Transform, and :ref:`targeting` has a video for each target mode.

.. dropdown:: Animation: Overview
   :open:

   .. figure:: images/advancedCopy_Overview.gif
      :align: left

   *Advanced copy will effortlessly copy or merge any type of object with ultimate control over the newly created object.*

.. Sidebar: Targeting and the demo page are children of this page.
.. toctree::
   :hidden:

   targeting
   acdemos

Core Operators
==============

Linked Copy & Unlinked Copy
---------------------------

* **Linked Copy** creates new **linked duplicates** (:kbd:`Alt+D` instances) of your selection. It is a non-destructive way to create more instances while keeping them linked to the same underlying object data.
* **Unlinked Copy** creates new **unlinked duplicates** (:kbd:`Shift+D` copies) of your selection. These are simple duplicates which are no longer related to their originals.

Both operators support :ref:`targeting`, `Naming`_, and `hierarchy`_ options — see the  `Common Settings`_ section below.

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

.. dropdown:: Details: how the copies are transformed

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

.. _Skip Active:

Skip Active
-----------

This option is useful when you want to use the active object as a reference point (pivot) for the operation, but do not want to duplicate the object itself.

* **ON:** The active object is used to calculate the center of the operation, but is excluded from the final copies. Only the active object is left out, in every mode — its parents and children are still copied.
    * **Parenting Behavior:** If **Skip Active** and `Include Children`_ are both enabled, the newly created copies will be automatically parented to the *original* active object.
    * **H Merge:** only the hierarchy that holds the active object skips it; the other hierarchies are merged in full.
* **OFF (Default):** The active object is treated as a normal part of the selection and is copied/merged along with everything else.

.. note::
   If **Skip Active** is on and the active object is the only thing that would be copied (it is the only selected object, and `Include Children`_ is off or it has no children), the copy would be empty. Instead of creating nothing, a confirmation appears: **Disable & Continue** runs the copy with Skip Active turned off for that run.

.. _Clear Parents:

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

Naming and Collection
=====================

Two settings decide what the new objects are called and which collection they go into.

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

Next Steps
==========

* :doc:`targeting` — replace existing objects with copies of your selection: by selection, a set target or a name search, with a demo video for each.
* :doc:`acdemos` — spirals, wings and other patterns built by repeating a copy with Apply Multi Transform.
