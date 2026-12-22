Multi Transform
===============

.. image:: images/IW_UI_Panel_MultiTransform.png
   :width: 297px
   :align: left
   :class: iw-panel-image
   :alt: The Multi Transform panel: X/Y/Z rows, Pos/Rot/Scale columns, Set buttons and the Relative, Active Leads and Bypass Children toggles

The **Multi Transform** panel provides a powerful and precise way to manipulate the position, rotation, and scale of multiple objects simultaneously. It's designed for workflows that demand accurate, numeric input, offering a level of control that goes beyond Blender's standard interactive tools.

The panel is organized into a grid layout, with each row corresponding to a transform **axis** (X, Y, and Z). This allows you to view and edit the Position, Rotation, and Scale values for a specific axis all in one place. This structure is controlled by a powerful set of modes, allowing for both standard independent editing and an **Active Leads Mode** which uses the active object as a group pivot.

.. The clear makes the video start below the panel image instead of next to it.
.. raw:: html

   <div style="clear: both;"></div>
   <iframe width="700" height="395" src="https://www.youtube.com/embed/TcjOvJjajvQ?si=HoJK9LkZfPZ27_8A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

.. tip::
   **Demo videos:** :ref:`acdemos-patterns` shows spirals, wings and other patterns made by repeating an
   :doc:`advancedcopy` with **Apply Multi Transform**.

UI Controls Explained
-----------------------

The panel is organized as a grid. On the left is a column of **axis toggles**. To the right are three value columns — one each for **Position**, **Rotation**, and **Scale**.

* **Include Toggles (Pos / Rot / Scale):** The top cell of each value column is a toggle button that controls whether that transform type is included in **Set All** operations. For example, disabling **Rot** means clicking **Set All** will only apply Position and Scale, leaving each object's rotation untouched. These toggles also affect the **Apply Multi Transform** option in :doc:`advancedcopy`. The buttons also support modifier keys for quick value operations — see `Toggle Buttons`_ below.
* **Axis Toggles (X / Y / Z):** Each row on the left side filters which axes are affected. Disabling **Z** means the Z-axis value will never be written, regardless of which Set button you click. These buttons also support modifier keys.
* **Value Fields:** The nine input fields in the grid hold the target values for each axis and transform type. Right-click any field for per-cell operations — see `Right-Click Menu`_ below.
* **Set Buttons:** The row below the grid contains the action buttons:
    * **Set All:** Applies all included transform types to the selection at once.
    * **Set P / Set R / Set S:** Applies only Position, Rotation, or Scale respectively, ignoring the Pos/Rot/Scale include toggles.
* **Mode Toggles:**
    * **Relative:** Switches between Absolute and Relative modes. See `Relative Toggle`_ below.
    * **Active Leads:** Switches to a mode where the active object acts as a pivot for the selection. See `Active Leads Mode`_ below.
    * **Bypass Children** (the small icon button after Active Leads, on by default): when a parent and its children are both selected, only the parent is transformed and the children follow it. Turn it off to transform the selected children as well. See the note under `Set Buttons`_.

.. dropdown:: Animation: Set All
   :open:

   .. figure:: images/multitransform_setall.gif
      :align: left

   Using Set All to set position, rotation and scale at the same time (IW v1.0).

Set Buttons
-----------

The four Set buttons (**Set All**, **Set P**, **Set R**, **Set S**) support these modifier keys:

:kbd:`LMB`
    **Set** — applies the current values to the selection.

:kbd:`Ctrl`
    **Get** — reads the active object's current transform into the value fields (respects axis toggles). Works with any rotation mode. With **Relative** on, the transform is read relative to the object's parent.

:kbd:`Alt`
    **Reset** — resets the transform of the selected objects themselves (not the value fields). **Set P**, **Set R** and **Set S** reset their own channel on all three axes.

    * **Relative off:** objects reset to the world origin — Position 0, Rotation 0°, Scale 1.
    * **Relative on:** objects reset to their parent's transform. Objects without a parent reset to the world origin.

For **Set All**, all three shortcuts also respect the **Pos / Rot / Scale include toggles** — only the enabled transform types are affected.

After a Reset, the redo/F9 panel shows a **Reset Relative to Parent** toggle, so you can switch between the two reset targets afterwards.

Get and Reset are also in each Set button's right-click menu — see `Right-Click Menu`_ below.

.. note::
   When a parent and its children are both selected, **Set** only transforms the parent by default; the children follow it. Turn off the **Bypass Children** toggle (icon button next to Active Leads) to transform the selected children as well. **Reset** resets every selected object, parents first.

With **Bypass Children** off (and Active Leads off — see `Active Leads Mode`_ for that case), the selected children are handled parents first:

* **Relative:** each child gets the change on top of what it inherits from its parent.
* **Absolute position:** every selected object is put on the entered world coordinate, children included.
* **Absolute rotation and scale:** each object's own values are set. For a child these are relative to its parent, so it ends up with its parent's rotation or scale plus the entered values.

Toggle Buttons
--------------

The six toggle buttons — **X**, **Y**, **Z** (row toggles) and **Pos**, **Rot**, **Scale** (column toggles) — are operator buttons that support modifier keys operating directly on their associated value fields, without changing the toggle state:

:kbd:`LMB`
    **Toggle** — enables or disables the row or column.

:kbd:`Shift`
    **Round** — snaps the associated value fields to the nearest clean step: 0.5 m for Position, 1° for Rotation, 0.1 for Scale.

:kbd:`Ctrl`
    **Invert** — negates the associated values (sign flip for Position and Rotation).

:kbd:`Alt`
    **Reset** — resets the associated value fields to their defaults: Position → 0, Rotation → 0°, Scale → 1.

For the **axis row buttons** (X / Y / Z), Round / Invert / Reset apply across all three transform types for that axis, but only the columns currently enabled by the Pos / Rot / Scale include toggles are affected.

For the **column buttons** (Pos / Rot / Scale), Round / Invert / Reset apply to all three values in that column, but only the rows currently enabled by the X / Y / Z axis toggles are affected.

Round, Invert and Reset are also in each toggle's right-click menu — see `Right-Click Menu`_ below.

.. dropdown:: Animation: Toggle button operations
   :open:

   .. figure:: images/multitransform_gridoperations.gif
      :align: left

   Using various Toggle Button modifier key operations (round, invert, reset) (IW v1.2).

Right-Click Menu
-----------------

Right-clicking a Multi Transform button or field adds its operations to the bottom of Blender's context menu. For buttons, these are the same as their modifier-key clicks, and the menu shows the matching key, so it doubles as a reminder of the shortcuts.

**Value fields** — per-cell operations:

* **Set** *field* **to Selection** — applies this single value to all selected objects (respects Relative and Active Leads modes).
* **Get** *field* **from Active** — reads this single value from the active object into the field.
* **Round** *field* — snaps the value to the nearest clean step.
* **Invert** *field* — negates the value.
* **Reset** *field* — resets the value to its default (0 for Position and Rotation, 1 for Scale).

**Set buttons** (Set All, Set P, Set R, Set S) — see `Set Buttons`_:

* **Get … from Active** (:kbd:`Ctrl`) — reads the active object's transform into the value fields.
* **Reset … of Selection** (:kbd:`Alt`) — resets the selected objects' transforms.

**Toggle buttons** (X / Y / Z, Pos / Rot / Scale) — see `Toggle Buttons`_:

* **Round … Values** (:kbd:`Shift`), **Invert … Values** (:kbd:`Ctrl`), **Reset … Values** (:kbd:`Alt`) — act on the values of that row or column.

.. dropdown:: Animation: Right-click menu
   :open:

   .. figure:: images/multitransform_rightmouse.gif
      :align: left

   Using per-cell operations in the right-click menu (IW v1.2).


Relative Toggle
------------------
The **Relative** toggle lets you switch between relative and absolute transform mode.

* **Absolute Mode** (``Relative`` disabled): This mode sets the transform values to the **exact numbers** you enter. It's perfect for aligning objects to a specific coordinate.
    * Example: To align all selected objects to a height of 5 meters, you would disable ``Relative``, enter ``5.0`` in the Z position field, and click **Set**.

* **Relative Mode** (``Relative`` enabled): This mode **adds** (or multiplies for scale) the entered values to each object's current transform. It's ideal for nudging a selection of objects while preserving their existing arrangement.
    * Example: To move all selected objects 2 units to the right, you would enable ``Relative``, enter ``2.0`` in the X position field, and click **Set**.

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
----------------------

Enabling **Active Leads** makes the **active object** the pivot point for the entire selection, like a lead dancer guiding their partners.
 
* **Position:** The entire group moves rigidly to place the active object at the target coordinates.
* **Rotation:** Followers **orbit** around the active object as it rotates to its new orientation.
* **Scale:** The active object is scaled by the specified factor, and all followers scale with it, moving further from or closer to the leader proportionally.

**Relative Toggle:** offers a lot of flexibility in Active Leads mode.

* **Relative Mode Off (Absolute Mode):** You are setting an **absolute target** for the leader, and the followers will arrange themselves around it.
* **Relative Mode On:** In this mode, the UI values represent an **incremental change** that is applied to the active object, and the followers move with it in a parented fashion with each click.

**Parents and children:** The active object can also be a child whose selected parent would normally be bypassed. It still leads: the change is worked out from the active object and applied to its selected parents, and it comes along with them. With **Bypass Children** off in Relative mode, the selected children get the change on top of what they inherit, the active object included. In Absolute mode, Bypass Children makes no difference: the active object lands on the values and the rest follows.

**See it in action:** several demos in :ref:`acdemos-patterns` use Active Leads to twist copies around a helper object.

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
