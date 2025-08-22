chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "highlight-paragraphs",
    title: "Highlight paragraphs",
    contexts: ["page", "selection"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "highlight-paragraphs" || !tab?.id) return;
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["contentScript.js"],
    });
  } catch (error) {
    console.error("Context menu injection failed:", error);
  }
});
