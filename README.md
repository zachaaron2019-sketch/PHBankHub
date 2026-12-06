# PHBankHub — College IT School Project

**Version:** 1.0  
**Project type:** Front-end web application / Progressive Web App (PWA)  
**Purpose:** Educational demonstration only

## 1. Project description
PHBankHub is a responsive Philippine bank directory and sample banking dashboard prototype. It demonstrates a mobile-first interface, directory search, category filters, favorites, fictional activity records, and basic PWA installation/offline caching.

## 2. Important scope and disclaimer
This is **not a real banking application** and is not affiliated with the Bangko Sentral ng Pilipinas (BSP), any bank, or any financial institution. It does not:
- connect to bank systems or retrieve real balances;
- accept bank usernames, passwords, PINs, card numbers, or OTPs;
- make deposits, transfers, payments, or withdrawals;
- store or manage real financial accounts.

All account amounts and activity records are fictional demo content. The bank directory is a starter sample, not a complete or officially verified list of BSP-regulated institutions. Confirm current names and classifications against BSP's official supervised-institution directory before claiming complete coverage.

## 3. Objectives
1. Build a mobile-friendly directory of selected Philippine banks.
2. Implement live client-side search and category filtering.
3. Let users save and remove favorite banks.
4. Demonstrate a sample dashboard and fictional activity list.
5. Package the site as an installable Progressive Web App.
6. Demonstrate basic offline caching using a service worker.

## 4. Technology stack
- HTML5 for structure
- CSS3 for responsive interface
- Vanilla JavaScript for interactions
- LocalStorage for device-local favorites
- Web App Manifest for installation metadata
- Service Worker and Cache API for basic offline support

No paid API, database, custom domain, or paid hosting is required for the current prototype.

## 5. File structure
```text
PHBankHub_College_Project/
├── index.html
├── styles.css
├── app.js
├── manifest.json
├── sw.js
├── README.md
├── PROJECT_DOCUMENTATION.md
├── USER_GUIDE.md
├── TESTING_CHECKLIST.md
└── assets/
    └── icon.svg
```

## 6. Run locally
1. Extract the project ZIP.
2. Open the folder in a code editor or upload the files to a static web project in Replit.
3. Make sure the files retain the folder structure above.
4. Run or publish as a static website.
5. Open the HTTPS deployment URL in Safari.
6. In Safari, tap Share → Add to Home Screen. If shown, enable Open as Web App.

For service-worker/PWA functionality, use HTTPS or localhost. Opening `index.html` directly as a local file may not enable service workers.

## 7. Free deployment guidance
Use a free static-site option available to you (for example, a free Replit static deployment if currently offered, or another provider's free static hosting tier). Free-tier limits and availability can change. Do not enter payment details or enable paid add-ons for this school prototype. A provider subdomain is sufficient; a custom domain is unnecessary.

## 8. Known limitations
- Directory contents are illustrative and not guaranteed complete/current.
- No authoritative bank code, address, interest rate, or product data is included.
- Favorites are stored only in the current browser/device.
- Demo balances are fixed fictional examples.
- Offline cache is basic and may require one successful online load first.
- Google Fonts is optional styling; if unavailable, system fonts are used.

## 9. Suggested future improvements (only with proper authorization)
- Verify and cite current bank data from BSP publications.
- Add a backend only if required by the course and properly secured.
- Use official, documented APIs and written permission for any real integration.
- Add accessibility review, automated tests, and data-source update dates.
