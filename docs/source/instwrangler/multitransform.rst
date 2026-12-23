Multi Transform
===============

.. image:: images/IW_UI_Panel_MultiTransform.png
   :width: 313px
   :align: left
   :class: iw-panel-image
   :alt: The Multi Transform panel: X/Y/Z rows, Pos/Rot/Scale columns, Set buttons and the Relative, Active Leads and Bypass Children toggles

**Multi Transform** moves, rotates and scales all selected objects at once by typing numbers: set them all to an exact value, or change each by the same amount.

The grid has a row per axis (**X**, **Y**, **Z**) and a column per transform (**Pos**, **Rot**, **Scale**), so everything for one axis sits on one line.

Its values are also used by :doc:`advancedcopy` to place new copies (**Apply Multi Transform**), which is how the :ref:`patterns <acdemos-patterns>` are made.

.. The clear makes the video start below the panel image instead of next to it.
.. raw:: html

   <div style="clear: both;"></div>
   <iframe width="700" height="395" src="https://www.youtube.com/embed/TcjOvJjajvQ?si=HoJK9LkZfPZ27_8A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
   <div style="height: 1.5em;"></div>

How to Use
----------

#. Select the objects.
#. Type the values in the grid.
#. Click **Set P**, **Set R** or **Set S** to apply one column, or **Set All** to apply all three.

*Example:* type ``2`` in the **Pos** field of row **X** and click **Set P**: every selected object moves 2 m along X. **Relative** is on by default, so values are **added** to what the objects already have. Turn it off to put every object **at** X = 2 instead (see `Relative Toggle`_).

.. dropdown:: Animation: Set All
   :open:

   .. figure:: images/multitransform_setall.gif
      :align: left

   Using Set All to set position, rotation and scale at the same time (IW v1.0).

The Panel
---------

* **Value fields:** the nine numbers to apply. Right-click one for actions on that single value (`Right-Click Menu`_).
* **Set All / Set P / Set R / Set S:** apply the values. **Set All** applies only the columns that are switched on; **Set P**, **Set R** and **Set S** always apply their own column.
* **X / Y / Z** (left): switch an axis on or off. An axis that is off is never changed.
* **Pos / Rot / Scale** (top): switch a column on or off for **Set All** (and for **Apply Multi Transform** in :doc:`advancedcopy`).
* **Relative** (on): add the values to the current ones, or set them exactly (`Relative Toggle`_).
* **Active Leads** (off): move, rotate and scale the selection as one group around the active object (`Active Leads Mode`_).
* **Bypass Children** (the icon button at the end, on): when a parent and its children are both selected, only the parent is transformed and the children follow it (`Parents and Children`_).

The buttons also have quick actions on :kbd:`Shift`, :kbd:`Ctrl` and :kbd:`Alt` (`Quick Actions`_).

Relative Toggle
---------------

* **Relative on** (default): the values are **added** to each object's current transform (for scale: multiplied). Use it to nudge a selection while keeping its arrangement. *Example:* ``2`` in X position and **Set P** moves everything 2 m to the right.
* **Relative off** (absolute): objects get **exactly** the values you enter. Use it to line objects up. *Example:* ``5`` in Z position and **Set P** puts everything at a height of 5 m.

.. dropdown:: Animations: Position, Rotation & Scale
   :open:

   .. figure:: images/multitransform_position.gif
      :align: left

   Setting the position in absolute and relative mode and using the axis rows (IW v1.0).

   .. figure:: images/multitransform_rotation.gif
      :align: left

   Setting the rotation in absolute and relative mode and using the axis rows (IW v1.0).

   .. figure:: images/multitransform_scale.gif
      :align: left

   Setting the scale in absolute and relative mode and using the axis rows (IW v1.0).

Active Leads Mode
-----------------

With **Active Leads** on, the **active object** leads and the rest of the selection follows, like a lead dancer guiding their partners:

* **Position:** the whole group moves rigidly, so that the active object ends up at the values.
* **Rotation:** the others **orbit** around the active object as it turns.
* **Scale:** the active object scales, and the others scale with it, moving further from or closer to it.

With **Relative** off, the values are the active object's target, and the others arrange themselves around it. With **Relative** on, each click applies the values as a change to the active object, and the others move with it as if parented to it.

Several :ref:`pattern demos <acdemos-patterns>` use Active Leads to twist copies around a helper object.

.. dropdown:: Animations: Active Leads
   :open:

   .. figure:: images/multitransform_activeleadspos.gif
      :align: left

   Use Active Leads to move objects as a group, using the active object as the group pivot (IW v1.0).

   .. figure:: images/multitransform_activeleadsrot.gif
      :align: left

   Use Active Leads to rotate objects as a group, using the active object as the group pivot (IW v1.0).

   .. figure:: images/multitransform_activeleadsscale.gif
      :align: left

   Use Active Leads to scale objects as a group, using the active object as the group pivot (IW v1.0).

.. dropdown:: What if the active object is a child in the selection?

   It still leads, even when its selected parent would normally be bypassed: the change is worked out from the active object and applied to its selected parents, and it comes along with them. With **Bypass Children** off in Relative mode, the selected children get the change on top of what they inherit, the active object included. In Absolute mode, Bypass Children makes no difference: the active object lands on the values and the rest follows.

Parents and Children
--------------------

When a parent and its children are both selected, **Set** only transforms the parent by default, and the children follow it. Turn off **Bypass Children** (the icon button after Active Leads) to transform the selected children as well. **Reset** always resets every selected object, parents first.

.. dropdown:: How are selected children transformed with Bypass Children off?

   With Active Leads off (for Active Leads, see `Active Leads Mode`_), the selected children are handled parents first:

   * **Relative:** each child gets the change on top of what it inherits from its parent.
   * **Absolute position:** every selected object is put on the entered world coordinate, children included.
   * **Absolute rotation and scale:** each object's own values are set. For a child these are relative to its parent, so it ends up with its parent's rotation or scale plus the entered values.

Quick Actions
-------------

Hold a key while clicking a button. Every quick action is also in the button's right-click menu, with its key next to it, so you don't need to remember them.

.. list-table::
   :header-rows: 1
   :widths: 28 24 24 24

   * - Button
     - :kbd:`Shift`
     - :kbd:`Ctrl`
     - :kbd:`Alt`
   * - **Set All / P / R / S**
     - —
     - **Get:** read the active object's values into the fields
     - **Reset** the selected objects
   * - **X / Y / Z**, **Pos / Rot / Scale**
     - **Round** the row's or column's values
     - **Invert** them
     - **Reset** them

.. dropdown:: What exactly do Get and Reset do on the Set buttons?

   * **Get** (:kbd:`Ctrl`) reads the active object's current transform into the value fields, only for the axes that are switched on. It works with any rotation mode. With **Relative** on, the transform is read relative to the object's parent.
   * **Reset** (:kbd:`Alt`) resets the transform of the **selected objects** themselves, not the value fields. **Set P**, **Set R** and **Set S** reset their own channel on all three axes.

     * **Relative off:** objects reset to the world origin: Position 0, Rotation 0°, Scale 1.
     * **Relative on:** objects reset to their parent's transform. Objects without a parent reset to the world origin.

     After a Reset, the redo/F9 panel has a **Reset Relative to Parent** toggle, so you can switch between the two afterwards.

   * For **Set All**, Get and Reset only touch the columns that are switched on (Pos / Rot / Scale).

.. dropdown:: What exactly do Round, Invert and Reset do on the toggles?

   They change the **values** in the fields, not the toggle itself:

   * **Round** (:kbd:`Shift`) snaps to the nearest clean step: 0.5 m for Position, 1° for Rotation, 0.1 for Scale.
   * **Invert** (:kbd:`Ctrl`) flips the sign (Position and Rotation).
   * **Reset** (:kbd:`Alt`) sets the defaults: Position 0, Rotation 0°, Scale 1.

   An **axis button** (X / Y / Z) acts on its row, but only in the columns that are switched on. A **column button** (Pos / Rot / Scale) acts on its column, but only in the rows that are switched on.

.. dropdown:: Animation: Toggle button operations
   :open:

   .. figure:: images/multitransform_gridoperations.gif
      :align: left

   Using various Toggle Button modifier key operations (round, invert, reset) (IW v1.2).

Right-Click Menu
----------------

Right-click a Multi Transform button or field: its actions are added at the bottom of Blender's context menu. For buttons these are the quick actions above, with their key shown. For a **value field**, they act on that single value:

* **Set** *field* **to Selection** — apply just this value to the selected objects (Relative and Active Leads apply).
* **Get** *field* **from Active** — read just this value from the active object.
* **Round**, **Invert** or **Reset** *field* — as with the toggle buttons, for this one value.

.. dropdown:: Animation: Right-click menu
   :open:

   .. figure:: images/multitransform_rightmouse.gif
      :align: left

   Using per-cell operations in the right-click menu (IW v1.2).
