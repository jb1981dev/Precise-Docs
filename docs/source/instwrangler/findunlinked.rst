.. _findunlinked:

========================
Find Unlinked Duplicates
========================

The **Find Unlinked Duplicates** tool searches your scene for objects that share the same geometry as the selected object(s) but are not currently linked to them. These are objects that *should* be instances but aren't — for example, after importing assets from multiple sources or after using :kbd:`Shift+D` instead of :kbd:`Alt+D`.

..
   VIDEO PLACEHOLDER
   .. raw:: html

      <iframe width="700" height="395" src="https://www.youtube.com/embed/PLACEHOLDER" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

How It Works
------------

The operator compares geometry using a **SHA256 fingerprint** — a hash derived from the object's mesh data. When you run the operator, it generates a fingerprint for each selected object and then scans all other objects in the scene for matching fingerprints. Any matches that are not already linked to the selected object are added to the selection.

The fingerprint does not depend on the order in which the mesh stores its vertices and faces, so objects with the same shape match even when they were built or imported in different ways (for example Blender's startup cube and a cube from **Add > Mesh > Cube**). Faces that point the other way (flipped normals) still count as different. Positions are compared to 0.0001 m, so tiny floating-point differences don't matter.

The comparison can optionally include additional data layers to make the fingerprint more precise. In the panel these are the icon toggles to the right of **Find Unlinked**; hover over one to see its name.

**UV Maps (UV)** |icon_fu_uv|
    When enabled, UV map data is included in the fingerprint. This means two objects with identical geometry but different UV layouts are treated as distinct.

**Materials (Mat)** |icon_fu_mat|
    When enabled, material slot assignments are included. Objects with the same geometry but different materials are treated as distinct.

**Attributes (Attr)** |icon_fu_attr|
    When enabled, custom attribute layers are included. Useful for distinguishing objects that carry per-vertex or per-face data. UV maps are left to the **UV** toggle, and Blender's internal attributes (such as the edit-mode selection) are ignored.

.. _findunlinked-transformed:

Transformed Copies
------------------

Find Unlinked also finds copies that were moved, rotated or scaled and then had those transforms applied (:kbd:`Ctrl+A`), so their mesh data no longer looks the same as the original's. This is on by default; you can turn it off with **Xform** |icon_fu_xform|, the last toggle next to **Find Unlinked**, or in the redo/F9 panel.

* **Scale:** uniform scale of any size is found. Non-uniform scale is found up to **Max Stretch** (redo/F9 panel, default 1.33): the largest axis divided by the smallest. With the default, 1 × 1 × 1.3 is found and 1 × 1 × 1.5 is not, so a stretched box doesn't match a cube. Set it to 1 to find uniform scale only, or higher to include more stretched copies.
* **Object scale counts too:** a copy is also found when it looks the same in the viewport, even if its mesh data alone doesn't. That happens when transforms were applied on an object that still has a non-uniform scale: the mesh comes out stretched or skewed, and the object scale cancels it out.
* **Flat meshes** such as planes, decals and floor tiles are found too.
* **Any vertex order:** copies are found even when the mesh stores its vertices and faces in a different order, for example a part that was joined into another mesh and separated again.
* **Mirrored copies** (applied negative scale) are not found, unless the mesh is itself symmetric, so the mirrored copy is the same mesh.
* **Skewed copies** are not found: the difference must be a move, a rotation and a scale along the object's own axes, in the mesh data or as seen in the viewport. An object transform can't hold a skew, so such a copy could never be linked without changing its shape.
* **Edited copies** are not found: every vertex, edge and face has to match.

The report says how many of the found objects are transformed or non-uniform.

.. _findunlinked-link:

Find and Link (Ctrl)
--------------------

:kbd:`Ctrl` + click **Find Unlinked** finds the duplicates and links them to the active object's data in one step.

* **Geometry stays in place:** a transformed copy gets an object transform that puts the shared mesh exactly where its own mesh was. Its origin moves to the same spot on the shape as the active object's origin.
* **Children stay in place** and keep their own location, rotation and scale values.
* **Modifiers:** if any found object has different modifiers than the active object, a popup asks what to do with them:

  * **Keep:** leave them as they are. They can look different afterwards, because linking changes the object's transform (for example a Mirror axis or an Array offset).
  * **Remove:** remove them.
  * **Sync to Source:** replace them with copies of the active object's modifiers, like :doc:`modifiersync`.

  Cancel links nothing.

Some objects are skipped and listed in the report:

* objects with shape keys (linking would lose them);
* transformed copies with constraints or an animated transform, because those would override the new transform;
* objects whose own transform can't hold the difference, for example an object scaled 1 × 1 × 2 whose mesh is also turned 45°: that would need a skewed (sheared) object transform;
* copies stored in a different vertex order that have children parented to vertices (the children would jump to another vertex).

The **Link** option and the modifier choice are also in the redo/F9 panel.

..
   IMAGE PLACEHOLDER
   .. figure:: images/findunlinked_overview.gif
      :align: left

   *Find Unlinked Duplicates selects all scene objects that share geometry with the selection.*

How to Use
----------

#. Select one or more objects whose geometry you want to search for.
#. Optionally adjust the toggles next to **Find Unlinked** in the panel: **UV**, **Mat** and **Attr** make the comparison stricter, **Xform** finds transformed copies.
#. Click **Find Unlinked**.
#. All matching unlinked objects in the scene are added to your selection.
#. Use :doc:`linkselected` to link them all together, or :kbd:`Ctrl` + click **Find Unlinked** next time to find and link in one step.

The UV, Mat, Attr and Xform toggles (and **Max Stretch**, **Link** and the modifier choice) are also available in the redo/F9 panel after the operator runs, so you can adjust them and re-run immediately.

.. note::
   The operator only searches visible objects in the active scene. Objects in disabled or excluded collections are ignored.

Typical Workflow
----------------

This tool is most useful after importing assets from an external source, where objects that represent the same asset have been brought in as separate unlinked meshes. Run **Find Unlinked Duplicates** on one of them, then run **Link Selected** to convert all the matches into proper linked instances, or :kbd:`Ctrl` + click **Find Unlinked** to do both at once. Because transformed copies are found too, this also works on scenes where every copy had its transforms applied.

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
