# RescueTime Replay

Open Presentation.html in a browser for the eight-slide review. Use the arrow keys or Next. The deck works offline. Open index.html for the prototype or designs.html for the six animated posters.

## Review question

Which two screens should we test first? The proposal starts with total hours and top apps. Check whether viewers remember the weekly comparison and feel comfortable saving the result.

## Developer notes

Serve the repository root as static files. No build or installation is required. Edit data.js for the interactive story. The poster gallery and presentation each contain their own illustrative screens and palette arrays. The gallery explores different report fields from the playable prototype. Connect both to a shared authenticated backend before launch and keep API keys server-side. Replace the decorative daily grid with actual daily totals and label missing days separately. Confirm time zones, missing data and Pulse calculations against the current report. The prototype only downloads a local PNG.

Report reference: https://blog.rescuetime.com/your-2020-rescuetime-year-in-review-is-now-ready/
The public 2020 walkthrough informed the concept. Current signed-in fields still need confirmation.
