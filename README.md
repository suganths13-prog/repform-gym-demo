# ZENSO 3D

A static menswear catalogue demo with 60 illustrative styles, three interactive garment previews, a wishlist and a bag. The customer can review a parcel enquiry before choosing to open WhatsApp. The app does not collect payments or store orders on a server.

## Preview

Run `python -m http.server 8000 --directory dist` and open [the local preview](http://localhost:8000). No installation or build step is needed.

## Publish

Use the `zenso-3d` branch and publish the contents of `dist` on a static host that supports storefronts. Check the store number, address, inventory and actual garment photos before accepting orders. Use fictitious address details for tests and close the review without sending.

## Maintain

- Edit `dist/catalog.js` for garment records, sizing, filters and outfit pairings.
- Edit `dist/shop.js` for navigation, the bag, delivery and WhatsApp requests.
- Edit `dist/model.js` for the 3D geometry, materials and motion.
- Keep product photos under `dist/media` with the matching product ID and WebP extension.
- Keep the included DM Sans font licence with the font.
