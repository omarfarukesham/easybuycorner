# Storefront — Auth & Order Flow

Quick reference for the customer-facing flow: browse → cart → OTP login → place COD order → view orders.

## Required environment

In `.env` at the project root:

```
BASE_API_URL=https://easybuy-server.vercel.app/api
```

- The value should be your backend origin **including the `/api` mount** — all fetch paths are relative (`/products`, `/auth/otp/send`, `/orders`, …).
- A trailing `/` is stripped automatically.
- `BASE_API_URL` is exposed to the browser via `next.config.ts → env`. Because of how Next.js inlines that at build time, **you must restart `next dev` after changing the value.**
- The fetch wrapper throws a configuration error if it's missing.

## Auth → order flow

```
Browse products (static for now; will switch to GET /api/products)
   │
   Add to cart (localStorage, via CartProvider)
   │
   Header "Login" or Checkout "Login to continue"
   │   ▼
   │   OtpLoginModal
   │     1. Mobile (11 digits, starts with 01)
   │     2. POST /api/auth/otp/send  →  { requestId, expiresIn }
   │     3. 6-digit code
   │     4. POST /api/auth/otp/verify  →  { token, user }
   │        (token saved to localStorage as ebc_token, 7-day expiry)
   │
   Checkout: fill address + pick shipping zone (Inside Tk.80 / Outside Tk.120)
   │
   POST /api/orders  (Authorization: Bearer <token>)
   │   body: { items:[{productId,quantity}], shippingAddress, shippingZone }
   │
   201 → { orderId, status, total, createdAt } → clear cart → success screen
```

On any 401, `api()` clears the token; CheckoutView reopens the login modal.

## File map

| Purpose | Path |
|---|---|
| Fetch wrapper (Bearer token, 401 handling) | `src/lib/api.ts` |
| Token storage helpers | `src/lib/auth.ts` |
| OTP send / verify / me | `src/lib/authApi.ts` |
| Order submit + history | `src/lib/orderApi.ts` |
| Auth context (provider on app boot validates token via `GET /auth/me`) | `src/hooks/useAuth.tsx` |
| Reusable login modal | `src/components/auth/OtpLoginModal.tsx` |
| Header login / logged-in dropdown | `src/components/layout/UserMenu.tsx` |
| Checkout flow + COD submit | `src/components/cart/CheckoutView.tsx` |
| My Orders page | `src/app/users/orders/page.tsx` + `src/components/orders/MyOrdersView.tsx` |

## Things to know

- **Cart is client-only** (localStorage, via `useCart`). Each cart item carries the full `Product`; the order endpoint receives `{ productId: product.id, quantity }`.
- **Prices are display-only.** The server recomputes subtotal, shipping, and total. The confirmation screen shows the server's returned `total`, not the local sum.
- **Mobile validation** is `^01\d{9}$` — enforced client-side before calling `/api/auth/otp/send`.
- **Resend cooldown** is 60s in the modal; on `429 too_many_requests` the cooldown resets.
- **OTP error codes** handled in the modal: `invalid_code` (retry), `expired` and `max_attempts` (force user back to the phone step).
- **Order error codes** handled in checkout: `401` (reopen login modal), `OUT_OF_STOCK` (highlights affected rows with "Only N left" / "Out of stock"), other 4xx (inline message).
- **Product `_id` mapping.** When you switch `src/services/product.service.ts` to fetch from `GET /api/products`, normalize the Mongo `_id` → `id` so existing cart code keeps working unchanged.

## Required address fields

Per `POST /api/orders` validator:

- Required: `firstName`, `address`, `city`, `shippingZone`
- Optional: `lastName`, `state` (rendered as "District"), `zip` (rendered as "Postcode")