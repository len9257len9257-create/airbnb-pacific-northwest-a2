# Review notes · v1

The project owner approved the two-screen plan, reviewed the result and signed off on both screens and the component set in the project conversation on 19 December 2026. The test observations below were collected with AI assistance.

- **Colour roles.** The filled heart used the brand variable. It now uses the saved-icon role, matching the Figma variable. The controls retain the same colour while their roles can change independently.
- **States.** The two detail save controls announced the same name. The wide action now says which stay will be added to or removed from the wishlist. The title action remains short. Both reflect the same saved ID.
- **Scope.** A query with no matches still offered an active sort menu. It now disables sorting for fewer than two results and offers a reset in the empty state.
- **Disabled.** The disabled inline control worked. Photo styling overrode the muted colour on the disabled overlay. The more specific rule now keeps the disabled overlay muted. Two extra examples cover the photo and wide variants.
- **Composition.** An initial Figma pass stopped after the first instance. Matching the actual properties of each variant filled all twelve cards. The two Figma frames use 16 and 6 top-level instances respectively.
- **Recheck.** The 1440 px layout has a 1280 px gallery with 302 px cards and 24 px gutters. Search, category intersection, save and remove, return with filters, price sorting, gallery navigation, Escape, expanded description and reset were checked in the browser. The library contains 34 stories. Node tests check the data, image paths, filters and ordering.

