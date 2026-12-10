// Hide AI for Artlist – Service Worker
// Schaltet die Redirect-Regel und das Badge passend zum gespeicherten Zustand.

const RULE_ID = 1;
const TARGET_URL = "https://artlist.io/royalty-free-music";

// Greift nur bei der nackten Startseite (mit oder ohne "/", optional mit
// Query-String wie ?utm_source=...). Unterseiten wie /sfx, /footage oder
// Song-Links passen nicht auf das Muster und bleiben unberührt.
const REDIRECT_RULE = {
  id: RULE_ID,
  priority: 1,
  action: {
    type: "redirect",
    redirect: { url: TARGET_URL }
  },
  condition: {
    regexFilter: "^https?://(www\\.)?artlist\\.io/?(\\?.*)?$",
    resourceTypes: ["main_frame"]
  }
};

async function getEnabled() {
  const { enabled } = await chrome.storage.local.get({ enabled: true });
  return enabled !== false;
}

async function applyState(enabled) {
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: enabled ? [REDIRECT_RULE] : []
  });

  await chrome.action.setBadgeText({ text: enabled ? "ON" : "OFF" });
  await chrome.action.setBadgeBackgroundColor({
    color: enabled ? "#1E9E5A" : "#7A7A7A"
  });
  // Nicht jeder Browser kennt setBadgeTextColor (z. B. ältere Safari-Versionen).
  if (typeof chrome.action.setBadgeTextColor === "function") {
    await chrome.action.setBadgeTextColor({ color: "#FFFFFF" });
  }
}

async function syncFromStorage() {
  try {
    await applyState(await getEnabled());
  } catch (err) {
    console.error("[Hide AI for Artlist] Zustand konnte nicht angewendet werden:", err);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  const stored = await chrome.storage.local.get("enabled");
  if (typeof stored.enabled !== "boolean") {
    await chrome.storage.local.set({ enabled: true }); // Standard: aktiviert
  }
  await syncFromStorage();
});

chrome.runtime.onStartup.addListener(syncFromStorage);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && "enabled" in changes) {
    applyState(changes.enabled.newValue !== false).catch((err) =>
      console.error("[Hide AI for Artlist] Umschalten fehlgeschlagen:", err)
    );
  }
});

// Auch beim Aufwachen des Service Workers den Zustand abgleichen.
syncFromStorage();
