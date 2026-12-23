.. _deeprename:

===========
Deep Rename
===========

**Deep Rename** renames the selected objects **and** their data (mesh, curve and so on) in one go, with numbering and name patterns. Blender keeps object and data names separate, so renaming an object normally leaves its mesh with the old name; Deep Rename keeps them in sync.

How to Use
----------

#. Select the objects. The **active** object is number 1.
#. Click **Deep Rename**. A dialog opens with the active object's name, and a **live preview** of the new object and data name.
#. Type the new name, using the tokens below for numbers and original names.
#. Click **OK** or press :kbd:`Enter`.

*Example:* type ``Prop_##``, set **Numbering** to **Selection**, and three objects become ``Prop_01``, ``Prop_02``, ``Prop_03``.

.. note::
   **Numbering** is **Datablock Group** by default: the number restarts for each mesh, so linked copies of one mesh are numbered 01, 02, … and the next mesh starts at 01 again. To number every object in the selection in turn, choose **Selection**.

.. dropdown:: Animation: Deep Rename Basics and UI
   :open:

   .. figure:: images/deeprename_basics.gif
      :align: left

   *Basic operations using Deep Rename (IW v1.2)*

   .. figure:: images/deeprename_ui.gif
      :align: left

   *Deep Rename User Interface (IW v1.2)*

Name Patterns
-------------

Type the tokens, or click the **\***, **%** and **#** buttons next to the field. **×** clears the field.

.. list-table::
   :header-rows: 1
   :widths: 16 38 46

   * - Token
     - Becomes
     - Example
   * - plain text
     - itself
     - ``MyProp`` → ``MyProp``
   * - ``*``
     - the object's current name
     - ``*_Collision`` on ``Box`` → ``Box_Collision``
   * - ``%``
     - the data's current name
     - ``%_LOD0`` on an object with mesh ``Rock`` → ``Rock_LOD0``
   * - ``#``, ``##``, ``###``
     - a number, padded to that many digits
     - ``Asset_###`` → ``Asset_001``, ``Asset_002``, …

Tokens can be combined, for example ``*_%_##``.

.. dropdown:: Animation: Deep Rename Wildcards
   :open:

   .. figure:: images/deeprename_wildcards.gif
      :align: left

   *Deep Rename Wildcards (IW v1.2)*

.. dropdown:: Animation: Deep Rename Numbering using hash signs
   :open:

   .. figure:: images/deeprename_numbering.gif
      :align: left

   *Deep Rename numbering (IW v1.2)*

.. dropdown:: How do * and % name the data itself?

   * ``*`` in a **data** name becomes the data's own original name, not the object's. That way a mesh shared by several objects gets a predictable name, whichever object is active. *Example:* ``*_Dead`` on object ``Tree`` whose mesh is named ``Shrub``: object ``Tree_Dead``, mesh ``Shrub_Dead``.
   * ``%`` becomes the original data name in both the object name and the data name. Use it to put the data name into object names.
   * Using both ``*`` and ``%`` shows a warning: for data names they mean the same thing, so only ``%`` is applied there. Object names still use both.

.. dropdown:: What do the token buttons do exactly?

   * Clicking ``*`` or ``%`` again **removes** that token from the pattern.
   * Clicking ``#`` again adds another ``#`` for more digits.
   * The buttons put the chosen **Separator** between the token and the text next to it. Text you type yourself is never changed.

Dialog Options
--------------

**Numbering** (Datablock Group)
    * **Selection:** ``#`` counts through the whole selection, the active object first.
    * **Datablock Group:** ``#`` restarts for each shared mesh (or other data). *Example:* ``%_##`` on two linked ``Cube`` objects and two linked ``Sphere`` objects gives ``Cube_01``, ``Cube_02``, ``Sphere_01``, ``Sphere_02``.

**Separator** (``_``)
    The character placed between tokens and text: none, ``_``, ``-``, ``.`` or ``~``. Changing it updates the pattern straight away.

**Extend to all datablock users** (off)
    Also renames objects that are **not selected** but share data with the selected ones, so every user of a mesh gets a matching name.

.. dropdown:: How does changing the Separator update my pattern?

   The separators next to tokens are replaced with the new one. Choosing **None** removes them; choosing a separator again puts it back in the right places. Text you typed yourself is left alone.

.. dropdown:: What happens when names clash?

   If a new data name already exists, or several different meshes would get the same name (for example the plain name ``MyProp``), a number is added automatically: ``MyProp_1``, ``MyProp_2`` (with the chosen separator). The dialog shows a warning when this happens, and the preview shows the final names before you click **OK**.

More Examples
-------------

* ``*_Collision`` on ``Box``, ``Sphere`` and ``Cone`` → ``Box_Collision``, ``Sphere_Collision``, ``Cone_Collision``.
* ``%_##`` with **Datablock Group** on two linked ``Cube`` and two linked ``Sphere`` objects → ``Cube_01``, ``Cube_02``, ``Sphere_01``, ``Sphere_02``.
* ``Prop_##`` with **Selection** → ``Prop_01``, ``Prop_02``, ``Prop_03``.
* ``MyProp`` (no tokens) → every object and its data is named ``MyProp``, with a number added where names clash.
