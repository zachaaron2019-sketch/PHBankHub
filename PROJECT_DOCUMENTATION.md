# PHBankHub — Project Documentation

## A. Project Title
**PHBankHub: A Mobile-Friendly Philippine Bank Directory and Educational Dashboard**

## B. Abstract
PHBankHub is a front-end educational prototype designed to demonstrate how information about selected Philippine banks can be presented in a single mobile-friendly interface. The system includes a sample dashboard, searchable bank directory, category filters, favorite-bank feature, sample activity records, and installable Progressive Web App behavior. The application uses HTML, CSS, and JavaScript without a paid API or remote financial integration. All displayed balances and transactions are fictional. The project is not a bank and cannot perform financial transactions.

## C. Background of the Project
People commonly use multiple financial institutions and may find it useful to view bank information in an organized directory. This project explores the interface and basic web technologies needed to create a centralized directory experience. It is limited to a student prototype and does not attempt to aggregate real bank accounts.

## D. Problem Statement
The project demonstrates a simple way to:
1. Search a starter list of selected Philippine banks.
2. Filter directory entries by displayed institution category.
3. Save frequently viewed entries for quick access.
4. Present dashboard-style information in a responsive layout.

## E. General Objective
To design and implement a responsive, installable web prototype that organizes selected Philippine bank directory entries and demonstrates common dashboard interactions.

## F. Specific Objectives
- Create a clean mobile-first user interface.
- Display selected Philippine bank names and illustrative categories.
- Implement keyword search.
- Implement category filtering.
- Implement add/remove favorites using LocalStorage.
- Display fictional sample balances and activity records.
- Configure PWA metadata and basic offline caching.
- Document the limitations and safe use of the prototype.

## G. Scope
Included:
- Home dashboard
- Starter bank directory
- Search and category filters
- Favorite list
- Bank detail view
- Fictional activity list
- About/project information page
- PWA manifest and service worker

Not included:
- Real account aggregation
- Real-time bank balances
- Login or authentication
- Payments, transfers, deposits, withdrawals
- OTP, PIN, card, or password handling
- Bank API integrations
- Complete/official BSP institution registry

## H. Intended Users
College students, instructors, and evaluators reviewing a web-development prototype.

## I. Functional Requirements
| ID | Requirement | Expected result |
|---|---|---|
| FR-01 | Open dashboard | Dashboard and demo cards appear |
| FR-02 | Browse banks | Bank directory is displayed |
| FR-03 | Search | Matching bank entries appear as the user types |
| FR-04 | Filter | Only entries in selected category are displayed |
| FR-05 | Favorite | User can save/remove a bank |
| FR-06 | View details | Selected bank's directory entry opens |
| FR-07 | View activity | Fictional activity records are displayed |
| FR-08 | Hide balance | Demo balance is obscured and can be shown again |
| FR-09 | Install PWA | Browser can offer Add to Home Screen on supported devices |
| FR-10 | Offline shell | Previously cached app shell may load offline after initial successful visit |

## J. Non-Functional Requirements
- Responsive on mobile and desktop screens.
- Clear labels and readable contrast.
- No credential collection.
- Basic app shell caching.
- No paid API dependency.
- Browser with modern HTML/CSS/JavaScript support.

## K. System Design
**Architecture:** Static client-side web application.

**User interface:** HTML pages/sections styled with CSS.

**Application logic:** JavaScript handles navigation, search, filtering, favorites, and rendering.

**Local persistence:** LocalStorage stores favorite bank IDs on the user's device.

**PWA layer:** `manifest.json` provides install metadata; `sw.js` caches the application shell.

## L. Data Design
Bank directory entries contain:
- `id`: internal unique identifier
- `name`: display name
- `category`: illustrative category
- `abbr`: short display label
- `note`: verification reminder

Favorites are stored as a JSON array of bank IDs under the browser LocalStorage key `phbankhub_favorites_v1`.

Sample activity entries contain a title, date label, fictional amount, credit/debit indicator, and icon.

## M. Security and Privacy Considerations
- The app must never request bank passwords, PINs, OTPs, card details, or online banking credentials.
- Do not enter real account information into this prototype.
- Favorites are stored locally in the browser and are not synchronized.
- The project does not send banking information to a server.
- Do not represent sample amounts as real financial data.
- Before any future real integration, obtain institutional authorization and conduct a security/privacy review.

## N. Data Sources and Verification
The included bank names are a starter sample based on commonly known Philippine financial institutions. The list is not certified as complete, and categories may need updating. For a formal submission, verify names and classifications against the BSP's current official lists of supervised financial institutions. Record the date accessed and cite the exact BSP page/document in the final school paper. Do not infer a bank code or regulatory status from a name alone.

Suggested official source:
- Bangko Sentral ng Pilipinas (BSP): https://www.bsp.gov.ph/
- Navigate to the official lists/publications for BSP-supervised financial institutions and use the latest available version.

## O. Development Methodology
Suggested iterative workflow:
1. Gather project requirements.
2. Create the page structure in HTML.
3. Design responsive components in CSS.
4. Add directory and interaction logic in JavaScript.
5. Configure PWA files.
6. Test on mobile and desktop.
7. Document results and known limitations.

## P. Evaluation Plan
Evaluate functionality using the test cases in `TESTING_CHECKLIST.md`. Ask classmates/instructor to review ease of navigation, readability, and whether the disclaimer is clear.

## Q. Conclusion
PHBankHub demonstrates core front-end development skills through a responsive directory/dashboard prototype. It provides a foundation for learning web application structure, client-side state, browser storage, and PWA concepts while avoiding unsafe handling of real banking credentials or transactions.
