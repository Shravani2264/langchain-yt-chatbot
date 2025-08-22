document.addEventListener("DOMContentLoaded", () => {
  const highlightButton = document.getElementById("highlight");
  if (!highlightButton) return;

  highlightButton.addEventListener("click", async () => {
    try {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!activeTab?.id) return;
      await chrome.scripting.executeScript({
        target: { tabId: activeTab.id },
        files: ["contentScript.js"],
      });
      window.close();
    } catch (error) {
      console.error("Failed to inject content script from popup:", error);
    }
  });
});
