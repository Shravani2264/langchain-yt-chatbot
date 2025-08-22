(async () => {
  try {
    const defaultColor = "#ffeb3b";
    const result = await chrome.storage.sync.get({ highlightColor: defaultColor });
    const highlightColor = result.highlightColor || defaultColor;

    const paragraphs = Array.from(document.querySelectorAll("p"));
    paragraphs.forEach((paragraph) => {
      paragraph.style.transition = "background-color 0.2s ease";
      paragraph.style.backgroundColor = highlightColor;
    });
  } catch (error) {
    console.error("Content script error:", error);
  }
})();
