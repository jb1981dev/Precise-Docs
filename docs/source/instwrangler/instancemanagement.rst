.. _instancemanagement:

===================
Instance Management
===================

.. image:: images/IW_UI_Panel_InstanceManagement.png
   :width: 297px
   :align: left
   :class: iw-panel-image
   :alt: The Instance Management panel: Apply Transforms, Modifier Sync, Apply Modifiers, Select Linked, Link Selected, Unlink, Group Unlink, Find Unlinked, Deactivate Selected and Select Children

The **Instance Management** panel gathers the tools for working with linked duplicates (instances): apply transforms and modifiers to every instance at once, select, link and unlink instances, and find duplicates that should be instances.

.. Sidebar navigation for this panel's pages. Keep in sync with the list below.
.. toctree::
   :maxdepth: 1
   :hidden:

   applytransforms
   modifiersync
   applymodifiers
   selectlinked
   linkselected
   unlink
   groupunlink
   findunlinked
   deactivateselected
   selectchildren

.. The clear starts the Tools list below the panel image.
.. raw:: html

   <div style="clear: both;"></div>

.. rubric:: Tools

* :doc:`applytransforms` — apply position, rotation or scale to an object and all of its instances, without making it single user.
* :doc:`modifiersync` — copy the modifier stack of an object to all of its instances.
* :doc:`applymodifiers` — bake the modifier stack into the geometry of an object and all of its instances.
* :doc:`selectlinked` — add all linked duplicates of the selected objects to the selection.
* :doc:`linkselected` — make the selected objects instances of the active object, converting object types where needed.
* :doc:`unlink` — give each selected instance its own copy of its data, making it independent.
* :doc:`groupunlink` — split the selected instances off into a new group that stays linked to each other.
* :doc:`findunlinked` — find objects with the same geometry that are not linked yet, ready for Link Selected.
* :doc:`deactivateselected` — clear the active object without changing the selection.
* :doc:`selectchildren` — add all children of the selected objects to the selection, across several hierarchies at once.
