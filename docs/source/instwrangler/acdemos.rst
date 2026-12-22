.. _acdemos:

=====================
Advanced Copy Demos
=====================

Usage examples of :doc:`advancedcopy`, grouped by topic.

Videos play one at a time: the one you scroll to starts by itself, and you can pause, replay or
skip through any video with its controls.

.. Videos and their thumbnails (posters) live in _static/videos/; the playback script in
   _static/js/demo-videos.js. raw:: html is left out of the PDF and EPUB builds.
   The texts marked DRAFT below are first drafts: review and remove the marker.

.. _acdemos-patterns:

Advanced Copy - Multi Transform Patterns
----------------------------------------

Patterns built by repeating a **Linked Copy** with **Apply Multi Transform**: every copy is offset from the previous one by the values in :doc:`multitransform`. Each video starts with the result, then shows how it is made.

Snowflake Tree
^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_snowflaketree.jpg">
     <source src="../_static/videos/ac_mt_snowflaketree.mp4" type="video/mp4">
   </video>

.. DRAFT

A spiralling tree of small shapes. The offset is read from a helper object with :kbd:`Ctrl`-click on **Set All**; with **Active Leads** and **Skip Active** on, each Linked Copy grows the spiral from the active object.

Wings
^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_wings.jpg">
     <source src="../_static/videos/ac_mt_wings.mp4" type="video/mp4">
   </video>

.. DRAFT

A pair of wings made from one feather. The feather's offset and rotation are read from a helper (:kbd:`Ctrl`-click **Set All**) and applied to every new copy. After building the first wing, it is copied with mirrored symmetry using a helper.

Curves
^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_curves.jpg">
     <source src="../_static/videos/ac_mt_curves.mp4" type="video/mp4">
   </video>

.. DRAFT

Advanced Copy also works on curves: a single curve is copied and transformed step by step into a sweeping coil.

Shrinking Spiral
^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_shrinkingspiral.jpg">
     <source src="../_static/videos/ac_mt_shrinkingspiral.mp4" type="video/mp4">
   </video>

.. DRAFT

A spiral of blocks that gets smaller with every step: a scale below 1 in Multi Transform shrinks each new copy relative to the previous one.

Necklace
^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_necklace.jpg">
     <source src="../_static/videos/ac_mt_necklace.mp4" type="video/mp4">
   </video>

.. DRAFT

An arc of cubes shrinking and bending away from the starting cube. First the initial row is built, then the new row is twisted around a helper object, building the chain pattern.

Animations
^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_animations.jpg">
     <source src="../_static/videos/ac_mt_animations.mp4" type="video/mp4">
   </video>

.. DRAFT

Instance Wrangler also makes linked copies of animated objects: the copies share the animation, so the whole pattern plays it. The source object has a parent helper, so the animation can be copied and transformed.

Circle Pattern
^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_circlepattern.jpg">
     <source src="../_static/videos/ac_mt_circlepattern.mp4" type="video/mp4">
   </video>

.. DRAFT

A circular pattern of tubes. With **Active Leads** and **Skip Active**, every copy is placed around the active object using the values read from a helper.

Fractalicious
^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_fractalicious.jpg">
     <source src="../_static/videos/ac_mt_fractalicious.mp4" type="video/mp4">
   </video>

.. DRAFT

A fractal-like structure built by repeating Linked Copy with Multi Transform values read from a helper object.

Weird Movement
^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_weirdmovement.jpg">
     <source src="../_static/videos/ac_mt_weirdmovement.mp4" type="video/mp4">
   </video>

.. DRAFT

A spiral of shapes where the starting shapes alternate because of a half-circle rotation. This arrangement is then twisted around a helper object using **Active Leads** and **Skip Active**.

.. _acdemos-targetmode:

Advanced Copy - Target Mode
---------------------------

Target Mode replaces existing objects with copies of your selection instead of adding new ones. These videos show the four ways to pick targets and what you can do with them.

.. _acdemo-set:

Set Target
^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 884; height: auto;"
          poster="../_static/videos/posters/ac_target_set.jpg">
     <source src="../_static/videos/ac_target_set.mp4" type="video/mp4">
   </video>

.. DRAFT

**Set** mode: pick one object as the target. A Linked Copy replaces it with a linked copy of the selected group (parenting, booleans and modifiers included); a Merged Copy replaces the target and all its instances with one merged mesh.

.. _acdemo-selection:

Selection Target
^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 884; height: auto;"
          poster="../_static/videos/posters/ac_target_selection.jpg">
     <source src="../_static/videos/ac_target_selection.mp4" type="video/mp4">
   </video>

.. DRAFT

**Selection** mode: select the objects to replace, then :kbd:`Shift`-click the source so it is active. Each selected object is replaced with a linked copy of the source hierarchy, or with a merged copy.

.. _acdemo-sync:

Sync Instance Groups
^^^^^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_sync.jpg">
     <source src="../_static/videos/ac_sync.mp4" type="video/mp4">
   </video>

.. DRAFT

Keep instanced groups in sync: after editing one group, a Linked Copy in Target Mode updates every other instance. Set a target with the eyedropper to sync just one group, or use **Find** mode with an empty search to sync them all.

.. _acdemo-find-basics:

Find Target: Basics
^^^^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 884; height: auto;"
          poster="../_static/videos/posters/ac_target_find_basics.jpg">
     <source src="../_static/videos/ac_target_find_basics.mp4" type="video/mp4">
   </video>

.. DRAFT

**Find** mode searches targets by name. With ``Spaceship_%``, every object whose name matches is replaced, whatever its type; the hierarchy is duplicated and the copies stay linked.

.. _acdemo-find-adv:

Find Target: Multiple Sources
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 884; height: auto;"
          poster="../_static/videos/posters/ac_target_find_adv.jpg">
     <source src="../_static/videos/ac_target_find_adv.mp4" type="video/mp4">
   </video>

.. DRAFT

Replace many targets from several sources in one go. With a pattern like ``Fleet_*_%``, each source finds its own targets by name; the result is a set of linked groups, or a merged mesh per group with **H-Merge**.

.. _acdemo-advops-1:

Advanced Operations: Parents and Children
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_target_advancedops_1.jpg">
     <source src="../_static/videos/ac_target_advancedops_1.mp4" type="video/mp4">
   </video>

.. DRAFT

Target any part of a hierarchy: turn off **Include Children** to replace only the parents, turn on **Skip Active** and **Include Children** to replace only the children, or target a child to replace part of a hierarchy.

.. _acdemo-advops-2:

Advanced Operations: Destructive Merge
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_target_advancedops_2.jpg">
     <source src="../_static/videos/ac_target_advancedops_2.mp4" type="video/mp4">
   </video>

.. DRAFT

Merge a group into itself: **H-Merge** with **Include Children** replaces the original group with a merged copy. In **Set** mode the merge also replaces all instances of the target.

.. Plays one video at a time, the one most in view (see _static/js/demo-videos.js).

.. raw:: html

   <script src="../_static/js/demo-videos.js"></script>
