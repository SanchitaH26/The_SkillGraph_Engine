// ── SkillGraph PWA Registration ──────────────────────────────────
// Add <script src="/pwa-register.js"></script> to every HTML page

(function () {

  // 1. Register Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/service-worker.js")
        .then(reg => console.log("[PWA] Service worker registered:", reg.scope))
        .catch(err => console.warn("[PWA] Service worker failed:", err));
    });
  }

  // 2. Install prompt — capture and show custom button
  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallBanner();
  });

  function showInstallBanner() {
    // Don't show if already dismissed this session
    if (sessionStorage.getItem("pwa-banner-dismissed")) return;

    const banner = document.createElement("div");
    banner.id = "pwa-install-banner";
    banner.innerHTML = `
      <div style="
        position:fixed;bottom:24px;left:50%;transform:translateX(-50%);
        z-index:9999;
        background:#12121e;
        border:1px solid rgba(79,195,247,0.3);
        border-radius:14px;
        padding:14px 20px;
        display:flex;align-items:center;gap:14px;
        box-shadow:0 8px 40px rgba(0,0,0,0.6),0 0 0 1px rgba(79,195,247,0.1);
        font-family:'JetBrains Mono',monospace;
        min-width:280px;max-width:90vw;
        animation:slideUp 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
      ">
        <img src="/icons/icon-192.png" width="40" height="40"
             style="border-radius:10px;flex-shrink:0" alt="SkillGraph">
        <div style="flex:1">
          <div style="font-size:13px;font-weight:700;color:#eeeef5;letter-spacing:-0.3px">
            Install SkillGraph
          </div>
          <div style="font-size:11px;color:#5a5a7a;margin-top:2px">
            Add to home screen for app experience
          </div>
        </div>
        <button id="pwa-install-btn" style="
          padding:8px 16px;border-radius:8px;border:none;
          background:#4fc3f7;color:#080810;
          font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;
          cursor:pointer;flex-shrink:0;transition:all 0.2s;
        ">Install</button>
        <button id="pwa-dismiss-btn" style="
          background:none;border:none;color:#5a5a7a;
          font-size:18px;cursor:pointer;padding:0 4px;line-height:1;
          flex-shrink:0;
        ">×</button>
      </div>
      <style>
        @keyframes slideUp {
          from { opacity:0; transform:translateX(-50%) translateY(20px); }
          to   { opacity:1; transform:translateX(-50%) translateY(0); }
        }
      </style>
    `;
    document.body.appendChild(banner);

    document.getElementById("pwa-install-btn").addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log("[PWA] Install outcome:", outcome);
      deferredPrompt = null;
      banner.remove();
    });

    document.getElementById("pwa-dismiss-btn").addEventListener("click", () => {
      sessionStorage.setItem("pwa-banner-dismissed", "1");
      banner.remove();
    });
  }

  // 3. Track when app is launched from home screen
  if (window.matchMedia("(display-mode: standalone)").matches) {
    console.log("[PWA] Running as installed app");
    document.documentElement.classList.add("pwa-standalone");
  }

  // 4. Handle app installed event
  window.addEventListener("appinstalled", () => {
    console.log("[PWA] App installed successfully");
    const banner = document.getElementById("pwa-install-banner");
    if (banner) banner.remove();
  });

})();