import { test, expect } from "@playwright/test";

for (const version of ["a", "b"]) {
  test(
    "version " + version + " validates entries and retains a demo order",
    async ({ page }) => {
      await page.goto(version === "a" ? "/" : "/version-b.html");
      const sections = await page
        .locator("main > section")
        .evaluateAll((nodes) => nodes.map((node) => node.id));
      expect(sections.indexOf("outfits")).toBeLessThan(sections.indexOf("tee"));

      const add = page.getByRole("button", { name: "Add to demo bag" });
      const place = page.getByRole("button", { name: "Place demo order" });
      await add.click();
      await expect(page.locator("#size-error")).toBeVisible();
      await expect(place).toBeDisabled();
      await page.locator('input[name="size"][value="M"]').check();
      const selection = page.getByRole("spinbutton", {
        name: "Quantity",
        exact: true,
      });
      for (const invalidQuantity of ["0", "1.5", "100"]) {
        await selection.fill(invalidQuantity);
        await add.click();
        await expect(page.locator("#quantity-error")).toBeVisible();
        await expect(place).toBeDisabled();
      }
      await selection.fill("2");
      await add.click();
      const quantity = page.getByRole("spinbutton", {
        name: /Size M quantity/,
      });
      const total = page.locator("#bag-total");
      const count = page.locator("#bag-count");
      await page.reload();
      await expect(quantity).toHaveValue("2");
      await expect(count).toHaveText("2");
      await expect(total).toHaveText("Demo total: $56.00");
      await quantity.fill("0");
      await quantity.press("Tab");
      await expect(quantity).toHaveValue("2");
      await expect(total).toHaveText("Demo total: $56.00");
      await quantity.fill("1");
      await page.reload();
      await expect(quantity).toHaveValue("1");
      await expect(count).toHaveText("1");
      await expect(total).toHaveText("Demo total: $28.00");
      await page.getByRole("button", { name: "Remove size M" }).click();
      await page.reload();
      await expect(quantity).toHaveCount(0);
      await expect(place).toBeDisabled();
      await page.locator('input[name="size"][value="M"]').check();
      await add.click();
      await quantity.fill("2");

      await page.getByLabel("Demo email").fill("invalid");
      await place.click();
      await expect(page.locator("#checkout-error")).toContainText(
        "Enter a valid email",
      );
      await expect(page.locator("#order-history li")).toHaveCount(0);
      await page.getByLabel("Demo email").fill("student@example.com");
      await place.click();
      const confirmation = page.locator("#checkout-status");
      await expect(confirmation).toContainText("Total $56.00");
      await expect(confirmation).not.toContainText("OTG-");
      await expect(confirmation).toHaveCSS("border-left-width", "4px");
      await expect(
        page.locator("#saved-orders .history-intro"),
      ).toBeVisible();
      await expect(page.locator("#saved-orders")).toHaveCSS(
        "border-top-width",
        "2px",
      );
      await expect(page).toHaveURL(/#saved-orders$/);
      const savedOrder = page.locator("#order-history li");
      await expect(confirmation).toBeFocused();
      await expect(savedOrder).toBeInViewport();
      await page.reload();
      await expect(savedOrder).toContainText("Size M x 2 \u2014 $56.00");
      await expect(count).toHaveText("0");
      await expect(total).toHaveText("Demo total: $0.00");
      await expect(place).toBeDisabled();
      await savedOrder.getByText("Order details").click();
      await expect(savedOrder.locator("details")).toContainText("OTG-");
      await page.goto(version === "a" ? "/version-b.html" : "/");
      await expect(savedOrder).toHaveCount(1);
      await page.locator('input[name="size"][value="L"]').check();
      await add.click();
      await page.goto(version === "a" ? "/" : "/version-b.html");
      await expect(
        page.getByRole("spinbutton", { name: "Size L quantity" }),
      ).toHaveValue("1");
      await expect(count).toHaveText("1");
      await expect(total).toHaveText("Demo total: $28.00");
      await page.getByRole("button", { name: "Empty demo bag" }).click();
      await page.reload();
      await expect(count).toHaveText("0");
      await expect(savedOrder).toHaveCount(1);
      await expect(page.getByRole("banner").getByRole("link")).toHaveText([
        "",
        "Outfit ideas",
        "The white tee",
        "Order history",
        "Bag 0",
      ]);
      console.log(
        "Version " +
          version.toUpperCase() +
          " " +
          "$56.00 confirmed after reload",
      );
    },
  );
}

test("recovers valid bag entries and existing orders from older storage", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    localStorage.setItem(
      "is117007-on-the-go-orders-v1",
      JSON.stringify([
        { reference: "OTG-LEGACY", totalCents: 2800, items: [["S", 1]] },
      ]),
    );
    localStorage.setItem("is117007-on-the-go-shop-v1", "{");
  });
  await page.goto("/version-b.html");
  await expect(page.locator("#bag-count")).toHaveText("0");
  await expect(page.locator("#order-history li")).toContainText("$28.00");

  await page.evaluate(() => {
    localStorage.setItem(
      "is117007-on-the-go-shop-v1",
      JSON.stringify({
        bag: [["M", 2], ["XXL", 8], ["S", 0], ["L", "3"], ["XL", 100], null],
      }),
    );
  });
  await page.reload();
  await expect(page.locator("#bag-items li")).toHaveCount(1);
  await expect(
    page.getByRole("spinbutton", { name: "Size M quantity" }),
  ).toHaveValue("2");
  await expect(page.locator("#bag-total")).toHaveText("Demo total: $56.00");
  await page.getByRole("button", { name: "Empty demo bag" }).click();
  await page.goto("/");
  await expect(page.locator("#bag-count")).toHaveText("0");
  await page.getByText("Order details", { exact: true }).click();
  await expect(page.locator("#order-history details")).toContainText(
    "OTG-LEGACY",
  );
});

test("keeps the in-page bag usable when browser storage is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
  });
  await page.goto("/version-b.html");
  await page.locator('input[name="size"][value="M"]').check();
  await page.getByRole("button", { name: "Add to demo bag" }).click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await expect(page.locator("#bag-status")).toContainText("could not be saved");
  await page.getByLabel("Demo email").fill("student@example.test");
  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page.locator("#checkout-error")).toContainText(
    "could not be saved",
  );
  await expect(page.locator("#bag-total")).toHaveText("Demo total: $28.00");
  await expect(page.locator("#order-history li")).toHaveCount(0);
});

for (const [version, route, otherRoute] of [
  ["A", "/", "/version-b.html"],
  ["B", "/version-b.html", "/"],
]) {
  for (const preexisting of [false, true]) {
    test(
      "Version " +
        version +
        " adds exactly one shirt and restores the bag in a " +
        (preexisting ? "returning" : "fresh") +
        " browser",
      async ({ page }) => {
        const selector = page.locator("#product-quantity");
        const count = page.locator("#bag-count");
        const total = page.locator("#bag-total");
        const orders = page.locator("#order-history li");
        const medium = page.getByRole("spinbutton", {
          name: "Size M quantity",
        });
        const addMedium = async () => {
          await page.locator('input[name="size"][value="M"]').check();
          await page
            .getByRole("button", { name: "Add to demo bag", exact: true })
            .click();
        };
        const checkout = async () => {
          await page.getByLabel("Demo email").fill("student@example.test");
          await page.getByRole("button", { name: "Place demo order" }).click();
        };

        if (preexisting) {
          await page.goto(otherRoute);
          await selector.fill("2");
          await addMedium();
          await expect(selector).toHaveValue("1");
          await checkout();
          await addMedium();
          await page.goto(route);
          await expect(medium).toHaveValue("1");
          await addMedium();
          await expect(medium).toHaveValue("2");
          await expect(page.locator("#bag-status")).toHaveText(
            "Added 1 in size M. Your bag now has 2 in size M.",
          );
          await page.getByRole("button", { name: "Empty demo bag" }).click();
        } else {
          await page.goto(route);
        }
        await expect(selector).toHaveValue("1");
        await expect(count).toHaveText("0");
        await expect(orders).toHaveCount(preexisting ? 1 : 0);

        await addMedium();
        await expect(medium).toHaveValue("1");
        await expect(count).toHaveText("1");
        await expect(total).toHaveText("Demo total: $28.00");
        await page.reload();
        await expect(selector).toHaveValue("1");
        await expect(medium).toHaveValue("1");
        await expect(count).toHaveText("1");
        await expect(total).toHaveText("Demo total: $28.00");

        await addMedium();
        await expect(medium).toHaveValue("2");
        await expect(count).toHaveText("2");
        await expect(total).toHaveText("Demo total: $56.00");
        for (const path of [otherRoute, route]) {
          await page.goto(path);
          await expect(medium).toHaveValue("2");
          await expect(count).toHaveText("2");
          await expect(total).toHaveText("Demo total: $56.00");
        }

        await page.getByRole("button", { name: "Remove size M" }).click();
        await page.reload();
        await expect(medium).toHaveCount(0);
        await expect(count).toHaveText("0");
        await expect(total).toHaveText("Demo total: $0.00");

        await addMedium();
        await checkout();
        await expect(count).toHaveText("0");
        await page.reload();
        await expect(count).toHaveText("0");
        await expect(total).toHaveText("Demo total: $0.00");
        await expect(orders).toHaveCount(preexisting ? 2 : 1);
        await expect(orders.first()).toContainText("Size M x 1 \u2014 $28.00");
      },
    );
  }
}

for (const route of ["/", "/version-b.html"]) {
  test(
    "fit guidance and fictional store help are keyboard accessible at " + route,
    async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route);
      const guide = page.locator(".fit-guide");
      const summary = guide.locator("summary");
      await expect(guide.getByText(/Lay it flat/)).toBeHidden();
      await summary.focus();
      await page.keyboard.press("Enter");
      await expect(guide.getByText(/Lay it flat/)).toBeVisible();
      await expect(guide.getByText(/no verified measurements/)).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(guide.getByText(/Lay it flat/)).toBeHidden();

      const helpLink = page.getByRole("link", {
        name: "Contact, delivery and returns",
      });
      await helpLink.focus();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/#store-help$/);
      const help = page.getByRole("region", { name: "Store help" });
      await expect(help).toContainText("help@onthego.example");
      await expect(help).toContainText("No items are shipped.");
      await expect(help).toContainText(
        "cannot be returned, exchanged, or refunded",
      );
      await expect(help).toContainText(
        "No real purchases, payments, or deliveries",
      );
      await expect(page.locator("#bag-count")).toHaveText("0");
    },
  );
}
