# MASTER DIGITAL SOLUTION & IT – Repair Management System

A browser-based repair and service management application built with HTML, CSS and Vanilla JavaScript.

## Included features
- Dashboard with customer, job, revenue and outstanding-balance summaries
- Customer registration, search, edit and repair history
- Device/job intake, status updates, diagnosis, technician notes and activity history
- Partial payments, payment methods, balances and payment history
- Printable A4 device intake receipts, repair job cards, payment receipts and collection receipts
- Reports filtered by received date, payment ledger and job-status summary
- CSV export of repair jobs
- Business settings, contact information, receipt terms and logo upload
- JSON backup and restore
- Light/dark theme and responsive layout
- Repair tracking lookup page (same-browser demonstration only)

## Run locally
Open `index.html` in a browser. For best results, use VS Code Live Server or another local static server. Chart.js and Google Fonts use internet connections.

## Deploy to GitHub Pages
Upload the project files to a GitHub repository, enable GitHub Pages from the repository's Pages settings, and publish from the selected branch/folder. Do not upload real customer records or backup JSON files to the public repository.

## Important data and privacy limitations
This version uses browser LocalStorage. Records are only available in the browser profile where they were entered. Clearing browser data can erase them. JSON backup/restore is provided, but backups must be stored securely.

The tracking page is a local demonstration and is **not** a live public tracking service. On GitHub Pages, each visitor has separate browser storage, so customers cannot see the shop's records from their own phones. A secure cloud database, server/API, authentication, access rules and privacy controls are required for genuine multi-device operation and public tracking. GitHub Pages alone cannot provide those backend features.

There is no staff login in this static version. Do not store sensitive customer information in a publicly accessible environment. Use a private shop computer and secure its operating-system account until cloud authentication is added.

## Business defaults
- Business: MASTER DIGITAL SOLUTION & IT
- Address: Shop No. 25, Abuja Road Plaza (Upstairs)
- Phone/WhatsApp: 08062385174
- Instagram: @master_ib_
- Facebook: master.ib.589

Services are maintained in `js/storage.js` under `SERVICES`.
