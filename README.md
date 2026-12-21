<div align="center">
<img src="extension/icons/128.png" width="80" alt="">
<h1>Color Pocket</h1>
<p>Pick colors from the visible page, copy HEX, RGB or HSL values and revisit recent colors.</p>
<p>Version 1.0.0 · Made by <a href="https://www.bytegeekery.com/">byteGeekery</a> · <a href="https://www.bytegeekery.com/tools.html">More tools</a></p>
<p><a href="https://github.com/bytegeekery/ColorPocket/releases/download/v1.0.0/ColorPocket-chromium-1.0.0.zip"><b>Download for Chrome and Edge</b></a> · <a href="https://github.com/bytegeekery/ColorPocket/releases/latest">All downloads</a> · <a href="#installation">Installation</a></p>
<img src="docs/light.png" width="43%" alt="Light theme">
<img src="docs/dark.png" width="43%" alt="Dark theme">
</div>

## How to use Color Pocket

1. Open an ordinary web page. Choose Pick from page in Color Pocket.
2. Point at a pixel and click or tap it. On desktop you can also position the picker with the arrow keys and press Enter. Escape cancels.
3. Choose Copy HEX or reopen the extension to copy the HEX, RGB or HSL value. See how the color contrasts with black and white.
4. Select one of the last 16 distinct colors to use it again. Clear and Confirm clear erase the palette.

## Installation

- **Firefox desktop 142 or newer** — Go to `about:debugging#/runtime/this-firefox`, select Load Temporary Add-on and choose [the Firefox ZIP](https://github.com/bytegeekery/ColorPocket/releases/download/v1.0.0/ColorPocket-firefox-1.0.0.zip). It stays installed until the browser restarts. A permanent installation needs Mozilla signing.
- **Chrome or Edge desktop** — Extract [the Chromium ZIP](https://github.com/bytegeekery/ColorPocket/releases/download/v1.0.0/ColorPocket-chromium-1.0.0.zip) to a permanent folder. Open `chrome://extensions` or `edge://extensions`, enable Developer mode and choose Load unpacked. Select the folder containing manifest.json.
- **Firefox for Android** — The manifest targets Firefox 142 or later. Device testing is still needed. End users will need a compatible signed release.

## Permissions and privacy

Color Pocket uses activeTab and scripting when you choose Pick from page. It takes one temporary snapshot of the visible tab to sample pixels locally. The image is processed in memory. No screenshots or page addresses are saved. Storage keeps up to 16 picked HEX codes and the theme preference locally. Clear removes the color history. The extension writes a value to your clipboard when you choose Copy. It does not read your clipboard.

[Full privacy policy](PRIVACY.md) · [Contact byteGeekery](mailto:contact@bytegeekery.com)

## Build and test

The extension folder contains the readable Chromium source. Run `python3 build.py` using Python 3.10 or later to create both archives. The script copies the files unchanged and adds browser-specific settings from firefox.json to the Firefox manifest. It uses only the Python standard library.

Use a regular HTML page with a colored background. Pick a solid area and compare the selected HEX value with the page color. Reopen the popup and test the RGB and HSL copy buttons and Clear. Sampling uses the visible frame at the time you start. Restart the picker after scrolling or when the page changes. Browser settings and protected sites cannot be sampled. If the page blocks clipboard access, use the popup to copy the value.

## License

This Source Code Form is subject to the terms of the [Mozilla Public License, v. 2.0](LICENSE). The source for version 1.0.0 is available [on GitHub](https://github.com/bytegeekery/ColorPocket/tree/v1.0.0).
