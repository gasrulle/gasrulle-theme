# Gasrulle Theme

**Your IDE's colors, in VS Code.** Eighteen color themes in one pack: faithful ports of JetBrains Rider, IntelliJ IDEA and Visual Studio, plus **Apex**, an original family built for long sessions and deep C# highlighting.

[![Version](https://vsmarketplacebadges.dev/version/gasrulle.gasrulle-theme.svg)](https://marketplace.visualstudio.com/items?itemName=gasrulle.gasrulle-theme) [![Installs](https://vsmarketplacebadges.dev/installs/gasrulle.gasrulle-theme.svg)](https://marketplace.visualstudio.com/items?itemName=gasrulle.gasrulle-theme) [![Rating](https://vsmarketplacebadges.dev/rating-star/gasrulle.gasrulle-theme.svg)](https://marketplace.visualstudio.com/items?itemName=gasrulle.gasrulle-theme)

[![Open VSX Version](https://img.shields.io/open-vsx/v/Gasrulle/gasrulle-theme?label=Open%20VSX)](https://open-vsx.org/extension/Gasrulle/gasrulle-theme) [![Open VSX Downloads](https://img.shields.io/open-vsx/dt/Gasrulle/gasrulle-theme)](https://open-vsx.org/extension/Gasrulle/gasrulle-theme) [![Open VSX Rating](https://img.shields.io/open-vsx/stars/Gasrulle/gasrulle-theme)](https://open-vsx.org/extension/Gasrulle/gasrulle-theme)

![Gasrulle Theme preview](https://raw.githubusercontent.com/gasrulle/gasrulle-theme/main/theme-hero.gif)

## Why Gasrulle Theme

- **Ports that actually match.** Coming from Rider, IntelliJ IDEA or Visual Studio? These themes use the colors from the IDEs' own official color files, not someone's eyeballed screenshot. An automated test checks every port against those files on every change. Every theme, port or original, is also tested for readable text in lists, menus, pickers and popups, selected rows included.
- **C# the way your IDE shows it.** Classes, structs, interfaces, enums, records, delegates, type parameters, extension methods, properties, fields, parameters and locals can each get their own color, and XML doc comments are styled. The ports follow the original IDE. The Apex themes give every one of these its own color.
- **Originals designed to be easy on the eyes.** Every Apex theme is tested before release: contrast of every code color (APCA, the method planned for WCAG 3), a brightness ceiling against glare, colors that stay apart for red-green color-blind readers, and code and comments that stay readable inside selections, search results and git diffs.
- **More than C#.** The Apex themes also have dedicated colors for TypeScript and JavaScript, React (JSX/TSX), Vue, HTML, CSS/SCSS/Less, Python, Rust, Go and Java.
- **Works in your editor.** Available on the Visual Studio Marketplace and on Open VSX, for VS Code, Cursor, Windsurf, VSCodium, Eclipse Theia, code-server and other VS Code-based editors.

## The themes

### Apex Prime: the flagship

**Apex Prime Dark** and **Apex Prime Light** are the best of the Apex family in one matched pair, designed from evidence rather than taste: what developers praise and complain about in the most popular themes, how professional teams build their IDE themes, and what readability research says about contrast, dark and light mode, and color blindness.

- **Calm, not loud.** A near-neutral graphite editor, not near-black, with soft white text. No neon, no glare.
- **Copper keywords, blue functions.** A signature pair that stays apart even for red-green color-blind readers, where the usual purple-and-blue pairing blurs together.
- **Comments you can actually read**, while they still stay behind your code.
- **Highlights you can tell apart.** Selection is blue, reads of a symbol teal, writes orange and search results green.
- **AI suggestions don't look like comments.** Inline ghost text is lavender and upright; comments are gray and italic.
- **A real light theme, not an inverted dark one.** Prime Light keeps every color in the same family, deeper and richer for a soft off-white background: no pure-white glare and no washed-out yellows.

### More Apex themes

Six more dark themes on the same design system. Pick the mood; the readability rules are the same in all of them.

| Theme | Mood |
|-------|------|
| **Apex Ember** | Warm pastels in the spirit of Catppuccin and Night Owl: mauve keywords, blue functions, pink properties. |
| **Apex Frost** | Cool and calm, inspired by Tokyo Night Storm: azure keywords and cyan functions on a frosted blue background, with warm amber accents. |
| **Apex Steel** | Balanced and neutral, inspired by One Dark Pro: purple keywords, blue functions, no color cast. |
| **Apex Neon** | Vibrant and bold, inspired by Dracula: hot pink keywords and neon green functions. |
| **Apex Carbon** | Pure graphite: true gray backgrounds, with syntax colors spread evenly so no temperature dominates. |
| **Apex Pastel** | Soft, chalky pastels on pure gray, with bold method declarations so structure still stands out. |

### JetBrains

| Theme | What it looks like |
|-------|--------------------|
| **Rider Dark** | Rider's own out-of-the-box dark scheme: blue keywords, tan strings, green methods, purple types, italic green comments. |
| **Rider Light** | Rider's default light scheme on Rider's Day window colors. |
| **Rider Islands Dark** | Rider's scheme for JetBrains' new Islands UI: the Rider Dark colors on a deeper editor, with Islands window colors. |
| **IntelliJ Dark (New UI)** | IntelliJ IDEA's modern dark theme: orange keywords, blue functions, green strings on cool grays. |
| **IntelliJ Darcula** | The classic Darcula look: orange keywords, golden functions, purple fields. |
| **IntelliJ Light (New UI)** | IntelliJ IDEA's modern light theme with a white editor and dark title bar. |
| **IntelliJ Light (Classic)** | The classic IntelliJ light scheme, with its bold keywords and strings. |

### Visual Studio

| Theme | What it looks like |
|-------|--------------------|
| **Visual Studio Dark 2026** | The newest Visual Studio shell (Fluent design, lavender accent) with Visual Studio's C# colors. |
| **Visual Studio Dark 2022** | Visual Studio 2022's dark shell, with its purple accents and gray status bar. |
| **Visual Studio Dark 2019** | The Visual Studio 2019 look. Unlike VS Code's Dark+, it keeps Visual Studio's own string, comment and control-flow colors and gives structs, interfaces and classes different colors. |

## Install

1. Install **Gasrulle Theme** from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=Gasrulle.gasrulle-theme), or from [Open VSX](https://open-vsx.org/extension/Gasrulle/gasrulle-theme) in VSCodium, Cursor, Windsurf and other VS Code-based editors.
2. Open **Preferences: Color Theme** (`Ctrl+K Ctrl+T`, or `Cmd+K Cmd+T` on macOS) and pick any theme starting with **Gasrulle -**.

## Upgrading from 0.9

Some themes have new names in 1.0. If you used one of them, VS Code switches to its default theme after the update. Pick the new name once:

| Before | Now |
|--------|-----|
| Gasrulle - Rider Dark (New UI) | **Gasrulle - IntelliJ Dark (New UI)** |
| Gasrulle - Rider Dark (Darcula) | **Gasrulle - IntelliJ Darcula** |
| Gasrulle - Rider Light (New UI) | **Gasrulle - IntelliJ Light (New UI)** |
| Gasrulle - Rider Light (Classic) | **Gasrulle - IntelliJ Light (Classic)** |
| Gasrulle - Apex Ember++ | **Gasrulle - Apex Ember** |
| Gasrulle - Apex Frost++ | **Gasrulle - Apex Frost** |
| Gasrulle - Apex Steel++ | **Gasrulle - Apex Steel** |
| Gasrulle - Apex Neon++ | **Gasrulle - Apex Neon** |
| Gasrulle - Apex Carbon++ | **Gasrulle - Apex Carbon** |
| Gasrulle - Apex Pastel++ | **Gasrulle - Apex Pastel** |

The former "Rider" themes were IntelliJ IDEA's color schemes, so they now carry the IntelliJ name. Looking for what Rider itself shows? Try **Gasrulle - Rider Dark**.

## Good to know

- **Fonts.** The Apex themes are tuned for a 14–16px editor font at regular or medium weight (`"editor.fontWeight": "400"` or `"500"`). Thin and "Light" weights need noticeably more contrast, so avoid them. Comments are italic, so a font with a real italic, such as Cascadia Code or JetBrains Mono, reads best.
- **C# colors** come from the semantic highlighting of Microsoft's C# extension. Turn on `editor.semanticHighlighting.enabled` if you have switched it off. Microsoft's C# extension runs only in VS Code. In other editors C# is still fully colored, with fewer differences between kinds of types.
- **Go** gets its richer colors when gopls semantic tokens are on: `"gopls": { "ui.semanticTokens": true }`.
- **Found a color that's off?** [Open an issue](https://github.com/gasrulle/gasrulle-theme/issues/new/choose). For the ports, a screenshot from the original IDE helps the most.

## Credits

The JetBrains ports use the color schemes and UI themes from the official [IntelliJ Community](https://github.com/JetBrains/intellij-community) and [Rider theme pack](https://github.com/JetBrains/rider-theme-pack) repositories (Apache 2.0). The Visual Studio ports use the C# colors from [Roslyn](https://github.com/dotnet/roslyn/blob/main/src/VisualStudio/Core/Def/ColorSchemes/VisualStudio2019.xml) (MIT), and the shell colors come from Microsoft's published Visual Studio color references. Gasrulle Theme is not affiliated with JetBrains or Microsoft.

## License

[Apache 2.0](LICENSE)
