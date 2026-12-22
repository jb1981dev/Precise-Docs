/* Demo videos (video.iw-demo): play one video at a time, the one that is most in view.
 *
 * - A video starts by itself when at least 60% of it is visible and no other video is
 *   playing in view; it pauses when it scrolls (mostly) out of view.
 * - Playing a video by hand pauses the others, and it keeps playing until it leaves view.
 * - A video paused by hand is not restarted until it has left the view once.
 * - With "reduce motion" set in the system, nothing starts by itself.
 * Videos use preload="none" and a poster, so only a video that plays is downloaded.
 */
(function () {
  "use strict";

  function init() {
    var videos = Array.prototype.slice.call(document.querySelectorAll("video.iw-demo"));
    if (!videos.length || !("IntersectionObserver" in window)) {
      return;
    }
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var START_RATIO = 0.6;   // visible share needed to start by itself
    var KEEP_RATIO = 0.25;   // below this a playing video is paused
    var ratios = new Map();
    var pausedByUser = new Set();
    var current = null;

    function ratio(video) {
      return ratios.get(video) || 0;
    }

    function autoPause(video) {
      if (!video.paused) {
        video.dataset.autoPaused = "1";
        video.pause();
      }
    }

    function update() {
      if (current && !current.paused && ratio(current) >= KEEP_RATIO) {
        return;  // the playing video is still in view: leave it
      }
      if (current && !current.paused) {
        autoPause(current);
      }
      if (reduceMotion) {
        return;
      }
      var best = null;
      videos.forEach(function (video) {
        if (pausedByUser.has(video) || ratio(video) < START_RATIO) {
          return;
        }
        if (!best || ratio(video) > ratio(best)) {
          best = video;
        }
      });
      if (best) {
        var played = best.play();
        if (played && played.catch) {
          played.catch(function () {});  // the browser may block autoplay; the poster stays
        }
      }
    }

    videos.forEach(function (video) {
      video.addEventListener("play", function () {
        pausedByUser.delete(video);
        current = video;
        videos.forEach(function (other) {
          if (other !== video) {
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
          pausedByUser.delete(entry.target);
        }
      });
      update();
    }, { threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.75, 0.9, 1] });

    videos.forEach(function (video) {
      observer.observe(video);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
