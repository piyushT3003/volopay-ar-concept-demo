# Volopay AR concept demo

A clickable browser prototype made for the Volopay partnership assignment (India).
It follows one invoice through three steps:

1. **Invoice sent**: GST is worked out live (CGST + SGST inside Karnataka, IGST for other states).
2. **Customer pays**: the customer's view, paying by UPI or bank transfer.
3. **Payment auto-matched**: the bank credit is matched to the right invoice with four checks, then posted to the books.

A partner view shows what an accounting firm (Learnall Solutions, Zoho Premium Partner) could see across its clients.

**Live demo:** https://volopay-ar-concept-demo.vercel.app

## Notes

- This is a concept prototype, not a Volopay product screen. All company names, GSTINs, bank references and amounts are made up.
- Plain HTML, CSS and JavaScript with no build step. The 3D scene uses three.js (loaded from a CDN). If WebGL or the CDN is unavailable, the page falls back to a 2D version.

## Run locally

Open the folder with any static server, for example:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.
