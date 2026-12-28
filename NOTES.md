# Notes

## Search

Search is visual only. Clicking it opens a text field with an underline and a close button. Enter does nothing, and search results are not designed.

`TODO(design)`: the open search field on the menu is not a separate Figma frame. Desktop search stays in the header. On tablet and phone, search sits at the top of the menu panel.

## Hero copy

`content.json` was missing. It now holds the Hero title and body copied from Figma:

- Title: `Designing Better Care with the People Who Give It.`
- Body: `Clinicians, designers, researchers and partners across Rochester Regional Health prototype and test new ideas together.`

The phone Hero frame clips that body mid-word and crops `See what we offer` below the frame. The page shows the full sentence and the text link.

On tablet, the body is set to 560px so Montserrat wraps on the same three lines as the Figma Gotham frame. Gotham is wider, so the Figma 754px measure wraps to two lines in Montserrat.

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

These menu links use the requested hrefs. The page sections are not built yet, so the hash targets are missing:

- Services → `/#what-we-offer`
- Projects → `/#projects`
- How it works → `/#how-it-works`
- About → `/#who-we-are`
- Explore our methodology → `/#how-it-works`
