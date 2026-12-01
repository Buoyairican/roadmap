---
name: Build a path
description: "Three certification roadmaps from the ENSA Kénitra talk, shown as a lit departures board over a printed timetable."
colors:
  cyber: "#ff7a85"
  ai: "#ffc857"
  soft: "#5ce1e6"
  cyber-ink: "#c22f45"
  ai-ink: "#875800"
  soft-ink: "#00727a"
  cyber-ink-dark: "#ff8f99"
  ai-ink-dark: "#ffd27a"
  soft-ink-dark: "#74e6ea"
  on-lit: "#0b1433"
  panel: "#0a1230"
  panel-2: "#111b42"
  panel-dark: "#0b1536"
  panel-2-dark: "#121e48"
  panel-ink: "#f4f7ff"
  panel-ink-2: "#aeb9dc"
  panel-rule: "rgba(174, 185, 220, 0.14)"
  panel-dot: "rgba(174, 185, 220, 0.07)"
  free-bg: "#dff3e7"
  free-ink: "#0c6535"
  free-bg-dark: "rgba(84, 214, 140, 0.15)"
  free-ink-dark: "#86e8ae"
  bg: "#f4f6fa"
  surface: "#ffffff"
  surface-2: "#e9edf5"
  ink: "#0c1533"
  ink-2: "#48516f"
  ink-3: "#5c6583"
  rule: "rgba(12, 21, 51, 0.12)"
  rule-strong: "rgba(12, 21, 51, 0.22)"
  focus: "#2c4bd6"
  selection: "rgba(44, 75, 214, 0.18)"
  scrim: "rgba(6, 11, 31, 0.42)"
  bg-dark: "#060b1f"
  surface-dark: "#0c1431"
  surface-2-dark: "#131d43"
  ink-dark: "#f4f7ff"
  ink-2-dark: "#b4bfe0"
  ink-3-dark: "#95a2cc"
  rule-dark: "rgba(174, 185, 220, 0.13)"
  rule-strong-dark: "rgba(174, 185, 220, 0.24)"
  focus-dark: "#9db0ff"
  selection-dark: "rgba(157, 176, 255, 0.28)"
  scrim-dark: "rgba(2, 5, 16, 0.62)"
typography:
  board-sign:
    fontFamily: "Doto, Manrope, ui-monospace, monospace"
    fontSize: "52px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
  board-destination:
    fontFamily: "Doto, Manrope, ui-monospace, monospace"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.02em"
  board-head:
    fontFamily: "Doto, Manrope, ui-monospace, monospace"
    fontSize: "18px"
    fontWeight: 800
    letterSpacing: "0.08em"
  board-time:
    fontFamily: "Doto, Manrope, ui-monospace, monospace"
    fontSize: "16px"
    fontWeight: 800
    letterSpacing: "0.04em"
    fontFeature: "tnum"
  display:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "54px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "24px"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "19px"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  item:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 450
    lineHeight: 1.55
  body-sm:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 450
    lineHeight: 1.55
  caption:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 650
    lineHeight: 1.4
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 750
    lineHeight: 1.55
    letterSpacing: "0.06em"
  chip:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "12.5px"
    fontWeight: 700
    letterSpacing: "0.005em"
  button:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 750
  tab:
    fontFamily: "Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    letterSpacing: "0.005em"
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  sheet: "24px"
  pill: "999px"
spacing:
  chip-gap: "6px"
  list-gap: "8px"
  row: "14px"
  card: "16px"
  gutter: "16px"
  gutter-375: "20px"
  gutter-768: "32px"
  section: "56px"
  column: "680px"
  top-bar: "56px"
  tab-bar: "64px"
components:
  button-primary-cyber:
    backgroundColor: "{colors.cyber}"
    textColor: "{colors.on-lit}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "52px"
  button-primary-ai:
    backgroundColor: "{colors.ai}"
    textColor: "{colors.on-lit}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "52px"
  button-primary-soft:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.on-lit}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "52px"
  button-quiet:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "52px"
  button-quiet-hover:
    backgroundColor: "{colors.rule-strong}"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  icon-button-pressed:
    backgroundColor: "{colors.surface-2}"
  fare-chip:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  fare-chip-free:
    backgroundColor: "{colors.free-bg}"
    textColor: "{colors.free-ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  fare-chip-paid:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  meta-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  board-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    typography: "{typography.board-head}"
    rounded: "{rounded.lg}"
    padding: "14px 16px 12px"
  board-row:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    typography: "{typography.board-destination}"
    padding: "14px 16px 16px"
  board-row-pressed:
    backgroundColor: "{colors.panel-2}"
  platform-sign:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.panel-ink}"
    typography: "{typography.board-sign}"
    rounded: "{rounded.lg}"
    padding: "20px 18px 22px"
  paper-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "16px"
  service-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.item}"
    rounded: "{rounded.md}"
    padding: "12px 4px 12px 14px"
  service-row-pressed:
    backgroundColor: "{colors.surface-2}"
  save-toggle:
    textColor: "{colors.ink-3}"
    width: "48px"
    height: "48px"
  station-dot:
    backgroundColor: "{colors.bg}"
    rounded: "{rounded.pill}"
    size: "17px"
  self-check:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "52px"
  tab-bar:
    backgroundColor: "{colors.bg}"
    height: "64px"
  tab:
    textColor: "{colors.ink-3}"
    typography: "{typography.tab}"
    rounded: "{rounded.md}"
  tab-active:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  bottom-sheet:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sheet}"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.body-sm}"
    rounded: "16px"
    padding: "6px 6px 6px 16px"
    height: "52px"
---

# Design System: Build a path

## Overview

**Creative North Star: "The Lit Board, the Printed Timetable"**

The system is a railway station read on a phone. Its one lit object is the departures board: a deep navy sign with a faint LED dot field, where each destination glows in its own line's colour in a dot-matrix face, next to a live clock. Around it lies the printed timetable leaflet: white paper and navy ink by day, the same leaflet in pale ink on a near-black ground by night. A path is a line with stations, and the system draws everything from that geometry: rails, ringed station dots, a route chain for "what you learn", and a brand mark of three coloured dots on one rule.

Density is phone-first and calm. One 680px reading column, 56px between sections, rows divided by hairline rules instead of boxed in shadow. Colour is rationed by line: a path view speaks in its own line's colour and nothing else, and the only other chromatic voice is the green that says what is free. Motion follows the material it moves: the board lights up column by column in hard steps, as a sign does; things the thumb moves (the course sheet, the tab indicator) ride springs; everything else enters on a long ease-out; nothing loops once content is on screen.

The world was chosen against the category default of a gradient hero over a grid of course cards. Courses are services on a timetable, listed in stage order, never a card grid as page structure.

**Key Characteristics:**
- The lit sign is the only dark object on paper (the departures board, a line's platform sign, the "Next line" sign), navy in both themes.
- Three line colours from the talk deck, each with a lit value for the sign and a printed ink value for paper.
- Doto dot-matrix lettering on the sign only; Manrope for everything a student reads.
- Flat paper surfaces separated by 1px rules; elevation reserved for the sign, the sheet and the toast.
- Circles as the shape of the world: station dots, line dots, the fare glyph, the brand mark.
- Springs for the hand, steps for the sign, ease-out for entries, nothing looping.

## Colors

Three lit line colours from the talk deck over a navy-and-paper neutral set, with one green reserved for "free".

### Primary
The line trio. Each line owns two values: a lit colour for the sign and for fills, and a printed ink for text on paper. They rank equally; none is the "brand" colour.
- **Signal Coral** (#ff7a85): the Cybersecurity line, lit. Destination name on the board, platform sign, rail fill, station dots once passed, the primary button inside a Cyber sheet. Its printed ink is **Timetable Red** (#c22f45 by day, #ff8f99 by night): the active Cyber tab, group headings in the Cyber timetable, and the strike through a corrected myth.
- **Signal Amber** (#ffc857): the AI / Data line, lit, and the board clock. Printed ink **Timetable Ochre** (#875800 by day, #ffd27a by night).
- **Signal Aqua** (#5ce1e6): the Soft skills line, lit. Printed ink **Timetable Teal** (#00727a by day, #74e6ea by night).

### Secondary
The board panel: a lit sign that does not change with the theme.
- **Board Navy** (#0a1230; lifted to #0b1536 at night so it stands off the darker ground): the ground of every sign. Carries a 5px dot field in **Board Dot** (7% blue-grey) so it reads as an LED matrix.
- **Board Navy, Pressed** (#111b42; #121e48 at night): a board row under the finger or pointer, and skeleton blocks on the sign.
- **Sign White** (#f4f7ff) and **Sign Grey** (#aeb9dc): ink on the panel. White for times and counts, grey for "calling at" lines, column heads and the chevron.
- **Sign Rule** (14% blue-grey): hairlines between board rows and under the board head.
- **Navy on Lit** (#0b1433): the only text colour allowed on a lit fill (the primary button label).

### Tertiary
- **Fare Green** (#0c6535 on #dff3e7 by day; #86e8ae on a 15% green wash by night): the "Free" fare label, the tick that reveals a myth's reality, and the self-check result. Nothing else.

### Neutral
- **Leaflet Paper** (#f4f6fa) / **Night Ground** (#060b1f): page, top bar, tab bar and sheet ground; also the browser theme colour.
- **Card White** (#ffffff) / **Night Card** (#0c1431): paper cards and service rows.
- **Pressed Paper** (#e9edf5) / **Night Pressed** (#131d43): quiet buttons, the tab indicator pill, neutral fare chips, pressed rows, notes.
- **Timetable Ink** (#0c1533) / **Night Ink** (#f4f7ff): headings, titles, body text, the toast ground.
- **Ink 2** (#48516f / #b4bfe0): leads and secondary lines.
- **Ink 3** (#5c6583 / #95a2cc): providers, station "when" lines, inactive tabs, captions, the dimmed first line of the hero.
- **Rule** (12% navy / 13% blue-grey) and **Strong Rule** (22% navy / 24% blue-grey): hairlines between rows, card borders, outlined chips, the dashed empty state, the scrollbar thumb.
- **Signal Blue** (#2c4bd6 / #9db0ff): focus ring and caret only; the night value also rings focus on the panel in both themes. **Selection** is the same blue at 18% (28% at night). **Scrim** dims the page under the sheet (42% / 62% navy-black).

### Named Rules
**The Lit and Printed Rule.** A line colour has two values. The lit value lives on the navy sign and as fills (passed station dots, the rail fill, list and group markers, the primary button behind navy text). Text and labels on paper always use the printed ink. Lit colour text on paper is forbidden.

**The One Line in Scope Rule.** A path view, a course sheet and a saved group speak only in the line in scope: rail, station dots, group headings, the saved bookmark, the active tab and the primary button all read from it. Lines meet only where a sign lists departures: the board, the brand mark, and the "Next line" sign at the foot of a path.

**The Free Is Green Rule.** Green means free or confirmed. It marks the "Free" label and success states, and it is never a line colour or a decoration.

## Typography

**Display Font:** Doto 800 (dot-matrix, self-hosted, SIL OFL), falling back to Manrope then ui-monospace.
**Body Font:** Manrope variable 200–800 (self-hosted latin subset, SIL OFL), with ui-sans-serif, system-ui, -apple-system, Segoe UI and Roboto fallbacks.
**Label/Mono Font:** none separate. Labels are Manrope; Doto carries the board's numerals.

**Character:** Doto is the sign: square-celled, all caps, lit. Manrope is the leaflet: a warm, tight geometric sans set at an in-between body weight (450) and heavy, closely tracked headings (750–800). The deck uses Manrope, so the page continues the talk.

### Hierarchy
- **Board Sign** (Doto 800, fluid from 22px to the 52px ceiling, 1, +0.02em, uppercase): the line name on a path's platform sign, sized so "CYBERSECURITY" fits the phone width.
- **Board Destination** (Doto 800, fluid from 16px to the 30px ceiling, 1.05, +0.02em, uppercase): destinations on the departures board, in the lit line colour; 24px on the "Next line" sign.
- **Board Head** (Doto 800, 18px, +0.08em, uppercase): the "Departures" title; the clock uses the same size at +0.06em with tabular figures, in Signal Amber.
- **Board Time** (Doto 800, 16px, +0.04em, tabular, uppercase): the "18 MO" and "NOW" column.
- **Display** (Manrope 800, fluid from 32px to the 54px ceiling, 1.02, −0.035em): the hero headline, its first sentence dimmed to Ink 3 at weight 700. Page titles (Saved, the load error) use the same voice capped at 48px, line height 1.05.
- **Headline** (Manrope 750, 24px, 1.15, −0.02em): section headings, the timetable heading, the sheet title.
- **Title** (Manrope 750, 19px, 1.15, −0.015em): station names and the sheet's "Start here" course; 18px for sub-headings and saved-group names.
- **Item** (Manrope 700, 16px, 1.3, −0.01em): course titles; row headings, step names and track names take the same size at 750.
- **Body** (Manrope 450, 16px, 1.55): running text; leads and intros at 16.5px. Measures are capped between 44ch and 62ch.
- **Body Small** (Manrope 450, 15px, 1.55): secondary lines in rows, notes, callouts, quotes.
- **Caption** (Manrope 650, 13px, 1.4): providers above course titles, station "when" lines, citations; the board's "calling at" line at 13.5px.
- **Label** (Manrope 750, 13px, +0.06em, uppercase): group headings inside a station ("Online courses") and section headings inside the sheet ("What you learn"), coloured in the line's printed ink inside a line. Board column heads use 11px at +0.1em.
- **Chip** (Manrope 700, 12.5px, +0.005em): fare and meta chips. Tab labels are 11.5px at 700 (13.5px on desktop).

### Named Rules
**The Sign Face Rule.** Doto appears only on the navy panel, always uppercase, always weight 800, always tracked open (+0.02em to +0.08em). It never sets body copy, paper headings, buttons or the tab bar.

**The Tabular Clock Rule.** Every number that times or counts (board times, the clock, station times, course counts, week numbers, the saved badge, plan progress) uses tabular figures.

## Layout

A single reading column, max 680px plus gutters, centred. The gutter is 16px under 375px, 20px from 375px and 32px from 768px, and every edge adds the device safe-area inset. Sections are separated by 56px; a heading sits 8px above its lead, so space above a heading always exceeds space below it. Lists stack at 8–10px; rows pad 14px; cards pad 16px.

The top bar is sticky (56px; 64px from 768px; 68px from 900px), on the page ground, and gains a hairline only once the page scrolls. On a path, when the platform sign scrolls away, the brand word slides out and the line's name, led by its coloured dot, slides into the bar.

On phones the five destinations (Board, Cyber, AI / Data, Soft skills, Saved) sit in a 64px tab bar fixed at the thumb, max 560px wide, over the safe area. From 900px the same tab set moves into the top bar, centred at 500px wide, and the bottom bar disappears.

The board and its rows use a three-column grid: 52px time, flexible destination, 20px chevron. The timetable uses a 66px time column, a 17px rail column and the station body. Two-up grids appear only where content is paired: Cyber tracks from 400px, the fare legend's label-and-meaning columns from 420px. The "five people" rail scrolls horizontally with mandatory snap and bleeds to the screen edge. The course sheet rises from the bottom edge on phones (max 620px wide) and floats as a fully rounded card 16px above the bottom from 700px.

Touch targets are 44px minimum; the save toggle and week toggle are 48px; buttons are 52px tall.

## Elevation & Depth

A hybrid. Paper is flat: cards and service rows sit on Card White with a 1px Rule border and no shadow, and depth on paper comes from the tonal step between Leaflet Paper, Card White and Pressed Paper. Lift is reserved for three things, the lit sign, the course sheet and the toast, plus a hover glow on the primary button. At night shadows cannot be seen against the dark ground, so the sign trades its drop shadow for a 1px hairline ring.

### Shadow Vocabulary
- **Sign lift, day** (`box-shadow: 0 18px 40px -22px rgba(11, 20, 51, 0.55), 0 2px 6px -2px rgba(11, 20, 51, 0.18)`): the board panel, platform sign and "Next line" sign on paper.
- **Sign hairline, night** (`box-shadow: 0 0 0 1px rgba(174, 185, 220, 0.12)`): the same signs on the night ground.
- **Sheet, day** (`box-shadow: 0 -12px 40px -18px rgba(11, 20, 51, 0.4)`): the course sheet, cast upward.
- **Sheet, night** (`box-shadow: 0 -1px 0 rgba(174, 185, 220, 0.14), 0 -18px 40px -16px rgba(0, 0, 0, 0.6)`): a top edge highlight plus a deeper upward shadow.
- **Toast** (`box-shadow: 0 12px 32px -12px rgba(6, 11, 31, 0.55)`): the undo toast above the tab bar.
- **Line glow** (`box-shadow: 0 8px 20px -10px <line colour>`): the primary button on pointer hover only.

### Named Rules
**The Rules, Not Shadows Rule.** Paper surfaces separate with 1px rules and tonal steps. A paper card never takes a shadow, and never a border plus a wide soft shadow.

## Shapes

Corners step up with the size of the surface: 10px for station rows, 14px for paper cards, service rows and the tab pill, 16px for the toast, 20px for the lit signs, 24px for the sheet's top corners (all four from 700px). Chips, buttons, the skip link and the saved badge are full pills. Icon buttons are circles.

The circle is the world's shape. Stations are 17px rings with a 3px border that fill with the line colour once passed; the rail is a 3px rounded bar; list bullets, saved-group markers, the top bar's line marker and the board's course counts lead with small line-coloured dots (7–10px); the sheet's "what you learn" list is a short route of 9px ringed stops joined by a 2px line; the brand mark is three dots on one rule. The sign's texture is a 5px grid of 1px dots, the LED matrix itself.

Borders are 1px hairlines, rising to 1.5px for controls drawn as outlines (checkbox, week ring, numbered steps). The one dashed border is the empty Saved state, a slot waiting for a course.

### Named Rules
**The Fill Means Free Rule.** Every fare label leads with an 8px circle whose fill says how much is free: full for "Free", half for "Free · paid exam", "Free · no credential" and "Partly free", empty for "Paid · aid available" and "Paid". The plain "Paid" label also drops its chip fill for an outline.

## Components

### Buttons
Full pills, heavy type, pressed to 97% under the finger.
- **Shape:** full pill (999px), 52px tall, 20px side padding, Manrope 750 at 16px, 20px stroke icon at an 8px gap.
- **Primary:** filled with the lit colour of the line in scope, label in Navy on Lit. It appears only where a line is in scope (the course sheet's "Open course" / "Visit site", with an outbound arrow).
- **Hover / Focus:** pointer hover adds the line glow; keyboard focus is the 2px Signal Blue ring at a 2px offset; press scales to 0.97 over 140ms.
- **Quiet:** Pressed Paper fill, ink label; hover deepens to the strong rule tone. As the sheet's Save toggle, the pressed state adds a 1.5px inset ink ring and fills the bookmark.
- **Icon button:** 44px circle, 22px icon on a 1.8 stroke; pressed scales to 0.92 on a Pressed Paper disc. The theme toggle turns its icon a quarter turn when switched.

### Chips
- **Fare chips:** 26px pills with the fare glyph, Manrope 700 at 12.5px. "Free" is Fare Green on its wash; the partial fares sit on Pressed Paper in ink; "Paid" is transparent with a 1px Strong Rule ring in Ink 2. The vocabulary is fixed to six labels: Free, Free · paid exam, Free · no credential, Partly free, Paid · aid available, Paid. A resource outside those six carries a plain outlined tag in the same shape without a glyph.
- **Meta chips:** the same pill outlined in Rule, Ink 2, tabular figures, for duration and price.
- **Skill chips:** smaller outlined pills (13px, 600) listing what a station teaches.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** Card White on Leaflet Paper (Night Card on Night Ground).
- **Shadow Strategy:** none; see The Rules, Not Shadows Rule.
- **Border:** 1px Rule; on pointer hover a service row's border deepens to Strong Rule and a track card's border takes the line colour as it rises 2px.
- **Internal Padding:** 16px (18px for statistic and quote blocks, 14px for tracks and callouts).

### Service Row
A course, as one line on the timetable. A card split into a main button and a 48px save column. The main button stacks the provider (caption, Ink 3), the course title (item), then its fare chip and meta chips. The save column holds an outlined bookmark in Ink 3; saved, it fills with the line in scope's printed ink (so it keeps 3:1 on paper) and pops (0.7 → 1.18 → 1 over 420ms) with an 8ms haptic tick and an undo toast. On Saved, a removed row slides 16px right as it fades before the list re-renders.

### Inputs / Fields
- **Style:** the only input is the self-check: a 52px paper card holding a 24px checkbox drawn as a 7px-rounded square with a 1.5px Strong Rule border.
- **Focus:** the checkbox carries the Signal Blue ring itself.
- **Checked:** fills with ink and draws its tick with a 260ms stroke; three ticks print a green confirmation line beneath.

### Navigation
- **Top bar:** page-ground bar with the brand mark and word at left, share and theme icon buttons at right, hairline on scroll, line name sliding in on a path.
- **Tab bar:** five equal columns of a 22px stroke icon over an 11.5px label in Ink 3. The active tab takes the printed ink of its line (plain ink for Board and Saved), a heavier 2.2 stroke, and a Pressed Paper pill (14px corners) that slides and resizes between tabs on the spring. Saved carries a tabular count badge in ink that pops when a course is added. Labels stay plain words; the station metaphor never renames navigation.
- **Desktop:** the same pill-tracked tabs, laid out icon-beside-label at 13.5px in the top bar.

### Departures Board
The site's front door. A 20px-cornered navy sign with the LED dot field: a head row with "Departures" in Doto, the place in Sign Grey (hidden under 340px) and the live clock in Signal Amber; 11px column heads; then one row per line with its time, its destination name in Doto and its lit colour, a "Calling at" list of stations, and a dot-led course count. Rows divide with Sign Rule hairlines, darken to Board Navy, Pressed under the finger while the text nudges 2px, and on pointer hover push the chevron 3px right in the line colour. On the first board view of a session, each destination name is on screen from the first frame as unlit dots (its line colour mixed 34% into Board Navy), and a lit copy wipes over it column by column: one character cell every 36ms in hard steps, rows 100ms apart after a 200ms wait. The unlit state is transient, never a resting colour; under reduced motion the names arrive lit.

### Platform Sign
A line's header: the board panel at 20px corners carrying the line name in Board Sign type and lit colour, a meta row (duration, stations, courses) separated by small grey dots, and the line's tagline in Sign Grey. Arriving from the board, the board row and the platform sign share one element, so the row grows into the sign and the destination name flies into the line name. A smaller sign at the foot of each path names the next line in its own colour (the last one points back to Departures) and nudges its arrow 4px on hover.

### Timetable
The stations of a line in order. Each station is a time ("M0–6", "Now"), a 17px ring on a 3px rail printed in the line colour at 32% strength, and a body with the station name and "when" line, a summary, and a disclosure holding skill chips, uppercase group labels and service rows. As the reader scrolls, a solid fill grows down the rail to the middle of the viewport, a 15px ringed marker rides its leading edge, and stations it has reached fill solid. The first station opens by default. Under reduced motion the fill and marker are removed and every station shows as reached.

### Course Sheet
A modal bottom sheet on the page ground with a 40px grip, a close button, and a scrolling body: provider with a line dot, headline title, chips, the fare's long meaning, then "What you learn" as a route chain, "How you earn it", "Best for", an optional note on Pressed Paper with an info icon, and a pinned action bar (quiet Save beside the line-filled primary). It opens on a spring (0.5s, no bounce), tracks the finger 1:1 from the grip or head with a rubber band above rest, closes past 35% of its height or on a downward fling, and otherwise springs back with a light bounce. The sheet is addressable: its course sits in the URL, so Back closes it.

### Disclosure
Myths and stations open the same way: the panel grows from zero height over 320ms ease-out while its content fades and drops in 4px, and the chevron turns 180°. Opening a myth strikes the myth through in Timetable Red, as a corrected timetable is, and reveals the reality beside a green tick.

### Toast
A 16px-cornered ink slab with paper text, at most two stacked, rising 16px into place above the tab bar and dwelling 3.6 seconds (paused while the pointer rests on it), with an Undo button on a 14% paper tint.

## Do's and Don'ts

### Do:
- **Do** give a new line both values before it ships: a lit colour that reads on Board Navy (the build's lowest pair, Signal Coral on Board Navy, is 7.3:1) and a printed ink at 4.5:1 or better on paper in both themes.
- **Do** scope colour through the line in scope, so the rail, dots, group labels, saved state, active tab and primary button all change together.
- **Do** set Doto only on the navy panel, uppercase, weight 800, tracked +0.02em to +0.08em.
- **Do** label every course with one of the six fare labels and its glyph, and keep "Free" the only green chip.
- **Do** separate paper rows with 1px rules and keep paper cards flat at 14px corners.
- **Do** use tabular figures for every time, count and badge.
- **Do** move what the hand moves on springs (the sheet, the tab pill), enter content on the ease-out cubic-bezier(0.23, 1, 0.32, 1), and light the board in steps, once per session.
- **Do** keep targets at 44px or larger and theme the browser surfaces: 2px Signal Blue focus ring at a 2px offset, blue selection, blue caret, thin rule-coloured scrollbar on desktop.
- **Do** respect reduced motion by resting every transition, removing the timetable marker and showing all stations as reached, while keeping colour and opacity cues.

### Don't:
- **Don't** build a gradient hero over a grid of course cards; courses are rows on a timetable.
- **Don't** set a lit line colour as text on paper; use its printed ink.
- **Don't** mix line colours inside a path view, sheet or saved group; only departure signs list several lines.
- **Don't** use green for anything but "free" and confirmations, and never as a line colour.
- **Don't** invert the board panel for day mode; the sign stays lit and navy.
- **Don't** set Doto on paper, in body copy, in buttons or in the tab bar.
- **Don't** give a paper card a shadow, or stack a border under a wide soft shadow.
- **Don't** put a small label or kicker above a heading; the heading carries its own weight.
- **Don't** loop motion on content; the loading shimmer is the only loop and it ends when the data arrives.
- **Don't** let the station metaphor rename navigation; the tabs read Board, Cyber, AI / Data, Soft skills, Saved.
