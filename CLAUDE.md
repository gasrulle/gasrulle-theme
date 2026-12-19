# Workspace Instructions — Gasrulle Theme Pack

> **Dual-file sync rule**: This file (`CLAUDE.md`) and `.github/copilot-instructions.md` contain identical project instructions for Claude Code and GitHub Copilot respectively. Any edit to one file **must** be mirrored to the other so they stay in sync at all times. When updating instructions, palette tables, theme listings, naming conventions, or any other content in either file, always apply the same change to both files in the same edit session.

## Project Overview
This is a **VS Code theme pack extension** containing a growing collection of color themes:

- **Ported themes** — faithful recreations of IDE themes from JetBrains Rider, Visual Studio, and others
- **Original themes** — unique color schemes designed from scratch

### Currently Implemented
- **Rider Dark (New UI)** — The modern JetBrains 2023+ New UI dark theme (`themes/rider-dark-new-ui-color-theme.json`)
- **Rider Dark (Darcula)** — The classic JetBrains Darcula theme (`themes/rider-dark-darcula-color-theme.json`)
- **Rider Light (New UI)** — The modern JetBrains 2023+ New UI light theme (`themes/rider-light-new-ui-color-theme.json`)
- **Rider Light (Classic)** — The classic JetBrains IntelliJ light theme (`themes/rider-light-classic-color-theme.json`)
- **Visual Studio Dark 2019** — Faithful VS IDE Dark port (`themes/vs-dark-color-theme.json`)
- **Visual Studio Dark 2022** — Faithful VS IDE 2022 Dark port (`themes/vs-dark-2022-color-theme.json`)
- **Visual Studio Dark 2026** — Faithful VS IDE 2026 Dark port, Fluent Design tokens (`themes/vs-dark-2026-color-theme.json`)
- **Apex Ember++** — Original warm pastel dark theme, max C# depth (`themes/apex-ember-pp-color-theme.json`)
- **Apex Frost++** — Original cool blue-tinted dark theme, Tokyo Night inspired, max C# depth (`themes/apex-frost-pp-color-theme.json`)
- **Apex Steel++** — Original neutral balanced dark theme, One Dark Pro inspired, max C# depth (`themes/apex-steel-pp-color-theme.json`)
- **Apex Neon++** — Original vibrant high-energy dark theme, Dracula inspired, max C# depth (`themes/apex-neon-pp-color-theme.json`)
- **Apex Carbon++** — Original achromatic dark theme, pure gray backgrounds, measured syntax, max C# depth (`themes/apex-carbon-pp-color-theme.json`)
- **Apex Pastel++** — Original soft pastel dark theme, achromatic BG, teal keywords, max C# depth (`themes/apex-pastel-pp-color-theme.json`)

### Planned
- Visual Studio Light

This is a **pure JSON declarative extension** — no TypeScript, no compilation, no runtime code.

## File Structure
- `package.json` — Extension manifest; registers all themes via `contributes.themes`
- `themes/` — Theme JSON files, one per theme variant
  - `rider-dark-new-ui-color-theme.json` — New UI Dark workbench colors, tokenColors, and semanticTokenColors
  - `rider-dark-darcula-color-theme.json` — Classic Darcula workbench colors, tokenColors, and semanticTokenColors
  - `rider-light-new-ui-color-theme.json` — New UI Light workbench colors, tokenColors, and semanticTokenColors
  - `rider-light-classic-color-theme.json` — Classic IntelliJ Light workbench colors, tokenColors, and semanticTokenColors
  - `vs-dark-color-theme.json` — Visual Studio IDE 2019 Dark port
  - `vs-dark-2022-color-theme.json` — Visual Studio IDE 2022 Dark port
  - `vs-dark-2026-color-theme.json` — Visual Studio IDE 2026 Dark port
  - `apex-ember-pp-color-theme.json` — Original Apex Ember++ (warm pastels, max C# depth)
  - `apex-frost-pp-color-theme.json` — Original Apex Frost++ (cool blue-tinted, Tokyo Night inspired)
  - `apex-steel-pp-color-theme.json` — Original Apex Steel++ (neutral balanced, One Dark Pro inspired)
  - `apex-neon-pp-color-theme.json` — Original Apex Neon++ (vibrant high-energy, Dracula inspired)
  - `apex-carbon-pp-color-theme.json` — Original Apex Carbon++ (achromatic dark, measured syntax)
  - `apex-pastel-pp-color-theme.json` — Original Apex Pastel++ (soft pastel, achromatic background)
- `README.md` — User-facing documentation
- `CHANGELOG.md` — Version history
- `LICENSE` — Apache 2.0

## Theme Naming Convention
- All theme labels in `package.json` must be prefixed with `Gasrulle - ` for discoverability in the VS Code theme picker
- Ported themes: `Gasrulle - {Source IDE} {Variant}` (e.g., `Gasrulle - Rider Dark (New UI)`, `Gasrulle - Visual Studio Dark 2019`)
- Original themes: `Gasrulle - {Name}` (e.g., `Gasrulle - Midnight`)
- Theme file names: `{source}-{variant}-color-theme.json` (e.g., `rider-dark-new-ui-color-theme.json`)

## Adding a New Theme
1. **Clone structure**: Copy the closest existing theme file as a starting point (for Apex themes, use an existing Apex ++ file; for ported themes, use the closest existing port). This ensures correct workbench color keys, TextMate scope structure, and semantic token patterns are inherited.
2. **Design the palette**: For new Apex variants, follow the **Creating a New Apex Palette** methodology section. For ported themes, extract colors from official sources.
3. **Apply colors**: Replace all hex values in the cloned file with your new palette. Do not remove or reorder existing scopes — only change color values.
4. **Register it** in `package.json` under `contributes.themes` following the naming convention.
5. **Apply the ++ specification**: All Apex themes use maximum C# semantic depth — see the **C# Semantic Depth — ++ Specification** section. Make sure `semanticTokenColors` and `tokenColors` match it, and add the **Language Layer** rules (see **Language Layer — Specification**).
6. **Validate**: Validate the JSON file for syntax errors and check the VS Code Problems panel for invalid/deprecated theme properties and transparency issues.
7. **Document**: Update `README.md`, `CHANGELOG.md`, this file (`CLAUDE.md`), and `.github/copilot-instructions.md` with the new theme's palette table and file listing.
8. **Update issue templates**: Add the new theme to the dropdown lists in `.github/ISSUE_TEMPLATE/01-bug-report.yml` and `.github/ISSUE_TEMPLATE/02-color-change.yml`.
9. **Bump version** in `package.json`.

## Color Sources & Accuracy
For ported themes, colors must be sourced from official repositories to maintain fidelity.

> **Ported Theme Primacy Rule**: Ported themes exist to faithfully recreate the source IDE's appearance in VS Code. When any project rule (bracket colors, overlay alphas, contrast minimums, selection consistency, C# ++ depth spec, etc.) conflicts with the original creator's design, **the original creator's design wins**. Only add colors or behaviors that the source IDE actually defines. Do not invent values — such as bracket pair colorization or custom highlight overlays — that have no basis in the official source files. Project-specific rules (Apex palette methodology, ++ depth spec, holistic change protocol, etc.) apply **only to original themes**.

### JetBrains Rider Themes
Sourced from the official [JetBrains IntelliJ Community Edition](https://github.com/JetBrains/intellij-community) repository (Apache 2.0):

- **New UI Dark**: `expUI_dark.theme.json` (workbench) + `expUI_darkScheme.xml` (syntax)
- **Classic Darcula**: `darcula.theme.json` (workbench) + classic Darcula syntax defaults

### JetBrains Rider Light Themes
Sourced from the same repository:

- **New UI Light**: `expUI_light.theme.json` (workbench) + `expUI_lightScheme.xml` (syntax)
- **Classic IntelliJ Light**: `intellijlaf.theme.json` (workbench) + `DefaultColorSchemesManager.xml` Default scheme (syntax)

When modifying or adding colors, always cross-reference the official JetBrains sources above to maintain fidelity.

### Visual Studio Themes
- **Visual Studio Dark 2019**: Syntax colors sourced from the official [Roslyn VisualStudio2019.xml](https://github.com/dotnet/roslyn/blob/main/src/VisualStudio/Core/Def/ColorSchemes/VisualStudio2019.xml) (MIT License). Workbench colors sourced from VS Code's built-in dark_vs.json and VS IDE Dark theme defaults.
- **Visual Studio Dark 2022**: Syntax highlighting is identical to VS 2019 (no `VisualStudio2022.xml` exists in Roslyn). Shell/UI changes sourced from the [Microsoft Color Value Reference](https://learn.microsoft.com/en-us/visualstudio/extensibility/ux-guidelines/color-value-reference-for-visual-studio?view=vs-2022) and community references, as no official machine-readable color file exists for VS 2022. Key differences from VS 2019:
  - **Unified title bar**: Title bar blends with activity bar at `#1F1F1E` (vs `#383838`)
  - **Darker activity bar**: `#1F1F1E` (vs `#313131`)
  - **Purple accent indicators**: Tab top border, activity bar indicator, panel title use `#715FE7`
  - **Gray status bar**: `#424242` (vs blue `#007ACC`)
  - **Updated input fields**: `#333337` background, `#434346` border (from MS Color Value Reference)
- **Visual Studio Dark 2026**: Shell/UI colors sourced from VS 2026 Fluent Design System tokens documented in the [Modernize Theme Colors](https://learn.microsoft.com/en-us/visualstudio/extensibility/migration/modernize-theme-colors?view=visualstudio) migration guide. Key tokens: `EnvironmentBackground` (#1C1C1C), `AccentFillDefault` (#9184EE), `SurfaceBackgroundFillDefault` (#2C2C2C), `SolidBackgroundFillTertiary` (#282828). Syntax highlighting identical to VS 2022/2019 (sourced from Roslyn VisualStudio2019.xml). Key differences from VS 2022:
  - **Darker environment**: EnvironmentBackground `#1C1C1C` (vs `#1F1F1E`)
  - **Editor background**: `#1C1C1C` (vs `#1E1E1E`)
  - **Brighter lavender accent**: `#9184EE` (vs `#715FE7`)
  - **Fluent surface hierarchy**: Sidebar/widgets `#2C2C2C`, tab strip/inputs `#282828`

## Key Color Palettes

### New UI Dark
| Role        | Hex       | Source Key               |
|-------------|-----------|--------------------------|
| Editor BG   | `#1E1F22` | Gray1                    |
| Sidebar BG  | `#2B2D30` | Gray2                    |
| Foreground  | `#BCBEC4` | TEXT foreground           |
| Keywords    | `#CF8E6D` | DEFAULT_KEYWORD          |
| Strings     | `#6AAB73` | DEFAULT_STRING           |
| Functions   | `#56A8F5` | DEFAULT_FUNCTION_DECLARATION |
| Numbers     | `#2AACB8` | DEFAULT_NUMBER           |
| Properties  | `#C77DBB` | DEFAULT_INSTANCE_FIELD   |
| Comments    | `#7A7E85` | DEFAULT_BLOCK_COMMENT    |
| Annotations | `#B3AE60` | DEFAULT_METADATA         |
| Accent      | `#3574F0` | Blue6                    |
| Doc Comments| `#5F826B` | Green-tinted, italic (DEFAULT_DOC_COMMENT) |
| Doc Keywords| `#67A37C` | Green-tinted (DEFAULT_DOC_COMMENT_TAG)     |

### Classic Darcula
| Role        | Hex       |
|-------------|-----------|
| Editor BG   | `#2B2B2B` |
| Sidebar BG  | `#2D2F31` |
| Foreground  | `#A9B7C6` |
| Keywords    | `#CC7832` |
| Strings     | `#6A8759` |
| Functions   | `#FFC66D` |
| Numbers     | `#6897BB` |
| Properties  | `#9876AA` |
| Comments    | `#808080` |
| Doc Comments| `#629755` | Green, italic (DEFAULT_DOC_COMMENT) |
| Doc Keywords| `#629755` | Green (DEFAULT_DOC_COMMENT_TAG)     |
| Annotations | `#BBB529` |
| Accent      | `#4A88C7` |

### New UI Light
| Role        | Hex       | Source Key               |
|-------------|-----------|--------------------------||
| Editor BG   | `#FFFFFF` | Gray14                   |
| Sidebar BG  | `#F7F8FA` | Gray13                   |
| Foreground  | `#080808` | TEXT foreground           |
| Keywords    | `#0033B3` | DEFAULT_KEYWORD          |
| Strings     | `#067D17` | DEFAULT_STRING           |
| Functions   | `#00627A` | DEFAULT_FUNCTION_DECLARATION |
| Numbers     | `#1750EB` | DEFAULT_NUMBER           |
| Properties  | `#871094` | DEFAULT_INSTANCE_FIELD   |
| Comments    | `#8C8C8C` | DEFAULT_BLOCK_COMMENT (italic)    |
| Annotations | `#9E880D` | DEFAULT_METADATA         |
| Accent      | `#3574F0` | Blue4                    |
| Doc Comments| `#8C8C8C` | Same as comments, italic |
| Doc Keywords| `#999999` | DEFAULT_DOC_COMMENT_TAG  |

### Classic IntelliJ Light
| Role        | Hex       | Source Key               |
|-------------|-----------|--------------------------||
| Editor BG   | `#FFFFFF` | contentBackground        |
| Sidebar BG  | `#F2F2F2` | grey15 (panel)           |
| Foreground  | `#000000` | black                    |
| Keywords    | `#000080` | DEFAULT_KEYWORD (bold)   |
| Strings     | `#008000` | DEFAULT_STRING (bold)    |
| Functions   | `#000000` | Foreground (no special color) |
| Numbers     | `#0000FF` | DEFAULT_NUMBER           |
| Properties  | `#660E7A` | DEFAULT_INSTANCE_FIELD (bold) |
| Comments    | `#808080` | DEFAULT_BLOCK_COMMENT (italic) |
| Annotations | `#808000` | DEFAULT_METADATA         |
| Accent      | `#4083C9` | underlineColor           |
| Doc Comments| `#808080` | DEFAULT_DOC_COMMENT (italic) |
| Doc Keywords| `#808080` | DEFAULT_DOC_COMMENT_TAG (bold) |

### Apex Ember++ (Original)
Synthesized from Night Owl (accessibility), Catppuccin (warmth), Tokyo Night (semantics), One Dark Pro (C# scoping), Dracula (distinctiveness).

| Role            | Hex       | Design Source                        |
|-----------------|-----------|--------------------------------------|
| Editor BG       | `#1B1C2E` | Warm purple-tinted dark              |
| Sidebar BG      | `#222238` | Lower contrast than editor           |
| Foreground      | `#B6BCCE` | Warm off-white (softened)            |
| Keywords        | `#C9A0F5` | Catppuccin mauve + One Dark purple   |
| Control Flow    | `#D8B0F8` | Brighter purple, italic              |
| Strings         | `#A6D189` | Catppuccin green warmth              |
| Functions       | `#8CAAEE` | Night Owl blue (readability)         |
| Numbers         | `#F2B07A` | Peach/amber                          |
| Properties      | `#F4B8E4` | Catppuccin pink family               |
| Variables       | `#B6BCCE` | Foreground (Night Owl: data = white) |
| Parameters      | `#E5C890` | Warm amber, Tokyo Night style        |
| Classes         | `#81C8BE` | Warm teal                            |
| Structs         | `#A6D9A6` | Muted sage (++ only)                 |
| Interfaces      | `#B4BEFE` | Catppuccin lavender (++ only)        |
| Enums           | `#EEBEBE` | Flamingo/coral (++ only)             |
| Tags            | `#F38BA8` | Catppuccin red (shared with regexp) (HTML/JSX/Vue/XML tags, CSS element selectors) |
| Attributes      | `#E5C890` | Parameter color (markup attributes, JSX props, CSS class/id selectors) |
| Comments        | `#60647A` | Warm muted gray                      |
| Accent          | `#8CAAEE` | Warm blue                            |
| Doc Comments    | `#545866` | Dimmed purple-gray, italic             |
| Doc Keywords    | `#927A68` | Warm amber-sand                        |

### Apex Frost++ (Original — Midnight Frost)
Inspired by Tokyo Night Storm. Cool blue tones throughout, pronounced frost tint on backgrounds, muted warmth on accents — like candlelight through frosted glass.

| Role            | Hex       | Design Source                        |
|-----------------|-----------|--------------------------------------|
| Editor BG       | `#1A1D30` | Cool blue-tinted dark (pronounced frost) |
| Sidebar BG      | `#22243A` | Cool, lower contrast (frost-tinted)  |
| Foreground      | `#B0B4C4` | Neutral silver (desaturated cool)    |
| Keywords        | `#7AA2F7` | Azure blue                           |
| Control Flow    | `#89B4FA` | Brighter blue, italic                |
| Strings         | `#9ECE6A` | Cool green                           |
| Functions       | `#7DCFFF` | Tokyo Night cyan                     |
| Numbers         | `#E8B48A` | Muted peach-sand (frosted warmth)    |
| Properties      | `#73DACA` | Teal-green                           |
| Variables       | `#C4C8D6` | Neutral near-white (desaturated)     |
| Parameters      | `#BAA478` | Dim frosted sand (distant candlelight) |
| Classes         | `#2AC3DE` | Aqua                                 |
| Structs         | `#8BD4A0` | Frosted mint (++ only)               |
| Interfaces      | `#BB9AF7` | Lavender-purple (++ only)            |
| Enums           | `#F7768E` | Rose-pink (++ only)                  |
| Tags            | `#DE6A6A` | Coral red, kept apart from rose enums (HTML/JSX/Vue/XML tags, CSS element selectors) |
| Attributes      | `#BAA478` | Parameter color (markup attributes, JSX props, CSS class/id selectors) |
| Comments        | `#586390` | Cool blue-gray                       |
| Accent          | `#7AA2F7` | Azure blue                           |
| Doc Comments    | `#4D577A` | Dimmed blue-gray, italic               |
| Doc Keywords    | `#6E8098` | Cool steel-blue                        |

### Apex Steel++ (Original — Balanced Neutral)
Inspired by One Dark Pro. Clean, balanced, no strong color temperature bias.

| Role            | Hex       | Design Source                        |
|-----------------|-----------|--------------------------------------|
| Editor BG       | `#1B1E25` | Neutral dark gray                    |
| Sidebar BG      | `#22252E` | Neutral lighter                      |
| Foreground      | `#ABB2BF` | One Dark neutral                     |
| Keywords        | `#C678DD` | One Dark purple                      |
| Control Flow    | `#D183E8` | Brighter purple, italic              |
| Strings         | `#98C379` | One Dark green                       |
| Functions       | `#61AFEF` | One Dark blue                        |
| Numbers         | `#D19A66` | One Dark orange                      |
| Properties      | `#E06C75` | One Dark red-rose                    |
| Variables       | `#ABB2BF` | Foreground                           |
| Parameters      | `#E5C07B` | Golden yellow                        |
| Classes         | `#56B6C2` | Cyan-teal                            |
| Structs         | `#73C990` | Balanced green (++ only)             |
| Interfaces      | `#C8A2D6` | Soft lavender (++ only)              |
| Enums           | `#E5A6A6` | Soft coral (++ only)                 |
| Tags            | `#8579D8` | Periwinkle, kept apart from red-rose properties (HTML/JSX/Vue/XML tags, CSS element selectors) |
| Attributes      | `#E5C07B` | Parameter color (markup attributes, JSX props, CSS class/id selectors) |
| Comments        | `#5B6270` | Neutral gray                         |
| Accent          | `#61AFEF` | Clear blue                           |
| Doc Comments    | `#515662` | Dimmed neutral gray, italic            |
| Doc Keywords    | `#8E7E6E` | Warm sand                              |

### Apex Neon++ (Original — Vibrant & Bold)
Inspired by Dracula. Maximum visual energy, vivid saturated colors.

| Role            | Hex       | Design Source                        |
|-----------------|-----------|--------------------------------------|
| Editor BG       | `#1B1B34` | Deep neon-dark                       |
| Sidebar BG      | `#23234B` | Dark purple                          |
| Foreground      | `#C2C2CA` | Softened near-white                  |
| Keywords        | `#EE8AC3` | Softened hot pink                             |
| Control Flow    | `#F1A0CE` | Softened brighter pink, italic                |
| Strings         | `#E9F096` | Softened yellow-green                |
| Functions       | `#61E984` | Softened neon green                           |
| Numbers         | `#BE9BF1` | Softened vivid purple                         |
| Properties      | `#EDB77E` | Softened bright orange                        |
| Variables       | `#C2C2CA` | Softened near-white                  |
| Parameters      | `#EFD090` | Softened warm golden                          |
| Classes         | `#98E1F0` | Softened electric cyan                        |
| Structs         | `#7CEC9C` | Softened bright green (++ only)               |
| Interfaces      | `#CAA3F2` | Softened vivid lavender (++ only)             |
| Enums           | `#7990EC` | Softened electric blue (++ only)              |
| Tags            | `#FF6E6E` | Neon red (HTML/JSX/Vue/XML tags, CSS element selectors) |
| Attributes      | `#EFD090` | Parameter color (markup attributes, JSX props, CSS class/id selectors) |
| Comments        | `#566698` | Dracula blue-gray                    |
| Accent          | `#BE9BF1` | Softened vivid purple                         |
| Doc Comments    | `#4E5688` | Dimmed blue-purple, italic             |
| Doc Keywords    | `#8C7C94` | Muted lilac                            |

### Apex Carbon++ (Original — Achromatic Dark)
Pure graphite. Zero color cast in backgrounds (R=G=B). Measured saturation syntax with evenly distributed hues. De-yellowed: warm tokens redistributed across hue wheel to eliminate amber cast.

| Role            | Hex       | Design Source                        |
|-----------------|-----------|--------------------------------------|
| Editor BG       | `#1F1F1F` | Pure gray (R=G=B=31)                 |
| Sidebar BG      | `#272727` | Pure gray, raised surface            |
| Foreground      | `#C2C2C2` | Softened silver                        |
| Keywords        | `#E68CA5` | Dusty rose, brighter                 |
| Control Flow    | `#F09CB5` | Brighter rose, italic                |
| Strings         | `#9AD68A` | Sage green, brighter                 |
| Functions       | `#78C8F0` | Steel blue, brighter                 |
| Numbers         | `#D9B086` | Warm sand     |
| Properties      | `#E8A898` | Bright salmon (hue ~9°, brighter than keywords for visibility) |
| Variables       | `#C2C2C2` | Softened silver (achromatic)           |
| Parameters      | `#A8C98E` | Eucalyptus sage (hue ~100°, cooled)  |
| Classes         | `#66CACA` | Bright turquoise, brighter            |
| Structs         | `#7AD6A2` | Malachite green, brighter            |
| Interfaces      | `#B896D8` | Bright amethyst, brighter              |
| Enums           | `#8A8EC8` | Slate indigo (hue 236°, S≈36%)             |
| Tags            | `#C07070` | Muted brick (shared with regexp) (HTML/JSX/Vue/XML tags, CSS element selectors) |
| Attributes      | `#A8C98E` | Parameter color (markup attributes, JSX props, CSS class/id selectors) |
| Comments        | `#6E6E6E` | Pure gray (achromatic)               |
| Accent          | `#78C8F0` | Steel blue                           |
| Doc Comments    | `#5A5A5A` | Pure gray (R=G=B), italic              |
| Doc Keywords    | `#888078` | Near-achromatic sand (S≈5%)            |

### Apex Pastel++ (Original — Achromatic Pastels)
Achromatic dark background (pure gray, R=G=B) with soft pastel syntax colors. 3-band WCAG luminance strategy exploiting green-channel weighting to create natural luminance diversity among pastels. All syntax colors strictly pastel (S≤36%, L 60–85%).

| Role            | Hex       | Design Source                        |
|-----------------|-----------|--------------------------------------|
| Editor BG       | `#1F1F1F` | Pure gray (R=G=B=31)                 |
| Sidebar BG      | `#272727` | Pure gray, raised surface            |
| Foreground      | `#BEBBBD` | Near-achromatic warm gray              |
| Keywords        | `#8CBDC6` | Pastel teal (signature)              |
| Control Flow    | `#ABCBD2` | Brighter teal, italic                |
| Strings         | `#97BF93` | Pastel sage                          |
| Functions       | `#AA8BC1` | Pastel lilac (LOW band)              |
| Numbers         | `#DECBC4` | Pastel salmon                        |
| Properties      | `#E2C8CF` | Pastel rose (HIGH band)              |
| Variables       | `#BEBBBD` | Foreground (near-achromatic)         |
| Parameters      | `#C7D3B3` | Pastel chartreuse                    |
| Classes         | `#D5CFB5` | Pastel amber (HIGH band)             |
| Structs         | `#8EBFAB` | Pastel jade (MID band)               |
| Interfaces      | `#BB87B2` | Pastel orchid (LOW band)             |
| Enums           | `#9393C5` | Pastel periwinkle (LOW band)         |
| Tags            | `#E098A8` | Pastel rose (shared with regexp) (HTML/JSX/Vue/XML tags, CSS element selectors) |
| Attributes      | `#C7D3B3` | Parameter color (markup attributes, JSX props, CSS class/id selectors) |
| Comments        | `#6E6A6C` | Near-achromatic warm gray              |
| Accent          | `#8CBDC6` | Teal                                 |
| Doc Comments    | `#5D5B5C` | Dimmed near-achromatic gray, italic  |
| Doc Keywords    | `#6E6862` | Near-achromatic warm sand              |

### Apex Theme Family Naming
- **Variants**: Ember (warm), Frost (cool), Steel (neutral), Neon (vibrant), Carbon (achromatic), Pastel (soft, achromatic background)
- **C# depth**: All Apex themes use the ++ (maximum) depth. Base and + tiers are retired — do not create them.
- **Labels**: `Gasrulle - Apex {Variant}++`
- **File names**: `apex-{variant}-pp-color-theme.json`

## Creating a New Apex Palette — Design Methodology

When creating a brand-new Apex color variant, follow this process to produce a cohesive palette that fits the family.

### Step 1: Choose a Color Temperature & Inspiration
- Pick a temperature identity: **warm**, **cool**, **neutral**, **vibrant**, or **achromatic**
- Name the variant with an evocative single word that communicates the mood (e.g., Ember = warm fire, Frost = icy, Carbon = graphite)
- Optionally pick 1–3 popular themes as inspiration sources (e.g., Catppuccin, Tokyo Night, One Dark Pro, Dracula, Night Owl)

### Step 2: Design the Background Surface Stack
All backgrounds should share the same color temperature. Build from darkest to lightest:

| Surface | Lightness guideline | Notes |
|---------|--------------------|---------|
| Editor BG | Darkest (~L 10–13%) | Primary canvas |
| Sidebar / Activity Bar | +2–4 lightness steps | Subtle distinction |
| Panel / Terminal BG | Same as sidebar or editor | Depends on preference |
| Input / Dropdown BG | +1–3 above sidebar | Interactive surfaces |
| Hover / Selection | Bright accent/keyword color + alpha overlay | Use `#RRGGBBAA` — see **Overlay & Highlight Color Rules** below |

**Achromatic rule**: If the variant has no color cast, all background channels must satisfy R=G=B (pure gray).

**Color-tinted rule**: Add a subtle hue shift to all backgrounds matching the temperature (e.g., Ember adds warm purple `#1B1C2E`, Frost adds cool blue `#1A1C2A`).

### Step 3: Derive the Core Syntax Palette
Assign colors to these roles, ensuring they are visually distinct from each other and readable against the editor BG:

| Role | Design guidance |
|------|-----------------|
| **Foreground** | Match temperature. Warm → off-white with warm tint. Cool → blue-white. Achromatic → pure gray `#B8B8B8`. |
| **Keywords** | The theme's signature color. Should be bold and recognizable. |
| **Control Flow** | Brighter/lighter version of keyword color. Must remain in the same hue family. Always italic. |
| **Strings** | Green family is near-universal convention (sage, forest, lime, electric). Stay in green hues. |
| **Functions** | High-readability color, often blue or cyan. Must contrast clearly with keywords. |
| **Numbers** | Warm accent (orange, amber, peach) or a hue distinct from strings and keywords. |
| **Properties** | Distinct from both foreground/variables and functions. Pink, red, copper, or teal work well. |
| **Parameters** | Warm amber/gold tones work across all temperatures. Must differ from properties and foreground. |
| **Classes** | Teal/cyan family is conventional. Serves as the "anchor" type color. |
| **Structs** | Related to but lighter/greener than class color. |
| **Interfaces** | Lavender/purple family to contrast with teal classes. |
| **Enums** | Must contrast with other type colors AND keywords (≥45° hue gap from keywords — pink/rose enums collide with pink/purple keywords). Blue, indigo, or amber work well. |
| **Comments** | Muted gray matching the background temperature. Should be clearly de-emphasized. |
| **Doc Comments** | Dimmed below regular comments so documentation recedes behind code. Temperature-tinted gray matching the theme's comment hue family. Must be distinct from regular comments but never compete with syntax. |
| **Tags** | Markup tags and CSS element selectors. Red/rose family is conventional, but must not exactly match keywords, properties, enums, functions or classes. See **Language Layer — Specification**. |
| **Attributes** | Use the Parameter color (markup attributes, JSX props, CSS class/id selectors). |
| **Accent** | Usually matches function or keyword color. Used for links, focus borders, buttons. |

### Step 4: Saturation & Contrast Checks
- **Minimum contrast**: All syntax colors should be clearly readable against the editor BG. Aim for WCAG AA (~4.5:1) for primary tokens (keywords, functions, strings), relaxed for secondary tokens (comments).
- **Saturation range**: Decide on a saturation character:
  - Vibrant themes: 60–100% saturation (Neon)
  - Standard themes: 40–70% saturation (Ember, Frost, Steel)
  - Achromatic themes: 25–54% saturation with even hue distribution (Carbon)
- **Hue distribution**: For achromatic/neutral variants, distribute hues evenly across the color wheel so no temperature dominates. For temperature-biased variants, cluster syntax hues around the chosen temperature with 1–2 complementary contrast pops (e.g., Frost uses warm orange `#FF9E64` for numbers as a deliberate contrast against cool blues).
- **Minimum hue gap**: Every syntax role color must have ≥30° hue separation from all other syntax role colors. Enum vs keyword requires ≥45° — both tend toward pink/rose hues in warm and achromatic palettes, making them the most commonly confused pair. After assigning all colors, plot hue angles and verify no two roles violate these minimums.
- **Inter-token luminance contrast**: Any two syntax roles that commonly appear adjacent to each other on the same line must have ≥1.2:1 WCAG contrast ratio between them. The most critical pair is **property vs keyword** — in C# auto-properties (`public static int TotalUsers { get; private set; }`), the property name is surrounded by keywords on both sides. If property and keyword colors share similar luminance, the property becomes invisible regardless of hue difference, because human spatial separation relies primarily on luminance, not hue. Target ≥1.2:1 minimum, ≥1.4:1 recommended. Other high-risk adjacent pairs: parameter vs variable, class vs function (in constructor calls), enum vs constant.

### Step 5: Build the Workbench Colors
Clone the `colors` section from the closest existing Apex theme, then:
1. Replace all background hex values with your new surface stack
2. Replace foreground/text hex values with your new foreground
3. Replace accent-colored UI elements (buttons, links, focus borders, badges) with your accent color
4. Adjust selection/highlight overlays — follow the **Overlay & Highlight Color Rules** below
5. Ensure all overlay colors include alpha channels (`#RRGGBBAA`)
6. After changing any selection/highlight value, update **all** places that share the same selection color (see the consistency list in the overlay rules)
7. Set `editorBracketHighlight.foreground1` through `foreground6` — follow the **Bracket Pair Colorization Rules** below

### Step 6: Build tokenColors and semanticTokenColors
1. Clone from the closest existing Apex theme
2. Replace every hex value with the corresponding role from your palette table
3. Do NOT change scope selectors, font styles, or structural patterns — only colors
4. Follow the ++ specification from the section below

### Palette Documentation
After creating a new variant, add its palette table to this file following the existing format:
- Include all roles from Foreground through Accent
- Add "Design Source" descriptions explaining each color choice
- For achromatic themes, include saturation percentages
- For inspired themes, note which source theme influenced each color

## C# Semantic Depth — ++ Specification

> *This specification applies to **original (Apex) themes only**. Ported themes follow the source IDE's semantic model. See [Ported Theme Primacy Rule](#color-sources--accuracy).*

Every Apex theme uses the **++ (maximum)** C# semantic depth: every type category gets its own color, properties and parameters are distinct from variables, control flow keywords are a brighter italic shade, and static/readonly members are italic. The former base and + tiers are retired and must not be created.

| Aspect | ++ behavior |
|--------|-------------|
| Type colors | class ≠ struct ≠ interface ≠ enum ≠ typeParameter (5 distinct) |
| Property vs variable | Properties get a unique color |
| Parameter vs variable | Parameters get a unique color |
| Enum members | Number color + italic |
| Control flow keywords | Brighter shade + italic |
| Static modifiers | Italic on all: property, variable, function, method |
| Variable.readonly | Italic in C# only (`variable.readonly:csharp`). Upright in other languages, because TypeScript/JavaScript mark every `const` readonly |
| Events | Explicit type color entry |

### Full `semanticTokenColors` Pattern

Every Apex theme implements this full pattern:

```jsonc
"semanticTokenColors": {
    // Types — every category distinct
    "type": "{CLASS_COLOR}",
    "class": "{CLASS_COLOR}",
    "struct": "{STRUCT_COLOR}",         // unique
    "interface": "{INTERFACE_COLOR}",   // unique
    "enum": "{ENUM_COLOR}",             // unique
    "typeParameter": "{TYPE_PARAM_COLOR}", // unique
    "namespace": "{NAMESPACE_COLOR}",
    // Functions
    "function": "{FUNCTION_COLOR}",
    "method": "{FUNCTION_COLOR}",
    "function.declaration": "{FUNCTION_COLOR}",
    "method.declaration": "{FUNCTION_COLOR}",
    // Properties — distinct from variables
    "property": "{PROPERTY_COLOR}",
    "property.static": { "foreground": "{PROPERTY_COLOR}", "fontStyle": "italic" },
    // Variables
    "variable": "{FOREGROUND}",
    "variable.readonly": { "foreground": "{FOREGROUND}", "fontStyle": "" },          // upright outside C#
    "variable.readonly:csharp": { "foreground": "{FOREGROUND}", "fontStyle": "italic" },
    "variable.static": { "foreground": "{FOREGROUND}", "fontStyle": "italic" },
    // Parameters — distinct from variables
    "parameter": "{PARAMETER_COLOR}",   // unique
    // Enum Members — number color + italic for constant-like feel
    "enumMember": { "foreground": "{NUMBER_COLOR}", "fontStyle": "italic" },
    // Events — explicit type entry
    "event": "{CLASS_COLOR}",
    // Keywords with control flow distinction
    "keyword": "{KEYWORD_COLOR}",
    "keyword.controlFlow": { "foreground": "{CONTROL_FLOW_COLOR}", "fontStyle": "italic" },
    // Operators
    "operator": "{OPERATOR_COLOR}",
    "newOperator": "{KEYWORD_COLOR}",
    // Strings / Numbers (with literal aliases)
    "string": "{STRING_COLOR}",
    "stringLiteral": "{STRING_COLOR}",
    "number": "{NUMBER_COLOR}",
    "numberLiteral": "{NUMBER_COLOR}",
    // Other
    "regexp": "{REGEXP_COLOR}",
    "decorator": "{DECORATOR_COLOR}",
    "comment": "{COMMENT_COLOR}",
    "customLiteral": "{NUMBER_COLOR}",
    "macro": "{DECORATOR_COLOR}",
    "label": "{OPERATOR_COLOR}",
    // Static modifiers — italic across all categories
    "function.static": { "foreground": "{FUNCTION_COLOR}", "fontStyle": "italic" },
    "method.static": { "foreground": "{FUNCTION_COLOR}", "fontStyle": "italic" },
    // C# XML Doc Comments (Roslyn custom tokens)
    "xmlDocCommentText": { "foreground": "{DOC_COMMENT_COLOR}", "fontStyle": "italic" },
    "xmlDocCommentDelimiter": "{DOC_COMMENT_COLOR}",
    "xmlDocCommentName": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentAttributeName": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentAttributeQuotes": "{DOC_COMMENT_COLOR}",
    "xmlDocCommentAttributeValue": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentCDataSection": { "foreground": "{DOC_COMMENT_COLOR}", "fontStyle": "italic" },
    "xmlDocCommentEntityReference": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentProcessingInstruction": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentComment": "{COMMENT_COLOR}"
}
```

### Design Principles
Every Apex theme must:
1. Follow the variant's color palette (backgrounds, foreground, accent, comment color)
2. Maintain the variant's color temperature (warm/cool/neutral/vibrant/achromatic)
3. Implement the full ++ `semanticTokenColors` pattern above
4. Keep `semanticHighlighting: true`
5. Implement the full **Language Layer** below

## Language Layer — Specification

> *This specification applies to **original (Apex) themes only**. Ported themes get language-specific colors only where the source IDE's official files define them, and nothing otherwise. See [Ported Theme Primacy Rule](#color-sources--accuracy).*

The ++ spec covers C#. Most of it already carries over to other languages, because TypeScript/JavaScript, Python (Pylance), Java, Go, Rust and Vue emit the same standard semantic token types (class, interface, enum, parameter, property, variable, function, method). The Language Layer adds what those language servers emit beyond the standard set, and TextMate rules for languages that have no semantic tokens (HTML, CSS/SCSS/Less, JSX markup, Vue templates).

Every color in the layer **reuses an existing palette role**. The only roles added for it are **Tags** and **Attributes**, documented in each Apex palette table.

### Phase 1 coverage: JS/TS, React, Vue, HTML, CSS/SCSS/Less, Python

**TextMate `tokenColors`** (one block, `// ── Language Layer ──`, placed before the Invalid rules):

| Construct | Scopes | Role |
|-----------|--------|------|
| Markup tags, CSS element selectors | `entity.name.tag`, `punctuation.definition.tag`, `entity.name.tag.css` | Tags |
| Markup attributes, JSX props | `entity.other.attribute-name` | Attributes |
| CSS class / id selectors | `entity.other.attribute-name.class.css`, `entity.other.attribute-name.class.mixin.css`, `entity.other.attribute-name.id.css` | Attributes |
| Component tags (JSX, Vue, custom elements) | `support.class.component`, `entity.name.tag.custom` | Classes |
| HTML character entities | `constant.character.entity`, `punctuation.definition.entity` | Numbers (escape color) |
| HTML doctype | `meta.tag.metadata.doctype entity.name.tag`, `… entity.other.attribute-name`, `… punctuation.definition.tag` | Operators (recedes) |
| Vue `v-if` / `v-for` | `keyword.control.conditional.vue`, `keyword.control.loop.vue` (already matched by the control flow rule) | Control Flow |
| Vue shorthands `:` `@` `#`, `{{ }}` | `punctuation.attribute-shorthand.{bind,event,slot}.html.vue`, `punctuation.definition.interpolation.{begin,end}.html.vue` | Keywords |
| CSS pseudo-classes / pseudo-elements | `entity.other.attribute-name.pseudo-class.css`, `entity.other.attribute-name.pseudo-element.css` | Keywords, italic |
| CSS / SCSS nesting `&` | `entity.name.tag.nesting.css`, `entity.name.tag.reference.scss` | Keywords |
| `@keyframes` offsets | `entity.other.keyframe-offset.css`, `entity.other.keyframe-offset.percentage.css` | Numbers |
| SCSS / Less variables | `variable.scss`, `variable.interpolation.scss`, `variable.other.readwrite.less`, `punctuation.definition.variable.less` | Properties (same as CSS custom properties) |
| Python f-string placeholders, format specs | `constant.character.format.placeholder.other.python`, `storage.type.format.python` | Numbers (escape color) |
| Python docstrings | `string.quoted.docstring.{single,multi}.python`, `string.quoted.docstring.raw.{single,multi}.python` | Doc Comments, italic |
| Python keyword arguments at call sites | `variable.parameter.function-call.python` | Parameters |

**`semanticTokenColors`** (one block at the end, `// ── Language Layer ──`):

```jsonc
"semanticTokenColors": {
    // ... ++ tokens ...
    // TypeScript/JavaScript built-ins (console, window, document)
    "variable.defaultLibrary": "{CLASS_COLOR}",
    "variable.readonly.defaultLibrary": { "foreground": "{CLASS_COLOR}", "fontStyle": "" },
    // Vue component tags (vue language tools)
    "component": "{CLASS_COLOR}",
    // Python (Pylance)
    "selfParameter": { "foreground": "{NUMBER_COLOR}", "fontStyle": "italic" },
    "clsParameter": { "foreground": "{NUMBER_COLOR}", "fontStyle": "italic" },
    "magicFunction": { "foreground": "{FUNCTION_COLOR}", "fontStyle": "italic" },
    "module": "{NAMESPACE_COLOR}"
}
```

`variable.readonly` is upright with an explicit `"fontStyle": ""`, and `variable.readonly:csharp` keeps the ++ italic. The empty font style is needed because the TypeScript grammar scopes `const` declarations as `variable.other.constant`, which the TextMate rules make italic.

### Tag and Attribute rules
- **Attributes** use the theme's Parameter color (attributes and JSX props are inputs to an element).
- **Tags** must not exactly match Keywords, Properties, Enums, Functions or Classes. Sharing the regexp color is allowed (they never sit side by side).
- Tags ≥4.0:1 against the editor background.
- Tags vs Attributes ≥1.2:1 (they are adjacent in every tag: `<div class=…>`).
- Any role within 30° hue of the Tag color must differ from it by ≥1.2:1 luminance.

### Later phases (not yet implemented)
- **Phase 2**: rust-analyzer (`lifetime`, `selfKeyword`, `builtinType`, `formatSpecifier`, `macro`, `*.mutable`), Go and Java extras, Dockerfile and SQL TextMate scopes.
- **Phase 3**: JetBrains ports, using only keys from the official scheme files (`expUI_darkScheme.xml` `HTML_*`, `CSS.*`, `JS.*`, `XML_*`, `MARKDOWN_*`, and `python/python-syntax/resources/colorSchemes/Python*.xml`). Visual Studio ports get nothing unless an official source turns up.


## Conventions & Rules

### Theme JSON Structure
Each theme file uses this structure (with JSONC — comments are allowed):
```jsonc
{
  "name": "...",
  "type": "dark",
  "semanticHighlighting": true,
  "colors": { /* workbench colors */ },
  "tokenColors": [ /* TextMate scope rules */ ],
  "semanticTokenColors": { /* semantic token overrides */ }
}
```

### When Adding New Token Colors
1. For ported themes: map source IDE attribute names → VS Code TextMate scopes (e.g., JetBrains `DEFAULT_KEYWORD` → `keyword`, `keyword.control`)
2. When updating a theme family (e.g., Rider), add the rule to **all** variants with the appropriate color for each palette
3. Use semantic token colors where VS Code supports them for more precise highlighting
4. Keep scope arrays sorted alphabetically within each rule
5. **Never** add a flat `"comment"` entry to `semanticTokenColors` — it overrides all comment sub-types (including doc comments) with a single color. Instead, rely on TextMate `tokenColors` for comment styling.

### Bold Function/Method Declarations
Themes with low-saturation syntax palettes (S≤36%, such as Pastel++) must use `fontStyle: "bold"` on `function.declaration` and `method.declaration` semantic tokens. At low saturation, hue differences between keywords and function names become hard to perceive — bold provides a secondary visual cue that makes method definitions stand out as landmarks regardless of color proximity.

**When to apply:**
- Required when both keyword and function colors have saturation ≤40% (the hue channel alone cannot carry the distinction)
- Not needed for standard-saturation themes (Ember, Frost, Steel, Neon, Carbon) where S≥60% makes hue differences clearly visible

**Scope:** Only `function.declaration` and `method.declaration` in `semanticTokenColors` — not function calls/references (call sites should stay visually subtle), and not TextMate `tokenColors` (no reliable declaration-vs-call scope distinction in TextMate grammars).

**Current themes using bold declarations:** Pastel++ only.

### C# XML Doc Comment Semantic Tokens
C# Roslyn emits custom semantic token types for XML doc comments that are **not** part of the standard VS Code semantic token set. All themes must include explicit entries in `semanticTokenColors` to prevent these from falling back to default comment gray:

```jsonc
"semanticTokenColors": {
    // ... other tokens ...
    // ── C# XML Doc Comments (custom semantic tokens from Roslyn) ──
    "xmlDocCommentText": { "foreground": "{DOC_COMMENT_COLOR}", "fontStyle": "italic" },
    "xmlDocCommentDelimiter": "{DOC_COMMENT_COLOR}",
    "xmlDocCommentName": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentAttributeName": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentAttributeQuotes": "{DOC_COMMENT_COLOR}",
    "xmlDocCommentAttributeValue": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentCDataSection": { "foreground": "{DOC_COMMENT_COLOR}", "fontStyle": "italic" },
    "xmlDocCommentEntityReference": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentProcessingInstruction": "{DOC_KEYWORD_COLOR}",
    "xmlDocCommentComment": "{REGULAR_COMMENT_COLOR}"
}
```

**Current doc comment colors per theme:**
| Theme | Doc Body | Doc Keywords | Style |
|-------|---------|-------------|-------|
| Rider New UI | `#5F826B` | `#67A37C` | Green-tinted (official JetBrains DEFAULT_DOC_COMMENT) |
| Rider Darcula | `#629755` | `#629755` | Green, italic (DEFAULT_DOC_COMMENT) |
| Rider New UI Light | `#8C8C8C` | `#999999` | Gray, italic |
| Rider Classic Light | `#808080` | `#808080` | Gray, italic + bold tags |
| Visual Studio Dark 2019 | `#608B4E` | `#608B4E` | Green (Roslyn VisualStudio2019.xml xml doc comment) |
| Visual Studio Dark 2022 | `#608B4E` | `#608B4E` | Green (Roslyn VisualStudio2019.xml xml doc comment) |
| Visual Studio Dark 2026 | `#608B4E` | `#608B4E` | Green (Roslyn VisualStudio2019.xml xml doc comment) |
| Apex Ember++ | `#545866` | `#927A68` | Dimmed purple-gray + warm amber-sand |
| Apex Frost++ | `#4D577A` | `#6E8098` | Dimmed blue-gray + cool steel-blue |
| Apex Steel++ | `#515662` | `#8E7E6E` | Dimmed neutral gray + warm sand |
| Apex Neon++ | `#4E5688` | `#8C7C94` | Dimmed blue-purple + muted lilac |
| Apex Carbon++ | `#5A5A5A` | `#888078` | Pure gray + near-achromatic sand |
| Apex Pastel++ | `#5D5B5C` | `#6E6862` | Near-achromatic gray + warm sand |

### C# Roslyn Custom Semantic Token Types
The C# extension (powered by Roslyn LSP) emits custom semantic token types beyond the standard VS Code set. These are registered dynamically via the Language Server Protocol, not in the extension's `package.json`. If a theme doesn't explicitly handle them, they fall back through the `superType` chain — but this fallback is often wrong (e.g., `operatorOverloaded` falls back to `operator` instead of showing as method-yellow).

**All ported VS themes must include explicit entries** for these custom types in `semanticTokenColors`. Source: [Roslyn ClassificationTypeNames.cs](https://github.com/dotnet/roslyn/blob/main/src/Workspaces/Core/Portable/Classification/ClassificationTypeNames.cs).

#### Complete Roslyn Classification Reference

The table below lists **every** classification from Roslyn's `ClassificationTypeNames.cs`, grouped by category. Classifications marked **"Custom"** are non-standard VS Code types that require explicit `semanticTokenColors` entries. Classifications marked **"Standard"** map to built-in VS Code semantic token types and are handled by normal theme entries. Classifications marked **"Not used"** are either VB-only, mapped as modifiers, or not emitted as semantic tokens.

**Keywords & Operators:**

| Roslyn Classification | VS Code Token Type | Kind | Fallback Risk | Theme Entry |
|---|---|---|---|---|
| `Keyword` | `keyword` | Standard | — | `"keyword"` |
| `ControlKeyword` ("keyword - control") | `controlKeyword` | **Custom** | Falls back to `keyword` — wrong color if control flow is distinct | `"controlKeyword"` |
| `Operator` | `operator` | Standard | — | `"operator"` |
| `OperatorOverloaded` ("operator - overloaded") | `operatorOverloaded` | **Custom** | Falls back to `operator` (gray) — should be method color | `"operatorOverloaded"` |
| — (new keyword) | `newOperator` | **Custom** | Falls back to `operator` | `"newOperator"` |
| — (non-control keywords) | `plainKeyword` | **Custom** | Falls back to `keyword` — usually correct | `"plainKeyword"` |

**Strings & Literals:**

| Roslyn Classification | VS Code Token Type | Kind | Fallback Risk | Theme Entry |
|---|---|---|---|---|
| `StringLiteral` | `string` | Standard | — | `"string"` |
| `VerbatimStringLiteral` ("string - verbatim") | `stringVerbatim` | **Custom** | Falls back to `string` — usually correct | `"stringVerbatim"` |
| `StringEscapeCharacter` ("string - escape character") | `stringEscapeCharacter` | **Custom** | Falls back to `string` — **wrong** (should be keyword/yellow) | `"stringEscapeCharacter"` |
| `NumericLiteral` | `number` | Standard | — | `"number"` |

**Preprocessor:**

| Roslyn Classification | VS Code Token Type | Kind | Fallback Risk | Theme Entry |
|---|---|---|---|---|
| `PreprocessorKeyword` ("preprocessor keyword") | `preprocessorKeyword` | **Custom** | No guaranteed superType | `"preprocessorKeyword"` |
| `PreprocessorText` ("preprocessor text") | `preprocessorText` | **Custom** | No guaranteed superType | `"preprocessorText"` |
| `ExcludedCode` ("excluded code") | `excludedCode` | **Custom** | No guaranteed superType | `"excludedCode"` |

**Type Names:**

| Roslyn Classification | VS Code Token Type | Kind | Fallback Risk | Theme Entry |
|---|---|---|---|---|
| `ClassName` ("class name") | `class` | Standard | — | `"class"` |
| `StructName` ("struct name") | `struct` | Standard | — | `"struct"` |
| `InterfaceName` ("interface name") | `interface` | Standard | — | `"interface"` |
| `EnumName` ("enum name") | `enum` | Standard | — | `"enum"` |
| `TypeParameterName` ("type parameter name") | `typeParameter` | Standard | — | `"typeParameter"` |
| `DelegateName` ("delegate name") | `delegate` | **Custom** | May not fall back to `class`/`type` | `"delegate"` |
| `RecordClassName` ("record class name") | `recordClass` | **Custom** | May not fall back to `class` | `"recordClass"` |
| `RecordStructName` ("record struct name") | `recordStruct` | **Custom** | May not fall back to `struct` | `"recordStruct"` |
| `ModuleName` ("module name") | `module` | **Custom** | Falls back to `namespace` — usually correct | Not used (VB modules) |
| `NamespaceName` ("namespace name") | `namespace` | Standard | — | `"namespace"` |

**Member Names:**

| Roslyn Classification | VS Code Token Type | Kind | Fallback Risk | Theme Entry |
|---|---|---|---|---|
| `MethodName` ("method name") | `method` | Standard | — | `"method"` |
| `ExtensionMethodName` ("extension method name") | `extensionMethod` | **Custom** | Falls back to `method` — usually correct | `"extensionMethod"` |
| `PropertyName` ("property name") | `property` | Standard | — | `"property"` |
| `FieldName` ("field name") | `field` | **Custom** | May not fall back to `property` — **wrong** in Apex themes | `"field"` |
| `EventName` ("event name") | `event` | Standard | — | `"event"` |
| `EnumMemberName` ("enum member name") | `enumMember` | Standard | — | `"enumMember"` |
| `ConstantName` ("constant name") | — | Not used | Mapped to `variable` + `readonly` modifier instead | — |
| `LocalName` ("local name") | `local` | **Custom** | May not fall back to `variable` | `"local"` |
| `ParameterName` ("parameter name") | `parameter` | Standard | — | `"parameter"` |
| `LabelName` ("label name") | `label` | Standard | — | `"label"` |

**Punctuation & Other:**

| Roslyn Classification | VS Code Token Type | Kind | Fallback Risk | Theme Entry |
|---|---|---|---|---|
| `Punctuation` | `punctuation` | **Custom** | No guaranteed superType | `"punctuation"` |
| `Comment` | `comment` | Standard | — | TextMate only (see note below) |
| `Identifier` | — | Not used | Mapped to specific member types | — |
| `Text` | — | Not used | Not emitted as semantic token | — |
| `WhiteSpace` | — | Not used | Not emitted as semantic token | — |
| `StaticSymbol` ("static symbol") | — | Not used | Mapped as `static` modifier on other types | — |

**XML Doc Comments** (custom Roslyn tokens — see dedicated section above):

| Roslyn Classification | VS Code Token Type | Theme Entry |
|---|---|---|
| `XmlDocCommentText` | `xmlDocCommentText` | `"xmlDocCommentText"` |
| `XmlDocCommentDelimiter` | `xmlDocCommentDelimiter` | `"xmlDocCommentDelimiter"` |
| `XmlDocCommentName` | `xmlDocCommentName` | `"xmlDocCommentName"` |
| `XmlDocCommentAttributeName` | `xmlDocCommentAttributeName` | `"xmlDocCommentAttributeName"` |
| `XmlDocCommentAttributeQuotes` | `xmlDocCommentAttributeQuotes` | `"xmlDocCommentAttributeQuotes"` |
| `XmlDocCommentAttributeValue` | `xmlDocCommentAttributeValue` | `"xmlDocCommentAttributeValue"` |
| `XmlDocCommentCDataSection` | `xmlDocCommentCDataSection` | `"xmlDocCommentCDataSection"` |
| `XmlDocCommentComment` | `xmlDocCommentComment` | `"xmlDocCommentComment"` |
| `XmlDocCommentEntityReference` | `xmlDocCommentEntityReference` | `"xmlDocCommentEntityReference"` |
| `XmlDocCommentProcessingInstruction` | `xmlDocCommentProcessingInstruction` | `"xmlDocCommentProcessingInstruction"` |

**XML Literals** (VB-only — not used in C# themes):

| Roslyn Classification | VS Code Token Type | Notes |
|---|---|---|
| `XmlLiteralAttributeName` | `xmlLiteralAttributeName` | VB XML literal syntax only |
| `XmlLiteralAttributeQuotes` | `xmlLiteralAttributeQuotes` | VB XML literal syntax only |
| `XmlLiteralAttributeValue` | `xmlLiteralAttributeValue` | VB XML literal syntax only |
| `XmlLiteralCDataSection` | `xmlLiteralCDataSection` | VB XML literal syntax only |
| `XmlLiteralComment` | `xmlLiteralComment` | VB XML literal syntax only |
| `XmlLiteralDelimiter` | `xmlLiteralDelimiter` | VB XML literal syntax only |
| `XmlLiteralEmbeddedExpression` | `xmlLiteralEmbeddedExpression` | VB XML literal syntax only |
| `XmlLiteralEntityReference` | `xmlLiteralEntityReference` | VB XML literal syntax only |
| `XmlLiteralName` | `xmlLiteralName` | VB XML literal syntax only |
| `XmlLiteralProcessingInstruction` | `xmlLiteralProcessingInstruction` | VB XML literal syntax only |
| `XmlLiteralText` | `xmlLiteralText` | VB XML literal syntax only |

**Regex Classifications** (fall back to `regexp` — not explicitly themed):

| Roslyn Classification | VS Code Token Type | Notes |
|---|---|---|
| `RegexComment` ("regex - comment") | `regexComment` | Falls back to `regexp` |
| `RegexCharacterClass` ("regex - character class") | `regexCharacterClass` | Falls back to `regexp` |
| `RegexAnchor` ("regex - anchor") | `regexAnchor` | Falls back to `regexp` |
| `RegexQuantifier` ("regex - quantifier") | `regexQuantifier` | Falls back to `regexp` |
| `RegexGrouping` ("regex - grouping") | `regexGrouping` | Falls back to `regexp` |
| `RegexAlternation` ("regex - alternation") | `regexAlternation` | Falls back to `regexp` |
| `RegexText` ("regex - text") | `regexText` | Falls back to `regexp` |
| `RegexSelfEscapedCharacter` ("regex - self escaped character") | `regexSelfEscapedCharacter` | Falls back to `regexp` |
| `RegexOtherEscape` ("regex - other escape") | `regexOtherEscape` | Falls back to `regexp` |

#### Required Theme Template

All themes must include these 15 custom token entries in `semanticTokenColors` (in addition to the 10 xmlDocComment entries documented above):

```jsonc
"semanticTokenColors": {
    // ... standard tokens ...
    // ── C# custom: Roslyn emits controlKeyword as a separate token type ──
    "controlKeyword": "{CONTROL_FLOW_COLOR}",
    // ── C# custom: overloaded operators use method color ──
    "operatorOverloaded": "{FUNCTION_COLOR}",
    // ── C# custom: verbatim strings ──
    "stringVerbatim": "{STRING_COLOR}",
    // ── C# custom: escape characters in strings ──
    "stringEscapeCharacter": "{ESCAPE_CHAR_COLOR}",
    // ── C# custom: preprocessor ──
    "preprocessorKeyword": "{KEYWORD_COLOR}",
    "preprocessorText": "{FOREGROUND}",
    // ── C# custom: excluded/disabled code (#if false blocks) ──
    "excludedCode": "#808080",
    // ── C# custom: punctuation (operator color to de-emphasize; ported themes use foreground) ──
    "punctuation": "{OPERATOR_COLOR}",
    // ── C# custom: delegate, extension method, record types ──
    "delegate": "{CLASS_COLOR}",
    "extensionMethod": "{FUNCTION_COLOR}",
    "recordClass": "{CLASS_COLOR}",
    "recordStruct": "{STRUCT_COLOR}",
    // ── C# custom: additional classifications ──
    "plainKeyword": "{KEYWORD_COLOR}",
    "field": "{PROPERTY_COLOR}",
    "local": "{VARIABLE_COLOR}"
}
```

#### Key Pitfalls

**`controlKeyword`**: The C# extension uses `controlKeyword` as a custom semantic token *type* (not `keyword` with a `controlFlow` modifier). The standard `keyword.controlFlow` entry in themes only works as a TextMate fallback mapping. You **must** add `"controlKeyword"` explicitly or control flow keywords (`if`, `else`, `for`, `foreach`, `while`, `return`, `await`, `yield`, `throw`, `try`, `catch`, `finally`, `switch`, `break`, `continue`) will inherit from `keyword` instead.

**`operatorOverloaded`**: Falls back to `operator` (gray) but VS IDE shows overloaded operators in method color (yellow `#DCDCAA`). Without an explicit entry, `+`, `-`, `==` etc. on custom types appear gray instead of yellow.

**`stringEscapeCharacter`**: Falls back to `string` but should use a distinct color (keyword color in JetBrains, yellow `#FFD700` in VS IDE). Without an explicit entry, escape sequences (`\n`, `\t`, `\"`) are invisible inside strings.

**`field`**: May not fall back to `property`. In Apex themes where properties have a distinct color (pink, rose, etc.), fields would show as plain foreground without an explicit entry.

**TextMate scope for `await`/`yield`**: The actual TextMate scope is `keyword.operator.expression.await.cs` (not `keyword.other.await.cs`). Both must be included in the control flow TextMate rule.

#### Current Custom Token Colors Per Theme Family

**VS Dark themes (2019/2022/2026):**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#D8A0DF` | Roslyn VisualStudio2019.xml |
| `operatorOverloaded` | `#DCDCAA` | Roslyn VisualStudio2019.xml |
| `stringVerbatim` | `#D69D85` | Same as string |
| `stringEscapeCharacter` | `#FFD700` | VS IDE default |
| `preprocessorKeyword` | `#569CD6` | Same as keyword |
| `preprocessorText` | `#DCDCDC` | Foreground |
| `excludedCode` | `#808080` | VS IDE default |
| `punctuation` | `#DCDCDC` | Foreground |
| `delegate` | `#4EC9B0` | Same as class/type |
| `extensionMethod` | `#DCDCAA` | Same as method |
| `recordClass` | `#4EC9B0` | Same as class |
| `recordStruct` | `#86C691` | Same as struct |
| `plainKeyword` | `#569CD6` | Same as keyword |
| `field` | `#DCDCDC` | Identifier color |
| `local` | `#9CDCFE` | Same as variable |

**Rider New UI Dark:**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#CF8E6D` | Same as keyword (Rider doesn't distinguish) |
| `operatorOverloaded` | `#BCBEC4` | Same as operator |
| `stringVerbatim` | `#6AAB73` | Same as string |
| `stringEscapeCharacter` | `#CF8E6D` | JetBrains DEFAULT_VALID_STRING_ESCAPE |
| `preprocessorKeyword` | `#CF8E6D` | Same as keyword |
| `preprocessorText` | `#BCBEC4` | Foreground |
| `excludedCode` | `#808080` | Gray |
| `punctuation` | `#BCBEC4` | Foreground |
| `delegate` | `#6FAFBD` | Type color |
| `extensionMethod` | `#56A8F5` | Function color |
| `recordClass` | `#6FAFBD` | Type color |
| `recordStruct` | `#6FAFBD` | Type color |
| `plainKeyword` | `#CF8E6D` | Same as keyword |
| `field` | `#C77DBB` | DEFAULT_INSTANCE_FIELD |
| `local` | `#BCBEC4` | Foreground |

**Rider Dark (Darcula):**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#CC7832` | Same as keyword |
| `operatorOverloaded` | `#A9B7C6` | Same as operator |
| `stringVerbatim` | `#6A8759` | Same as string |
| `stringEscapeCharacter` | `#CC7832` | DEFAULT_VALID_STRING_ESCAPE (keyword color) |
| `preprocessorKeyword` | `#CC7832` | Same as keyword |
| `preprocessorText` | `#A9B7C6` | Foreground |
| `excludedCode` | `#808080` | Gray |
| `punctuation` | `#A9B7C6` | Foreground |
| `delegate` | `#A9B7C6` | Type color |
| `extensionMethod` | `#FFC66D` | Function color |
| `recordClass` | `#A9B7C6` | Type color |
| `recordStruct` | `#A9B7C6` | Type color |
| `plainKeyword` | `#CC7832` | Same as keyword |
| `field` | `#9876AA` | Instance field color |
| `local` | `#A9B7C6` | Foreground |

**Rider New UI Light:**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#0033B3` | Same as keyword |
| `operatorOverloaded` | `#080808` | Foreground |
| `stringVerbatim` | `#067D17` | Same as string |
| `stringEscapeCharacter` | `#0037A6` | DEFAULT_VALID_STRING_ESCAPE |
| `preprocessorKeyword` | `#0033B3` | Same as keyword |
| `preprocessorText` | `#080808` | Foreground |
| `excludedCode` | `#808080` | Gray |
| `punctuation` | `#080808` | Foreground |
| `delegate` | `#080808` | Type color (foreground) |
| `extensionMethod` | `#00627A` | Function color |
| `recordClass` | `#080808` | Type color |
| `recordStruct` | `#080808` | Type color |
| `plainKeyword` | `#0033B3` | Same as keyword |
| `field` | `#871094` | DEFAULT_INSTANCE_FIELD |
| `local` | `#080808` | Foreground |

**Rider Classic Light:**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#000080` | Same as keyword (bold) |
| `operatorOverloaded` | `#000000` | Foreground |
| `stringVerbatim` | `#008000` | Same as string (bold) |
| `stringEscapeCharacter` | `#000080` | DEFAULT_VALID_STRING_ESCAPE (bold) |
| `preprocessorKeyword` | `#000080` | Same as keyword (bold) |
| `preprocessorText` | `#000000` | Foreground |
| `excludedCode` | `#808080` | Gray |
| `punctuation` | `#000000` | Foreground |
| `delegate` | `#000000` | Type color (foreground) |
| `extensionMethod` | `#000000` | Foreground (no function color) |
| `recordClass` | `#000000` | Type color |
| `recordStruct` | `#000000` | Type color |
| `plainKeyword` | `#000080` | Same as keyword (bold) |
| `field` | `#660E7A` | DEFAULT_INSTANCE_FIELD (bold) |
| `local` | `#000000` | Foreground |

### When Adding Workbench Colors
1. Look up the VS Code color key in the [Theme Color Reference](https://code.visualstudio.com/api/references/theme-color)
2. Transparency is **required** for overlay/highlight colors (e.g., `editor.wordHighlightBackground` must include alpha like `#RRGGBBAA`)
3. Use the deprecated key checker — prefer `editorIndentGuide.background1` over `editorIndentGuide.background`
4. Add the color to **all** theme files in the same family

### Overlay & Highlight Color Rules

> *These guidelines apply to **original themes only**. For ported themes, see [Ported Theme Primacy Rule](#color-sources--accuracy).*

Overlay/highlight colors are semi-transparent backgrounds layered on top of the editor. The critical rule:

> **Always use a bright, saturated color as the base** (accent, keyword, string color from the palette) with reduced alpha — **never** use a dark/muted color close to the editor background as the base.

A dark base at any alpha is nearly invisible against a dark editor background. A bright base at low alpha produces a clearly visible tinted highlight.

#### Alpha guidelines by category

| Category | Base color | Alpha range | Notes |
|----------|-----------|------------|-------|
| `editor.selectionBackground` | Opaque selection | No alpha | ~15 lightness above editor BG, hue-matched |
| `editor.selectionHighlightBackground` | Accent | `30` | Same-word occurrences |
| `editor.wordHighlightBackground` | Accent | `48` | Read-access highlights |
| `editor.wordHighlightStrongBackground` | Keyword | `48` | Write-access highlights |
| `editor.findMatchBackground` | String (green) | `60` | Active find match |
| `editor.findMatchHighlightBackground` | String (green) | `40` | Other find matches |
| `editor.hoverHighlightBackground` | Accent | `20` | Hover glow |
| `editorBracketMatch.background` | Accent or keyword | `30` | Bracket pair |
| `peekViewEditor.matchHighlightBackground` | String | `50` | Peek match |
| `peekViewResult.matchHighlightBackground` | String | `50` | Peek result match |
| `minimap.findMatchHighlight` | String | `80` | Minimap markers (smaller = needs more opacity) |
| `minimap.selectionHighlight` | Accent | `BB` | Minimap selection |
| `diffEditor.insertedTextBackground` | Green/added | `28` | Diff added |
| `diffEditor.removedTextBackground` | Red/error | `28` | Diff removed |
| `merge.currentContentBackground` | Green | `30` | Merge current |
| `merge.incomingContentBackground` | Blue/accent | `30` | Merge incoming |
| `merge.currentHeaderBackground` | Green | `44` | Merge current header |
| `merge.incomingHeaderBackground` | Blue/accent | `44` | Merge incoming header |

#### Selection color consistency

> *These consistency rules apply to **original themes only**. For ported themes, see [Ported Theme Primacy Rule](#color-sources--accuracy).*

The following keys must all share the same opaque selection color (or its alpha variant):

**Background keys** (10 keys — must all use the same selection color):

| Key | Variant |
|-----|---------|
| `editor.selectionBackground` | Opaque |
| `editor.inactiveSelectionBackground` | + `66` alpha |
| `list.activeSelectionBackground` | Opaque |
| `list.focusBackground` | Opaque |
| `list.inactiveSelectionBackground` | + `66` alpha |
| `quickInputList.focusBackground` | Opaque |
| `editorSuggestWidget.selectedBackground` | Opaque |
| `peekViewResult.selectionBackground` | Opaque |
| `terminal.selectionBackground` | Opaque |
| `selection.background` | Opaque |

**Foreground keys** (5 keys — must achieve ≥3:1 contrast against the selection background):

| Key | Value rule |
|-----|-----------|
| `list.activeSelectionForeground` | Brightest palette-derived foreground that achieves ≥3:1 vs selBG |
| `list.focusForeground` | Same as above |
| `quickInputList.focusForeground` | Same as above |
| `peekViewResult.selectionForeground` | Same as above |
| `editorSuggestWidget.selectedForeground` | Same as above |

> **Selection foreground rule**: If a theme's default `foreground` achieves ≥3:1 contrast against the selection background, use the foreground value for all 5 keys. If the default foreground is too dim (as with Frost++ and Steel++), use a brighter palette-derived value (e.g., the Variables color or a lightened neutral). VS Code Dark+, Rider, and most major themes use an explicit bright white or near-white for selection foregrounds — this is industry standard.

**Current selection foreground values per theme:**
| Theme | Selection FG | Default FG | FG vs selBG | Strategy |
|-------|-------------|-----------|-------------|----------|
| Ember++ | `#C3C9DB` | `#B6BCCE` | 3.32:1 | Brightened neutral (FG dimmed below 3:1) |
| Frost++ | `#C4C8D6` | `#B0B4C4` | 3.30:1 | Uses Variables color (brighter than FG) |
| Steel++ | `#D0D6E0` | `#ABB2BF` | 3.58:1 | Uses brightened neutral |
| Neon++ | `#D1D1D9` | `#C2C2CA` | 3.47:1 | Brightened neutral (FG dimmed below 3:1) |
| Carbon++ | `#D0D0D0` | `#C2C2C2` | 3.40:1 | Brightened achromatic (FG dimmed below 3:1) |
| Pastel++ | `#D0CED0` | `#BEBBBD` | 6.42:1 | Near-achromatic neutral |

### Bracket Pair Colorization Rules

> *These rules apply to **original themes only**. Ported themes should not define bracket colors unless the source IDE specifies them. See [Ported Theme Primacy Rule](#color-sources--accuracy).*

VS Code's bracket pair colorization assigns colors to nested brackets by level. When active (the default), these colors **override** any TextMate `tokenColors` for brackets. This creates a critical collision risk:

> **Never assign a syntax token color to bracket levels 1–3.** Levels 1–3 are the most commonly encountered nesting depths in typical code (class body, method body, control flow blocks). If a bracket level color matches a syntax token color (especially keywords), brackets at that level become visually indistinguishable from the surrounding code.

The most dangerous collision is **keyword color at level 2** — in C#, level 2 brackets include property accessor blocks (`{ get; set; }`), method bodies inside classes, and inner control flow blocks. These are surrounded by keyword-colored tokens, making identical-colored brackets invisible.

#### Rules
1. **No exact matches**: No `editorBracketHighlight.foregroundN` value may be an exact hex match for any `semanticTokenColors` entry (keyword, function, property, string, number, class, etc.)
2. **Minimum contrast vs keywords**: Every bracket level color must have ≥1.2:1 WCAG contrast ratio against the keyword color, since keywords are the most common adjacent tokens around brackets
3. **Level 1–3 priority**: Levels 1–3 are high-traffic — assign your most visually distinct, non-syntax colors here. Push any syntax-matching colors to levels 5–6 where they rarely appear
4. **Verification**: After setting bracket colors, compare each `foregroundN` hex against ALL `semanticTokenColors` values. Flag and fix any exact matches or near-matches (< 1.1:1 contrast)

#### Recommended bracket color strategy
Draw from the palette but **avoid** the keyword, property, and variable/foreground colors:
- Level 1: Numbers or warm accent color
- Level 2: A type color (class, interface, struct) or a color NOT used for any syntax token
- Level 3: Function/method color (less collision risk since brackets rarely sit next to function names)
- Levels 4–6: Remaining palette colors, including keyword if needed

### Minimum Contrast Requirements

> *These minimums apply to **original themes only**. For ported themes, faithfulness to the source IDE takes precedence — see [Ported Theme Primacy Rule](#color-sources--accuracy).*

Every foreground/background combination in the theme must meet minimum contrast ratios. These are non-negotiable — they protect readability and accessibility.

#### Syntax on Editor Background

| Foreground role | Minimum ratio | Notes |
|----------------|--------------|-------|
| Keywords, Control Flow, Strings, Functions, Numbers, Properties, Parameters, Classes, Structs, Interfaces, Enums | ≥4.0:1 | Relaxed from WCAG AA to reduce eye strain on dark backgrounds |
| Variables, Foreground | ≥4.0:1 | Primary content |
| Comments | ≥2.75:1 | Relaxed — intentionally de-emphasized |
| Doc Comments | ≥2.25:1 | Dimmer than comments, but still readable |
| Doc Keywords | ≥2.75:1 | Tags within doc comments |

#### UI Foregrounds on Backgrounds

| Combination | Minimum ratio | Notes |
|-------------|--------------|-------|
| Foreground vs Sidebar BG | ≥4.0:1 | Must be clearly readable |
| `descriptionForeground` / `icon.foreground` vs Sidebar BG | ≥3:1 | Secondary text / icons |
| `descriptionForeground` vs Selection BG | ≥1.8:1 | Description text when item is selected |
| Selection FG vs Selection BG | ≥3:1 | Primary text on selected items |
| Foreground vs Selection BG | ≥2.5:1 | General text readability on selection |

#### Syntax on Selection Background

| Combination | Minimum ratio | Notes |
|-------------|--------------|-------|
| Comments vs Selection BG | ≥1.6:1 | Comments must remain readable when selected — achromatic themes are especially vulnerable because both comment and selection colors occupy the same gray channel |
| Doc Comments vs Selection BG | ≥1.4:1 | Doc comments are dimmer than comments but must not vanish on selection |
| Doc Keywords vs Selection BG | ≥1.8:1 | Tags within doc comments when line is selected |

> **Achromatic selection trap**: In achromatic themes (R=G=B backgrounds), selection backgrounds and comment colors both live on the pure gray axis. A selection like `#6C6C6C` with a comment at `#6E6E6E` produces 1.03:1 contrast — completely invisible. Always verify comment visibility on selection backgrounds, especially when both are achromatic grays.

#### Selection / Highlight Visibility

| Combination | Minimum ratio | Notes |
|-------------|--------------|-------|
| Selection BG vs Editor BG | ≥1.3:1 | Industry standard allows low contrast (Dark+ = 1.96:1); compensate with bright selection FG |
| Selection BG vs Sidebar BG | ≥1.2:1 | Sidebar selections rely more on FG contrast than BG contrast |

#### How to Compute Contrast Ratios

Use the WCAG 2.0 relative luminance formula. Quick Node.js check:
```js
function lum(r,g,b) {
  function c(v) { v/=255; return v<=0.04045 ? v/12.92 : Math.pow((v+0.055)/1.055,2.4); }
  return 0.2126*c(r)+0.7152*c(g)+0.0722*c(b);
}
function hex(s) { return [parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]; }
function cr(a,b) { const L1=lum(...hex(a)),L2=lum(...hex(b)); return (Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05); }
// Example: cr('B6BCCE','1B1C2E') → 8.82:1
```

## Holistic Change Protocol

> *This protocol applies to **original themes only**. For ported themes, changes must be verified against official source files — see [Ported Theme Primacy Rule](#color-sources--accuracy).*

> **Critical rule**: No color in a theme exists in isolation. Every color participates in multiple foreground/background combinations. Changing ANY single color requires evaluating its full ripple chain.

### The Ripple Chain

When a change request targets a single property (e.g., "darken the editor background"), the following chain must be evaluated:

1. **Direct impact**: The requested color change itself
2. **Syntax readability**: All syntax foreground colors vs the changed background — re-check the ≥4.0:1 minimums
3. **Comment readability**: Comments and doc comments vs the changed background — re-check ≥2.75:1 / ≥2.25:1
4. **Overlay visibility**: All semi-transparent highlights re-blend against the new background — verify they are still visible
5. **Selection visibility**: Selection BG vs new background — verify ≥2:1 editor / ≥2.5:1 sidebar
6. **Selection text**: FG and description text vs selection BG — verify ≥3:1 / ≥1.8:1
7. **Surface hierarchy**: Editor → Sidebar → Panel → Input backgrounds must maintain clear visual separation
8. **Temperature coherence**: All backgrounds must stay in the same temperature family (warm/cool/neutral/achromatic)
9. **Cross-palette consistency**: If a color role changes, ALL occurrences in `colors`, `tokenColors`, AND `semanticTokenColors` must be updated together

### Affected Surface Matrix

Before making any change, identify which cells in this matrix are affected:

| Background ↓ / Foreground → | Syntax tokens | Comments | Description/Icon | Selection FG | Overlay highlights |
|------------------------------|--------------|----------|-----------------|-------------|-------------------|
| Editor BG | ✓ | ✓ | | | ✓ |
| Sidebar BG | | | ✓ | | |
| Selection BG | | | ✓ | ✓ | |
| Input/Widget BG | ✓ | | ✓ | | |
| Panel BG | ✓ | ✓ | | | |

Any change that affects a row (background change) requires re-checking **all** foregrounds in that row. Any change that affects a column (foreground change) requires re-checking against **all** backgrounds in that column.

### Examples of Ripple Effects

| Requested change | Ripple chain |
|-----------------|-------------|
| "Darken the editor background" | Re-check ALL syntax contrasts, comment readability, overlay alpha visibility, selection-on-editor visibility, line highlight distinction |
| "Brighten the sidebar" | Re-check description/icon contrast on sidebar, selection-on-sidebar visibility, list hover visibility, surface hierarchy gap to editor |
| "Change keyword color" | Re-check keyword vs editor BG contrast, `wordHighlightStrongBackground` overlay (uses keyword as base), bracket highlight if keyword-derived |
| "Change accent color" | Re-check ALL accent-derived overlays (selection highlight, word highlight, hover highlight, minimap selection), buttons, badges, links, focus borders |
| "Change string color" | Re-check string vs editor BG, ALL find match overlays (use string as base), peek match highlights, minimap find match, diff inserted text if green-based |

### Quality Checks
- Validate all modified theme JSON files for syntax errors and check the VS Code Problems panel for invalid/deprecated properties and transparency requirements
- Colors marked "must be transparent" by VS Code need an alpha channel suffix (e.g., `CC`, `80`, `44`)
- Property names must exist in the VS Code API — invalid ones cause warnings
- **Overlay visibility**: Every semi-transparent highlight must use a bright base color from the palette — never a dark/muted color near the editor background. Verify visually or compute the effective blended color against the editor BG
- **Selection consistency**: After changing any selection color, verify that all keys in the selection consistency table above are updated to match
- For ported themes: verify colors match official sources before committing

### Change Validation Protocol

After **every** theme edit session, execute these steps in order:

1. **Palette fidelity**: For each modified theme, verify that every syntax color in the file matches the documented palette table in this file. Use `grep` to confirm no undocumented hex values were introduced.
2. **Error check**: Validate all modified theme JSON files for syntax errors and check the VS Code Problems panel for invalid/deprecated property warnings.
3. **Contrast audit**: For any changed foreground or background color, compute WCAG contrast ratios using the Node.js snippet above. Verify all pairs meet the minimums in the Minimum Contrast Requirements section.
4. **Inter-token contrast audit**: For any changed syntax color, compute the WCAG contrast ratio between it and all commonly-adjacent syntax roles (especially property↔keyword, parameter↔variable, class↔function). Verify ≥1.2:1 minimum for all adjacent pairs.
5. **Bracket collision audit**: Verify that no `editorBracketHighlight.foreground1`–`foreground6` value is an exact hex match for any `semanticTokenColors` entry, especially the keyword color. Check all 6 levels against all semantic token colors.
6. **Overlay audit**: For any changed accent, keyword, or string color, verify that all overlay/highlight colors derived from it are updated and still use a bright base + correct alpha from the alpha guidelines table.
7. **Selection audit**: If any selection-related color changed, verify all 10 background keys and 5 foreground keys in the selection consistency table are in sync. Also verify comment/doc-comment contrast against selection BG meets the Syntax on Selection Background minimums (≥1.6:1 for comments, ≥1.4:1 for doc comments, ≥1.8:1 for doc keywords).
8. **Cross-reference**: If a color role was changed (e.g., keyword color), search the entire theme file for both the old and new hex values to ensure no orphaned references remain.
9. **Surface hierarchy**: Verify that Editor BG < Sidebar BG < Input BG in lightness, maintaining clear visual separation.
10. **Temperature check**: For color-tinted themes, verify all background surfaces share the same hue family. For achromatic themes (Carbon), verify R=G=B on all background surfaces.

### Packaging
```bash
npm install -g @vscode/vsce
vsce package
```
This produces a `.vsix` file for distribution.

### Testing
Press `F5` in VS Code to launch the Extension Development Host, then select the theme under **File > Preferences > Color Theme**.
