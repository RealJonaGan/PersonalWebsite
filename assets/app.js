/* ==========================================================================
   SHOP LOGIC (assets/app.js)
   What this file does, top to bottom:
     1. Setup: connects to Supabase and defines small helper functions
     2. Cart: kept in the visitor's browser (localStorage)
     3. Shared header and footer: fills in the parts that change
     4. Products: loads them from Supabase and draws the cards
     5. Shop page: category filter buttons
     6. Product page: one product with its description
     7. Cart page: cart lines, checkout form, sending the order
     8. Account page: sign in, sign up and "my orders"
     9. Shipping page: shipping rates from the database
   Every page calls the parts it needs at the bottom of its own HTML file,
   for example Shop.initCart(). The list of those parts is at the very end.
   ========================================================================== */
(function () {

  /* ------------------------------------------------------------------------
     1. SETUP
     ------------------------------------------------------------------------ */

  // Settings from assets/config.js (Supabase URL and key, site name, currency)
  const cfg = window.SHOP_CONFIG;

  // The connection to your Supabase database (also used for login)
  const sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_PUBLISHABLE_KEY);

  // Small helper used in a few messages: t("Only {n} left", { n: 3 }) fills in the {parts}.
  // (assets/i18n.js is not needed for this. If you add languages later, it takes over.)
  const t = (window.I18N && window.I18N.t) || ((text, vars) =>
    text.replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m)));

  // The name under which the cart is stored in the browser
  const CART_KEY = "shop_cart_v1";

  // Turns cents into a price text: 1500 becomes "€ 15,00"
  const money = (cents) =>
    new Intl.NumberFormat(cfg.LOCALE, { style: "currency", currency: cfg.CURRENCY }).format(cents / 100);

  // Small tool that builds an HTML element:
  //   h("a", { href: "shop.html" }, "Shop")  creates  <a href="shop.html">Shop</a>
  // - attributes starting with "on" (like onclick) become click handlers
  // - "class" sets the CSS class
  // - everything after the attributes is the content inside the element
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) el.append(kid instanceof Node ? kid : document.createTextNode(kid ?? ""));
    return el;
  }

  // Link to the page of one product, for example product.html?id=1234
  const productUrl = (p) => `product.html?id=${encodeURIComponent(p.id)}`;


  /* ------------------------------------------------------------------------
     2. CART
     The cart lives in the visitor's browser as { productId: quantity }.
     Prices are NOT trusted from here: the database checks them again
     when the order is placed.
     ------------------------------------------------------------------------ */

  // Reads the cart from the browser (an empty cart if nothing is saved yet)
  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { return {}; }
  }

  // Saves the cart and refreshes the number next to "Cart" in the menu
  function saveCart(c) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch {}
    updateBadge();
  }

  // Total number of items in the cart
  function cartCount() {
    return Object.values(getCart()).reduce((a, b) => a + b, 0);
  }

  // Adds a product to the cart, never more than the stock (max)
  function addToCart(id, qty, max) {
    const c = getCart();
    c[id] = Math.min((c[id] || 0) + qty, max ?? 99);
    saveCart(c);
  }

  // Sets the quantity of one product. Zero or less removes it.
  function setQty(id, qty) {
    const c = getCart();
    if (qty <= 0) delete c[id]; else c[id] = qty;
    saveCart(c);
  }

  // Updates the "Cart (3)" number in the menu on the current page
  function updateBadge() {
    const n = cartCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = n));
    document.querySelectorAll(".cart-link").forEach((el) => el.setAttribute("aria-label", `Cart, ${n} items`));
  }


  /* ------------------------------------------------------------------------
     3. SHARED HEADER AND FOOTER
     The markup lives in each page and in footer.html.
     This part only fills in the dynamic bits.
     ------------------------------------------------------------------------ */

  // Simple footer shown only if footer.html cannot be loaded
  function footerFallback() {
    return h("footer", { class: "wrap site-footer" },
      h("span", {}, `© ${new Date().getFullYear()} ${cfg.SITE_NAME}`),
      h("span", {}, h("a", { href: "terms.html" }, "Terms"), h("a", { href: "privacy.html" }, "Privacy")));
  }

  async function renderChrome() {

    // a) "Account" link in the menu. Added here so every page gets it
    //    without editing each page. It says "My account" once someone is logged in.
    const nav = document.querySelector(".site-header nav");
    const cart = document.querySelector(".cart-link");
    if (nav && cart && !nav.querySelector("[data-account]")) {
      const link = h("a", { href: "account.html", "data-account": "" }, "Account");
      if (location.pathname.endsWith("account.html")) link.setAttribute("aria-current", "page");
      nav.insertBefore(link, cart);
      sb.auth.getSession().then(({ data }) => { if (data.session) link.textContent = "My account"; });
    }

    // b) Load the shared footer (footer.html) into <div id="site-footer"> on the page
    const slot = document.getElementById("site-footer");
    if (slot) {
      try {
        const res = await fetch("footer.html", { cache: "no-cache" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const tpl = document.createElement("template");
        tpl.innerHTML = await res.text();
        slot.replaceWith(tpl.content);
      } catch (e) {
        console.error("footer.html could not be loaded", e);
        slot.replaceWith(footerFallback()); // show a simple footer instead of a blank space
      }
    }

    // c) Fill in the site name and the year wherever the page has these markers
    document.querySelectorAll("[data-site-name]").forEach((el) => (el.textContent = cfg.SITE_NAME));
    document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

    // d) Instagram icon: becomes a real link once INSTAGRAM_URL is set in config.js
    document.querySelectorAll("[data-instagram]").forEach((el) => {
      if (cfg.INSTAGRAM_URL) { el.href = cfg.INSTAGRAM_URL; el.target = "_blank"; el.rel = "noopener noreferrer"; }
    });

    updateBadge();
  }


  /* ------------------------------------------------------------------------
     4. PRODUCTS
     ------------------------------------------------------------------------ */

  // Loads all active products from Supabase, each with its options (sizes etc.) attached as p.variants.
  // Order: your sort_order first (blank = last), then oldest first.
  async function fetchProducts() {
    const { data, error } = await sb.from("products").select("*").eq("active", true)
      .order("sort_order", { ascending: true, nullsFirst: false })
      .order("created_at");
    if (error) throw error;

    // Options: load all active options at once and hand them to their product.
    // If the table does not exist yet, the products simply have no options.
    const { data: vars } = await sb.from("product_variants").select("*").eq("active", true)
      .order("sort_order").order("created_at");
    for (const p of data) p.variants = (vars || []).filter((v) => v.product_id === p.id);
    return data;
  }

  // Price of a product for a chosen option: the option's own price, or the product price if the option has none
  const priceOf = (p, v) => (v && v.price_cents != null ? v.price_cents : p.price_cents);

  // Lowest price of a product with options (shown as "From ...")
  const lowestPrice = (p) => Math.min(...p.variants.map((v) => priceOf(p, v)));

  // The "- 1 +" stepper and the "Add to cart" button, shared by the shop cards and the product page.
  // p = the product. v = the chosen option, or nothing for a product without options.
  // Shows only "Sold out" if there is no stock.
  function stepper(p, v) {
    const key = v ? `${p.id}:${v.id}` : p.id;                 // what is saved in the cart (see section 2)
    const stock = v ? v.stock : p.stock;                      // stock of the option, or of the product
    const name = v ? `${p.name} (${v.label})` : p.name;       // name used in the button labels
    let qty = 1; // quantity chosen but not yet added to the cart
    const qtyEl = h("span", { "aria-live": "polite" }, "1");
    const sync = () => (qtyEl.textContent = qty);

    const dec = h("button", { type: "button", "aria-label": t("Remove one {name}", { name }),
      onclick: () => { qty = Math.max(1, qty - 1); sync(); } }, "−");
    const inc = h("button", { type: "button", "aria-label": t("Add one {name}", { name }),
      onclick: () => { qty = Math.min(stock, qty + 1); sync(); } }, "+");

    const add = h("button", { type: "button", class: "btn", style: "flex:1", disabled: stock <= 0,
      onclick: () => {
        addToCart(key, qty, stock);
        add.textContent = "Added";                                       // short confirmation
        setTimeout(() => (add.textContent = "Add to cart"), 1200);
      } }, stock <= 0 ? "Sold out" : "Add to cart");

    return stock <= 0 ? add : h("div", { class: "row" }, h("div", { class: "step" }, dec, qtyEl, inc), add);
  }

  // One product card: photo, name + price, stepper. Photo and name link to the product page.
  // A product with options shows "From ..." and a button to the product page, where the option is chosen.
  function productCard(p) {
    const img = p.image_url ? h("img", { src: p.image_url, alt: p.name, loading: "lazy" }) : "ITEM PHOTO";
    const hasOptions = p.variants.length > 0;
    const price = hasOptions ? t("From {price}", { price: money(lowestPrice(p)) }) : money(p.price_cents);
    const soldOut = hasOptions ? p.variants.every((v) => v.stock <= 0) : false;
    const action = hasOptions
      ? h("a", { class: "btn btnlink", href: productUrl(p) }, soldOut ? "Sold out" : "Choose option")
      : stepper(p);
    return h("article", { class: "card" },
      h("a", { href: productUrl(p), class: "ph", "aria-label": t("View {name}", { name: p.name }) }, img),
      h("div", { class: "nm" }, h("a", { href: productUrl(p) }, p.name), h("span", {}, price)),
      action);
  }

  // Fills the element with the given id with product cards.
  //   limit  = show only the first N products (used on the welcome page)
  //   filter = show only one category (used by the shop filter buttons)
  async function renderProductGrid(target, { limit, filter } = {}) {
    const box = document.getElementById(target);
    box.replaceChildren(h("p", { class: "empty" }, "Loading…"));
    try {
      let items = await fetchProducts();
      if (filter) items = items.filter((p) => p.category === filter);
      if (limit) items = items.slice(0, limit);
      box.replaceChildren(...(items.length
        ? items.map(productCard)
        : [h("p", { class: "empty" }, "Nothing here yet. Please check back soon.")]));
      return items;
    } catch (e) {
      box.replaceChildren(h("p", { class: "empty msg err" }, "The shop could not load. Please refresh the page."));
      console.error(e);
    }
  }


  /* ------------------------------------------------------------------------
     5. SHOP PAGE (shop.html): category filter buttons
     ------------------------------------------------------------------------ */
  async function initShop() {
    const chipsBox = document.getElementById("chips");
    const all = await fetchProducts().catch(() => []);

    // One button per category found in the products, plus "All"
    const cats = [...new Set(all.map((p) => p.category).filter(Boolean))];
    let current = null; // null = "All"

    const draw = () => {
      chipsBox.replaceChildren(...[null, ...cats].map((c) =>
        h("button", { type: "button", class: "chip", "aria-pressed": String(c === current),
          onclick: () => { current = c; draw(); renderProductGrid("grid", { filter: c }); } }, c ?? "All")));
    };
    draw();
    renderProductGrid("grid");
  }

  // Turns the product description into formatted text. Safe: the text is never inserted as HTML,
  // only the few marks below are turned into formatting.
  //   **bold**           makes text bold
  //   *italic*           makes text italic
  //   empty line         starts a new paragraph
  //   new line           stays a line break inside the paragraph
  //   lines starting with "- "   become a bullet list
  function formatText(text) {
    const box = h("div", { class: "desc" });
    const blocks = String(text || "").trim().split(/\n{2,}/);        // paragraphs are separated by an empty line
    for (const block of blocks) {
      if (!block.trim()) continue;
      // Cut the block into groups of lines: a group of "- " lines is a list, other lines are a paragraph
      const groups = [];
      for (const line of block.split("\n")) {
        const isBullet = /^\s*-\s+/.test(line);
        const last = groups[groups.length - 1];
        if (last && last.bullet === isBullet) last.lines.push(line);
        else groups.push({ bullet: isBullet, lines: [line] });
      }
      for (const g of groups) {
        if (g.bullet) {
          // bullet list: one item per line
          box.append(h("ul", {}, ...g.lines.map((l) => h("li", {}, ...inlineMarks(l.replace(/^\s*-\s+/, ""))))));
        } else {
          // normal paragraph: single new lines become line breaks
          box.append(h("p", {}, ...g.lines.flatMap((l, i) => (i ? [h("br"), ...inlineMarks(l)] : inlineMarks(l)))));
        }
      }
    }
    return box;
  }

  // Finds **bold** and *italic* inside one line and returns a list of text and elements
  function inlineMarks(line) {
    const parts = [];
    const re = /\*\*(.+?)\*\*|\*(.+?)\*/g;
    let last = 0, m;
    while ((m = re.exec(line))) {
      if (m.index > last) parts.push(line.slice(last, m.index));                       // plain text before the mark
      parts.push(m[1] !== undefined ? h("strong", {}, m[1]) : h("em", {}, m[2]));      // the bold or italic part
      last = re.lastIndex;
    }
    if (last < line.length) parts.push(line.slice(last));                              // plain text after the last mark
    return parts;
  }


  // Photo gallery for the product page: one big photo, and below it a row of small
  // photos to click. With only one photo there is no row. The main photo (image_url)
  // comes first, then the extra photos from the product_images table.
  function gallery(p, extraUrls) {
    // List of photo addresses without empty ones and without doubles
    const urls = [p.image_url, ...extraUrls].filter(Boolean).filter((u, i, all) => all.indexOf(u) === i);
    if (!urls.length) return h("div", { class: "ph" }, "ITEM PHOTO");

    const main = h("img", { src: urls[0], alt: p.name });   // the big photo
    const frame = h("div", { class: "ph" }, main);
    if (urls.length === 1) return frame;

    // Shows photo number i in the big frame and marks its small photo as selected
    const show = (i) => {
      main.src = urls[i];
      thumbs.forEach((b, j) => b.setAttribute("aria-current", String(j === i)));
    };

    // One small clickable photo per address
    const thumbs = urls.map((u, i) => h("button", { type: "button", class: "thumb",
      "aria-label": t("Photo {n} of {total}", { n: i + 1, total: urls.length }),
      onclick: () => show(i) }, h("img", { src: u, alt: "", loading: "lazy" })));
    show(0);

    return h("div", { class: "gallery" }, frame, h("div", { class: "thumbs" }, ...thumbs));
  }


  /* ------------------------------------------------------------------------
     6. PRODUCT PAGE (product.html): one product with its description
     The product is chosen by the address, e.g. product.html?id=1234
     ------------------------------------------------------------------------ */
  async function initProduct() {
    const box = document.getElementById("product");
    const id = new URLSearchParams(location.search).get("id");

    // Load just this product (only if it is active)
    const { data: p } = await sb.from("products").select("*").eq("id", id || "").eq("active", true).maybeSingle();

    // Unknown or inactive product: friendly message and a way back
    if (!p) {
      box.replaceChildren(h("p", { class: "empty" }, "This product could not be found. "),
        h("a", { class: "link", href: "shop.html" }, "Back to the shop"));
      return;
    }

    document.title = `${p.name} | ${cfg.SITE_NAME}`; // browser tab text

    // Extra photos of this product (see supabase/images-upgrade.sql). If the table does not
    // exist yet or has no rows, the page simply shows the main photo.
    const { data: extra } = await sb.from("product_images").select("url")
      .eq("product_id", p.id).order("sort_order").order("created_at");

    // Options of this product (sizes etc., see supabase/variants-upgrade.sql).
    // No options (or no table yet) = a normal product with one price and one stock.
    const { data: vars } = await sb.from("product_variants").select("*").eq("product_id", p.id).eq("active", true)
      .order("sort_order").order("created_at");
    const variants = vars || [];
    let current = variants.find((v) => v.stock > 0) || variants[0] || null;   // chosen option, first one in stock to start

    // The parts that change when another option is chosen: price, stock text and the buy button
    const priceEl = h("p", { class: "price" });
    const stockEl = h("p", { class: "stock" });
    const buy = h("div", {});
    const refresh = () => {
      const stock = current ? current.stock : p.stock;
      priceEl.textContent = money(priceOf(p, current));
      stockEl.textContent = stock > 0 ? (stock <= 5 ? t("Only {n} left", { n: stock }) : "In stock") : "Sold out";
      buy.replaceChildren(stepper(p, current));
    };

    // The drop-down (only for products with options). The label is option_name from the product, e.g. "Size".
    const picker = variants.length
      ? h("label", { class: "optionpick" }, p.option_name || "Option",
          h("select", { onchange: (e) => { current = variants.find((v) => v.id === e.target.value); refresh(); } },
            ...variants.map((v) => h("option", { value: v.id, selected: v === current, disabled: v.stock <= 0 },
              v.stock <= 0 ? `${v.label} – ${t("Sold out")}` : v.label))))
      : "";

    box.replaceChildren(
      // Left: photo gallery
      gallery(p, (extra || []).map((r) => r.url)),
      // Right: name, price, description, option drop-down, stock, add to cart
      h("div", { class: "pinfo" },
        h("h1", {}, p.name),
        priceEl,
        h("p", { class: "vat" }, "Incl. VAT. Shipping costs are shown before you order."),
        formatText(p.description),   // the description from Supabase, with **bold**, *italic* and lists
        picker,
        stockEl,
        buy,
        h("a", { class: "link", href: "shop.html" }, "← Back to the shop")));
    refresh();   // fill in price, stock and the button for the starting option
  }



  /* ------------------------------------------------------------------------
     7. CART PAGE (cart.html): cart lines, checkout form, placing the order
     ------------------------------------------------------------------------ */
  async function initCart() {
    const lines = document.getElementById("lines");
    const summary = document.getElementById("summary");

    // Load current products, so prices and stock are up to date
    let products = [];
    try {
      products = await fetchProducts();
    } catch (e) {
      lines.replaceChildren(h("p", { class: "empty msg err" }, "The cart could not load. Please refresh."));
      return;
    }
    const byId = Object.fromEntries(products.map((p) => [p.id, p]));

    // Logged-in customers get their email filled in already
    const { data: { session } } = await sb.auth.getSession();
    if (session) document.getElementById("email").value = session.user.email || "";

    // Load the shipping rates: one row per country (see supabase/shipping-upgrade.sql)
    const { data: rateRows } = await sb.from("shipping_rates").select("*").eq("active", true);
    const rates = Object.fromEntries((rateRows || []).map((r) => [r.country, r]));

    let subtotal = 0; // total of the products in the cart, in cents (shipping not included)

    // Discount code: the code the customer applied and what it is worth (in cents).
    // Again only a PREVIEW: the database checks the code and the amount when the order is placed.
    let appliedCode = null;
    let discount = 0;

    // Shows a message under the discount field (an error is drawn in red)
    const codeMsg = (text, isError) => {
      const m = document.getElementById("codemsg");
      m.className = "msg" + (isError ? " err" : "");
      m.textContent = text;
    };

    // Checks the applied code again, for example after the cart changed
    // (a minimum order amount may no longer be reached)
    async function refreshDiscount() {
      if (!appliedCode) { discount = 0; return updateTotals(); }
      const { data } = await sb.rpc("check_discount", { p_code: appliedCode, p_subtotal: subtotal });
      if (data && data.discount_cents != null) {
        discount = data.discount_cents;
      } else {
        discount = 0;
        appliedCode = null;
        codeMsg((data && data.error) || "This code no longer applies.", true);
      }
      updateTotals();
    }

    // Shipping cost for the chosen country. Free when the subtotal reaches the free-shipping amount.
    // This is only a PREVIEW: the database calculates the real cost when the order is placed.
    function shippingCents() {
      const r = rates[document.getElementById("country").value];
      if (!r) return 0;
      return subtotal - discount >= r.free_from_cents ? 0 : r.price_cents; // free shipping is decided after the discount
    }

    // Updates the Subtotal, Shipping and Total lines in the summary
    function updateTotals() {
      const ship = shippingCents();
      document.getElementById("subtotal").textContent = money(subtotal);
      document.getElementById("discountrow").hidden = discount === 0;   // only show the line when a code is applied
      document.getElementById("discount").textContent = "−" + money(discount);
      document.getElementById("shipping").textContent = ship === 0 ? "Free" : money(ship);
      document.getElementById("total").textContent = money(subtotal - discount + ship);
    }

    // Looks up what a cart key points to. A key is a product id, or "productId:optionId" for a product
    // with options. Returns nothing if the product or option no longer exists (or the item was
    // added before the product had options).
    function lookup(key) {
      const [pid, vid] = key.split(":");
      const p = byId[pid];
      if (!p) return null;
      if (p.variants.length) {
        const v = p.variants.find((x) => x.id === vid);
        if (!v) return null;
        return { p, v, price: priceOf(p, v), stock: v.stock, name: `${p.name} (${v.label})` };
      }
      return { p, v: null, price: p.price_cents, stock: p.stock, name: p.name };
    }

    // Draws the cart lines and the totals (called again after every change)
    function draw() {
      // Clean up the cart: remove items that no longer exist, and
      // lower quantities that are higher than the stock
      const cart = getCart();
      for (const key of Object.keys(cart)) {
        const item = lookup(key);
        if (!item) { delete cart[key]; continue; }
        const q = Math.min(cart[key], Math.max(item.stock, 0));
        if (q > 0) cart[key] = q; else delete cart[key];
      }
      saveCart(cart);

      // Empty cart: show a message and hide the summary
      const entries = Object.entries(cart);
      if (!entries.length) {
        lines.replaceChildren(h("p", { class: "empty" }, "Your cart is empty. "),
          h("a", { class: "link", href: "shop.html" }, "Browse the shop"));
        summary.hidden = true;
        return;
      }
      summary.hidden = false;

      // One row per item: photo, name (with the option), price, stepper, line total
      subtotal = 0;
      lines.replaceChildren(...entries.map(([key, q]) => {
        const { p, price, stock, name } = lookup(key);
        subtotal += price * q;
        return h("div", { class: "line" },
          h("div", { class: "ph" }, p.image_url ? h("img", { src: p.image_url, alt: p.name }) : "PHOTO"),
          h("div", { class: "info" },
            h("a", { href: productUrl(p), style: "font-size:17px" }, name),
            h("span", { style: "font-size:15px;color:var(--muted)" }, t("{price} each", { price: money(price) })),
            h("button", { type: "button", class: "rm", onclick: () => { setQty(key, 0); draw(); } }, t("Remove {name}", { name }))),
          h("div", { class: "step" },
            h("button", { type: "button", "aria-label": t("Remove one {name}", { name }), onclick: () => { setQty(key, q - 1); draw(); } }, "−"),
            h("span", {}, q),
            h("button", { type: "button", "aria-label": t("Add one {name}", { name }), disabled: q >= stock, onclick: () => { setQty(key, q + 1); draw(); } }, "+")),
          h("span", { class: "tot" }, money(price * q)));
      }));

      updateTotals();
      refreshDiscount();   // re-check the discount code against the new cart
    }
    draw();

    // Choosing another country can change the shipping cost
    document.getElementById("country").addEventListener("change", updateTotals);

    // "Apply" button next to the discount field: ask the database if the code works and what it is worth
    document.getElementById("applycode").addEventListener("click", async () => {
      const code = document.getElementById("code").value.trim();
      if (!code) return codeMsg("Enter a discount code first.", true);
      const { data } = await sb.rpc("check_discount", { p_code: code, p_subtotal: subtotal });
      if (data && data.discount_cents != null) {
        appliedCode = code.toUpperCase();
        discount = data.discount_cents;
        codeMsg(`Code ${appliedCode} applied.`);
      } else {
        appliedCode = null;
        discount = 0;
        codeMsg((data && data.error) || "The code could not be checked. Please try again.", true);
      }
      updateTotals();
    });

    // Reads the trimmed text of a form field by its id
    const val = (id) => document.getElementById(id).value.trim();

    // When the customer clicks "Order with obligation to pay"
    document.getElementById("checkout").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const btn = document.getElementById("pay");
      const msg = document.getElementById("msg");

      // Turn the cart into the list the database expects
      const items = Object.entries(getCart()).map(([key, quantity]) => {
        const [product_id, variant_id] = key.split(":");   // variant_id is empty for products without options
        return { product_id, variant_id: variant_id || null, quantity };
      });
      if (!items.length) return;

      btn.disabled = true;                      // prevents double orders
      msg.className = "msg";
      msg.textContent = "Placing your order…";

      // Send the order to the database function place_order (see supabase/shop-upgrade.sql).
      // The database checks everything again: required fields, terms, stock and prices.
      const { data, error } = await sb.rpc("place_order", {
        p_email: val("email"),
        p_first_name: val("fname"),
        p_last_name: val("lname"),
        p_street: val("street"),
        p_postal_code: val("postal"),
        p_city: val("city"),
        p_country: val("country"),
        p_items: items,
        p_note: val("note") || null,
        p_terms: document.getElementById("terms").checked,
        p_discount_code: appliedCode });   // the database checks the code again

      // Something went wrong: show the message and let the customer try again
      if (error) { msg.className = "msg err"; msg.textContent = error.message; btn.disabled = false; return; }

      // Success: empty the cart and show a thank-you message
      saveCart({});
      document.querySelector(".cart-wrap").replaceChildren(h("div", {},
        h("h2", { style: "font-size:40px;margin-bottom:16px" }, "Thank you"),
        h("p", { class: "lead" }, `Your order is placed. Reference: ${String(data).slice(0, 8).toUpperCase()}. A confirmation is sent to your email.`),
        h("a", { class: "pill solid", href: "account.html" }, "View my orders"), " ",
        h("a", { class: "pill", href: "shop.html" }, "Back to the shop")));
    });
  }


  /* ------------------------------------------------------------------------
     8. ACCOUNT PAGE (account.html): sign in, sign up, my orders
     ------------------------------------------------------------------------ */
  async function initAccount() {
    const box = document.getElementById("account");

    // Shows a status line under the form (an error is drawn in red)
    const msg = (text, isError) => {
      const m = document.getElementById("amsg");
      if (m) { m.className = "msg" + (isError ? " err" : ""); m.textContent = text; }
    };

    // a) Logged in: show the list of this customer's orders.
    //    The database only returns the customer's own orders (security rule in shop-upgrade.sql).
    async function showOrders(user) {
      box.replaceChildren(
        h("p", { class: "lead" }, `Signed in as ${user.email}. `,
          h("button", { class: "rm", type: "button", onclick: async () => { await sb.auth.signOut(); location.reload(); } }, "Sign out")),
        h("div", { id: "orders" }, h("p", { class: "empty" }, "Loading…")));

      const { data, error } = await sb.from("orders")
        .select("id, created_at, status, total_cents, order_items(quantity, unit_price_cents, variant_label, products(name))")
        .order("created_at", { ascending: false });   // newest first

      const list = document.getElementById("orders");
      if (error) { list.replaceChildren(h("p", { class: "empty msg err" }, "Your orders could not be loaded.")); return; }
      if (!data.length) { list.replaceChildren(h("p", { class: "empty" }, "You have no orders yet.")); return; }

      // One block per order: reference, total, date, status and the items
      list.replaceChildren(...data.map((r) => h("div", { class: "order" },
        h("div", { class: "nm" }, h("span", {}, `Order ${r.id.slice(0, 8).toUpperCase()}`), h("span", {}, money(r.total_cents))),
        h("p", { class: "msg", style: "color:var(--muted)" }, `${new Date(r.created_at).toLocaleDateString(cfg.LOCALE)} · Status: ${r.status}`),
        ...r.order_items.map((i) => h("p", { class: "msg" }, `${i.quantity} × ${i.products?.name ?? "Item"}${i.variant_label ? " (" + i.variant_label + ")" : ""} (${money(i.unit_price_cents)})`)))));
    }

    // Already logged in? Go straight to the orders.
    const { data: { session } } = await sb.auth.getSession();
    if (session) return showOrders(session.user);

    // b) Not logged in: show the sign-in form, which can switch to "create account"
    let mode = "login"; // "login" or "signup"

    const draw = () => {
      box.replaceChildren(h("form", { class: "authform",
        onsubmit: async (ev) => {
          ev.preventDefault();
          const email = document.getElementById("aemail").value.trim();
          const password = document.getElementById("apass").value;
          msg("Please wait…");

          if (mode === "login") {
            const { data, error } = await sb.auth.signInWithPassword({ email, password });
            if (error) return msg(error.message, true);
            showOrders(data.user);
          } else {
            // New account: Supabase sends a confirmation email with a link back to this page
            const { data, error } = await sb.auth.signUp({ email, password,
              options: { emailRedirectTo: location.origin + "/account.html" } });
            if (error) return msg(error.message, true);
            if (data.session) showOrders(data.user);
            else msg("Almost done. Check your email and click the confirmation link.");
          }
        } },

        h("h2", { style: "font-size:34px" }, mode === "login" ? "Sign in" : "Create account"),
        h("label", {}, "Email", h("input", { id: "aemail", type: "email", required: true, autocomplete: "email" })),
        h("label", {}, "Password", h("input", { id: "apass", type: "password", required: true, minlength: 8,
          autocomplete: mode === "login" ? "current-password" : "new-password" })),
        h("button", { class: "btn", type: "submit", style: "height:52px" }, mode === "login" ? "Sign in" : "Create account"),

        // Switch between "sign in" and "create account"
        h("button", { class: "rm", type: "button", onclick: () => { mode = mode === "login" ? "signup" : "login"; draw(); } },
          mode === "login" ? "No account yet? Create one" : "Already have an account? Sign in"),

        // "Forgot password": sends a reset link to the email in the field
        mode === "login" ? h("button", { class: "rm", type: "button", onclick: async () => {
          const email = document.getElementById("aemail").value.trim();
          if (!email) return msg("Fill in your email first.", true);
          const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/account.html" });
          msg(error ? error.message : "If this email has an account, a reset link is on its way.", !!error);
        } }, "Forgot password?") : "",

        // Status text under the form
        h("p", { class: "msg", id: "amsg", role: "status" })));
    };
    draw();
  }


  /* ------------------------------------------------------------------------
     9. SHIPPING PAGE (shipping.html): shows the rates from the database,
     so the page always matches what the cart charges
     ------------------------------------------------------------------------ */
  async function initShipping() {
    const box = document.getElementById("rates");
    const { data } = await sb.from("shipping_rates").select("*").eq("active", true).order("country");
    box.replaceChildren(...(data || []).map((r) =>
      h("p", {}, `${r.country}: ${money(r.price_cents)}. Free shipping from ${money(r.free_from_cents)}.`)));
  }


  /* ------------------------------------------------------------------------
     THE PARTS PAGES CAN USE (called from the bottom of each HTML file)
     ------------------------------------------------------------------------ */
  window.Shop = { renderChrome, renderProductGrid, initShop, initProduct, initCart, initAccount, initShipping };
})();
