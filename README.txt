RA WIN — Updated Render Static Site Package

Files:
- index.html
- stream.js
- ra-win-logo.jpg

Deploy to Render as a Static Site:
- Publish Directory: .
- No build command required.

Bookmarklet URL (replace host if needed):
javascript:(()=>{const s=document.createElement('script');s.src='https://YOUR-RENDER-HOST.onrender.com/stream.js?v='+Date.now();document.documentElement.appendChild(s)})();

Features:
- RA WIN angular logo and draggable launcher.
- Animated RGB screen frame.
- Click the launcher or the screen-edge frame to start the scan.
- "CANDLE SCANNING" heading and CANCEL control.
- Six-second radar scan with progress animation.
- After six seconds, a random visual-only CALL (small green candle) or PUT
  (small red candle) appears near the bottom of the screen for four seconds.

Important: CALL/PUT and candle colors are randomly selected visual-demo outputs.
They are not based on Quotex chart data, live market analysis, or a validated
trading strategy. Do not use them to make financial decisions.
Reload the page to remove the overlay.
