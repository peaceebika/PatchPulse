# PatchPulse

*Staying connected to your patch cycle.*

[Open PatchPulse](https://peaceebika.github.io/PatchPulse/) · [Browse the published files](./docs/)

PatchPulse helps people who use a contraceptive patch keep track of three everyday questions. When is my next change? Where did I put the last patch? How many unused patches do I have left?

> **Prototype for testing.** Use sample data only. PatchPulse has not been independently clinically validated. It cannot determine whether you are protected against pregnancy. Follow the leaflet supplied with your product and consult a pharmacist or clinician if a patch comes off, a change is late, or you are unsure what to do.

## Try the tracker

1. Open PatchPulse and select **Explore a sample cycle** to try the dashboard with a simulated clock.
2. Check the countdown and timeline. Scheduled changes stay pending until you log them.
3. Record a sample application site and irritation score, then check **History**.
4. Adjust the unused patch count with **+** or **−**. The **Add box** shortcut adds three patches.
5. Try **Add reminders to my calendar** to download a calendar file. Sample mode exports fictional dates.

## Choose a product

The tracker supports a standard 28-day schedule with three weekly patches and one patch-free week. It offers product-specific site options and links to instructions for EVRA (UK), Xulane, Twirla and Zafemy (US). Check the instructions for your own country and prescription.

For **Other** or **I’m not sure**, enter a single reminder time. The app does not infer a cycle or offer product-specific guidance in this mode.

## Reminders and privacy

- Browser alerts require permission and an open, awake page. They may be delayed or missed.
- Calendar export includes 52 weekly events with requested alerts 24 hours before, 2 hours before and at the scheduled time. Verify alerts after import. Replace old calendar events if the schedule changes.
- Records stay in local browser storage without account sync or app-level encryption. Clearing site data can erase them. People using the same browser profile and other pages on the same web origin may be able to access them.
- Calendar imports and notifications can expose information on shared devices. Keep personal health information out of public issues and screenshots.

## How this repository works

GitHub Pages publishes the contents of `docs/` on the `main` branch. This repository contains the built website. The editable React, TypeScript and Tailwind CSS project is maintained separately.

| Path | Purpose |
| --- | --- |
| [docs/index.html](./docs/index.html) | Entry page |
| [docs/assets/](./docs/assets/) | Compiled JavaScript, styles and fonts |
| [docs/sw.js](./docs/sw.js) | Service worker for offline caching |
| [docs/DM-Sans-LICENSE.txt](./docs/DM-Sans-LICENSE.txt) | Font license |

To preview the published build from the repository root with Python 3 installed, run `python -m http.server 8000 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8000/.

For an update, build the source project, copy the production output directly into `docs/`, preserve the font license and push the reviewed changes to `main`. Check [GitHub Actions](https://github.com/peaceebika/PatchPulse/actions) for deployment status.
