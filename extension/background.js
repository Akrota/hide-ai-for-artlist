// Hide AI for Artlist – Service worker
// Turns the redirect rule and the toolbar badge on or off
// to match the stored state.

const RULE_ID = 1;
const TARGET_URL = "https://artlist.io/royalty-free-music";

// Matches only the bare start page (with or without "/", optionally with a
// query string such as ?utm_source=...). Subpages like /sfx, /footage or
// song links don't match and stay untouched.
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
  // Not every browser supports setBadgeTextColor (e.g. older Safari versions).
  if (typeof chrome.action.setBadgeTextColor === "function") {
    await chrome.action.setBadgeTextColor({ color: "#FFFFFF" });
  }
}

async function syncFromStorage() {
  try {
    await applyState(await getEnabled());
  } catch (err) {
    console.error("[Hide AI for Artlist] Could not apply state:", err);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  const stored = await chrome.storage.local.get("enabled");
  if (typeof stored.enabled !== "boolean") {
    await chrome.storage.local.set({ enabled: true }); // default: enabled
  }
  await syncFromStorage();
});

chrome.runtime.onStartup.addListener(syncFromStorage);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && "enabled" in changes) {
    applyState(changes.enabled.newValue !== false).catch((err) =>
      console.error("[Hide AI for Artlist] Toggle failed:", err)
    );
  }
});

// Also sync whenever the service worker wakes up.
syncFromStorage();
