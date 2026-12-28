# Notes

## Search

Search is visual only. Clicking it opens a text field with an underline and a close button. Enter does nothing, and search results are not designed.

`TODO(design)`: the open search field on the menu is not a separate Figma frame. Desktop search stays in the header. On tablet and phone, search sits at the top of the menu panel.

## Fonts

Body and UI text use `--font-body`: Gotham from Adobe Fonts, then Montserrat, Helvetica Neue, Arial, sans-serif. Montserrat is a CSS fallback only and is not loaded with `next/font`. Gotham weights are Book 400, Medium 500, and Bold 700. Headlines use `--font-display`: local Albra Semi, then Gloock from `next/font`, Georgia, serif. Display styles use weight 400 with `font-synthesis: none`.

## Hero copy

`content.json` was missing. It now holds the Hero title and body copied from Figma:

- Title: `Designing Better Care with the People Who Give It.`
- Body: `Clinicians, designers, researchers and partners across Rochester Regional Health prototype and test new ideas together.`

The phone Hero frame clips that body mid-word and crops `See what we offer` below the frame. The page shows the full sentence and the text link.

On tablet, the body is set to 560px so Montserrat wraps on the same three lines as the Figma Gotham frame. Gotham is wider, so the Figma 754px measure wraps to two lines in Montserrat.

On the home page the hero starts directly under the announcement bar, and the header sits on the photo with no white fill. `/submit` and `/submitted` keep the white header.

## Who we are

`content.json` holds the eyebrow `WHO WE ARE?` and the statement with the Figma line break after `work.`

## What we offer

`content.json` holds the eyebrow `WHAT WE OFFER`, the `All services` link, and the eight capability cards copied from Figma. `All services` uses `href="#"` because Figma gives no URL. Only the Submit an idea card links to `/submit`.

The desktop section frames cards at 318px so four columns fill the 1440 row. The card component default is 280px. Desktop and tablet gaps are 24px, matching those frames. The phone gap is 16px.

At 1024 there is no Figma frame. Four cards cannot fit, so the layout uses two columns.

## How it works

`content.json` holds the eyebrow `HOW IT WORKS` and the four steps copied from Figma. The reusable `Steps` component renders the number, title, and body.

## Where we are

`content.json` holds the Where we are copy, including the map alt text. The region map is `public/images/region-map.svg`. Place names, the legend, and `Locations are approximate.` are HTML. Markers use the Lab sites filled and ring styles. The map has square edges and no frame.

## Projects

`content.json` holds the eyebrow `PROJECTS`, the `See all projects` link, and the four project cards copied from Figma. Both links use `href="#"` because Figma gives no URL. Photo exports are listed in `EXPORT_LIST.md`.

## Get started

`content.json` holds the eyebrow `Get started`, the title `Have an Idea? Tell Us.`, the body, and the button label `Submit an idea`. The inverse button links to `/submit`.

## Page width

At 390 the footer copyright used `white-space: nowrap` and ran to 411px. The line now wraps, so the page width matches the viewport.

The desktop Lab sites row needs about 1174px. Below 1200px the two groups stack and wrap so the page does not overflow.

The Who we are statement is 1024px wide on desktop. The Figma measure is 960px in Albra.

## Announcement message

`content.json` is not in the repository. The announcement Message is the Figma string `You do not need a solution to share one.`, which matches the sentence the user quoted.

## Footer links

These footer links use the requested destinations:

- Submit an idea → `/submit`
- Services → `/#what-we-offer`
- Projects → `/#projects`
- How it works → `/#how-it-works`
- About → `/#who-we-are`
- Explore our methodology → `/#how-it-works`

Privacy, Accessibility, Terms, and the social icons have no URL in Figma or `content.json`, so they use `href="#"`.

## Menu hash targets

These menu links use the requested hrefs. About reaches `/#who-we-are`. Services reaches `/#what-we-offer`. How it works reaches `/#how-it-works`. Projects reaches `/#projects`:

- Services → `/#what-we-offer`
- Projects → `/#projects`
- How it works → `/#how-it-works`
- About → `/#who-we-are`
- Explore our methodology → `/#how-it-works`

## Submit an idea

`/submit` validates in the browser only. Nothing is sent or stored. A valid submission clears the form and opens `/submitted`. Copy and error messages come from `content.json`.

## Submitted

`/submitted` confirms the submission and shows the four How it works steps, with Share current and the rest in grey. The title takes focus on load. The page shows on a direct visit too.

## Accessibility

Every page starts with a Skip to content link that appears at the top left on focus and moves focus to `<main id="content" tabindex="-1">`. The header and menu logos link to `/` with the label `Innovation Lab home`.
