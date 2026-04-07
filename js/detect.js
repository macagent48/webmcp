// WebMCP compatibility detection — include on every page
(function () {
  const supported = "modelContext" in navigator;

  function showBanner() {
    const banner = document.getElementById("webmcp-banner");
    if (banner) banner.classList.add("visible");
  }

  if (!supported) showBanner();

  // Expose globally so pages can check
  window.webmcpSupported = supported;
})();
