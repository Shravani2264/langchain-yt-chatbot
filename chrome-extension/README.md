Starter Chrome Extension (Manifest V3)

Load the extension
1. Open chrome://extensions in Chrome
2. Enable Developer mode (top-right)
3. Click Load unpacked and select /workspace/chrome-extension

Try it
- Open any page with paragraphs
- Click the extension icon → Highlight paragraphs
- Or use the right-click context menu → Highlight paragraphs

Set your color
- In chrome://extensions, click Details on the extension → Extension options
- Pick a color; it saves to chrome.storage.sync automatically

Customize
- Edit contentScript.js to implement your page logic
- Adjust permissions in manifest.json (keep minimum needed)
- Replace images in icons/ with your own

Reload while developing
- After editing files, go to chrome://extensions → click the Refresh icon on the extension

Publish (optional)
- Update the version in manifest.json
- Zip the contents of /workspace/chrome-extension and upload to the Chrome Web Store
