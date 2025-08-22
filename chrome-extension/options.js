document.addEventListener("DOMContentLoaded", async () => {
  const colorInput = document.getElementById("color");
  const status = document.getElementById("status");
  const defaultColor = "#ffeb3b";

  try {
    const { highlightColor } = await chrome.storage.sync.get({ highlightColor: defaultColor });
    colorInput.value = highlightColor || defaultColor;
  } catch (error) {
    console.error("Failed to load stored color:", error);
  }

  colorInput.addEventListener("input", async () => {
    try {
      await chrome.storage.sync.set({ highlightColor: colorInput.value });
      status.textContent = "Saved";
      setTimeout(() => (status.textContent = ""), 800);
    } catch (error) {
      console.error("Failed to save color:", error);
    }
  });
});
