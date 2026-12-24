/* Demo videos (video.pt-demo): play one unit at a time, the one that is most in view.
 *
 * - A unit is one video, or a row of clips (.pt-anim-group): the clips in a row start and
 *   stop together.
 * - A unit starts by itself when at least half of it is visible (of its height, or of the
 *   window for a unit taller than the window). The playing unit is paused when it scrolls
 *   (mostly) out of view, or handed over when another unit is clearly more in view.
 * - At the end of the page, where the last units may never be in view enough, the lowest
 *   unit on screen plays instead.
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
    var START_RATIO = 0.5;   // visible share needed to start by itself
    var KEEP_RATIO = 0.25;   // below this a playing unit is paused
    var END_MARGIN = 80;     // px from the bottom of the page that count as "the end"
    var pausedByUser = new Set();
    var current = null;      // the unit that is playing
    var suspended = false;

    // Units, in page order: a row of clips, or a single video.
    var units = [];
    var unitOf = new Map();
    videos.forEach(function (video) {
      var el = video.closest(".pt-anim-group") || video;
      var unit = units.filter(function (u) { return u.el === el; })[0];
      if (!unit) {
        unit = { el: el, videos: [], byUser: false };
        units.push(unit);
      }
      unit.videos.push(video);
      unitOf.set(video, unit);
    });

    // Visible share, measured now: of the unit's height, or of the window for a unit
    // taller than the window.
    function ratio(unit) {
      var r = unit.el.getBoundingClientRect();
      var visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      if (visible <= 0 || r.height <= 0) {
        return 0;
      }
      return Math.min(1, visible / Math.min(r.height, window.innerHeight));
    }

    function playing(unit) {
      return unit.videos.some(function (v) { return !v.paused; });
    }

    function waiting(unit) {
      return unit.videos.some(function (v) { return !pausedByUser.has(v); });
    }

    function atPageEnd() {
      var doc = document.documentElement;
      return window.innerHeight + window.scrollY >= doc.scrollHeight - END_MARGIN;
    }

    function autoPause(unit) {
      unit.byUser = false;
      unit.videos.forEach(function (video) {
        if (!video.paused) {
          video.dataset.autoPaused = "1";
          video.pause();
        }
      });
    }

    function start(unit) {
      unit.videos.forEach(function (video) {
        if (pausedByUser.has(video) || !video.paused) {
          return;
        }
        video.dataset.autoStarted = "1";
        var played = video.play();
        if (played && played.catch) {
          played.catch(function () {
            delete video.dataset.autoStarted;  // the browser may block autoplay; the poster stays
          });
        }
      });
    }

    // The unit that should play now, or null.
    function choose() {
      var candidates = units.filter(waiting);
      if (atPageEnd()) {
        var onScreen = candidates.filter(function (u) { return ratio(u) > 0; });
        if (onScreen.length) {
          return onScreen[onScreen.length - 1];  // the lowest one
        }
      }
      var best = null;
      candidates.forEach(function (unit) {
        if (ratio(unit) >= START_RATIO && (!best || ratio(unit) > ratio(best))) {
          best = unit;
        }
      });
      return best;
    }

    function update() {
      if (suspended) {
        return;
      }
      var target = reduceMotion ? null : choose();
      if (current && playing(current)) {
        var inView = ratio(current) >= KEEP_RATIO;
        if (inView && (current.byUser || !target || target === current)) {
          return;  // keep it: started by hand, or nothing better to play
        }
        if (inView && !atPageEnd() && ratio(current) >= START_RATIO) {
          return;  // still well in view: no hand-over in the middle of the page
        }
        autoPause(current);
      }
      if (target) {
        start(target);
      }
    }

    videos.forEach(function (video) {
      video.addEventListener("play", function () {
        pausedByUser.delete(video);
        var unit = unitOf.get(video);
        if (video.dataset.autoStarted) {
          delete video.dataset.autoStarted;
        } else {
          unit.byUser = true;  // started by hand: keep it while it is in view
        }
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

    // The observer only says when to look again; update() measures the units itself.
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          var unit = units.filter(function (u) { return u.el === entry.target; })[0];
          if (unit) {
            unit.videos.forEach(function (v) { pausedByUser.delete(v); });
          }
        }
      });
      update();
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });

    units.forEach(function (unit) {
      observer.observe(unit.el);
    });

    // Scrolling (e.g. reaching the end of the page) doesn't always cross an observer
    // threshold, so look again after every scroll, once per frame.
    var queued = false;
    window.addEventListener("scroll", function () {
      if (!queued) {
        queued = true;
        requestAnimationFrame(function () {
          queued = false;
          update();
        });
      }
    }, { passive: true });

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
