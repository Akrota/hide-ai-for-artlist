// Hide AI for Artlist – Popup
// Liest und schreibt nur den Zustand in chrome.storage.local.
// Service Worker (Redirect + Badge) und Content Script (Ausblenden)
// reagieren selbst über storage.onChanged.

const toggle = document.getElementById("toggle");
const statusEl = document.getElementById("status");
const hintEl = document.getElementById("hint");

function render(enabled) {
  toggle.checked = enabled;
  toggle.setAttribute("aria-checked", String(enabled));
  statusEl.textContent = enabled ? "Aktiviert" : "Deaktiviert";
  hintEl.textContent = enabled
    ? "Startseite → Stock-Music-Katalog, KI-Tools ausgeblendet."
    : "Artlist wird unverändert angezeigt.";
}

chrome.storage.local.get({ enabled: true }, (data) => {
  render(data.enabled !== false);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  render(enabled);
  chrome.storage.local.set({ enabled });
});
