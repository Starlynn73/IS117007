# Plan — On the Go

[Project record](tshirt-record.md) · [Research](research.md) · [Build and Improve](build.md)

## Goal and audience

Help a college student getting ready to meet friends find a look they can recreate, then choose a white tee and complete a simulated order. Derline chose this audience because students may already own the pieces they need and want help putting them together. Going to class remains the secondary persona hypothesis. [Audience evidence](research.md#audience-choice-and-reason)

**Brand promise.** “Your go-to white tee for putting together a confident look, wherever your plans take you.” Carry forward the Everyperson character, encouraging voice, green and cream palette, and original arrow wordmark. Free outfit tips offer reciprocity. Saving a look is voluntary and opens a matching checklist without adding anything to the bag. [Brand Studio decisions](../SPEC.md)

## Original and revised A/B approaches

| Stage                            | Version A                                                                                                                                                                              | Version B                                                                                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Original plan, November 16, 2026 | Lead with an outfit for meeting friends, then offer the tee. Derline chose this lead because inspiration can make familiar clothes easier to combine when browsing feels overwhelming. | Lead with the tee, price, and size controls, then show outfit guidance. This favors a shopper who already wants a tee but risks hiding the styling help. |
| Revised and published            | Keep the outfit-first order with an italic serif headline and full-length portrait.                                                                                                    | Keep the same outfit-first order and use a contemporary campaign with a wide photo and an offset green headline panel.                                   |

The final comparison holds the product, fictional price, six looks, hero message, and checkout task constant. Whether the outfit-first order reduces choice overload remains an open question. [Plan issue #9](https://github.com/Starlynn73/IS117007/issues/9) · [Original planning record](https://github.com/Starlynn73/IS117007/blob/9cd0469c1b7bfe35a2175c7789e86eaa2e4e405e/docs/tshirt-record.md#plan)

## User stories and acceptance checks

Repeat each check on both published versions. Open a fresh browser session for each story, or use **Empty demo bag** and note any orders already in history. For refresh and version-switch checks, stay in the same browser session. Use fictional checkout details. [Published storefronts](build.md#published-storefronts) · [Verification results](build.md#verification)

### P1. Find an outfit

As a student meeting friends, I want an outfit I can adapt with pieces I own.

1. Open **Outfit ideas** and choose **Streetwear**. Confirm it takes you to **Streetwear, your way.** The look pairs the tee with relaxed jeans and statement sneakers and offers everyday sneakers as a substitution.
2. Use Tab and Enter to save the look and activate **Try the white tee in the demo bag** inside the checklist. Confirm the link reaches **The white tee.** and the size selector is available. Repeat at a 390 px viewport and check that the styling copy is readable without horizontal page scrolling.

### P2. Save a checklist independently

As a student planning an outfit, I want to save or remove a checklist without changing my bag.

1. Add one medium tee. Choose **Save streetwear for my plans** and confirm **Your streetwear checklist** opens. The bag must still show one item and $28.00.
2. Choose **Remove saved streetwear look**. Confirm the checklist closes and keyboard focus returns to the Save button. The bag must still show one item and $28.00.
3. Save the look again and refresh. Confirm the checklist is closed and the bag still has one medium at $28.00.

### P3. Select a tee and manage the bag

As a shopper, I want to choose a size and quantity and see my total.

1. Start with an empty bag. Confirm the product **Quantity** defaults to 1. Select **Add to demo bag** without choosing a size. The size error appears, the count stays 0, the total stays $0.00, and **Place demo order** is disabled.
2. Select **M**. Try submitting 0, 1.5, and 100 individually in **Quantity**. Each should show a quantity error and leave the bag empty.
3. With **M** selected, enter 1 and add it. Confirm one medium, count 1, and $28.00. Refresh and verify the same size, count, and total.
4. Add one more medium. Confirm quantity 2, count 2, and $56.00. Open the other storefront in the same browser session and verify the same medium, quantity, and total.
5. In **Bag summary**, change **Size M quantity** to 1. Confirm count 1 and $28.00, then refresh and check both again. Try changing the bag quantity to 0 and leaving the field. The value returns to 1 and the total stays $28.00.
6. Choose **Remove size M** and refresh. Confirm the medium row is gone, the count is 0, the total is $0.00, and checkout is disabled. Add a medium again and repeat the empty-state check after using **Empty demo bag**.

### P4. Complete demo checkout

As a demo shopper, I want validation and confirmation that my order was saved.

1. Start with an empty bag, add two medium tees, confirm $56.00, and note the current number of saved orders. Enter **invalid** in **Demo email** and choose **Place demo order**. Confirm the email error is shown, the number of orders stays the same, and the bag still has two medium tees at $56.00.
2. Replace the email with **student@example.test** and submit again. Confirm the page shows a $56.00 confirmation and a new history entry for two medium tees. The bag now shows count 0 and $0.00, the medium row is gone, and **Place demo order** is disabled.

### P5. Retrieve the same order after refresh

As a demonstrator, I want to retrieve a completed order after refresh.

1. In an empty bag, add two medium tees and place a demo order with **student@example.test**. In **Order history**, open **Order details** on the new entry and write down the full order reference and its $56.00 total.
2. Refresh, reopen **Order details** on the same entry, and compare the reference character for character. Confirm the order still lists size M, quantity 2, and $56.00. The bag remains empty at $0.00.

## Technology, accessibility, and privacy

- **Originally proposed.** The November plan called for a local Node/SQLite backend, stored product prices, name and email fields, and order-reference lookup after a server restart. GitHub Pages would host the static prototype. Those backend checks belonged to that proposal.
- **Delivered.** Shared HTML, CSS, and JavaScript support both storefronts. Node serves local previews. GitHub Actions runs the checks and publishes to GitHub Pages. The demo uses email only and computes totals from the fixed fictional $28 price. Browser storage keeps bag sizes and quantities and completed order references, items, and totals. Successful checkout saves the order and clears the bag together. Email is omitted from saved records. [Course planning guide](https://keithwilliams.org/is117-demo-days/process/project-plan/)
- **Access and disclosure.** Use labeled controls, visible keyboard focus, a skip link, live status and validation messages, readable layouts, and image descriptions. Use fictional details and label the simulation and AI-generated imagery. Tax and shipping are outside the demo. The product page offers general fit guidance and discloses that no garment measurements have been verified. Store help provides fictional contact, delivery, and return information.

## Framework comparison and React concept

| Option    | Fit for On the Go                                                                                                                                                                                                                                                                            |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js   | Static export generates HTML, CSS, and JavaScript for a static host. React components could share markup between two storefronts, with a build step and static-export configuration. [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)                             |
| SvelteKit | The static adapter prerenders pages as files and documents GitHub Pages setup. Shared Svelte components could reuse the bag and size controls, with a build step and repository base-path configuration. [SvelteKit static adapter](https://svelte.dev/docs/kit/adapter-static#github-pages) |

**AI claim checked.** Both frameworks can produce files a static host can serve without running the app on a server. Their official export and prerender documentation confirms that claim. If choosing a framework for a future rebuild, SvelteKit fits the two-page storefront because its static adapter has a documented GitHub Pages path. For this release, the existing HTML, CSS, and JavaScript already share assets and checkout logic, so a migration would add build work with little benefit.

**React concept: state.** The documentary discusses how changes in state drive interface updates. In On the Go, selecting a size changes the form state. Adding a tee changes the bag state, then the shared JavaScript updates the count and total and saves the bag in browser storage. React's state model describes the same relationship between changing data and the interface. This example comes from an AI-assisted source review. Derline’s viewing of the documentary is unconfirmed. [React documentary, state discussion](https://youtu.be/8pDqJVdNa44?t=2670) · [React state](https://react.dev/learn/state-a-components-memory) · [Shopping code](../public/shop.js)

## Testing plan

Run formatting, lint, server tests, and Playwright checks with automated accessibility scans via **npm run check**. Inspect desktop and mobile layouts. Repeat the add, refresh, quantity, removal, and checkout flow on the published sites in fresh and returning browser sessions. [Verification results](build.md#verification)

**Planned measurement.** Use an observation sheet to count wrong turns or extra navigation actions while a classmate finds an outfit and chooses a size in each version. Record the sequence and where they hesitate. This measure is pending.

## Peer Feedback

Rachell Rivera said the plan connected design choices to the target audience and asked for more specific ways to tell whether the features work, especially whether someone can complete the shopping process. In response, the five stories now give testers a starting state, named controls, exact inputs, and observable results, including totals, validation messages, bag state, and order-reference matching. [Issue #10](https://github.com/Starlynn73/IS117007/issues/10)

**Peer walkthrough pending.** Rachell reviewed the plan. The issue does not record a usability test. Ask a classmate to find an outfit and select a tee size in both versions. Keep the size and checkout controls the same, and record pauses, extra steps, and any resulting revision in issue #9. AI helped draft the checks. Derline chose the outfit-first direction and explained why. [Plan issue #9](https://github.com/Starlynn73/IS117007/issues/9) · [Section 007 guide](https://keithwilliams.org/is117-demo-days/course/section-007.html)
