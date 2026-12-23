(function () {
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  var lightbox = document.querySelector(".lightbox");
  var lightboxBody = document.querySelector(".lightbox-body");
  var closeBtn = document.querySelector(".lightbox-close");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll("video[data-autoplay]").forEach(function (video) {
    video.addEventListener("error", function () {
      var fallback = video.getAttribute("data-fallback");
      if (!fallback || !video.parentNode) return;
      var img = document.createElement("img");
      img.className = "fallback";
      img.src = fallback;
      img.alt = video.parentNode.getAttribute("data-alt") || "";
      video.replaceWith(img);
    }, true);

    if (reduceMotion) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }
    var play = video.play();
    if (play && typeof play.catch === "function") {
      play.catch(function () {});
    }
  });

  var opener = null;

  function openLightbox(kind, src, alt) {
    opener = document.activeElement;
    lightboxBody.innerHTML = "";
    if (kind === "video") {
      var video = document.createElement("video");
      video.src = src;
      video.controls = true;
      video.autoplay = !reduceMotion;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      lightboxBody.appendChild(video);
    } else {
      var img = document.createElement("img");
      img.src = src;
      img.alt = alt || "";
      lightboxBody.appendChild(img);
    }
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxBody.innerHTML = "";
    if (opener && typeof opener.focus === "function") opener.focus();
    opener = null;
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (el) {
    function open() {
      openLightbox(el.getAttribute("data-kind") || "image", el.getAttribute("data-src"), el.getAttribute("data-alt"));
    }
    el.addEventListener("click", open);
    // Native buttons already turn Enter and Space into a click.
    if (el.tagName !== "BUTTON") {
      el.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    }
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
})();
