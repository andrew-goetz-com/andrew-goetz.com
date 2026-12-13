# Andrew Goetz

A static portfolio for [andrew-goetz.com](https://andrew-goetz.com/). It has no build step, runtime dependencies, or external font requests.

## Preview

Run `python -m http.server 4870 --bind 127.0.0.1` from the repository root and open [the local site](http://127.0.0.1:4870/).

## Editing

- Edit the page content and project entries in `index.html`. The first three project articles appear in Selected work. All articles are visible without JavaScript.
- Adjust the layout and breakpoints in `style.css`. The mobile header takes over at 48rem.
- `site.js` adds project dialogs, navigation, Spokane local time, and email copying. Run `node --check site.js` after changes.

## Hosting

Serve `index.html`, `style.css`, `site.js`, `assets/`, and `images/profile.jpg` from the same directory. No application server or environment variables are needed. Canonical and social metadata point to the production domain.

## Credits

- The original profile photo is in `images/profile.jpg`.
- The Knight Blitz, ChemBox, and AGIGUI illustrations are from Andrew’s [AGIGUI studio](https://www.agigui.com/).
- The eight game covers in `assets/roblox/` come from AGIGUI and Andrew’s [Roblox catalog](https://www.roblox.com/users/116765964/profile/).
- The mountain panorama and TalkWithAGI illustration were generated for this portfolio with OpenAI image generation.
- Geist and Geist Mono are self-hosted under the [SIL Open Font License](assets/OFL.txt).
