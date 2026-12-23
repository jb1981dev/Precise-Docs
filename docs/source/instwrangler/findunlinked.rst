.. _findunlinked:

========================
Find Unlinked Duplicates
========================

**Find Unlinked** selects every object in the scene that is a copy of the selected object but doesn't share its mesh, such as copies made with :kbd:`Shift+D` instead of :kbd:`Alt+D`, or brought in by an import. :kbd:`Ctrl` + click also links them, so they become instances in one step.

..
   VIDEO PLACEHOLDER
   .. raw:: html

      <iframe width="700" height="395" src="https://www.youtube.com/embed/PLACEHOLDER" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

How to Use
----------

#. Select the object you want to find copies of.
#. Click **Find Unlinked**. Every copy in the scene is added to the selection, and the report says how many were found.
#. Click :doc:`linkselected` to turn them into instances of your object.

Or skip step 3: :kbd:`Ctrl` + click **Find Unlinked** finds and links in one go (see :ref:`findunlinked-link`).

..
   IMAGE PLACEHOLDER
   .. figure:: images/findunlinked_overview.gif
      :align: left

   *Find Unlinked Duplicates selects all scene objects that share geometry with the selection.*

.. _findunlinked-transformed:

What It Finds
-------------

A copy has the same shape as your object: every vertex, edge and face matches. It is found even when:

* it was **moved, rotated or scaled** and those transforms were **applied** (:kbd:`Ctrl+A`);
* it was **stretched** a little (up to **Max Stretch**, see below);
* its mesh stores the vertices in **another order**, for example a part that was joined into another mesh and separated again.

It is not found when it was **edited** (even one vertex moved), **mirrored**, **skewed**, or stretched more than Max Stretch allows. Only **visible** objects are searched.

.. dropdown:: Why wasn't a copy found?

   * **It was edited:** every vertex, edge and face has to match. Positions are compared to 0.0001 m, so tiny floating-point differences don't matter, but faces that point the other way (flipped normals) count as different.
   * **It is mirrored** (an applied negative scale). Mirrored copies are only found when the mesh is itself symmetric, so the mirrored copy is the same mesh.
   * **It is skewed:** the difference must be a move, a rotation and a scale along the object's own axes. An object transform can't hold a skew, so such a copy could never be linked without changing its shape.
   * **It is stretched more than Max Stretch allows.** The object's own scale counts too: a copy is also found when it looks the same in the viewport, even if its mesh data alone doesn't. That happens when transforms were applied on an object that still has a non-uniform scale.
   * **It is hidden**, or in a disabled or excluded collection.
   * **UV, Mat or Attr is on** and that data differs.
   * **Xform is off** and the copy was moved, rotated or scaled and applied.

.. dropdown:: How are copies compared?

   Find Unlinked builds a **fingerprint** of each mesh (a SHA256 hash of its geometry) and compares it with every other visible mesh in the scene. Objects that already share your object's mesh are skipped.

   * The fingerprint doesn't depend on the order in which the mesh stores its vertices and faces, so Blender's startup cube matches a cube from **Add > Mesh > Cube**.
   * With **Xform** on, it also works out whether a copy is your object moved, rotated and scaled. Uniform scale of any size is found, and flat meshes such as planes, decals and floor tiles work too. The report says how many of the found objects are transformed or non-uniform.
   * **Attr** ignores UV maps (those are the **UV** toggle) and Blender's internal attributes, such as the edit-mode selection.
   * The active object is the one compared. If no mesh is active, the selected meshes must all share one mesh.

.. _findunlinked-options:

Options
-------

The toggles to the right of **Find Unlinked** in the panel; hover over one to see its name.

|icon_fu_uv| **UV**
    Copies must also have the same UV maps. Off by default.

|icon_fu_mat| **Mat**
    Copies must also have the same materials. Off by default.

|icon_fu_attr| **Attr**
    Copies must also have the same attributes, such as color attributes and other per-vertex or per-face data. Off by default.

|icon_fu_xform| **Xform**
    Also find copies that were moved, rotated, scaled or stretched and then applied. On by default. Turn it off to find only copies whose mesh data is exactly the same as your object's.

After a run, the redo/F9 panel has the same toggles plus:

**Max Stretch** (default 1.33)
    How much a copy's proportions may differ: its longest axis divided by its shortest. With the default, a copy scaled 1 × 1 × 1.3 is found and 1 × 1 × 1.5 is not, so a stretched box doesn't match a cube. Set it to 1 to find only evenly scaled copies, or higher to include more stretched ones.

**Link** and **Modifiers**
    Link the found objects, as with :kbd:`Ctrl` + click, and choose what happens to their modifiers.

.. _findunlinked-link:

Find and Link (Ctrl)
--------------------

:kbd:`Ctrl` + click **Find Unlinked** finds the copies and links them to your object's mesh straight away. Every copy stays exactly where it was, children included.

If a copy has different modifiers than your object, a popup asks what to do with them:

* **Keep:** leave them as they are. They can look different afterwards, because linking changes the object's transform (for example a Mirror axis or an Array offset).
* **Remove:** remove them.
* **Sync to Source:** replace them with your object's modifiers, like :doc:`modifiersync`.

**Cancel** links nothing. Objects that can't be linked safely are left alone and listed in the report.

.. dropdown:: Why was an object skipped?

   * It has **shape keys** (linking would lose them).
   * It is a transformed copy with **constraints** or an **animated transform**, which would override the new transform.
   * Its own transform can't hold the difference, for example an object scaled 1 × 1 × 2 whose mesh is also turned 45°: that would need a skewed (sheared) object transform.
   * Its mesh stores the vertices in a **different order** and it has **children parented to vertices** (the children would jump to another vertex).

.. dropdown:: Where do origins and children end up?

   * A transformed copy gets an object transform that puts the shared mesh exactly where its own mesh was. Its **origin** moves to the same spot on the shape as your object's origin.
   * **Children** stay in place and keep their own location, rotation and scale values.

When to Use It
--------------

* **After an import:** assets often arrive as separate meshes. Find their copies and link them to save memory and edit them all at once.
* **Cleaning up a scene:** copies made with :kbd:`Shift+D`, or copies whose transforms were applied, become instances again.

.. |icon_fu_uv| image:: images/Icon_FindUnlinked_UV.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_fu_mat| image:: images/Icon_FindUnlinked_Materials.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_fu_attr| image:: images/Icon_FindUnlinked_Attributes.png
   :height: 30px
   :width: 30px
   :align: middle
.. |icon_fu_xform| image:: images/Icon_FindUnlinked_Xform.png
   :height: 30px
   :width: 30px
   :align: middle
