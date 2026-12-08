# Build — On the Go

[Project record](tshirt-record.md) · [Research](research.md) · [Plan](plan.md)

## Published storefronts

| Version                                                                                   | Final design                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [A — Elegant editorial](https://starlynn73.github.io/IS117007/)                           | Italic serif headline and full-length streetwear portrait. Georgia and Arial support the editorial hierarchy, with rounded shopping buttons and a soft cream checkout panel.                              |
| [B — Contemporary fashion campaign](https://starlynn73.github.io/IS117007/version-b.html) | A wide clean-casual photograph leads into an offset deep-green headline panel. The photo comes first on mobile. Arial, square controls, and a green checkout panel carry that direction through the page. |

**Preferred launch version: A.** Derline said typography is one of the first things she notices while shopping. She chose A’s elegant type because it makes the site visually appealing and helps a simple white tee feel elevated. Both versions remain available for comparison.

[Repository](https://github.com/Starlynn73/IS117007) · [Local setup](../README.md#local-development) · [Published research notebook](https://starlynn73.github.io/IS117007/research/)

## What the storefronts do

- Present six outfit ideas with practical pairings, owned-piece substitutions, AI-image disclosures, and optional checklists for the current visit.
- Offer the same fictional $28 white tee in S, M, L, and XL, with quantity selection, item removal, bag clearing, and automatic totals. The bag is shared by both versions in the same browser and survives reload.
- Provide general fit guidance beside the size selector and fictional contact, delivery, and return information under Store help. No garment measurements are claimed. No real purchases, payments, or deliveries occur.
- Validate a fictional email, confirm the demo order, empty the bag, and save the order reference, sizes, quantities, and total. Saved orders remain available after refresh. The email is omitted from saved orders. The simulation processes no real purchases or payments.

## Verification

**Demo Day release check.** The full npm run check passed formatting, lint, 7 server tests, and 25 Chromium tests. The added tests cover keyboard operation of the fit guide and navigation to Store help in both versions. The checkout tests also reject zero, fractional, and out-of-range quantities. [Storefront and test commit](https://github.com/Starlynn73/IS117007/commit/c966c02753f650e427dc028c802dfb502675890a) · [Browser tests](../tests/browser/build-ab.spec.js)

**Earlier storefront release.** The full **npm run check** passed formatting and lint, **7 server tests**, and **23 Chromium tests**. Coverage included invalid size, quantity and email, bag edits and refresh, cross-version persistence, checkout, older or blocked storage, keyboard access, responsive layout, and automated accessibility checks. [Browser shopping tests](../tests/browser/build-ab.spec.js) · [Deployment run](https://github.com/Starlynn73/IS117007/actions/runs/47782347416)

**Evidence by acceptance check.** The links below map the revised Plan to the release evidence already available.

| Plan check                                                                                    | Available evidence                                                                                                                                                                                                                                                                                                                    |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [P1. Find an outfit](plan.md#p1-find-an-outfit)                                               | Chromium checked shortcuts at phone width and checked both storefronts for narrow-screen overflow and page integrity. The test suite does not record a peer identifying a piece they own or recreating the look. [Outfit tests](../tests/browser/outfits.spec.js) · [Responsive and keyboard checks](../tests/browser/studio.spec.js) |
| [P2. Save a checklist independently](plan.md#p2-save-a-checklist-independently)               | The Version A outfit tests cover opening and closing checklists, returning focus to Save, and resetting checklists on refresh while preserving the bag. The same exact sequence on B is available as an independent acceptance check. [Outfit tests](../tests/browser/outfits.spec.js)                                                |
| [P3. Select a tee and manage the bag](plan.md#p3-select-a-tee-and-manage-the-bag)             | The A/B Chromium tests assert missing-size and invalid-quantity rejection (0, 1.5, and 100), $28/$56 totals, quantity edits, persistence, switching versions, and removing or clearing the bag. [Shopping tests](../tests/browser/build-ab.spec.js)                                                                                   |
| [P4. Complete demo checkout](plan.md#p4-complete-demo-checkout)                               | The A/B Chromium tests reject a malformed email, accept a valid fictional email, and verify a $56 confirmation and an empty bag after reload. Published checks also observed the bag clear on checkout. [Shopping tests](../tests/browser/build-ab.spec.js)                                                                           |
| [P5. Retrieve the same order after refresh](plan.md#p5-retrieve-the-same-order-after-refresh) | The two published order records below match their full reference and $56.00 total before and after a reload. [Published order evidence](#published-order-evidence)                                                                                                                                                                    |

**AI-operated browser verification.** Both published versions passed in fresh and returning browser sessions. From an empty bag, one medium cost $28 and survived reload. Adding another made the total $56. Switching storefronts preserved it, removal survived reload, and checkout cleared the bag while order history remained. Both published tabs omitted the local-preview label.

### Published order evidence

On December 7, 2026, in new browser sessions on GitHub Pages, the assistant placed two-medium demo orders using a fictional email. Each reference and its $56.00 total matched before and after reloading. The bag was empty after checkout.

| Storefront                                                        | Demo order reference                     | After reload                       |
| ----------------------------------------------------------------- | ---------------------------------------- | ---------------------------------- |
| [Version A](https://starlynn73.github.io/IS117007/)               | OTG-CDA19E91-5FDB-41E4-8AFD-ABE5F624CEA5 | Two medium tees, $56.00, bag empty |
| [Version B](https://starlynn73.github.io/IS117007/version-b.html) | OTG-B0B3AB33-C11C-4710-90BE-A5E7C94291F7 | Two medium tees, $56.00, bag empty |

The references are evidence from isolated browser sessions. A visitor can reproduce the check in their own browser. The earlier Build order references remain in the [previous verified project record](https://github.com/Starlynn73/IS117007/blob/9cd0469c1b7bfe35a2175c7789e86eaa2e4e405e/docs/tshirt-record.md#build-ab).

**Earlier deployment.** GitHub Pages successfully published the approved storefronts from main at commit **9cd0469**. Both HTML pages, the shopping script, both stylesheets, and the notebook entry matched the deployed files. The published notebook and 13 linked notebook resources were reachable. [Earlier storefront commit](https://github.com/Starlynn73/IS117007/commit/9cd0469c1b7bfe35a2175c7789e86eaa2e4e405e) · [Successful Pages workflow](https://github.com/Starlynn73/IS117007/actions/runs/47782347416)

## Improve

Derline reviewed the two storefronts, requested the changes below, and later approved both versions. The observations are her own review and manual testing. The implementation and browser verification were AI-assisted. Rachell Rivera’s review of the Plan led to more specific acceptance checks. An independent usability walkthrough and retest are pending. [Plan peer feedback](plan.md#peer-feedback)

| Derline’s observation or request                                                | Change and result                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Simplify the header and navigation.                                             | Removed the classroom banner, research link, and version switcher from the storefront header. Kept Outfit ideas and The white tee, moved Order history into main navigation, and renamed Demo bag to Bag in the header. Used On the Go in the footer. The separate notebook and checkout disclosures remain available. |
| Version B looked too similar to A apart from the font.                          | Preserved A’s editorial composition and rebuilt B around a wide campaign photograph and an overlapping green copy panel. Derline approved the resulting distinction.                                                                                                                                                   |
| The outfit guide mixed too many styles and inconsistent text sizes.             | Standardized headings, outfit titles, labels, descriptions, and controls. Derline approved both outfit sections.                                                                                                                                                                                                       |
| Checkout felt disconnected from the storefront.                                 | Carried each version’s typography, button shapes, spacing, and colors into product selection, bag, checkout, and history.                                                                                                                                                                                              |
| The bag lost items after refresh, including during manual testing of Version B. | Added shared browser persistence. The assistant later reproduced the loss on the then-published page, which still served the older script, while the local preview retained the item. After deployment, both public storefronts retained the bag.                                                                      |
| Adding one shirt appeared to give a quantity of two.                            | An isolated browser reproduced two when the shared bag already held one medium. An empty bag received one from the same action. The product quantity now resets to one after adding, and the status reports both the number added and the new size total.                                                              |
| Unwanted question marks appeared near the history price and in the header.      | Replaced a literal damaged character before the order total with a dash. Browser and source checks found clean header labels. The logo includes its original arrow.                                                                                                                                                    |

### Demo Day readiness

Both versions now include the fit guide and Store help. Open the guide by keyboard next to the size controls. In the bag, follow **Contact, delivery and returns** to the fictional contact and policies. The guidance explains how to use a familiar tee to think about fit and leaves garment measurements unverified. [Release workflow](https://github.com/Starlynn73/IS117007/actions/workflows/check-and-publish.yml)

### Remaining assignment evidence

- **Peer Improve walkthrough and retest pending.** Ask a classmate to use Version A to pick an outfit they can recreate and place a demo order. Watch without coaching, record a specific observation in a GitHub issue, link a meaningful change based on their feedback, and have the same peer retry the task. Owner review and AI-operated checks are recorded above.
- **Submission and presentation status unverified.** Confirm the Canvas links, portfolio listing, and Demo Day checkout demonstration for Section 007.


### December 7 — Peer feedback improvement (Issue #14)

[Peer feedback](https://github.com/Starlynn73/IS117007/issues/14) from @rachr23 praised the $28 white tee concept, outfit inspiration, and straightforward demo checkout. Rachell prefers Version A because outfit inspiration appears before shopping. Her suggestion was to make the checkout confirmation and Order History more noticeable. The comment described the expected $56 for two medium tees, but it did not independently document an order/reload test.

**Decision and implementation:** Retain Version A as the preferred design and preserve both layouts, colors, prices, purchasing controls, browser storage, and checkout functionality. In both A and B, style the existing checkout success message as a high-contrast confirmation panel with a visual checkmark and the computed total. Give Order History a stronger border, heading hierarchy, spacing and a short note that demo orders survive refresh. Existing order references remain inside the optional Order details disclosure; they are not displayed in the success message. No real payments or customer information are collected.

**Verification plan:** Automated browser regression tests check that size M × 2 totals $56, the success confirmation is visible, the history panel is emphasized, and the completed order persists after reload in both versions. Record the actual CI and deployment outcome separately before claiming success, and keep Issue #14 open for Rachell's retest.
