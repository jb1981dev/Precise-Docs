/* Controls and lightbox for pt-anim clips (figure.pt-anim, see _ext/pt_anim.py).
 *
 * - Replaces the browser's video controls with a small bar: play/pause, restart, a scrub
 *   bar and a square button that opens the clip in a lightbox. The bar shows on hover,
 *   keyboard focus or while paused, and always on touch screens.
 * - Clicking the clip also opens the lightbox. On narrow screens (phones) there is no
 *   lightbox: clips are full width there, and a tap plays/pauses.
 * - The lightbox shows the clip at its real size (smaller only if the window is too small,
 *   never scaled up), continuing from where it was. Clicking the clip plays/pauses;
 *   clicking outside it, the X or Esc closes it. Space plays/pauses. The < and > buttons
 *   (or the arrow keys) go to the previous or next clip on the page; on the scrub bar the
 *   arrow keys step through the clip instead.
 * - Starting and pausing on scroll is done by demo-videos.js (the videos have class
 *   pt-demo); it is suspended while the lightbox is open.
 */
(function () {
  "use strict";

  var ICONS = {
    play: '<path d="M8 5v14l11-7z"/>',
    pause: '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>',
    restart: '<path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/>',
    expand: '<path d="M4 4h6v2H6v4H4zM20 4v6h-2V6h-4V4zM4 20v-6h2v4h4v2zM20 20h-6v-2h4v-4h2z"/>',
    prev: '<path d="M15.4 5 8.4 12l7 7 1.4-1.4L11.2 12l5.6-5.6z"/>',
    next: '<path d="M8.6 5 7.2 6.4l5.6 5.6-5.6 5.6L8.6 19l7-7z"/>',
    close: '<path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"/>'
  };
  var NARROW = window.matchMedia("(max-width: 768px)");

  function svg(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  function button(cls, label, icon) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pt-anim__btn " + cls;
    b.setAttribute("aria-label", label);
    b.title = label;
    b.innerHTML = svg(icon);
    return b;
  }

  function playOrPause(video) {
    if (video.paused) {
      var p = video.play();
      if (p && p.catch) {
        p.catch(function () {});
      }
    } else {
      video.pause();
    }
  }

  /* A control bar for one video: play/pause, restart, scrub bar and, if onOpen is given,
   * the lightbox button. Returns the bar element; root gets is-playing / is-scrubbing. */
  function controls(root, video, onOpen) {
    var bar = document.createElement("div");
    bar.className = "pt-anim__controls";
    var playBtn = button("pt-anim__play", "Play", "play");
    var restartBtn = button("pt-anim__restart", "Restart", "restart");
    var track = document.createElement("div");
    track.className = "pt-anim__track";
    track.setAttribute("role", "slider");
    track.setAttribute("aria-label", "Position");
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.tabIndex = 0;
    var fill = document.createElement("div");
    fill.className = "pt-anim__fill";
    track.appendChild(fill);
    bar.appendChild(playBtn);
    bar.appendChild(restartBtn);
    bar.appendChild(track);
    if (onOpen) {
      var openBtn = button("pt-anim__open", "Show full size", "expand");
      openBtn.addEventListener("click", onOpen);
      bar.appendChild(openBtn);
    }

    function showState() {
      var on = !video.paused;
      playBtn.innerHTML = svg(on ? "pause" : "play");
      playBtn.setAttribute("aria-label", on ? "Pause" : "Play");
      playBtn.title = on ? "Pause" : "Play";
      root.classList.toggle("is-playing", on);
    }

    function showProgress() {
      var d = video.duration;
      var f = d > 0 ? Math.min(1, video.currentTime / d) : 0;
      fill.style.width = (f * 100).toFixed(2) + "%";
      track.setAttribute("aria-valuenow", String(Math.round(f * 100)));
    }

    var raf = 0;
    function tick() {
      showProgress();
      raf = video.paused ? 0 : requestAnimationFrame(tick);
    }

    video.addEventListener("play", function () {
      showState();
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    });
    video.addEventListener("pause", showState);
    video.addEventListener("timeupdate", showProgress);
    video.addEventListener("loadedmetadata", showProgress);
    video.addEventListener("seeked", showProgress);

    playBtn.addEventListener("click", function () {
      playOrPause(video);
    });
    restartBtn.addEventListener("click", function () {
      video.currentTime = 0;
      showProgress();
      if (video.paused) {
        playOrPause(video);
      }
    });
    bar.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    // Scrubbing: drag on the bar. The clip pauses while dragging and resumes afterwards.
    var resume = false;
    function seek(e) {
      var r = track.getBoundingClientRect();
      var f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      if (video.duration > 0) {
        video.currentTime = f * video.duration;
      }
      fill.style.width = (f * 100).toFixed(2) + "%";
    }
    track.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      track.setPointerCapture(e.pointerId);
      root.classList.add("is-scrubbing");
      resume = !video.paused;
      if (resume) {
        video.dataset.autoPaused = "1";  // not a pause by hand (see demo-videos.js)
        video.pause();
      }
      seek(e);
    });
    track.addEventListener("pointermove", function (e) {
      if (track.hasPointerCapture(e.pointerId)) {
        seek(e);
      }
    });
    function endScrub(e) {
      if (!track.hasPointerCapture(e.pointerId)) {
        return;
      }
      track.releasePointerCapture(e.pointerId);
      root.classList.remove("is-scrubbing");
      if (resume) {
        playOrPause(video);
      }
    }
    track.addEventListener("pointerup", endScrub);
    track.addEventListener("pointercancel", endScrub);
    track.addEventListener("keydown", function (e) {
      var step = { ArrowLeft: -0.5, ArrowRight: 0.5 }[e.key];
      if (step) {
        e.preventDefault();
        e.stopPropagation();  // on the scrub bar, arrows step; they don't switch clips
      }
      if (step && video.duration > 0) {
        video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + step));
        showProgress();
      } else if (e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        playOrPause(video);
      }
    });

    showState();
    showProgress();
    return bar;
  }

  /* ------------------------------------------------------------------ lightbox */
  var lb = null;
  var clips = [];  // every clip on the page, in page order: {figure, video, openBtn}

  function buildLightbox() {
    var el = document.createElement("div");
    el.className = "pt-lightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Animation");
    el.hidden = true;
    el.innerHTML =
      '<figure class="pt-lightbox__box">' +
      '<div class="pt-lightbox__frame">' +
      '<video class="pt-lightbox__video" muted loop playsinline preload="auto"></video>' +
      '</div><figcaption><span class="pt-lightbox__caption"></span>' +
      '<span class="pt-lightbox__count"></span></figcaption></figure>';
    var closeBtn = button("pt-lightbox__close", "Close", "close");
    var prevBtn = button("pt-lightbox__nav pt-lightbox__prev", "Previous animation", "prev");
    var nextBtn = button("pt-lightbox__nav pt-lightbox__next", "Next animation", "next");
    el.appendChild(prevBtn);
    el.appendChild(nextBtn);
    el.appendChild(closeBtn);
    document.body.appendChild(el);

    var box = el.querySelector(".pt-lightbox__box");
    var frame = el.querySelector(".pt-lightbox__frame");
    var video = el.querySelector("video");
    frame.appendChild(controls(box, video, null));

    lb = { el: el, box: box, frame: frame, video: video, closeBtn: closeBtn,
           prevBtn: prevBtn, nextBtn: nextBtn,
           caption: el.querySelector(".pt-lightbox__caption"),
           count: el.querySelector(".pt-lightbox__count"),
           index: -1, openedAt: -1, opener: null, size: null };
    prevBtn.addEventListener("click", function () {
      go(-1);
    });
    nextBtn.addEventListener("click", function () {
      go(1);
    });

    video.addEventListener("click", function () {
      playOrPause(video);
    });
    el.addEventListener("click", function (e) {
      if (e.target === el) {  // the darkened backdrop, not a button or the clip
        closeLightbox();
      }
    });
    closeBtn.addEventListener("click", closeLightbox);
    // Keys work wherever focus is (clicking the clip moves focus out of the buttons).
    document.addEventListener("keydown", function (e) {
      if (el.hidden) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === " " && !(e.target.closest && e.target.closest("button"))) {
        e.preventDefault();
        playOrPause(video);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        go(e.key === "ArrowLeft" ? -1 : 1);
      } else if (e.key === "Tab") {
        trapFocus(e);
      }
    });
    window.addEventListener("resize", function () {
      if (!el.hidden) {
        fit();
      }
    });
  }

  function trapFocus(e) {
    var items = Array.prototype.slice.call(lb.el.querySelectorAll("button:not([disabled]):not([hidden]), [tabindex='0']"));
    var first = items[0];
    var last = items[items.length - 1];
    if (!lb.el.contains(document.activeElement)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // The clip at its real size, smaller only if the window is too small.
  function fit() {
    var w = lb.size[0];
    var h = lb.size[1];
    var room = lb.caption.textContent ? 110 : 80;
    var side = clips.length > 1 ? 180 : 40;  // room for the < > buttons
    var scale = Math.min(1, (window.innerWidth - side) / w, (window.innerHeight - room) / h);
    lb.video.style.width = Math.floor(w * scale) + "px";
    lb.video.style.height = Math.floor(h * scale) + "px";
    lb.box.style.width = Math.floor(w * scale) + "px";
  }

  // Show clip number i in the lightbox, from the moment its page clip had reached.
  function show(i) {
    var clip = clips[i];
    var video = clip.video;
    var src = video.currentSrc || video.querySelector("source").src;
    var t = video.currentTime || 0;
    lb.index = i;
    lb.size = [video.videoWidth || +video.getAttribute("width"),
               video.videoHeight || +video.getAttribute("height")];
    var cap = clip.figure.querySelector("figcaption");
    var text = cap ? cap.textContent : "";
    // Copy the caption with its version tag, if any.
    lb.caption.textContent = "";
    if (cap) {
      for (var n = cap.firstChild; n; n = n.nextSibling) {
        lb.caption.appendChild(n.cloneNode(true));
      }
    }
    lb.el.setAttribute("aria-label", text || "Animation");
    var several = clips.length > 1;
    lb.count.textContent = several ? (i + 1) + " / " + clips.length : "";
    lb.prevBtn.hidden = lb.nextBtn.hidden = !several;
    lb.prevBtn.disabled = i === 0;
    lb.nextBtn.disabled = i === clips.length - 1;
    lb.video.pause();
    if (lb.video.getAttribute("src") !== src) {
      lb.video.poster = video.poster;
      lb.video.setAttribute("src", src);
    }
    function startAt() {
      lb.video.currentTime = t;
      var p = lb.video.play();
      if (p && p.catch) {
        p.catch(function () {});
      }
    }
    if (lb.video.readyState >= 1) {
      startAt();
    } else {
      lb.video.addEventListener("loadedmetadata", startAt, { once: true });
    }
    fit();
  }

  // The page clip keeps the moment the lightbox had reached.
  function syncBack() {
    if (lb.index >= 0) {
      clips[lb.index].video.currentTime = lb.video.currentTime;
    }
  }

  function go(delta) {
    var i = lb.index + delta;
    if (i < 0 || i >= clips.length) {
      return;
    }
    syncBack();
    show(i);
    if (document.activeElement && document.activeElement.disabled) {
      lb.closeBtn.focus();
    }
  }

  function openLightbox(i, opener) {
    if (!lb) {
      buildLightbox();
    }
    if (window.ptDemoVideos) {
      window.ptDemoVideos.suspend();
    }
    lb.opener = opener;
    lb.openedAt = i;
    show(i);
    lb.el.hidden = false;
    document.documentElement.classList.add("pt-lightbox-open");
    lb.closeBtn.focus();
  }

  function closeLightbox() {
    if (!lb || lb.el.hidden) {
      return;
    }
    lb.video.pause();
    syncBack();
    lb.el.hidden = true;
    document.documentElement.classList.remove("pt-lightbox-open");
    var clip = clips[lb.index];
    if (lb.index !== lb.openedAt) {
      // Another clip was shown last: bring that one into view on the page.
      clip.figure.scrollIntoView({ block: "center" });
      clip.openBtn.focus({ preventScroll: true });
    } else if (lb.opener) {
      lb.opener.focus({ preventScroll: true });
    }
    if (window.ptDemoVideos) {
      window.ptDemoVideos.resume();
    }
  }

  /* ------------------------------------------------------------------ clips on the page */
  function setup(figure) {
    var frame = figure.querySelector(".pt-anim__frame");
    var video = figure.querySelector("video");
    if (!frame || !video) {
      return;
    }
    video.removeAttribute("controls");
    var index = clips.length;
    var bar = controls(figure, video, function (e) {
      openLightbox(index, e.currentTarget);
    });
    frame.appendChild(bar);
    var openBtn = bar.querySelector(".pt-anim__open");
    clips.push({ figure: figure, video: video, openBtn: openBtn });
    frame.addEventListener("click", function () {
      if (NARROW.matches) {
        playOrPause(video);
      } else {
        openLightbox(index, openBtn);
      }
    });
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("figure.pt-anim"), setup);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
