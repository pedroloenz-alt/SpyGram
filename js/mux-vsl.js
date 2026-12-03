(function () {
  var PLAYBACK_ID = "cgnSBuyfMb8a02SrXX7o02Mxiostc87jmLbw12NI9okoM";

  function mountMuxPlayer(placeholder) {
    if (!placeholder || placeholder.dataset.muxMounted === "1") return;
    placeholder.dataset.muxMounted = "1";

    var wrapper = placeholder.parentElement;
    if (!wrapper) return;

    var player = document.createElement("mux-player");
    player.setAttribute("playback-id", PLAYBACK_ID);
    player.setAttribute("stream-type", "on-demand");
    player.setAttribute("autoplay", "any");
    player.setAttribute("playsinline", "");
    player.setAttribute("accent-color", "#E1306C");
    player.style.display = "block";
    player.style.margin = "0 auto";
    player.style.width = "100%";

    wrapper.replaceChild(player, placeholder);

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
