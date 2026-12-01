---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: index.html (QR landing, the three roadmaps)

Scope: the whole site, one page app with routes Board, Cyber, AI / Data, Soft skills, Saved. Visitor mode: Read (with light Operate: save a course, open a link).
Audience and job: ENSA Kénitra students, phone in one hand during the talk; pick one path and open or save its first course.
Proof and content: the deck's roadmaps, verified links, cost labels. No invented claims.
Constraints: English, static files, Netlify or Vercel, 320px up, light and dark.

## Direction contract

THESIS: A path is a line with stations, not a pile of links. The site is a station departures board that opens into timetables. It refuses the category default of a gradient hero over a grid of course cards.

OWN-WORLD: Night board: deep navy ground, dot-matrix destination names lit in each line's colour (coral Cyber, amber AI / Data, aqua Soft skills), tabular times, thin rules between rows. Day: the printed timetable leaflet, white paper, the same line colours as printed rules and markers. Fare chips name what is free.

STORY: The student sees three departures, picks a line, reads its stations (stages) in order, opens a course sheet that says exactly what is free, saves it to Saved, and leaves with a first step. Amended at build: the tab is named Saved, not My tickets, because a bottom-bar label must read at a glance (PRODUCT.md principle 3); the ticket idea stays in the world, not in the navigation.

FIRST VIEWPORT: Board header "Departures" with the place and a live clock (amended at build: a real board shows the time; the date moved into the lead line under the h1), h1 "Don't collect certificates. Build a path.", then the three-row board at full width, each row a destination with duration, stations and course count; the tab bar at the thumb. The primary action is tapping a board row.

FORM: Railway departures board and timetable; position 3 of my ordered list (1 field guide, 2 transit line diagram, 3 departures board). seed:7d8672378dc73468. Signature interaction: the board row morphs into the timetable header (shared element), and the line's progress marker rides the timetable as you scroll. Entrance: destination names light up column by column, once per visit, as a dot-matrix sign does. Motion grammar: springs for sheets and indicators, ease-out for entries, nothing loops.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
