(function () {
  var PLAYBACK_ID = "cgnSBuyfMb8a02SrXX7o02Mxiostc87jmLbw12NI9okoM";

  function injectStyles() {
    if (document.getElementById("mux-vsl-styles")) return;
    var style = document.createElement("style");
    style.id = "mux-vsl-styles";
    style.textContent =
      "mux-player.vsl-clean {" +
      "  --controls: none;" +
      "  --media-control-bar-background: transparent;" +
      "  display: block;" +
      "  margin: 0 auto;" +
      "  width: 100%;" +
      "  cursor: pointer;" +
      "}" +
      ".vsl-fakebar-track {" +
      "  position: absolute;" +
      "  left: 0;" +
      "  right: 0;" +
      "  bottom: 0;" +
      "  height: 8px;" +
      "  background: rgba(255, 255, 255, 0.18);" +
      "  pointer-events: none;" +
      "  z-index: 20;" +
      "}" +
      ".vsl-fakebar-fill {" +
      "  height: 100%;" +
      "  width: 0%;" +
      "  background: #ff0000;" +
      "  transition: width 0.25s linear;" +
      "}";
    document.head.appendChild(style);
  }

  function mountMuxPlayer(placeholder) {
    if (!placeholder || placeholder.dataset.muxMounted === "1") return;
    placeholder.dataset.muxMounted = "1";

    var wrapper = placeholder.parentElement;
    if (!wrapper) return;

    injectStyles();
    wrapper.style.position = "relative";
    wrapper.style.overflow = "hidden";

    var player = document.createElement("mux-player");
    player.className = "vsl-clean";
    player.setAttribute("playback-id", PLAYBACK_ID);
    player.setAttribute("stream-type", "on-demand");
    player.setAttribute("autoplay", "any");
    player.setAttribute("playsinline", "");
    player.setAttribute("nohotkeys", "");

    var track = document.createElement("div");
    track.className = "vsl-fakebar-track";
    var fill = document.createElement("div");
    fill.className = "vsl-fakebar-fill";
    track.appendChild(fill);

    wrapper.replaceChild(player, placeholder);
    wrapper.appendChild(track);

    player.addEventListener("click", function () {
      if (player.muted) {
        player.muted = false;
        if (player.paused) {
          player.play().catch(function () {});
        }
        return;
      }
      if (player.paused) {
        player.play().catch(function () {});
      } else {
        player.pause();
      }
    });

    player.addEventListener("timeupdate", function () {
      var duration = player.duration;
      if (!duration || !isFinite(duration) || duration <= 0) return;
      var ratio = Math.min(1, Math.max(0, player.currentTime / duration));
      var eased = 1 - Math.pow(1 - ratio, 2.8);
      fill.style.width = (eased * 100).toFixed(2) + "%";
    });

    window.smartplayer = {
      instances: [
        {
          video: player,
          on: function (eventName, handler) {
            player.addEventListener(eventName, handler);
          },
        },
      ],
    };
  }

  function scan() {
    var el = document.querySelector(".video-wrapper vturb-smartplayer");
    if (el) mountMuxPlayer(el);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scan);
  } else {
    scan();
  }

  var observer = new MutationObserver(scan);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
})();
