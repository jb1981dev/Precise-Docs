.. _cycledata:

==========
Cycle Data
==========

**Cycle Data** swaps what an object *is* while it stays where it is: click **Next** or **Prev** to give it the next or previous mesh (or curve, text, …) in your file, or **Random** for a random one. Location, rotation, scale and modifiers stay the same.

Use it to try out variants of an asset in place, scatter random variations, or switch levels of detail (LODs).

.. raw:: html

   <iframe width="700" height="395" src="https://www.youtube.com/embed/dd3mXKKQt6k?si=TiFg6e3Zyk9GaseU" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   <div style="height: 1.5em;"></div>

How to Use
----------

#. Select one or more objects.
#. Click **Next**, **Prev** or **Random**.

The choices are all data-blocks of the same type in your ``.blend`` file, in **alphabetical order**: a mesh object cycles through meshes, a curve through curves. With several objects selected, each one cycles on its own, so you can mix types.

.. dropdown:: Animation: Cycle Data
   :open:

   .. figure:: images/cycledata.gif
      :align: left

   *Cycling through object data on one or more objects.*

Options
-------

|icon_cd_children| **Include Children** (the icon after **Random**, on by default)
    Also cycles the children of the selected objects, all the way down the hierarchy. Turn it off to change only the selected objects.

|icon_cd_filter| **Filter** (off by default)
    Turns on the search field next to it, so you only cycle through data-blocks whose name matches. See `Filtering`_.

Filtering
---------

Turn on **Filter** and type part of a name: only data-blocks whose name **contains** that text are used (not case-sensitive).

* ``Rock`` cycles through ``Rock_001``, ``Rock_002``, ``My_Rock`` and so on.
* ``v2`` cycles through ``Char_v2``, ``Prop_v2``, ``Asset_v2``.

**Random** uses the filter too, and never gives an object the data it already has. *Example:* select ten objects, filter on ``Rock_`` and click **Random**: each gets a random rock.

.. dropdown:: Animation: Filter
   :open:

   .. figure:: images/cycledata_filter.gif
      :align: left

   *Using a filter to limit the range of cycled objects.*

Per-Object Groups (``%``)
~~~~~~~~~~~~~~~~~~~~~~~~~

With a plain filter, all objects share one list. To give **each object its own list**, put ``%`` (the button next to the field) where the names differ. This is what you want for **LODs** and versions.

*Example:* the filter ``_LOD%``, with ``Cube`` using ``CubeMesh_LOD0`` and ``Cylinder`` using ``CylinderMesh_LOD0``:

* **Next** on ``Cube`` goes ``CubeMesh_LOD0 → LOD1 → LOD2`` and never to a ``CylinderMesh``.
* Select both and click **Next** twice: each is now on its own ``LOD2``.
* At the ends it stops instead of wrapping around, so clicking **Prev** a few times brings every object back to its ``LOD0``.

``_v%`` works the same way for versions: ``Prop`` objects cycle through ``Prop_v1``, ``Prop_v2``, ``Prop_v3``, and ``Asset`` objects through ``Asset_v1``, ``Asset_v2``.

.. dropdown:: Why does every object get the same data with a plain filter?

   A plain filter makes **one shared list** for all objects. An object whose current data is in that list moves to the next or previous entry (wrapping around at the ends). An object whose current data is *not* in the list jumps to the **first** entry, so all such objects get the same data.

   *Example:* objects on ``CubeMesh_LOD0`` and ``CylinderMesh_LOD0`` with the filter ``LOD2`` both jump to ``CubeMesh_LOD2``, the first match. Use ``_LOD%`` to keep each object to its own LODs.

.. dropdown:: How does a % group decide which names belong together?

   The group comes from the object's **current** data name. For ``_LOD%`` on ``CubeMesh_LOD0``, the part before ``_LOD`` (``CubeMesh``) is the group, so the choices are all names that match ``CubeMesh_LOD*``. Text after ``%`` must also match the end of the name.

   * An object whose data name doesn't contain the pattern (for example no ``_LOD``) has no group and is left alone.
   * With ``%`` at the very start of the filter there is no group part, so all matching objects share one list.

Example Workflows
-----------------

**Auditioning assets:** select a ``Tree_Placeholder`` and click **Next** repeatedly to try every tree model (``Tree_Oak``, ``Tree_Pine`` and so on) in place. Add a filter such as ``Tree_`` to skip everything that isn't a tree.

**Random variation:** select many rocks, filter on ``Rock_`` and click **Random** for an instant natural mix.

.. dropdown:: Animation: Auditioning assets
   :open:

   .. figure:: images/cycledata_staging.gif
      :align: left

   *Auditioning trees and rocks and using the randomize and filter functionality.*

**Switching LODs:** filter on ``_LOD%``, select all objects and click **Next** or **Prev** to move each one to its own next or previous LOD.

.. |icon_cd_children| image:: images/Icon_CycleData_IncludeChildren.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_cd_filter| image:: images/Icon_CycleData_Filter.png
   :height: 30px
   :width: 30px
   :align: middle
