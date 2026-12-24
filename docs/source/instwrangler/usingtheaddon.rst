.. _usingtheaddon:

================
Getting Started
================

This page covers how to install Instance Wrangler and the different ways you can access its tools once it is installed.

Installation
------------

Instance Wrangler is a Blender **extension** and needs **Blender 4.3 or newer**.

#. Download the Instance Wrangler ``.zip`` file from the store platform. Do not unzip it.
#. In Blender, open **Edit > Preferences > Get Extensions**.
#. Click the drop-down arrow in the top right and choose **Install from Disk...**.
#. Select the downloaded ``.zip`` file.

Instance Wrangler is installed and enabled right away. You can also drag the ``.zip`` file into the Blender
window and confirm the installation.

Updating
^^^^^^^^

Install the ``.zip`` of the new version the same way; it replaces the installed version.

.. note::
   Versions up to 1.1.35 were installed as a legacy add-on. When you upgrade from such a version, first
   remove the old one in **Edit > Preferences > Add-ons** (find Instance Wrangler, expand it and click
   **Remove**), then install the new version as described above, so the two do not run side by side.

Accessing the Tools
-------------------

.. pt-anim:: user_interface
   :version: IW 1.2

   The different areas of the Instance Wrangler user interface.

Instance Wrangler's tools are available from four different locations. All of them share the same operators, so you can use whichever fits your workflow.

N-Panel (Sidebar)
^^^^^^^^^^^^^^^^^

Open the sidebar with :kbd:`N` in the 3D Viewport and navigate to the **Precise** tab. This is the main persistent panel and is always available. Toolsets can be shown, hidden, and reordered in the preferences (see `Preferences`_).

Header Toolbar
^^^^^^^^^^^^^^

The **IW logo button** is permanently present in the 3D Viewport's tool header — the same bar as the transform orientation dropdown, pivot point, and snap controls. Click the logo to expand the toolkit buttons inline. Each button opens a floating panel with the same layout as the corresponding N-panel section.

Popup Menu
^^^^^^^^^^

Press :kbd:`Ctrl+Y` in Object Mode or Edit Mode to open a floating popup containing all toolsets in one place. Toolset visibility and ordering mirrors your N-panel preferences.

Right-Click Context Menu
^^^^^^^^^^^^^^^^^^^^^^^^

Right-click in the 3D Viewport and open the **Instance Wrangler** submenu for quick one-off actions without opening any panel.

* **Object Mode:** all major operators.
* **Edit Mode:** only the tools that are safe while editing a mesh: **Unlink**, **Select Linked**, and **Copy Object Name to Data-Block** / **Copy Data-Block Name to Object**. **Unlink** makes the mesh you are editing unique and keeps you in Edit Mode, so your edits no longer change its other instances. For all other tools, switch to Object Mode.

Redo Panel (F9)
^^^^^^^^^^^^^^^

After running any operator, press :kbd:`F9` or expand the **Last Operator** panel in the viewport's bottom-left corner to adjust its settings. Most operators record their options here — for example, Multi Transform records axis toggles and values, and Advanced Copy records all placement and naming settings.

Getting Help in Blender
-----------------------

* **? button:** click the **?** at the right of a toolset's header to open its page in this documentation.
* **Online Manual:** right-click any Instance Wrangler button or setting and choose **Online Manual**, or hover over it and press :kbd:`F1`. This opens the page, and where there is one the section, that explains it.

Don't need the **?** buttons? Turn off **Show Help Buttons** in the preferences.

Preferences
-----------

Open the preferences via **Edit > Preferences > Add-ons**, find Instance Wrangler, and expand its entry. The preferences contain two sections: a short overview of where to find the tools, with buttons for this documentation and for reporting a bug and the **Show Help Buttons** option, and the **Toolset Management** table.

Toolset Management
^^^^^^^^^^^^^^^^^^

Each of the five toolsets (**Multi Transform**, **Advanced Copy**, **Instance Management**, **Data Ops**, **Blender Menus**) has four controls in the preferences table:

:Order:
    The position of the toolset relative to the others. Use the up/down arrows to reorder. Lower numbers appear higher in the panel.

:N-Panel:
    Whether the toolset is shown in the N-panel sidebar. Disable to hide a toolset you don't use.

:Popup:
    Whether the toolset is shown in the :kbd:`Ctrl+Y` popup menu.

:Header:
    Whether the toolset has a button in the header toolbar (the row that opens with the **IW** logo button).

.. figure:: images/IW_UI_Settings_ToolsetManagement.png
   :width: 700px
   :align: left
   :alt: The Toolset Management table: Order, N-Panel, Popup and Header for each of the five toolsets

*The Toolset Management table in the preferences.*
