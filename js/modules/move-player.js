
(function () {
  const files = {
    mv1: "assets/videos/dap-cau.mp4",
    mv2: "assets/videos/phat-cau-cao-sau.mp4",
    mv3: "assets/videos/nem-ro.mp4",
    mv4: "assets/videos/re-bong.mp4",
    mv5: "assets/videos/dap-bong-chuyen.mp4",
    mv6: "assets/videos/chuyen-bong-nhi.mp4",
    mv7: "assets/videos/chay-100m.mp4",
    mv8: "assets/videos/nhay-xa.mp4"
  };

  function validVideoPath(path) {
    return /^(?:assets\/)?videos\/(?:[^/\\?#%]+\/)*[^/\\?#%]+\.mp4$/i.test(path) &&
      !path.split("/").some(part => part === ".." || part === ".");
  }

  function moveVideoPath(move) {
    return move.videoSrc || files[move.id] || "";
  }

  function createMovePlayer(container, move) {
    const src = moveVideoPath(move);
    const status = document.createElement("p");
    status.className = "video-status";
    status.setAttribute("role", "status");
    function unavailable() {
      status.textContent = "Chưa có video có thể phát cho động tác “" + move.name + "”.";
      container.replaceChildren(status);
    }
    if (!validVideoPath(src)) { unavailable(); return; }
    const video = document.createElement("video");
    video.className = "technique-video";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", move.name);
    video.addEventListener("error", () => { if (container.contains(video)) unavailable(); });
    container.replaceChildren(video);
    video.src = window.SC && typeof window.SC.assetUrl === "function"
      ? window.SC.assetUrl(src)
      : (location.pathname.includes("/pages/") ? "../" + src.replace(/^\.?\//, "") : src);
  }
  window.SC = window.SC || {};
  Object.assign(window.SC, { createMovePlayer, moveVideoPath, validVideoPath });
})();
