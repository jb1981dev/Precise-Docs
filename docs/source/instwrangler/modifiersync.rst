.. _modifier_sync:

===============
Modifier Sync
===============

**Modifier Sync** copies the modifiers of one object to all its linked duplicates (instances), so every instance has the same modifier stack. It works with every object type that can have modifiers: meshes, curves, text and so on.

.. raw:: html

    <iframe width="700" height="395" src="https://www.youtube.com/embed/jmYC9DbxdKY?si=hHmqbwuugWyZ6ncr" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <div style="height: 1.5em;"></div>

How to Use
----------

#. Select the object whose modifiers are right.
#. Click **Modifier Sync**. Every other instance in the scene gets the same modifiers, selected or not.

You can sync several instance groups at once: select one object from each group (the one with the right modifiers) and click **Modifier Sync**.

.. dropdown:: Animation: Global Sync
   :open:

   .. figure:: images/modifier_sync_general.gif
      :align: left

   *Global sync on groups of different types of instanced objects.*

Sync Only Some Instances
------------------------

To give just a few instances the same modifiers, and leave the rest alone:

#. Select those instances, all from **one** instance group.
#. Make the one with the right modifiers the **active** object (:kbd:`Shift`-click it last).
#. Click **Modifier Sync**. Only the selected instances change.

Use this to make a variation from a subset of instances.

.. dropdown:: Animation: Limited Sync
   :open:

   .. figure:: images/modifier_sync_limited.gif
      :align: left

   *Limited sync on different groups of instances.*

.. dropdown:: Which object's modifiers are copied?

   For each instance group in the selection, one object is the source (the "leader"):

   * **One object selected from a group:** that object.
   * **Several objects selected from a group:** the **active** object, which must be one of them.

   When everything selected belongs to **one** group and the active object is among them, only the selected instances are synced (see above). In all other cases every instance in the scene is synced.
