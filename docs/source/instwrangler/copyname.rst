Copy Name (Object ↔ Data)
===========================

Two buttons that copy a name between an object and its data (mesh, curve and so on), so instances and their shared mesh can carry one clear name:

* **→ Data-Block:** gives the data the **object's** name.
* **← Object:** gives the object its **data's** name.

.. raw:: html

   <iframe width="700" height="395" src="https://www.youtube.com/embed/5G4moaQi-X0?si=UKAu8jSyMsYRzxDy" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   <div style="height: 1.5em;"></div>

How to Use
----------

#. Select the objects.
#. Click **→ Data-Block** or **← Object**.

Both work on every selected object. Objects without data, such as empties, are skipped.

.. dropdown:: Animation: Copy Name
   :open:

   .. figure:: images/copy_name.gif
      :align: left

   *Using Copy Name to sync names of objects and data blocks across multiple instances.*

Example: Name a Set of Instances
--------------------------------

You have dozens of linked rocks named ``Sphere.001``, ``Sphere.034`` and so on:

#. Rename one rock in the Outliner, for example to ``Rock_Large_01``.
#. With only that rock selected, click **→ Data-Block**: the mesh all rocks share is now ``Rock_Large_01`` too.
#. Select all the rocks (select one and use :doc:`selectlinked`).
#. Click **← Object**: all rocks are named after the mesh.

Blender doesn't allow two objects with the same name, so the rocks become ``Rock_Large_01``, ``Rock_Large_01.001``, ``Rock_Large_01.002`` and so on.

.. tip::
   Use **→ Data-Block** with one object per mesh. With several selected instances of one mesh, the mesh is renamed once for each of them, and the last one wins. For numbered names on objects and data at once, use :doc:`deeprename`.

.. dropdown:: Animation: Copy Name workflow
   :open:

   .. figure:: images/copy_name_advanced.gif
      :align: left

   *Demonstrating a scenario similar to what is described in the workflow example above.*
