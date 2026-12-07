"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  if (document.querySelector('script[src="/__dev/reload.js"]')) {
    document.title += " (Local preview)";
  }

  const orderQuantity = document.querySelector("#product-quantity");
  const quantityError = document.querySelector("#quantity-error");
  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const checkout = document.querySelector("#checkout");
  const checkoutStatus = document.querySelector("#checkout-status");
  const placeOrder = document.querySelector("#place-order");
  const checkoutError = document.querySelector("#checkout-error");
  const email = document.querySelector("#demo-email");
  const historyList = document.querySelector("#order-history");
  const historyStatus = document.querySelector("#history-status");
  const legacyOrdersKey = "is117007-on-the-go-orders-v1";
  const storageKey = "is117007-on-the-go-shop-v1";
  const unitCents = 2800;
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const currency = (cents) => money.format(cents / 100);
  const sizes = ["S", "M", "L", "XL"];
  const isBagItem = (item) =>
    Array.isArray(item) &&
    sizes.includes(item[0]) &&
    Number.isInteger(item[1]) &&
    item[1] >= 1 &&
    item[1] <= 99;

  const readStored = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  };

  const readShop = () => {
    const saved = readStored(storageKey);
    const items = saved?.bag;
    const savedOrders = Array.isArray(saved?.orders)
      ? saved.orders
      : readStored(legacyOrdersKey);
    return {
      bag: new Map(Array.isArray(items) ? items.filter(isBagItem) : []),
      orders: Array.isArray(savedOrders)
        ? savedOrders.filter(
            (order) =>
              Array.isArray(order?.items) &&
              order.items.every(isBagItem) &&
              Number.isSafeInteger(order.totalCents) &&
              order.totalCents >= 0,
          )
        : [],
    };
  };

  let { bag, orders } = readShop();
  const saveShop = (nextBag, nextOrders) =>
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        bag: Array.from(nextBag),
        orders: nextOrders,
      }),
    );

  const announceBagChange = (message) => {
    try {
      saveShop(bag, orders);
      bagStatus.textContent = message;
    } catch {
      bagStatus.textContent =
        message + " This change could not be saved in this browser.";
    }
  };
  const sizeInputs = Array.from(form.querySelectorAll('input[name="size"]'));
  document.querySelector("#unit-price").textContent = currency(unitCents);

  const renderSummary = () => {
    const count = Array.from(bag.values()).reduce(
      (sum, quantity) => sum + quantity,
      0,
    );
    bagCount.textContent = String(count);
    document.querySelector("#bag-total").textContent =
      "Demo total: " + currency(count * unitCents);
    clearBag.disabled = count === 0;
    placeOrder.disabled = count === 0;
    return count;
  };

  const renderBag = () => {
    renderSummary();
    bagItems.replaceChildren();
    for (const [size, quantity] of bag) {
      const item = document.createElement("li");
      const label = document.createElement("label");
      const input = document.createElement("input");
      const remove = document.createElement("button");
      label.textContent = "Size " + size + " quantity ";
      input.type = "number";
      input.min = "1";
      input.max = "99";
      input.step = "1";
      input.required = true;
      input.value = String(quantity);
      input.addEventListener("input", () => {
        const next = input.valueAsNumber;
        if (
          !input.validity.valid ||
          !Number.isInteger(next) ||
          next === bag.get(size)
        )
          return;
        bag.set(size, next);
        renderSummary();
        announceBagChange(
          "Updated size " + size + " to quantity " + next + ".",
        );
      });
      input.addEventListener("change", () => {
        if (input.valueAsNumber === bag.get(size)) return;
        input.value = String(bag.get(size));
        bagStatus.textContent =
          "Enter a whole quantity from 1 to 99. Your previous quantity was kept.";
      });
      remove.type = "button";
      remove.className = "text-button";
      remove.textContent = "Remove size " + size;
      remove.addEventListener("click", () => {
        bag.delete(size);
        renderBag();
        announceBagChange("Removed size " + size + ".");
        (
          bagItems.querySelector("button") || form.querySelector("button")
        ).focus();
      });
      label.append(input);
      item.append(label, " ", remove);
      bagItems.append(item);
    }
  };

  const renderHistory = (orders) => {
    historyList.replaceChildren();
    historyStatus.hidden = orders.length > 0;
    for (const order of orders) {
      const row = document.createElement("li");
      const items = order.items
        .map(([size, quantity]) => "Size " + size + " x " + quantity)
        .join(", ");
      row.textContent = items + " \u2014 " + currency(order.totalCents);
      if (typeof order.reference === "string" && order.reference) {
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "Order details";
        details.append(summary, order.reference);
        row.append(details);
      }
      historyList.append(row);
    }
  };
  const restoreShop = () => {
    renderBag();
    renderHistory(orders);
    if (bag.size) {
      bagStatus.textContent = "Your saved demo bag is ready.";
    } else {
      bagStatus.textContent =
        "Your demo bag is empty. Choose a size to try it.";
    }
  };

  restoreShop();
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) {
      ({ bag, orders } = readShop());
      restoreShop();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const size = sizeInputs.find((input) => input.checked)?.value;
    if (!sizes.includes(size)) {
      sizeError.hidden = false;
      sizeInputs.forEach((input) => input.setAttribute("aria-invalid", "true"));
      sizeInputs[0].focus();
      return;
    }
    const requested = orderQuantity.valueAsNumber;
    const quantity = (bag.get(size) || 0) + requested;
    if (
      !orderQuantity.validity.valid ||
      !Number.isInteger(requested) ||
      quantity > 99
    ) {
      quantityError.textContent =
        quantity > 99
          ? "The demo bag allows up to 99 shirts per size."
          : "Enter a whole quantity from 1 to 99.";
      quantityError.hidden = false;
      orderQuantity.setAttribute("aria-invalid", "true");
      orderQuantity.focus();
      return;
    }
    bag.set(size, quantity);
    orderQuantity.value = orderQuantity.defaultValue;
    renderBag();
    announceBagChange(
      "Added " +
        requested +
        " in size " +
        size +
        ". Your bag now has " +
        quantity +
        " in size " +
        size +
        ".",
    );
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    sizeInputs.forEach((input) => input.removeAttribute("aria-invalid"));
  });

  orderQuantity.addEventListener("input", () => {
    quantityError.hidden = true;
    orderQuantity.removeAttribute("aria-invalid");
  });

  clearBag.addEventListener("click", () => {
    bag.clear();
    renderBag();
    announceBagChange("Your demo bag is empty. Choose a size to try it again.");
    sizeInputs.find((input) => input.checked)?.focus();
  });

  email.addEventListener("input", () => {
    email.removeAttribute("aria-invalid");
    checkoutError.hidden = true;
  });
  checkout.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!bag.size) return;
    if (!email.validity.valid) {
      email.setAttribute("aria-invalid", "true");
      checkoutError.textContent =
        "Enter a valid email, such as student@example.test.";
      checkoutError.hidden = false;
      email.focus();
      return;
    }

    const items = Array.from(bag);
    const totalCents = items.reduce(
      (sum, [, quantity]) => sum + quantity * unitCents,
      0,
    );
    const reference = "OTG-" + crypto.randomUUID().toUpperCase();
    const nextOrders = [{ reference, totalCents, items }, ...orders];
    try {
      saveShop(new Map(), nextOrders);
    } catch {
      checkoutError.textContent =
        "The order could not be saved. Your demo bag is ready to retry.";
      checkoutError.hidden = false;
      return;
    }
    orders = nextOrders;
    renderHistory(orders);
    bag.clear();
    renderBag();
    bagStatus.textContent = "Your demo bag is empty.";
    checkout.reset();
    checkoutError.hidden = true;
    checkoutStatus.textContent =
      "Demo order placed. Total " + currency(totalCents) + ".";
    history.replaceState(null, "", "#saved-orders");
    checkoutStatus.tabIndex = -1;
    checkoutStatus.focus();
  });
})();
