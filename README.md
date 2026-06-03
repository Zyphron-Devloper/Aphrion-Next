# Aphrion Next.js Verification Portal

This is a Vercel-ready Next.js version of the Aphrion site with an experimental payment verification flow.

## Vercel env vars

Set these in Vercel Project Settings -> Environment Variables:

- `DOWNLOAD_TOKEN_SECRET`: a long random secret used to sign download tokens.
- `PAYMENT_CODES_JSON`: JSON mapping verification codes to products and private files.

Example:

```json
{
  "ORDER-CURRENCY-001": {
    "productId": "currency",
    "fileName": "currency-system.rbxm"
  },
  "ORDER-ADMIN-001": {
    "productId": "admin",
    "fileName": "admin-commands.rbxm"
  }
}
```

Put RBXM files in `private-files/`. Files in this folder are served only through the protected download API.

## Gamepass / Shirt (+30%) codes

The file `payment-codes.gamepass-shirt.json` contains the +30% payment codes:

- Currency System: `650 Robux`
- Admin Commands: `1300 Robux`

To activate those codes on Vercel, copy the full contents of `payment-codes.gamepass-shirt.json` into the `PAYMENT_CODES_JSON` environment variable.

Important: if this GitHub repo is public, these example codes are public too. Real buyer codes should be kept inside Vercel environment variables instead of committed publicly.
