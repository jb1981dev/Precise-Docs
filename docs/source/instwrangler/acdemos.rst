.. _acdemos:

.. _acdemos-patterns:

========================
Multi Transform Patterns
========================

Patterns built by repeating a **Linked Copy** with **Apply Multi Transform**: every copy is offset from the previous one by the values in :doc:`multitransform`. Each video starts with the result, then shows how it is made.

Videos play one at a time: the one you scroll to starts by itself, and you can pause, replay or
skip through any video with its controls.

.. Videos and their thumbnails (posters) live in _static/videos/; the playback script in
   _static/js/demo-videos.js. raw:: html is left out of the PDF and EPUB builds.

Snowflake Tree
--------------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_snowflaketree.jpg">
     <source src="../_static/videos/ac_mt_snowflaketree.mp4" type="video/mp4">
   </video>

A spiralling tree of small shapes. The offset is read from a helper object with :kbd:`Ctrl`-click on **Set All**; with **Active Leads** and **Skip Active** on, each Linked Copy grows the spiral from the active object.

Wings
-----

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_wings.jpg">
     <source src="../_static/videos/ac_mt_wings.mp4" type="video/mp4">
   </video>

A pair of wings made from one feather. The feather's offset and rotation are read from a helper (:kbd:`Ctrl`-click **Set All**) and applied to every new copy. After building the first wing, it is copied with mirrored symmetry using a helper.

Curves
------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_curves.jpg">
     <source src="../_static/videos/ac_mt_curves.mp4" type="video/mp4">
   </video>

Advanced Copy also works on curves: a single curve is copied and transformed step by step into a sweeping coil.

Shrinking Spiral
----------------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_shrinkingspiral.jpg">
     <source src="../_static/videos/ac_mt_shrinkingspiral.mp4" type="video/mp4">
   </video>

A spiral of blocks that gets smaller with every step: a scale below 1 in Multi Transform shrinks each new copy relative to the previous one.

Necklace
--------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_necklace.jpg">
     <source src="../_static/videos/ac_mt_necklace.mp4" type="video/mp4">
   </video>

An arc of cubes shrinking and bending away from the starting cube. First the initial row is built, then the new row is twisted around a helper object, building the chain pattern.

Animations
----------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_animations.jpg">
     <source src="../_static/videos/ac_mt_animations.mp4" type="video/mp4">
   </video>

Instance Wrangler also makes linked copies of animated objects: the copies share the animation, so the whole pattern plays it. The source object has a parent helper, so the animation can be copied and transformed.

Circle Pattern
--------------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_circlepattern.jpg">
     <source src="../_static/videos/ac_mt_circlepattern.mp4" type="video/mp4">
   </video>

A circular pattern of tubes. With **Active Leads** and **Skip Active**, every copy is placed around the active object using the values read from a helper.

Fractalicious
-------------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_fractalicious.jpg">
     <source src="../_static/videos/ac_mt_fractalicious.mp4" type="video/mp4">
   </video>

A fractal-like structure built by repeating Linked Copy with Multi Transform values read from a helper object.

Weird Movement
--------------

.. raw:: html

   <video class="iw-demo" muted loop playsinline controls preload="none" width="100%"
          style="aspect-ratio: 1080 / 900; height: auto;"
          poster="../_static/videos/posters/ac_mt_weirdmovement.jpg">
     <source src="../_static/videos/ac_mt_weirdmovement.mp4" type="video/mp4">
   </video>

A spiral of shapes where the starting shapes alternate because of a half-circle rotation. This arrangement is then twisted around a helper object using **Active Leads** and **Skip Active**.

.. Plays one video at a time, the one most in view (see _static/js/demo-videos.js).

.. raw:: html

   <script src="../_static/js/demo-videos.js"></script>
