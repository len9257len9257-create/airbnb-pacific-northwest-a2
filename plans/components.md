# Component plan · v1

The approved page scope is broken down into the following reusable parts. Props describe content or state. The application owns the query, selection and saved IDs.

| Component | Role | States to inspect |
| --- | --- | --- |
| Header | Home link, destination or return control, saved list | home, detail, saved |
| CategoryBar | Narrow the gallery | selected, idle, focus |
| ResultsBar | Explain the active collection and order | default, filtered, empty |
| SaveButton | Toggle a stay | idle, saved, disabled, over photo |
| StayCard | Browse a stay, flip photos and open detail | default, hover, saved |
| EmptyState | Recover from zero results | search, saved |
| DetailTitle | Name and location, save | idle, saved |
| PhotoGallery | Select one of five pictures | grid, focus |
| PhotoViewer | Inspect larger pictures | open, next, close |
| StayInfo | Describe the home, host and amenities | short and long descriptions |
| PriceCard | Nightly price, rating, save | idle, saved |
| Footer | Identify the concept and return to the top | idle, focus |

Check each against its colour roles, planned states, scope and disabled behaviour. For static content and controls that are always available, record disabled as not applicable. Record both first inspection and any corrections.

