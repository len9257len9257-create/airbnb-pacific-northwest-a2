# Pacific Northwest stays

SD3781 · Interface Design · Assignment 2

[Desktop screens in Figma](https://www.figma.com/design/IO6WGJKlsZMM95RVGpz9Dp/Airbnb-A2?node-id=1306-600) · [Library and colours](https://www.figma.com/design/IO6WGJKlsZMM95RVGpz9Dp/Airbnb-A2?node-id=1306-316)

## Explore the two screens

Search for Packwood on Home, save the cabin and open the listing. Select a picture or Show all photos. Use the arrow keys to move and Escape to close. Show more expands the description. Back to stays restores the search, category and sort order. The wishlist lives in the current browser. The prototype ends at browsing and saving.

- `/` opens the desktop gallery. Twelve stays use the same card.
- `/listing?id=packwood` opens the example in Figma. The other eleven addresses reuse the layout with different content.
- `/storybook/` hosts the component library on the same deployment.

## Run and verify

Use Node 22.12+ and npm. Run these commands from the repository root.

```sh
npm ci
npm test
npm run dev
npm run storybook
```

The two servers run independently. For a production preview run `npm run build`, then `npm run preview`. Vite writes the site to dist and Storybook builds inside dist/storybook. The Vercel rewrite routes direct requests for /listing to the application.

## Design and review

The [website plan](plans/website-plan.md), [Home](plans/page-1-home.md), [Listing Detail](plans/page-2-listing-detail.md) and [component inventory](plans/components.md) describe v1. The approved scope was implemented in a standalone React, Vite and Storybook workspace because the class DS-Starter archive was unavailable. Codex assisted with implementation and checks. The desktop designs use local component instances and semantic colours in a copy of the Airbnb UI Kit. Select the Packwood card for the Figma prototype.

See the [review notes](plans/review.md) and [photography and icon credits](CREDITS.md). The data is illustrative. No user accounts, reservations or payment data are collected.

