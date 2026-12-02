# Webshop (Supabase + static pages)

A small webshop for 3D printed items. The pages are plain HTML, CSS and JavaScript
(hosted on GitHub Pages, domain in `CNAME`). Products, orders, logins and shipping
rates live in Supabase. Order emails are sent through Resend.

## What the site does

- Welcome page, shop with category filters, and one page per product with its description
- Cart (kept in the browser) and checkout with first name, last name, email, address,
  optional note (max 125 characters) and a required "accept terms" box
- Shipping cost added automatically per country, free from the amount you set (25.00)
- Discount codes at checkout (percentage or fixed amount), managed in a table
- Customers can create an account and sign in to see their own orders
- You and the customer both get an email for every new order
- Language button with flags (English, Dutch, German) in the top right of the menu
- Cookie banner: Google Analytics only loads after a visitor accepts
- Legal pages: terms, privacy, returns, shipping, company info (templates, see step 7)

## Files

| File | What it is |
|---|---|
| `index.html`, `shop.html`, `product.html`, `cart.html`, `account.html` | The pages |
| `terms.html`, `privacy.html`, `returns.html`, `shipping.html`, `imprint.html` | Legal pages |
| `footer.html` | Shared footer, edited in one place |
| `assets/config.js` | Supabase URL and key, site name, currency, Instagram link |
| `assets/app.js` | Shop logic: products, cart, checkout, account, shipping |
| `assets/i18n.js` | Languages: translations and the flag button |
| `assets/consent.js` | Cookie banner and analytics |
| `assets/style.css` | All colors and layout (see step 1 for the added sections) |
| `supabase/schema.sql` | First database setup (products, orders, checkout) |
| `supabase/shop-upgrade.sql` | Descriptions, customer details, new checkout, login security |
| `supabase/shipping-upgrade.sql` | Shipping rates and shipping in the checkout |
| `supabase/discount-upgrade.sql` | Discount codes and the discount in the checkout |
| `supabase/images-upgrade.sql` | Extra photos per product (product page gallery) |
| `supabase/variants-upgrade.sql` | Product options such as sizes, with own price and stock |
| `supabase/functions/order-email/index.ts` | The email function. It runs on Supabase, not on the website |

## Setup, in this order

1. **Styles.** Paste the contents of `assets/style-additions.css` at the very bottom of
   `assets/style.css` (do not replace the file). Then delete `style-additions.css`.
2. **Database.** Supabase > SQL Editor. Run `supabase/schema.sql` (only the first time),
   then `supabase/shop-upgrade.sql`, then `supabase/shipping-upgrade.sql`, then
   `supabase/discount-upgrade.sql`, then `supabase/images-upgrade.sql`, then `supabase/variants-upgrade.sql`.
3. **Config.** Supabase > Project Settings > API: copy the Project URL and the
   publishable key into `assets/config.js`. Never put the service_role key there.
4. **Content.** Add your items in Supabase > Table Editor > products (name, price_cents,
   category, stock, image_url, description, active, sort_order). Prices are in cents
   (1500 = 15.00) and exclude shipping. Set your real shipping prices in `shipping_rates`
   (price_cents, free_from_cents; the placeholders in the SQL are not your real prices).
5. **Login.** Supabase > Authentication > Sign In / Providers: Email on, "Confirm email"
   on. Under URL Configuration set the Site URL to your domain and add
   `https://jonathan-gan.com/account.html` as a redirect URL.
6. **Order emails.**
   1. Resend: create an account, add and verify your sending domain (this shop uses the
      subdomain `updates.jonathan-gan.com`), and create an API key.
   2. Supabase > Edge Functions: create `order-email`, paste `index.ts`, deploy.
      Switch "Verify JWT" off for this function.
   3. Edge Functions > Secrets: `RESEND_API_KEY`, `FROM_EMAIL` (must use the verified
      domain, e.g. `Jonathan Gan <orders@updates.jonathan-gan.com>`), `OWNER_EMAIL` (your
      inbox), `WEBHOOK_SECRET` (long random text, never share it).
   4. Supabase > Integrations > Database Webhooks > Webhooks > Create a new hook: table
      `orders`, event **Update** only, type Supabase Edge Function `order-email`, method
      POST, header `x-webhook-secret` with the same value as `WEBHOOK_SECRET`.
   5. Place a test order and check that both emails arrive. Afterwards restore the
      product stock and delete the test order.
7. **Legal.** Fill in every yellow field in the five legal pages and have them checked
   before you go live. Remove the yellow `todo` class from a field once it is filled in.
8. **Upload** this folder to GitHub. The site is live at your domain after a minute.

## Good to know

- The cart only shows a preview. The database checks prices, stock, required fields,
  the terms box and the shipping cost again when the order is placed.
- Countries: the list in `cart.html` must match the `country` names in `shipping_rates`.
  To ship somewhere new, add a row to the table and an option in `cart.html`.
- Analytics: change the ID in `assets/consent.js` (`GA_ID`). Nothing is loaded before a
  visitor accepts.
- Discount codes: add them in Table Editor > discount_codes. Fill in percent_off OR
  amount_off_cents (in cents), and optionally a minimum order, dates and a maximum number
  of uses. The example code WELCOME10 is switched off until you tick `active`. The
  discount applies to products only, and free shipping is decided after the discount.
- Languages: all texts of the site are translated in `assets/i18n.js` (English text on the
  left, translation on the right). If you change a text in a page, also change it on the
  left side there, otherwise that text stays English. Product names and descriptions come
  from Supabase and are not translated. The legal pages are still English only.
- Options (sizes): fill `option_name` on the product (for example Size) and add one row per
  option in `product_variants` (label, price_cents blank = product price, stock, sort_order).
  For size AND color make one row per combination. A product with options uses the stock
  of its options, not its own stock.
- Description formatting: in the `description` of a product, **text between double stars** is
  bold, *text between single stars* is italic, an empty line starts a new paragraph, and
  lines starting with `- ` become a bullet list.
- Photos: the main photo is `image_url` in products. Extra photos go in the table
  `product_images` (product_id, url, sort_order). They show as small clickable photos
  under the main photo on the product page.
- Customers can only read their own orders (a database security rule), not other people's.
- Payment (for example Mollie or Stripe) is not included yet. Orders arrive in the
  `orders` table with status `pending`.
- Still open: Journal and Contact links, About "Read more" page, shop intro line,
  portrait photo.
