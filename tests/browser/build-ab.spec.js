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
      await selection.fill("0");
      await add.click();
      await expect(page.locator("#quantity-error")).toBeVisible();
      await expect(place).toBeDisabled();
      await selection.fill("2");
      await add.click();
      const quantity = page.getByRole("spinbutton", {
        name: /Size M quantity/,
      });
      const total = page.locator("#bag-total");
      await quantity.fill("2");
      await quantity.press("Tab");
      await expect(total).toHaveText("Demo total: $56.00");
      await quantity.fill("0");
      await quantity.press("Tab");
      await expect(quantity).toHaveValue("2");
      await expect(total).toHaveText("Demo total: $56.00");
      await quantity.fill("1");
      await quantity.press("Tab");
      await expect(total).toHaveText("Demo total: $28.00");
      await page.getByRole("button", { name: "Remove size M" }).click();
      await expect(place).toBeDisabled();
      await add.click();
      await quantity.fill("2");
      await quantity.press("Tab");

      await page.getByLabel("Demo name").fill("Demo Student");
      await page.getByLabel("Demo email").fill("invalid");
      await place.click();
      await expect(page.locator("#checkout-status")).toContainText(
        "Enter a demo email",
      );
      await expect(page.locator("#order-history li")).toHaveCount(0);
      await page.getByLabel("Demo email").fill("student@example.test");
      await place.click();
      const confirmation = page.locator("#checkout-status");
      await expect(confirmation).toContainText("Total $56.00");
      const reference = (await confirmation.innerText()).match(
        /OTG-[A-F0-9-]+/,
      )[0];
      await expect(page).toHaveURL(/#saved-orders$/);
      await page.reload();
      await expect(page.locator("#order-history li")).toHaveText(
        reference + " | $56.00 | Size M x 2",
      );
      await expect(page.locator("#order-history li")).toBeInViewport();
      console.log(
        "Version " +
          version.toUpperCase() +
          " " +
          reference +
          " $56.00 confirmed after reload",
      );
    },
  );
}
