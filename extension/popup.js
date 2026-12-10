// Hide AI for Artlist – Popup
// Only reads and writes the "enabled" flag in chrome.storage.local.
// The service worker (redirect + badge) and the content script (hiding)
// react on their own via storage.onChanged.

const t = (key) => chrome.i18n.getMessage(key) || key;

const toggle = document.getElementById("toggle");
const statusEl = document.getElementById("status");
const hintEl = document.getElementById("hint");

// Translate static texts and set the document language.
document.documentElement.lang = chrome.i18n.getUILanguage().split("-")[0] || "en";
document.querySelectorAll("[data-i18n]").forEach((el) => {
  el.textContent = t(el.dataset.i18n);
});

function render(enabled) {
  toggle.checked = enabled;
  toggle.setAttribute("aria-checked", String(enabled));
  statusEl.textContent = t(enabled ? "statusOn" : "statusOff");
  hintEl.textContent = t(enabled ? "hintOn" : "hintOff");
}

chrome.storage.local.get({ enabled: true }, (data) => {
  render(data.enabled !== false);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  render(enabled);
  chrome.storage.local.set({ enabled });
});
