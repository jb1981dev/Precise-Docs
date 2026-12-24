/* Demo videos (video.pt-demo): play one unit at a time, the one that is most in view.
 *
 * - A unit is one video, or a row of clips (.pt-anim-group): the clips in a row start and
 *   stop together.
 * - A unit starts by itself when at least 60% of it is visible and no other unit is
 *   playing in view; it pauses when it scrolls (mostly) out of view.
 * - Playing a video by hand pauses the other units, and it keeps playing until it leaves view.
 * - A video paused by hand is not restarted until it has left the view once; the other
 *   clips in its row keep playing.
 * - With "reduce motion" set in the system, nothing starts by itself.
 * - window.ptDemoVideos.suspend() pauses everything and stops starting by itself (e.g.
 *   while a lightbox is open); resume() switches it back on.
 * Videos use preload="none" or "metadata" and a poster, so only a video that plays is
 * downloaded in full.
 */
(function () {
  "use strict";

  if (window.ptDemoVideos) {
    return;  // included twice (page script tag and conf.py): run once
  }
  var api = { suspend: function () {}, resume: function () {} };
  window.ptDemoVideos = api;

  function init() {
    var videos = Array.prototype.slice.call(document.querySelectorAll("video.pt-demo"));
    if (!videos.length || !("IntersectionObserver" in window)) {
      return;
    }
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var START_RATIO = 0.6;   // visible share needed to start by itself
    var KEEP_RATIO = 0.25;   // below this a playing unit is paused
    var ratios = new Map();  // unit element -> visible share
    var pausedByUser = new Set();
    var current = null;      // the unit that is playing
    var suspended = false;

    // Units: a row of clips, or a single video.
    var units = [];
    var unitOf = new Map();
    videos.forEach(function (video) {
      var el = video.closest(".pt-anim-group") || video;
      var unit = units.filter(function (u) { return u.el === el; })[0];
      if (!unit) {
        unit = { el: el, videos: [] };
        units.push(unit);
      }
      unit.videos.push(video);
      unitOf.set(video, unit);
    });

    function ratio(unit) {
      return ratios.get(unit.el) || 0;
    }

    function playing(unit) {
      return unit.videos.some(function (v) { return !v.paused; });
    }

    function autoPause(unit) {
      unit.videos.forEach(function (video) {
        if (!video.paused) {
          video.dataset.autoPaused = "1";
          video.pause();
        }
      });
    }

    function start(unit) {
      unit.videos.forEach(function (video) {
        if (pausedByUser.has(video)) {
          return;
        }
        var played = video.play();
        if (played && played.catch) {
          played.catch(function () {});  // the browser may block autoplay; the poster stays
        }
      });
    }

    function update() {
      if (suspended) {
        return;
      }
      if (current && playing(current) && ratio(current) >= KEEP_RATIO) {
        return;  // the playing unit is still in view: leave it
      }
      if (current && playing(current)) {
        autoPause(current);
      }
      if (reduceMotion) {
        return;
      }
      var best = null;
      units.forEach(function (unit) {
        var waiting = unit.videos.some(function (v) { return !pausedByUser.has(v); });
        if (!waiting || ratio(unit) < START_RATIO) {
          return;
        }
        if (!best || ratio(unit) > ratio(best)) {
          best = unit;
        }
      });
      if (best) {
        start(best);
      }
    }

    videos.forEach(function (video) {
      video.addEventListener("play", function () {
        pausedByUser.delete(video);
        var unit = unitOf.get(video);
        current = unit;
        units.forEach(function (other) {
          if (other !== unit) {
            autoPause(other);
          }
        });
      });
      video.addEventListener("pause", function () {
        if (video.dataset.autoPaused) {
          delete video.dataset.autoPaused;
        } else {
          pausedByUser.add(video);
        }
      });
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        ratios.set(entry.target, entry.intersectionRatio);
        if (entry.intersectionRatio === 0) {
          var unit = units.filter(function (u) { return u.el === entry.target; })[0];
          if (unit) {
            unit.videos.forEach(function (v) { pausedByUser.delete(v); });
          }
        }
      });
      update();
    }, { threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.75, 0.9, 1] });

    units.forEach(function (unit) {
      observer.observe(unit.el);
    });

    api.suspend = function () {
      suspended = true;
      units.forEach(autoPause);
    };
    api.resume = function () {
      suspended = false;
      update();
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
