# Webshop (Supabase + static pages)

A small webshop for 3D printed items. The pages are plain HTML, CSS and JavaScript
(hosted on GitHub Pages, domain in `CNAME`). Products, orders, logins and shipping
rates live in Supabase. Order emails are sent through Resend.

## What the site does

- Welcome page, shop with category filters, and one page per product with its description
- Cart (kept in the browser) and checkout with first name, last name, email, address,
  optional note (max 125 characters) and a required "accept terms" box
- Shipping cost added automatically per country, free from the amount you set (25.00)
- Customers can create an account and sign in to see their own orders
- You and the customer both get an email for every new order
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
| `assets/consent.js` | Cookie banner and analytics |
| `assets/style.css` | All colors and layout (see step 1 for the added sections) |
| `supabase/schema.sql` | First database setup (products, orders, checkout) |
| `supabase/shop-upgrade.sql` | Descriptions, customer details, new checkout, login security |
| `supabase/shipping-upgrade.sql` | Shipping rates and shipping in the checkout |
| `supabase/functions/order-email/index.ts` | The email function. It runs on Supabase, not on the website |

## Setup, in this order

1. **Styles.** Paste the contents of `assets/style-additions.css` at the very bottom of
   `assets/style.css` (do not replace the file). Then delete `style-additions.css`.
2. **Database.** Supabase > SQL Editor. Run `supabase/schema.sql` (only the first time),
   then `supabase/shop-upgrade.sql`, then `supabase/shipping-upgrade.sql`.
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
- Customers can only read their own orders (a database security rule), not other people's.
- Payment (for example Mollie or Stripe) is not included yet. Orders arrive in the
  `orders` table with status `pending`.
- Still open: Journal and Contact links, About "Read more" page, shop intro line,
  portrait photo.
