==============
Advanced Copy
==============

.. image:: images/IW_UI_Panel_AdvancedCopy.png
   :width: 313px
   :align: left
   :class: pt-panel-image
   :alt: The Advanced Copy panel: Linked, Unlinked and Merged Copy, H Merge, Merge options, Target settings, Name and Collection

**Advanced Copy** duplicates your selection, with more control than Blender's own duplicate:

* **Linked Copy** — linked duplicates (instances), like :kbd:`Alt+D`.
* **Unlinked Copy** — independent copies, like :kbd:`Shift+D`.
* **Merged Copy** — one new, game-ready mesh made from all selected objects.
* **H Merge** — one merged mesh per hierarchy, for many hierarchies at once.

The copies can be moved, turned and scaled straight away with the values of the :doc:`multitransform` panel, keep their hierarchy, get a name and a collection of your choice, and can even replace existing objects with :ref:`targeting`.

.. The clear makes the video start below the panel image instead of next to it.
.. raw:: html

   <div style="clear: both;"></div>
   <iframe width="700" height="395" src="https://www.youtube.com/embed/qatFMOQRPq0?si=e2IZhFL9TTKon3Xk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   <div style="height: 1.5em;"></div>

.. Sidebar: Targeting and the demo page are children of this page.
.. toctree::
   :hidden:

   targeting
   acdemos

How to Use
==========

#. Select the objects to copy. Their children come along automatically (`Include Children`_).
#. Click **Linked Copy**, **Unlinked Copy**, **Merged Copy** or **H Merge**.
#. The new objects are selected. Change the options afterwards in the redo/F9 panel if needed.

.. dropdown:: Animation: Overview
   :open:

   .. figure:: images/advancedCopy_Overview.gif
      :align: left

   *Advanced copy will effortlessly copy or merge any type of object with ultimate control over the newly created object.*

.. note::
   **Apply Multi Transform** is on by default: the values in the :doc:`multitransform` panel are applied to the copies. If your copies jump away or turn, that's why. Set those values to zero, or turn **Multi Transform** off in the Advanced Copy panel, to copy in place.

Core Operators
==============

Linked Copy & Unlinked Copy
---------------------------

* **Linked Copy** creates **linked duplicates** (:kbd:`Alt+D` instances): the copies share their data with the originals, so editing one edits them all.
* **Unlinked Copy** creates **unlinked duplicates** (:kbd:`Shift+D` copies): independent objects you can edit on their own.

Both keep hierarchies, modifiers and boolean setups working on the copies, and support :ref:`targeting`, `Naming`_ and the `Common Settings`_.

.. dropdown:: Do modifiers that point at other objects still work?

   Yes. When a hierarchy is duplicated, any modifier that points at another object in that hierarchy (Mirror, Boolean, Array, Lattice, Shrinkwrap, Data Transfer and so on) is re-pointed at the corresponding new copy, so the duplicated modifiers keep working on the new objects.

Merged Copy
-----------

**Merged Copy** turns all selected objects into **one new mesh**: meshes, curves, surfaces, grease pencil and text objects are duplicated, converted and joined, with all modifiers applied. Your originals stay untouched. Use it for proxy models, game-engine exports or 3D printing.

The new object's origin is the **active object's** location.

.. dropdown:: Animation: Merged pivot
   :open:

   .. figure:: images/advancedCopy_Merged_Pivot.gif
      :align: left

   *The pivot is determined by the active object or the bounding box center.*

.. dropdown:: What ends up in the merged mesh?

   * All modifiers on the source objects are permanently applied (baked), so the result has no modifier stack.
   * Objects that can't become a mesh, such as empties, lights and cameras, are left out.
   * Objects used as a Boolean modifier's *Object* (cutters) are left out instead of being joined in.
   * Metaballs are merged like other objects: the copied metaballs form one surface of their own, without the originals' surface.
   * Without a valid active object, the origin is the center of the new mesh's bounding box.

.. _H Merge:

Hierarchical Merge (H Merge)
----------------------------

**H Merge** does a `Merged Copy`_ **per hierarchy**: select several hierarchies and get one merged mesh for each top-level parent, named after it. Its origin is the active object if that is part of the hierarchy, otherwise the root.

*Example:* ten rigs, each with dozens of bones and armor pieces. Select all, click **H Merge**, and get ten proxy meshes, one per rig, ready for export.

.. dropdown:: How is the selection split into hierarchies?

   A selected object belongs to the hierarchy of its highest selected ancestor, also when unselected objects sit in between, so a gap in the selection never splits a hierarchy into two results.

   Each hierarchy is merged on its own. Metaballs in different hierarchies therefore become separate surfaces, even when they would fuse in the scene. Use **Merged Copy** to merge them into one surface.

Merge Options
-------------

The row of toggles under **Merged Copy**. They only affect `Merged Copy`_ and `H Merge`_, and are all on by default.

|icon_clean| **Clean Geometry**
    Welds overlapping vertices and removes loose geometry from the merged mesh.

|icon_normals| **Unify Normals**
    .. container:: pt-side-by-side

       .. container:: pt-side-text

          Recalculates the normals so they all point outwards, for consistent shading before export. Blender's recalculation isn't always perfect, so check the result.

          The animation was recorded in version 1.1, so the panel in it is outdated: the Unify Normals toggle has since moved to the merge options row (the icon in front of its name).

       .. figure:: images/advancedCopy_Merged_Normals.gif
          :width: 350px
          :alt: Merged Copy with and without Unify Normals

|icon_rotscale| **Apply Rotation & Scale**
    Bakes the rotation and scale of every source object into the merged mesh, so the result has a rotation of 0° and a scale of 1. When off, the merged mesh takes on the rotation and scale of the active object instead. The position is not affected either way.

|icon_modifiers| **Keep Target Modifiers**
    Only with a target (:ref:`targeting`): keeps the target's own modifiers when its mesh is replaced by the merged result, so a non-destructive modifier setup on the target survives. Turn it off to remove the target's modifiers.

**UVs** (Merge by Name)
    How the UV maps of different objects are combined. The default, **Merge by Name**, is right in most cases.

.. dropdown:: Which UV merge mode should I use?

   * **Merge by Name** (default) — keeps the original map names; maps with the same name are merged. Maps that don't match are kept separately, so the result may have more UV maps than any of the objects.
   * **Merge by Match** — merges by name, but first drops any map that isn't present on *every* object, so the result has no half-filled UV maps.
   * **Merge by Index** — renames all maps by position (UVMap, UVMap.001 and so on) before joining, so maps are matched by their slot, whatever their names.

.. dropdown:: Why does Keep Target Modifiers only manage modifiers?

   Modifiers live on the object, while UVs, vertex groups and shape keys live on the mesh data-block. When a target's mesh data is swapped in place, only the object-level modifiers need managing; the rest follows the new data-block automatically.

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

.. Image left, the full list of toggles right; stacked on narrow screens.
.. grid:: 1 1 2 2
   :gutter: 3

   .. grid-item::
      :columns: 12 12 5 5

      .. image:: images/IW_UI_Panel_AdvancedCopy_Common.png
         :width: 313px
         :alt: The common settings row of the Advanced Copy panel: Multi Transform, Include Children, Select New, Skip Active, Clear Parents and Make Child

   .. grid-item::
      :columns: 12 12 7 7

      The six toggles at the bottom of the panel work for all four copy buttons:

      * **Multi Transform** (on): apply the Multi Transform values to the copies.
      * **Include Children** (on): copy the children of selected objects too.
      * **Select New** (on): select the copies afterwards.
      * **Skip Active** (off): leave the active object out of the copies.
      * **Clear Parents** (off): give the copies no parents.
      * **Make Child** (off): parent each copy to its original.

.. _transformation:

Apply Multi Transform
---------------------

The **Multi Transform** toggle. When on (default), the Position, Rotation and Scale values in the :doc:`multitransform` panel are applied to the new objects right after they are created. Only the transform types that are **included** there (the Pos / Rot / Scale toggles) are applied. When off, the copies are created exactly where the originals are.

Repeat a copy with a small rotation or offset to build patterns: see :ref:`acdemos-patterns` for spirals, wings and more.

.. dropdown:: How exactly are the copies transformed?

   The copies always come out as if you had first run **Multi Transform** on the originals and then copied them, in every copy mode and with every Multi Transform setting (**Relative**, **Active Leads**, **Bypass Children**):

   * **Without Active Leads:** each top-level copy is transformed around its own origin while its hierarchy is still intact, and its children follow. This happens before parents are cleared (Linked / Unlinked Copy) and before the pieces are joined (Merged Copy / H Merge).
   * **With Active Leads:** the active object's copy leads and the other copies move, orbit and scale with it, also when the active object is a child inside a copied hierarchy.
   * **Bypass Children off:** selected children get their own transform as well, on top of what they inherit from their parent, just like in Multi Transform.
   * **With a target:** the copy is placed on the target, so the top-level transform is not used. Child copies are still transformed (with Bypass Children off), so you can offset the copied children on the target.

   .. note::
      Before 1.2, Merged Copy transformed the merged result as a whole after joining. It now transforms the pieces before joining, so the result matches Multi Transform. When you merge several separate objects with a rotation or scale, each now turns or scales around its own origin. Turn on **Active Leads** to transform them as one group around the active object.

.. _hierarchy:

Include Children
----------------

When on (default), the children of every selected object are copied too, all the way down. When off, only the selected objects are copied.

.. dropdown:: Animation: Include Children
   :open:

   .. figure:: images/advancedCopy_IncludeChildren.gif
      :align: left

   *Include children makes it very easy to duplicate hierarchies.*

.. dropdown:: What happens to a selected child when Include Children is off?

   It keeps its place in the copied hierarchy: its copy is parented to the copy of its highest selected ancestor, also when unselected objects sit in between, and keeps its position relative to it.

Select New
----------

When on (default), the new objects are selected afterwards. When off, your original selection is restored.

.. _Skip Active:

Skip Active
-----------

Uses the active object as the reference point (pivot) for the copy, but doesn't copy the active object itself. Its parents and children are still copied. Off by default.

With **Skip Active** and `Include Children`_ both on, the copies are parented to the *original* active object.

.. dropdown:: Skip Active with H Merge, and when nothing is left to copy

   * **H Merge:** only the hierarchy that holds the active object skips it; the other hierarchies are merged in full.
   * If the active object is the only thing that would be copied (it is the only selected object, and `Include Children`_ is off or it has no children), the copy would be empty. Instead of creating nothing, a confirmation appears: **Disable & Continue** runs the copy with Skip Active turned off for that run.

.. _Clear Parents:

Clear Parents
-------------

Off by default.

* **Linked Copy & Unlinked Copy:** when off, the copies keep the original parent-child hierarchy. When on, they are unparented from each other: a 'flat' set of new objects.
* **Merged Copy:** when off, the merged object is parented to the parent of the original selection (the active object's parent, or a parent all selected objects share). When on, it gets no parent.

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

Parents each new copy to the object it was copied from. The copy doesn't move, and its Location, Rotation and Scale values don't change. Handy for building a structure step by step, or for keeping variations together with their source in the Outliner. Off by default; not used with a target.

.. dropdown:: Make Child with hierarchies and merges

   * **Linked Copy & Unlinked Copy:**

     * **Clear Parents off:** only the top-level copies are parented to their originals; the rest of each copied hierarchy comes along as their children.
     * **Clear Parents on:** every copy becomes a direct child of its own original.

   * **Merged Copy & H Merge:** the merged result is parented to the active object (H Merge: the active object in its group, otherwise the group's root).

.. _modifiers:

Modifiers & Booleans
--------------------

Advanced Copy handles modifiers and boolean setups for you:

* **Merged Copy** and **H Merge** apply every modifier and leave boolean cutters out (see `Merged Copy`_).
* **Linked Copy** and **Unlinked Copy** re-point modifiers at the new copies, so Mirror, Boolean, Array and similar setups keep working (see `Linked Copy & Unlinked Copy`_).
* With a target, **Keep Target Modifiers** decides whether the target keeps its own modifiers (see `Merge Options`_).

Naming and Collection
=====================

Naming
------

By default the copies are named automatically:

* **Linked Copy & Unlinked Copy:** a number at the end of the name counts up (`Smart Numbering`_): ``Cube_01`` becomes ``Cube_02``, ``Name_LOD0`` becomes ``Name_LOD1``. Without a number, Blender's usual ``.001`` is used.
* **Merged Copy & H Merge:** the result is named ``{source}_Merged``.

To choose the name yourself, tick **Name** and type it:

* **Plain text** is used for all new objects.
* ``*`` stands for each source object's name: ``Prop_*_LOD0`` on ``Cube`` gives ``Prop_Cube_LOD0``.

.. dropdown:: Animation: Naming
   :open:

   .. figure:: images/advancedCopy_Name.gif
      :align: left

   *Different ways of setting the name of the newly copied objects.*

.. _Smart Numbering:

.. dropdown:: How does Smart Numbering pick the next name?

   * If the name ends in a number (``Name_LOD0``, ``object_001``), the copy gets the next free number: ``Name_LOD1``, ``object_002``. If there is no number at the end, Blender's default naming applies.
   * For merged copies, ``_Merged`` is added. If that name already exists, the next free slot is used (``Cube_Merged.001``, ``Cube_Merged.002``).
   * With your own name, Smart Numbering still applies as long as the name ends in a number: if it already exists, the next free number is used instead of Blender's ``.001``. With ``*``, it applies to the final, filled-in name.
   * If the text around ``*`` is already part of the source name, the repeated part is dropped and the number counts up instead. That prevents names like ``New_New_Cube`` (from ``New_*`` on ``New_Cube``) or ``Cube_02_01`` (from ``*_01`` on ``Cube_02``).

.. _Target Collection:

Target Collection
-----------------

By default the copies go where you'd expect:

* **Linked Copy & Unlinked Copy:** each copy goes into the same collection(s) as its original.
* **Merged Copy & H Merge:** the new mesh goes into the collection of the active object (or the Scene Collection if there is none).

To choose a collection yourself, tick **Collection** and pick one from the list: all new objects go there.

.. dropdown:: Animation: Target Collection
   :open:

   .. figure:: images/advancedCopy_Collections.gif
      :align: left

   *You can target collections for the new copies or handle it automatically in a reliable way.*

Next Steps
==========

* :doc:`targeting` — replace existing objects with copies of your selection: by selection, a set target or a name search, with a demo video for each.
* :doc:`acdemos` — spirals, wings and other patterns built by repeating a copy with Apply Multi Transform.
