# Workspace Instructions — Gasrulle Theme Pack

> **Dual-file sync rule**: This file (`CLAUDE.md`) and `.github/copilot-instructions.md` contain identical project instructions for Claude Code and GitHub Copilot respectively. Any edit to one file **must** be mirrored to the other so they stay in sync at all times. When updating instructions, palette tables, theme listings, naming conventions, or any other content in either file, always apply the same change to both files in the same edit session.

## Project Overview
This is a **VS Code theme pack extension** containing a growing collection of color themes:

- **Ported themes** — faithful recreations of IDE themes from JetBrains IntelliJ, JetBrains Rider, Visual Studio, and others
- **Original themes** — unique color schemes designed from scratch

### Currently Implemented
- **IntelliJ Dark (New UI)** — The modern JetBrains 2023+ New UI dark theme (`themes/intellij-dark-new-ui-color-theme.json`)
- **IntelliJ Darcula** — The classic JetBrains Darcula theme (`themes/intellij-darcula-color-theme.json`)
- **IntelliJ Light (New UI)** — The modern JetBrains 2023+ New UI light theme (`themes/intellij-light-new-ui-color-theme.json`)
- **IntelliJ Light (Classic)** — The classic JetBrains IntelliJ light theme (`themes/intellij-light-classic-color-theme.json`)
- **Rider Dark** — Rider's own default dark scheme with the Rider Night New UI theme, Rider 2025.3 (`themes/rider-dark-color-theme.json`)
- **Rider Light** — Rider's own default light scheme with the Rider Day New UI theme, Rider 2025.3 (`themes/rider-light-color-theme.json`)
- **Rider Islands Dark** — Rider's default scheme for the Islands UI with IntelliJ's Islands Dark UI theme, Rider 2025.3 (`themes/rider-islands-dark-color-theme.json`)
- **Visual Studio Dark 2019** — Faithful VS IDE Dark port (`themes/vs-dark-color-theme.json`)
- **Visual Studio Dark 2022** — Faithful VS IDE 2022 Dark port (`themes/vs-dark-2022-color-theme.json`)
- **Visual Studio Dark 2026** — Faithful VS IDE 2026 Dark port, Fluent Design tokens (`themes/vs-dark-2026-color-theme.json`)
- **Apex Ember** — Original warm pastel dark theme, max C# depth (`themes/apex-ember-color-theme.json`)
- **Apex Frost** — Original cool blue-tinted dark theme, Tokyo Night inspired, max C# depth (`themes/apex-frost-color-theme.json`)
- **Apex Steel** — Original neutral balanced dark theme, One Dark Pro inspired, max C# depth (`themes/apex-steel-color-theme.json`)
- **Apex Neon** — Original vibrant high-energy dark theme, Dracula inspired, max C# depth (`themes/apex-neon-color-theme.json`)
- **Apex Carbon** — Original achromatic dark theme, pure gray backgrounds, measured syntax, max C# depth (`themes/apex-carbon-color-theme.json`)
- **Apex Pastel** — Original soft pastel dark theme, achromatic BG, teal keywords, max C# depth (`themes/apex-pastel-color-theme.json`)
- **Apex Prime Dark** — Original flagship dark theme built from user reviews, professional theme systems and readability research: near-neutral graphite, copper keywords against blue functions, readable comments, max C# depth (`themes/apex-prime-dark-color-theme.json`)
- **Apex Prime Light** — Original flagship light theme, Prime Dark's role hues solved for a faint cool off-white background, max C# depth (`themes/apex-prime-light-color-theme.json`)

### Planned
- Visual Studio Light

This is a **pure JSON declarative extension** — no TypeScript, no compilation, no runtime code. The only Node tooling is dev-only (`@vscode/vsce`, `ovsx`, `jsonc-parser`) for validating, packaging and publishing; none of it ships in the VSIX.

## File Structure
- `package.json` — Extension manifest; registers all themes via `contributes.themes`
- `themes/` — Theme JSON files, one per theme variant
  - `intellij-dark-new-ui-color-theme.json` — New UI Dark workbench colors, tokenColors, and semanticTokenColors
  - `intellij-darcula-color-theme.json` — Classic Darcula workbench colors, tokenColors, and semanticTokenColors
  - `intellij-light-new-ui-color-theme.json` — New UI Light workbench colors, tokenColors, and semanticTokenColors
  - `intellij-light-classic-color-theme.json` — Classic IntelliJ Light workbench colors, tokenColors, and semanticTokenColors
  - `rider-dark-color-theme.json` — Rider Dark scheme + Rider Night UI (from `JetBrains/rider-theme-pack`)
  - `rider-light-color-theme.json` — Rider Light scheme + Rider Day UI (from `JetBrains/rider-theme-pack`)
  - `rider-islands-dark-color-theme.json` — Rider Islands Dark scheme + IntelliJ Islands Dark UI
  - `vs-dark-color-theme.json` — Visual Studio IDE 2019 Dark port
  - `vs-dark-2022-color-theme.json` — Visual Studio IDE 2022 Dark port
  - `vs-dark-2026-color-theme.json` — Visual Studio IDE 2026 Dark port
  - `apex-ember-color-theme.json` — Original Apex Ember (warm pastels, max C# depth)
  - `apex-frost-color-theme.json` — Original Apex Frost (cool blue-tinted, Tokyo Night inspired)
  - `apex-steel-color-theme.json` — Original Apex Steel (neutral balanced, One Dark Pro inspired)
  - `apex-neon-color-theme.json` — Original Apex Neon (vibrant high-energy, Dracula inspired)
  - `apex-carbon-color-theme.json` — Original Apex Carbon (achromatic dark, measured syntax)
  - `apex-pastel-color-theme.json` — Original Apex Pastel (soft pastel, achromatic background)
  - `apex-prime-dark-color-theme.json` — Original Apex Prime Dark (flagship, near-neutral graphite)
  - `apex-prime-light-color-theme.json` — Original Apex Prime Light (flagship light sibling)
- `design/apex/` — Apex design system: `rules.json` (the Apex Design Standard thresholds) and one token file per Apex theme (`ember.json`, `frost.json`, `steel.json`, `neon.json`, `carbon.json`, `pastel.json`, `prime-dark.json`, `prime-light.json`)
- `design/ported/` — Ported theme fidelity configs: `sources.json` (official source repositories pinned to a commit) and one config per ported theme mapping its colors to source keys
- `design/ui-readability.json` — the UI text pairs every theme must keep readable (see **UI Readability**)
- `scripts/` — Development tooling, not shipped in the VSIX: `validate-themes.mjs` and `registry-status.mjs` (see below), `apex-audit.js`, `ported-audit.js` and `ui-audit.js` (all run by `npm test`), `apex-sync.js` (`npm run sync`), `apex-docs.js` (`npm run docs`), `apex-lib.js` (shared color math), `ported-lib.js` (source download and parsing)
- `.github/workflows/apex-design.yml` — CI: runs `npm test` (the Apex, ported-theme and UI readability audits) on pull requests
- `scripts/validate-themes.mjs` — `npm run validate`: every registered theme parses as JSONC, its `type` matches `uiTheme`, every color is valid hex, labels start with `Gasrulle - `
- `scripts/registry-status.mjs` — reports whether `package.json`'s version is already on the Marketplace and on Open VSX
- `.github/workflows/ci.yml` — PR check: validate, package the VSIX, and report what merging will publish
- `.github/workflows/publish.yml` — publishes to the Visual Studio Marketplace and Open VSX (see **Publishing** below)
- `.github/workflows/preview.yml` — records `theme-hero.gif` (the README's animated preview) on CI and commits it to the branch it ran on: Actions → Preview GIF → Run workflow on a branch, never `main`. It also runs when a push to a branch changes `scripts/preview/`
- `scripts/preview/` — the preview recorder, modeled on the nuiget repo's hero GIF: `record.mjs` downloads VS Code stable, installs Microsoft's C# extension and the packaged themes into a throwaway profile, opens `workspace/` (`Demo.cs` and its project) with `settings.json`, waits for Roslyn's semantic tokens, and walks down the unfiltered Color Theme picker with the arrow keys, capturing each of the pack's themes in the order the picker lists them (dark themes first, as on a system that prefers dark, each group alphabetical; a typed search would rank by match score and make the walk jump). It fails, and commits nothing, when the picker lists the themes in another order or the focused picker row's text reads below 4.5:1 in any theme; `render-gif.mjs` composes the frames (one palette per frame, budget 8 MB / 45 s). Re-record it when a palette changes
- `.vscodeignore` — keeps everything but `package.json`, `README.md`, `CHANGELOG.md`, `LICENSE`, `resources/icon.png` and `themes/*.json` out of the VSIX
- `README.md` — The store page on the Marketplace and Open VSX: user-facing copy that sells the pack, not developer docs
- `CHANGELOG.md` — Release notes shown on the store: written for users, one entry per published version
- `LICENSE` — Apache 2.0

## Theme Naming Convention
- All theme labels in `package.json` must be prefixed with `Gasrulle - ` for discoverability in the VS Code theme picker
- Ported themes: `Gasrulle - {Source IDE} {Variant}` (e.g., `Gasrulle - IntelliJ Dark (New UI)`, `Gasrulle - Visual Studio Dark 2019`)
- Original themes: `Gasrulle - {Name}` (e.g., `Gasrulle - Midnight`)
- Theme file names: `{source}-{variant}-color-theme.json` (e.g., `intellij-dark-new-ui-color-theme.json`)

## Adding a New Theme
1. **Clone structure**: Copy the closest existing theme file as a starting point (for Apex themes, use an existing Apex theme file; for ported themes, use the closest existing port). This ensures correct workbench color keys, TextMate scope structure, and semantic token patterns are inherited.
2. **Design the palette**: For new Apex variants, copy the closest token file in `design/apex/` to `design/apex/{variant}.json`, point its `theme` at the new theme file, and design the palette there following **Creating a New Apex Palette**. For ported themes, extract colors from official sources and add a fidelity config in `design/ported/` (see **Ported Theme Fidelity**).
3. **Apply colors**: For Apex themes run `npm run sync`, which replaces the cloned theme's colors with the new tokens everywhere in the file. For ported themes replace the hex values by hand. Do not remove or reorder existing scopes — only change color values.
4. **Register it** in `package.json` under `contributes.themes` following the naming convention.
5. **Apply the C# depth specification**: All Apex themes use maximum C# semantic depth — see the **C# Semantic Depth — Specification** section. Make sure `semanticTokenColors` and `tokenColors` match it, and add the **Language Layer** rules (see **Language Layer — Specification**; `npm run sync` adds any that are missing).
6. **Validate**: Run `npm test` (Apex themes must pass every rule, ported themes must match their sources) and check the VS Code Problems panel for invalid/deprecated theme properties and transparency issues.
7. **Document**: Add the theme to `README.md` (one line in the right table, written for users) and to `CHANGELOG.md`, and add its file listing to this file (`CLAUDE.md`) and `.github/copilot-instructions.md`. For Apex themes add an `<!-- apex-palette:{variant} -->` / `<!-- /apex-palette:{variant} -->` marker pair where the palette table goes in this file and in `.github/copilot-instructions.md`, and run `npm run docs`.
8. **Update issue templates**: Add the new theme to the dropdown lists in `.github/ISSUE_TEMPLATE/01-bug-report.yml` and `.github/ISSUE_TEMPLATE/02-color-change.yml`.
9. **Bump version** in `package.json`. Merging a version bump to `main` publishes it to both registries automatically — see **Publishing**.

## Color Sources & Accuracy
For ported themes, colors must be sourced from official repositories to maintain fidelity.

> **Ported Theme Primacy Rule**: Ported themes exist to faithfully recreate the source IDE's appearance in VS Code. When any project rule (bracket colors, overlay alphas, contrast minimums, selection consistency, C# depth spec, etc.) conflicts with the original creator's design, **the original creator's design wins**. Only add colors or behaviors that the source IDE actually defines. Do not invent values — such as bracket pair colorization or custom highlight overlays — that have no basis in the official source files. Project-specific rules (Apex palette methodology, C# depth spec, holistic change protocol, etc.) apply **only to original themes**. `npm test` checks every ported theme against its pinned official sources — see **Ported Theme Fidelity**.

### JetBrains IntelliJ Themes
Sourced from the official [JetBrains IntelliJ Community Edition](https://github.com/JetBrains/intellij-community) repository (Apache 2.0):

- **New UI Dark**: `expUI_dark.theme.json` (workbench) + `expUI_darkScheme.xml` (syntax)
- **Classic Darcula**: `darcula.theme.json` (workbench) + classic Darcula syntax defaults

### JetBrains IntelliJ Light Themes
Sourced from the same repository:

- **New UI Light**: `expUI_light.theme.json` (workbench) + `expUI_lightScheme.xml` (syntax)
- **Classic IntelliJ Light**: `intellijlaf.theme.json` (workbench) + `DefaultColorSchemesManager.xml` Default scheme (syntax)

### JetBrains Rider Themes
Rider adds its own bundled plugin, the Rider UI Theme Pack, on top of the IntelliJ Platform. Sourced from the official [JetBrains/rider-theme-pack](https://github.com/JetBrains/rider-theme-pack) repository (Apache 2.0), branch `253` (Rider 2025.3, the newest public branch). Its `plugin.xml` registers Rider Light and Rider Dark as Rider's default schemes.

- **Rider Dark**: `RiderNight.theme.json` (workbench, parent `expUI_dark.theme.json`) + `colorSchemes/RiderDark.xml` (syntax, parent Darcula → Default in `DefaultColorSchemesManager.xml`)
- **Rider Light**: `RiderDay.theme.json` (workbench, parent `expUI_light.theme.json`) + `colorSchemes/RiderLight.xml` (syntax, parent Default)
- **Rider Islands Dark**: `islands/ManyIslandsDark.theme.json` from `intellij-community` (workbench, parent `expUI_dark.theme.json`) + `colorSchemes/RiderIslandsDark.xml` (syntax: Rider Dark with a `#191A1C` background). `plugin.xml` registers this scheme as Rider's default for the Islands UI. Islands redefines the window surfaces through its own token set, so the port maps them by role (tool windows and tabs `ToolWindow.background` / `EditorTabs.background`, toolbar, stripe and status bar `MainToolbar.background` / `ToolWindow.Stripe.background` / `StatusBar.background`, popups and widgets `Popup.background`, borders `Borders.color`); every other key follows the IntelliJ Dark (New UI) port. Islands' rounded, floating panels have no VS Code equivalent.

The parents come from `intellij-community` branch `253`, the platform Rider 2025.3 builds on. C# colors use Rider's `ReSharper.*` keys where the scheme sets them (structs, enums, delegates, type parameters, namespaces, events, extension methods, inactive preprocessor branches). Keys the scheme leaves out, such as properties, fall back to the IntelliJ default keys (`DEFAULT_INSTANCE_FIELD` and so on); Rider decides those fallbacks in closed code, so they are an assumption. Rider underlines reassigned locals in color, which a VS Code theme cannot express.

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


## Ported Theme Fidelity

> *Applies to **ported themes only**. Apex themes are checked against the Apex Design Standard instead.*

Ported themes do not follow the Apex rules; they follow the IDE they port. `npm test` checks that too (`scripts/ported-audit.js`), against the official source files pinned in `design/ported/sources.json`:

| Repository | Pinned files |
|------------|--------------|
| `JetBrains/rider-theme-pack` (Apache 2.0) | Rider's schemes (`RiderDark.xml`, `RiderLight.xml`, `RiderIslandsDark.xml`) and UI themes (`RiderNight.theme.json`, `RiderDay.theme.json`), branch `253`. Their IntelliJ parents are pinned separately as `intellij-253` (branch `253` of `intellij-community`) |
| `JetBrains/intellij-community` (Apache 2.0) | Editor schemes (`expUI_darkScheme.xml`, `expUI_lightScheme.xml`, `DefaultColorSchemesManager.xml`), UI themes (`expUI_dark/light.theme.json`, `darcula.theme.json`, `intellijlaf.theme.json`) and the Java declarations of attribute-key fallbacks |
| `dotnet/roslyn` (MIT) | `VisualStudio2019.xml`, the C# classification colors |
| `microsoft/vscode` (MIT) | `dark_vs.json` and the workbench color registry (VS Code defaults for UI elements Visual Studio has no counterpart for) |

The files are downloaded once into `.cache/ported-sources/` (gitignored), so the first run needs network access.

Each ported theme has a config `design/ported/{theme}.json` with:

- **`sources`**: which files make up the original. JetBrains schemes are resolved the way the IDE does it: `parent_scheme` (Dark → Darcula → Default), `baseAttributes`, and for keys no scheme sets, the fallback key from the key's Java declaration. UI themes follow `parentTheme` and named palette colors. A `documented` source records values that only exist in documentation (Visual Studio 2026 Fluent tokens from Microsoft Learn, VS IDE Fonts and Colors defaults), each with its citation.
- **`map`**: source key → theme locations that must have exactly that color, e.g. `"scheme:DEFAULT_KEYWORD": ["semantic:keyword", "textmate:keyword"]`. Locations are `colors:{key}`, `semantic:{token}` or `textmate:{scope}` (the last rule naming that scope); `|rgb` compares only the RGB part, for selections that need an alpha in VS Code.
- **`unsourced`**: colors no official file defines, each with the reason (for example VS Code-only UI elements). Every other color in the theme, syntax and workbench, must appear in the sources, so a color cannot be invented silently.
- **`deviations`**: mapped locations that knowingly differ from their source, with the reason. Currently none.

The audit fails when a mapped color differs, when a color is in no source and not listed, and when an `unsourced` or `deviations` entry no longer applies, so the lists stay true. To move a port to a newer upstream version, change the commit in `sources.json`, run `npm test`, and review every reported difference against the new source.

## UI Readability

> *Applies to **every theme**, ported and Apex.*

`npm test` runs `scripts/ui-audit.js`, which checks that the text of the window stays readable on the surface it is drawn on: the side bar and lists, the quick pick (Quick Open, the command palette, the theme picker), the suggest widget, menus, hover widgets, notifications, inputs, dropdowns, buttons, badges, tabs, the panel, the terminal, the status bar and the title bar, in their plain, hovered, selected and focused states, and the match highlight drawn on the letters you typed in a list, on plain, hovered and selected rows. The pairs and levels are in `design/ui-readability.json`.

A key a theme does not set is resolved the way VS Code resolves it: VS Code's registered default (copied into the script from the color registry at the commit pinned in `design/ported/sources.json`), which often points at another key, and sometimes depends on whether a third key is set. Translucent surfaces are composited onto what is beneath them.

| Level | APCA Lc | For |
|-------|---------|-----|
| `text` | ≥ 60 | Labels, list rows, widget text |
| `match` | ≥ 45 | Match highlights (VS Code draws them bold, so APCA's bold level applies) |
| `secondary` | ≥ 30 | Descriptions, inactive tabs, status bar, title bar |

**Ported themes**: a pair whose text and surface both come from the theme, and so from the official source, is the original IDE's design and only has to clear Lc 30 (`portFloor`), APCA's minimum for any text (Darcula's `#BBBBBB` on `#3C3F41` is Lc 56, below the `text` level, and stays as JetBrains made it). VS Code reusing one of those pairs for another element counts as the theme's own (menus take the dropdown colors). A pair that VS Code puts together from its own defaults, because the theme leaves a key out, or that uses a color no source defines (`unsourced` in the port config), was designed by nobody and must meet the full level. The failure message names the keys that fell through to VS Code.

That is how the unreadable theme picker in IntelliJ Light (Classic) was caught: the theme set no `list.focusHighlightForeground`, and VS Code's light default for it is `list.highlightForeground`, which drew the matched letters `#2470B3` on the selected row's `#2675BF` (Lc 0). JetBrains IDEs never recolor matched text on a selected row (they keep the row's foreground and mark the match with a `SearchMatch` background, which VS Code cannot draw), so every JetBrains port sets `list.focusHighlightForeground`, `quickInputList.focusHighlightForeground` and `editorSuggestWidget.focusHighlightForeground` to its selected-row foreground. The Visual Studio ports use VS Code's own registry default for match highlights (`#2AAAFF`), since Visual Studio has no counterpart.

When a new theme or a new UI element is added, add any key the pairs need to the defaults table in `scripts/ui-audit.js` (the script stops with an error naming a key it has no default for).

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

### Rider Dark
| Role        | Hex       | Source Key               |
|-------------|-----------|--------------------------|
| Editor BG   | `#262626` | TEXT background |
| Sidebar BG  | `#2B2B2B` | Gray2 (Rider Night) |
| Foreground  | `#D0D0D0` | TEXT foreground           |
| Keywords    | `#6C95EB` | DEFAULT_KEYWORD          |
| Strings     | `#C9A26D` | DEFAULT_STRING           |
| Functions   | `#39CC9B` | DEFAULT_FUNCTION_DECLARATION, DEFAULT_INSTANCE_METHOD |
| Numbers     | `#ED94C0` | DEFAULT_NUMBER           |
| Properties  | `#66C3CC` | DEFAULT_INSTANCE_FIELD (fields and properties) |
| Classes     | `#C191FF` | DEFAULT_CLASS_NAME, DEFAULT_INTERFACE_NAME, ReSharper.TYPE_PARAMETER_IDENTIFIER, ReSharper.NAMESPACE_IDENTIFIER, DEFAULT_METADATA |
| Structs     | `#E1BFFF` | ReSharper.STRUCT_IDENTIFIER, ReSharper.ENUM_IDENTIFIER, ReSharper.DELEGATE_IDENTIFIER |
| Comments    | `#85C46C` | DEFAULT_LINE_COMMENT (italic) |
| Accent      | `#3574F0` | Blue6 (Button.default.startBackground) |
| Doc Comments| `#85C46C` | DEFAULT_DOC_COMMENT (italic) |
| Doc Keywords| `#487D34` | DEFAULT_DOC_COMMENT_TAG  |

### Rider Light
| Role        | Hex       | Source Key               |
|-------------|-----------|--------------------------|
| Editor BG   | `#FFFFFF` | GUTTER_BACKGROUND (TEXT sets none) |
| Sidebar BG  | `#F7F7F7` | Gray2 (Rider Day) |
| Foreground  | `#202020` | TEXT foreground           |
| Keywords    | `#0F54D6` | DEFAULT_KEYWORD          |
| Strings     | `#8C6C41` | DEFAULT_STRING           |
| Functions   | `#00855F` | DEFAULT_FUNCTION_DECLARATION, DEFAULT_INSTANCE_METHOD |
| Numbers     | `#AB2F6B` | DEFAULT_NUMBER           |
| Properties  | `#0093A1` | DEFAULT_INSTANCE_FIELD (fields and properties) |
| Classes     | `#6B2FBA` | DEFAULT_CLASS_NAME, DEFAULT_INTERFACE_NAME, ReSharper.TYPE_PARAMETER_IDENTIFIER, ReSharper.NAMESPACE_IDENTIFIER, DEFAULT_METADATA |
| Structs     | `#300073` | ReSharper.STRUCT_IDENTIFIER, ReSharper.ENUM_IDENTIFIER, ReSharper.DELEGATE_IDENTIFIER |
| Comments    | `#248700` | DEFAULT_LINE_COMMENT (italic) |
| Accent      | `#3574F0` | Blue6 (Button.default.startBackground) |
| Doc Comments| `#248700` | DEFAULT_DOC_COMMENT (italic) |
| Doc Keywords| `#8BC775` | DEFAULT_DOC_COMMENT_TAG  |

### Classic Darcula
| Role        | Hex       |
|-------------|-----------|
| Editor BG   | `#2B2B2B` |
| Sidebar BG  | `#3C3F41` |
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

### Apex palettes
The Apex tables below are generated from `design/apex/*.json` by `npm run docs` — edit the token files, never the tables. APCA Lc is the measured contrast on the editor background (see **Apex Design Standard**).

#### Apex Ember (Original — Warm Pastels)
Warm pastels. Synthesized from Night Owl (accessibility), Catppuccin (warmth), Tokyo Night (semantics), One Dark Pro (C# scoping) and Dracula (distinctiveness). Tokens: `design/apex/ember.json`.

<!-- apex-palette:ember -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#1B1C2E` | — | Warm purple-tinted dark |
| Sidebar BG | `#222238` | — | Raised warm surface |
| Selection | `#453C7C` | — | Muted violet, hue-matched to the background |
| Foreground | `#D6DDEF` | 84 | Cool off-white, the brightest text so plain identifiers stand apart from tokens |
| Variables | `#D6DDEF` | 84 | Same as foreground (Night Owl: data = white) |
| Keywords | `#D69EFF` | 60 | Catppuccin mauve (signature) |
| Control Flow | `#D7AEF7` | 66 | Lighter mauve, italic |
| Strings | `#9BCA7E` | 65 | Catppuccin green |
| Functions | `#77BAFF` | 61 | Night Owl blue (readability) |
| Numbers | `#F3A666` | 62 | Peach / amber; also enum members, italic |
| Properties | `#FFADD8` | 70 | Catppuccin pink |
| Parameters | `#E8CA84` | 75 | Warm amber, Tokyo Night style |
| Classes | `#81C6BC` | 63 | Warm teal |
| Structs | `#B1E1B2` | 79 | Light sage |
| Interfaces | `#B7C6FF` | 71 | Catppuccin lavender |
| Enums | `#D8C0BB` | 70 | Dusty flamingo |
| Type Parameters | `#6BE9F8` | 81 | Sky cyan |
| Tags | `#FE989B` | 61 | Catppuccin red (shared with regexp); HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#E8CA84` | 75 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#80859C` | 36 | Warm muted gray-violet |
| Doc Comments | `#767B89` | 31 | Dimmer gray-violet, italic |
| Doc Keywords | `#998979` | 39 | Warm amber-sand |
<!-- /apex-palette:ember -->

#### Apex Frost (Original — Midnight Frost)
Midnight Frost. Inspired by Tokyo Night Storm: cool blue tones, frost-tinted backgrounds, muted warmth on accents like candlelight through frosted glass. Tokens: `design/apex/frost.json`.

<!-- apex-palette:frost -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#1A1D30` | — | Cool blue-tinted dark |
| Sidebar BG | `#22243A` | — | Raised frost surface |
| Selection | `#2A4186` | — | Deep azure, hue-matched to the background |
| Foreground | `#BABECE` | 66 | Cool silver (UI and plain text) |
| Variables | `#DADEEC` | 85 | Frosted near-white, brighter than foreground |
| Keywords | `#A1B5E5` | 61 | Frosted azure (signature) |
| Control Flow | `#AAB9FF` | 65 | Brighter periwinkle-azure, italic |
| Strings | `#B4DB78` | 75 | Cool lime green |
| Functions | `#6CDAFF` | 74 | Tokyo Night cyan |
| Numbers | `#F3A951` | 62 | Amber (warm contrast pop); also enum members, italic |
| Properties | `#61E9C3` | 78 | Teal-green |
| Parameters | `#C0B683` | 61 | Frosted sand (distant candlelight) |
| Classes | `#00C7CC` | 60 | Aqua |
| Structs | `#80CB93` | 64 | Frosted mint |
| Interfaces | `#DB9EF8` | 61 | Lavender-orchid |
| Enums | `#FF95B3` | 61 | Rose-pink (shared with regexp) |
| Type Parameters | `#9AF4F3` | 89 | Ice cyan |
| Tags | `#FEB29D` | 69 | Soft coral, apart from rose enums; HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#C0B683` | 61 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#7784B3` | 36 | Cool blue-gray |
| Doc Comments | `#6F7AA0` | 31 | Dimmer blue-gray, italic |
| Doc Keywords | `#788EA7` | 39 | Cool steel-blue |
<!-- /apex-palette:frost -->

#### Apex Steel (Original — Balanced Neutral)
Balanced neutral. Inspired by One Dark Pro: clean, no strong color temperature bias. Tokens: `design/apex/steel.json`.

<!-- apex-palette:steel -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#1B1E25` | — | Neutral dark gray |
| Sidebar BG | `#22252E` | — | Raised neutral surface |
| Selection | `#384464` | — | Slate blue |
| Foreground | `#D1D8E5` | 81 | Neutral near-white |
| Variables | `#D1D8E5` | 81 | Same as foreground |
| Keywords | `#E598FA` | 61 | One Dark purple, lifted for contrast (signature) |
| Control Flow | `#E3A9F7` | 66 | Lighter purple, italic |
| Strings | `#A3C480` | 63 | One Dark green |
| Functions | `#4FBFFF` | 61 | One Dark blue |
| Numbers | `#E2AA65` | 60 | One Dark orange; also enum members, italic |
| Properties | `#FF979D` | 60 | Salmon-rose (One Dark red, lifted for contrast; shared with regexp) |
| Parameters | `#F5CA80` | 76 | Golden yellow |
| Classes | `#8ABFBB` | 61 | Muted cyan-teal |
| Structs | `#43CC88` | 61 | Jade green |
| Interfaces | `#CDABC7` | 61 | Soft mauve |
| Enums | `#F6BCB9` | 73 | Soft coral |
| Type Parameters | `#83E7D5` | 80 | Mint |
| Tags | `#A4B1FA` | 61 | Periwinkle, apart from salmon properties; HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#F5CA80` | 76 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#7E8695` | 36 | Neutral gray |
| Doc Comments | `#767B88` | 31 | Dimmer neutral gray, italic |
| Doc Keywords | `#928B80` | 39 | Warm sand |
<!-- /apex-palette:steel -->

#### Apex Neon (Original — Vibrant & Bold)
Vibrant and bold. Inspired by Dracula: high visual energy, saturated colors (chroma ceiling 0.19 instead of 0.16). Tokens: `design/apex/neon.json`.

<!-- apex-palette:neon -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#1B1B34` | — | Deep neon-dark |
| Sidebar BG | `#23234B` | — | Raised dark purple |
| Selection | `#40416B` | — | Indigo |
| Foreground | `#D5D6DE` | 80 | Near-white |
| Variables | `#D5D6DE` | 80 | Same as foreground |
| Keywords | `#FF93C6` | 61 | Hot pink (signature) |
| Control Flow | `#FEA6CC` | 67 | Lighter pink, italic |
| Strings | `#CEF09F` | 89 | Pale yellow-green |
| Functions | `#59DE7A` | 70 | Neon green |
| Numbers | `#D3A0FF` | 61 | Vivid purple; also enum members, italic |
| Properties | `#D1B580` | 62 | Warm gold-sand |
| Parameters | `#FCC978` | 77 | Warm golden |
| Classes | `#69CDE1` | 66 | Electric cyan |
| Structs | `#77F8A6` | 86 | Bright mint |
| Interfaces | `#C2AED4` | 61 | Soft lilac |
| Enums | `#8CB6FF` | 61 | Electric blue |
| Type Parameters | `#9DF4F4` | 89 | Ice cyan |
| Tags | `#FA9D81` | 61 | Neon coral; HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#FCC978` | 77 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#7384B8` | 36 | Dracula blue-gray |
| Doc Comments | `#6F78AD` | 31 | Dimmer blue-purple, italic |
| Doc Keywords | `#97869E` | 39 | Muted lilac |
<!-- /apex-palette:neon -->

#### Apex Carbon (Original — Achromatic Dark)
Achromatic dark. Pure graphite surfaces (R=G=B) with hues spread across the wheel so no temperature dominates. Tokens: `design/apex/carbon.json`.

<!-- apex-palette:carbon -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#1F1F1F` | — | Pure gray (R=G=B=31) |
| Sidebar BG | `#272727` | — | Pure gray, raised surface |
| Selection | `#444444` | — | Pure gray (R=G=B) |
| Foreground | `#DBDBDB` | 83 | Light silver (achromatic) |
| Variables | `#DBDBDB` | 83 | Same as foreground |
| Keywords | `#FF94BF` | 61 | Rose pink (signature) |
| Control Flow | `#FAA7BF` | 66 | Lighter rose, italic |
| Strings | `#B1EB88` | 83 | Spring green |
| Functions | `#67CDFB` | 68 | Steel blue |
| Numbers | `#E1C46C` | 70 | Warm sand-gold; also enum members, italic |
| Properties | `#FF9C6A` | 61 | Salmon-coral |
| Parameters | `#A6C68C` | 64 | Eucalyptus sage (shared with decorators) |
| Classes | `#5EF4FE` | 86 | Bright turquoise |
| Structs | `#64E1A5` | 73 | Malachite green |
| Interfaces | `#CDA5F4` | 61 | Amethyst |
| Enums | `#A7B6D8` | 61 | Slate periwinkle |
| Type Parameters | `#5BC7B5` | 61 | Sea green |
| Tags | `#D6ACA0` | 61 | Dusty clay (shared with regexp); HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#A6C68C` | 64 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#868686` | 36 | Pure gray |
| Doc Comments | `#7C7C7C` | 31 | Dimmer pure gray, italic |
| Doc Keywords | `#958A83` | 39 | Near-achromatic sand |
<!-- /apex-palette:carbon -->

#### Apex Pastel (Original — Achromatic Pastels)
Achromatic pastels. Pure gray background (R=G=B) with soft pastel syntax (chroma ceiling 0.09). Low chroma leaves less room between hues, so luminance spread does more of the work and function/method declarations are bold. Tokens: `design/apex/pastel.json`.

<!-- apex-palette:pastel -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#1F1F1F` | — | Pure gray (R=G=B=31) |
| Sidebar BG | `#272727` | — | Pure gray, raised surface |
| Selection | `#424242` | — | Pure gray (R=G=B) |
| Foreground | `#CBC8CA` | 72 | Near-achromatic warm gray |
| Variables | `#CBC8CA` | 72 | Same as foreground |
| Keywords | `#6FC2D2` | 61 | Pastel teal (signature) |
| Control Flow | `#8DE4F2` | 80 | Lighter teal, italic |
| Strings | `#97C094` | 61 | Pastel sage |
| Functions | `#BCADE9` | 61 | Pastel lilac |
| Numbers | `#FDDBB5` | 86 | Pastel peach; also enum members, italic |
| Properties | `#FFD5EC` | 86 | Pastel rose |
| Parameters | `#CCE2A9` | 82 | Pastel chartreuse |
| Classes | `#D7B77D` | 64 | Pastel amber |
| Structs | `#A1D3BB` | 71 | Pastel jade |
| Interfaces | `#E4ABD4` | 65 | Pastel orchid |
| Enums | `#CCC4F5` | 72 | Pastel periwinkle |
| Type Parameters | `#B6B3C3` | 60 | Pastel slate |
| Tags | `#EAA3A3` | 61 | Pastel coral (shared with regexp); HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#CCE2A9` | 82 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#898587` | 36 | Near-achromatic warm gray |
| Doc Comments | `#7D7B7C` | 31 | Dimmer gray, italic |
| Doc Keywords | `#8C8C8C` | 39 | Neutral gray |
<!-- /apex-palette:pastel -->
#### Apex Prime Dark (Original — Flagship)
The flagship, designed from three kinds of evidence: user reviews and issue trackers of the popular themes (comments too dim, near-black with glaring text, one hue dominating, palettes changed after release), professional theme systems (JetBrains Islands, VS Code Dark Modern, GitHub Primer, Flexoki, Radix, Linear) and readability research (APCA, polarity studies, color vision deficiency). Near-neutral graphite editor (OKLCH L 0.22) with the frame one step up, calm keyword contrast, comments and line numbers set above the family floor, and a copper keyword / blue function signature that stays apart for red-green color-blind readers (CVD ΔE 20). Highlights differ by hue: blue selection, teal read access, copper write access, green find. Tokens: `design/apex/prime-dark.json`.

<!-- apex-palette:prime-dark -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#191B1F` | — | Near-neutral graphite (OKLCH L 0.22), between JetBrains Islands and VS Code Dark Modern |
| Sidebar BG | `#202227` | — | Frame one step up from the editor (the Islands model) |
| Selection | `#31415E` | — | Muted azure; comments stay readable when selected (Lc 35) |
| Foreground | `#D8D9DD` | 82 | Near-neutral text, the reference every highlight stands out from |
| Variables | `#D8D9DD` | 82 | Same as foreground |
| Keywords | `#EEA763` | 62 | Copper (signature): calm for the most frequent token, opposite blue functions so the pair survives red-green color blindness |
| Control Flow | `#FEB983` | 72 | Stronger copper, italic |
| Strings | `#9BD588` | 71 | Green, the near-universal string convention |
| Functions | `#85CBFF` | 69 | Clear blue |
| Numbers | `#58F0FE` | 84 | Aqua (JetBrains New UI convention); also enum members, italic |
| Properties | `#F29DDB` | 63 | Orchid |
| Parameters | `#EED072` | 78 | Gold (shared with decorators) |
| Classes | `#B7A9FF` | 60 | Violet |
| Structs | `#8EF3B4` | 85 | Mint |
| Interfaces | `#6AD3C4` | 68 | Teal |
| Enums | `#FFBCC4` | 75 | Blush |
| Type Parameters | `#D8E9B4` | 88 | Citron, apart from classes by hue and lightness |
| Tags | `#FF99A2` | 62 | Coral-red (shared with regexp); HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#EED072` | 78 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#8B96A5` | 44 | Cool gray, set above the family floor so comments read without squinting |
| Doc Comments | `#828C98` | 39 | Dimmer cool gray, italic |
| Doc Keywords | `#B19A81` | 48 | Warm sand |
<!-- /apex-palette:prime-dark -->
#### Apex Prime Light (Original — Flagship, light)
Prime Dark's light sibling: the same role and hue for every token, with lightness and chroma solved separately for a faint cool off-white editor (OKLCH L 0.975), as Solarized, Flexoki and Catppuccin do for their pairs, never by inverting. Core colors sit at Lc 66–86 so a highlight stacked on the selection keeps code readable, yellow and cyan roles become ochre, olive and deep teal, and highlights use bright highlighter bases (green find, cyan read, amber write) that add color without darkening the text. Tokens: `design/apex/prime-light.json`.

<!-- apex-palette:prime-light -->
| Role | Hex | APCA Lc | Notes |
|------|-----|---------|-------|
| Editor BG | `#F5F7FA` | — | Faint cool off-white (OKLCH L 0.975): no pure-white glare, no cream cast |
| Sidebar BG | `#EDEFF4` | — | Frame one step darker than the editor |
| Selection | `#B8CBE3` | — | Soft azure |
| Foreground | `#2F3238` | 94 | Near-neutral charcoal, the reference every highlight stands out from |
| Variables | `#2F3238` | 94 | Same as foreground |
| Keywords | `#A75A00` | 70 | Burnt copper (signature), the same role and hue as the dark variant |
| Control Flow | `#974A00` | 76 | Deeper copper, italic |
| Strings | `#146902` | 78 | Forest green |
| Functions | `#006DAA` | 72 | Deep blue |
| Numbers | `#025760` | 83 | Deep teal (aqua's light counterpart); also enum members, italic |
| Properties | `#AA4993` | 70 | Deep orchid |
| Parameters | `#5F4B00` | 84 | Dark ochre: gold cannot be read on a light background (shared with decorators) |
| Classes | `#745EC1` | 70 | Violet |
| Structs | `#03542E` | 86 | Deep forest |
| Interfaces | `#00766C` | 72 | Deep teal |
| Enums | `#873042` | 83 | Wine (blush's light counterpart) |
| Type Parameters | `#5B7311` | 72 | Olive (citron's light counterpart) |
| Tags | `#BB4355` | 70 | Crimson-coral (shared with regexp); HTML/JSX/Vue/XML tags, CSS element selectors |
| Attributes | `#5F4B00` | 84 | Parameter color: markup attributes, JSX props, CSS class/id selectors |
| Comments | `#858E99` | 56 | Cool gray, readable (Lc 56) yet below every code color |
| Doc Comments | `#8D95A0` | 52 | Lighter cool gray, italic |
| Doc Keywords | `#9A8065` | 60 | Warm sand |
<!-- /apex-palette:prime-light -->

### Apex Theme Family Naming
- **Variants**: Ember (warm), Frost (cool), Steel (neutral), Neon (vibrant), Carbon (achromatic), Pastel (soft, achromatic background), Prime (flagship, a dark and light pair)
- **Dark/light pairs**: a variant that ships both modes adds `Dark` / `Light` to the name: label `Gasrulle - Apex Prime Dark`, file `apex-prime-dark-color-theme.json`, token file `design/apex/prime-dark.json`
- **C# depth**: All Apex themes use the maximum C# semantic depth. There are no lighter tiers, so the names carry no depth suffix (the former `+`/`++` tiers are gone).
- **Labels**: `Gasrulle - Apex {Variant}`
- **File names**: `apex-{variant}-color-theme.json`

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
| Selection | Opaque, hue-matched to the background | 1.6–1.9:1 vs editor BG — see **Apex Design Standard** |
| Hover / highlights | Bright accent/keyword color + alpha overlay | Use `#RRGGBBAA` — see **Overlay & Highlight Color Rules** below |

**Achromatic rule**: If the variant has no color cast, all background channels must satisfy R=G=B (pure gray).

**Color-tinted rule**: Add a subtle hue shift to all backgrounds matching the temperature (e.g., Ember adds warm purple `#1B1C2E`, Frost adds cool blue `#1A1C2A`).

**Light variants**: set `"type": "light"` in the theme file. The stack inverts: an off-white editor (OKLCH L 0.93–0.99), a sidebar one step *darker*, and a selection darker than the editor (1.5–1.8:1). See **Light themes** under the Apex Design Standard.

### Step 3: Derive the Core Syntax Palette
Assign colors to these roles, ensuring they are visually distinct from each other and readable against the editor BG:

| Role | Design guidance |
|------|-----------------|
| **Foreground** | Match temperature. Warm → off-white with warm tint. Cool → blue-white. Achromatic → pure gray. Usually the lightest text (APCA Lc 65–85), so plain identifiers read differently from highlighted tokens. |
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
| **Enums** | Must contrast with other type colors AND keywords (ΔEok ≥ 12 from keywords — pink/rose enums collide with pink/purple keywords). Blue, indigo, or amber work well. |
| **Comments** | Muted gray matching the background temperature. Should be clearly de-emphasized. |
| **Doc Comments** | Dimmed below regular comments (≥ 3 Lc) so documentation recedes behind code, but never below APCA Lc 30. Temperature-tinted gray matching the theme's comment hue family. |
| **Tags** | Markup tags and CSS element selectors. Red/rose family is conventional; must stay distinct (ΔEok) from every core role. See **Language Layer — Specification**. |
| **Attributes** | Use the Parameter color (markup attributes, JSX props, CSS class/id selectors). |
| **Accent** | Usually matches function or keyword color. Used for links, focus borders, buttons. |

### Step 4: Check Against the Design Standard
- Put the palette in the token file and run `npm test`. Every failure names the role, the measured value and the target.
- **Saturation character** (OKLCH chroma ceiling, set with `chromaMax` in the token file when it differs from the default 0.16): vibrant themes up to 0.19 (Neon), standard themes 0.16 (Ember, Frost, Steel, Carbon), pastel themes 0.09 (Pastel).
- **Hue distribution**: For achromatic/neutral variants, distribute hues evenly across the color wheel so no temperature dominates. For temperature-biased variants, cluster syntax hues around the chosen temperature with 1–2 complementary contrast pops (e.g., Frost's warm amber numbers against cool blues).
- **Fixing failures**: raise or lower OKLCH lightness first (it fixes contrast without changing the color's identity), then chroma, and move hue last and by at most ~15°. Readers rely on lightness differences most, and lightness is what survives color vision deficiency.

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
4. Follow the C# depth specification from the section below

### Palette Documentation
Write a one-line design note per role in the token file's `notes` (what the color is and where it comes from, e.g. "Catppuccin mauve (signature)") and a `description` for the theme. Add the palette markers to `CLAUDE.md` and `.github/copilot-instructions.md` and run `npm run docs`.

## C# Semantic Depth — Specification

> *This specification applies to **original (Apex) themes only**. Ported themes follow the source IDE's semantic model. See [Ported Theme Primacy Rule](#color-sources--accuracy).*

Every Apex theme uses the **maximum** C# semantic depth: every type category gets its own color, properties and parameters are distinct from variables, control flow keywords are a brighter italic shade, and static/readonly members are italic. There are no lighter tiers.

| Aspect | Behavior |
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
3. Implement the full `semanticTokenColors` pattern above
4. Keep `semanticHighlighting: true`
5. Implement the full **Language Layer** below

## Language Layer — Specification

> *This specification applies to **original (Apex) themes only**. Ported themes get language-specific colors only where the source IDE's official files define them, and nothing otherwise. See [Ported Theme Primacy Rule](#color-sources--accuracy).*

The C# depth spec covers C#. Most of it already carries over to other languages, because TypeScript/JavaScript, Python (Pylance), Java, Go, Rust and Vue emit the same standard semantic token types (class, interface, enum, parameter, property, variable, function, method). The Language Layer adds what those language servers emit beyond the standard set, and TextMate rules for languages that have no semantic tokens (HTML, CSS/SCSS/Less, JSX markup, Vue templates).

Every color in the layer **reuses an existing palette role**. The only roles added for it are **Tags** and **Attributes**, documented in each Apex palette table. Phase 2 adds no new roles.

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
    // ... C# depth tokens ...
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

`variable.readonly` is upright with an explicit `"fontStyle": ""`, and `variable.readonly:csharp` keeps the C# depth italic. The empty font style is needed because the TypeScript grammar scopes `const` declarations as `variable.other.constant`, which the TextMate rules make italic.

### Tag and Attribute rules
- **Attributes** use the theme's Parameter color (attributes and JSX props are inputs to an element). The audit checks this.
- **Tags** are a core role: APCA Lc 60–90, ΔEok ≥ 8 from every core role, ≥ 10 from attributes, keywords and classes (adjacent in `<div class=…>`, `return <div>`, `<Component>` next to `<div>`), and ≥ 12 / CVD ≥ 5 from plain text. Sharing the regexp color is allowed (they never sit side by side).
- **Other Language Layer neighbors** are held to the side-by-side ΔEok (≥ 10, Pastel ≥ 8): property ↔ string (JSON `"key": "value"`, JS object keys, CSS `content: "…"`), property ↔ number (CSS values such as `display: block` use the number color, Python `self.name`), number ↔ string (escapes and f-string placeholders inside strings), number ↔ function (`self.run()`).

### Source of truth and tests
The full mapping, phase 1 and phase 2, lives in `design/apex/rules.json` → `languageLayer`: each semantic key and each TextMate scope names the palette role it uses (`"attribute"` = the parameter color, `null` = style only). `npm test` fails an Apex theme that lacks an entry or colors it differently from its role, and checks the font style of every entry against `rules.json` → `fontStyle`. `npm run sync` adds any missing entry to a theme file, colored from its tokens, so a new Apex theme gets the whole layer in one step. Because every entry reuses a role, the role's own rules (contrast, chroma, distinctness, color vision) already cover the color; the language-specific neighbors are added to the side-by-side pairs in `scripts/apex-audit.js`.

### Phase 2 coverage: Rust, Go, Java

Token names come from each language server's own manifest or source: rust-analyzer `editors/code/package.json` (`semanticTokenTypes`, `semanticTokenModifiers`, `semanticTokenScopes`), gopls `gopls/doc/features/passive.md` and `gopls/internal/protocol/semtok/semtok.go`, and the Java extension's `package.json`. TextMate scopes come from the Rust, Go and Java grammars that ship with VS Code. Entries that only matter in one language carry a `:rust`, `:go` or `:java` selector so other language servers are not affected.

**`semanticTokenColors`**:

| Key | Role | Why |
|-----|------|-----|
| `lifetime` | Type parameters, italic | `'a` is a generic parameter. rust-analyzer gives it no fallback. |
| `selfKeyword` | Numbers, italic | Same as `this`/`self` in every other language. Its fallback, `keyword`, would make it keyword-colored. |
| `selfTypeKeyword` | Classes | `Self` is a type. |
| `builtinType` | Keywords | `u32`, `str`, `bool` look like C#'s `int`/`string` and match the TextMate primitive rule. Its fallback, `type`, would make them class-colored. |
| `boolean:rust` | Numbers, italic | `true`/`false` match `constant.language` in every language. Its fallback is `keyword`. |
| `const:rust`, `static:rust` | Variables, italic | Like C# `const` (readonly) and `static`. |
| `attribute:rust` | Decorators | `#[derive(…)]`, `#[test]`. Built-in attributes and derives inherit it. |
| `macro:rust`, `macroBang` | Functions | `println!(…)` is called like a function. The `!` keeps the name's color instead of the punctuation color. |
| `formatSpecifier`, `escapeSequence` | Numbers | `{}`/`{:?}` and `\n` use the escape color, like Python f-string placeholders. |
| `union` | Structs | A union is a struct-like type. |
| `*.mutable` | (style only) underline | rust-analyzer's own convention for `mut` bindings. |
| `type.struct:go`, `type.interface:go` | Structs, Interfaces | gopls marks each type name with the kind of its underlying type, so Go gets the C# depth type colors. |
| `type.defaultLibrary:go`, `type.defaultLibrary.interface:go` | Keywords | `int`, `string`, `error`. The second key breaks the tie for `error`. |
| `parameter.receiver:go` | Numbers, italic | The receiver `s` in `func (s *Server)` is Go's `self`. |
| `string.format:go` | Numbers | `%v`, `%d` verbs in format strings. |
| `variable.defaultLibrary:go`, `variable.readonly.defaultLibrary:go` | Numbers, italic | `true`, `false`, `nil`, `iota` are constants. Without these keys the phase 1 built-in rule would make them class-colored. |
| `annotation:java` | Decorators | `@Override`. Its fallback, `type`, would make it class-colored. |
| `annotationMember:java` | Parameters | `value` in `@Mapping(value = "/x")` is a named argument, like Python keyword arguments. |

Java `modifier`, `record` and `recordComponent` fall back to keyword, class and parameter, which is already right.

**TextMate `tokenColors`** (shown before semantic tokens load, and when a language server is off):

| Construct | Scopes | Role |
|-----------|--------|------|
| Rust lifetimes | `entity.name.type.lifetime.rust`, `punctuation.definition.lifetime.rust`, `storage.modifier.lifetime.rust` | Type parameters, italic |
| Format placeholders | `constant.other.placeholder.go`, `meta.interpolation.rust`, `punctuation.definition.interpolation.rust`, `punctuation.section.embedded.rust` | Numbers |
| Java annotation arguments | `constant.other.key.java` | Parameters |
| Java enum constants | `constant.other.enum.java` | Numbers, italic |

Rust attributes (`meta.attribute`), macros (`entity.name.function.macro.rust`), primitives (`storage.type`), `self` and booleans are already covered by the general rules.

**New side-by-side pairs** (ΔEok ≥ 10, Pastel ≥ 8): type parameter ↔ keyword (`&'a mut T`), function ↔ string (`println!("…")`), number ↔ class (`func (s *Server)`), control flow ↔ number (`return true`, `return nil`), decorator ↔ keyword (`@Override public`), decorator ↔ class (`@NotNull String`). Two palettes moved slightly to meet them: Neon control flow `#F8A5D4` → `#FEA6CC` (ΔEok 1.6) and Pastel type parameters `#B1B5C4` → `#B6B3C3` (ΔEok 0.8).

Note: gopls sends semantic tokens only when `"gopls": { "ui.semanticTokens": true }` is set. Without that setting, Go uses the TextMate rules.

### Later phases (not yet implemented)
- **Dockerfile and SQL** TextMate scopes.
- **Phase 3**: JetBrains ports, using only keys from the official scheme files (`expUI_darkScheme.xml` `HTML_*`, `CSS.*`, `JS.*`, `XML_*`, `MARKDOWN_*`, and `python/python-syntax/resources/colorSchemes/Python*.xml`). Visual Studio ports get nothing unless an official source turns up.


## Apex Design System

> *Applies to **original (Apex) themes only**. Ported themes follow their source IDE — see [Ported Theme Primacy Rule](#color-sources--accuracy).*

The Apex themes are driven by a small design system instead of hand-maintained numbers:

| Piece | File | What it holds |
|-------|------|---------------|
| **Design tokens** | `design/apex/{variant}.json` | Every palette role of one theme (surfaces, line numbers, syntax, comments, brackets), plus a one-line design note per role. The single source of truth for each palette. |
| **Rules** | `design/apex/rules.json` | Every threshold of the **Apex Design Standard** below. |
| **Audit** (`npm test`) | `scripts/apex-audit.js` | Checks that each theme file implements its tokens exactly and uses no syntax color outside them (documented extras: `extraSyntaxColors` in `rules.json` or the token file), that the tokens meet every rule, and that the generated docs are current. CI runs it on every pull request. |
| **Sync** (`npm run sync`) | `scripts/apex-sync.js` | Pushes token changes into the theme files: every occurrence of a role's old hex (including `#RRGGBBAA` overlays derived from it) becomes the new hex. |
| **Docs** (`npm run docs`) | `scripts/apex-docs.js` | Regenerates the Apex palette tables in `CLAUDE.md` and `.github/copilot-instructions.md` between `<!-- apex-palette:{variant} -->` markers. |

None of this ships in the VSIX; the extension stays pure JSON.

### Workflow for any Apex color change
1. Edit the role in `design/apex/{variant}.json` (and its note if the meaning changed).
2. `npm run sync` — updates the theme file. It refuses when two roles that share one hex would need to split; change that role's entries in the theme file by hand first, then run sync again.
3. `npm test` — fix every reported rule failure (the message names the role, the measured value and the target).
4. `npm run docs` — refreshes the palette tables.
5. Check the result in VS Code (`F5`) — the audit does not judge taste, overlay tints or workbench colors outside the token list.

Sync replaces a hex everywhere in the file. If a role's old hex was also reused for an unrelated workbench key (for example a line-number gray reused as a button background), review that key after syncing; the audit's workbench text checks catch unreadable results.

### Apex Design Standard

Every number below lives in `design/apex/rules.json` and is enforced by `npm test`.

#### Why APCA instead of WCAG 2 for text
WCAG 2 contrast ratios are unreliable for light text on dark backgrounds: they overstate contrast for dark colors and say nothing about too much contrast. APCA (the candidate contrast method for WCAG 3) models perceived lightness contrast by polarity and is the method its authors recommend for dark mode. Thresholds use APCA's published use-case levels: **Lc 75 minimum / Lc 90 preferred for body text, Lc 60 minimum for other content text, Lc 45 for large or heavy text, Lc 30 absolute minimum for any spot text, Lc 15 ≈ invisible**, and a dark-mode ceiling of about **Lc 90** for small text, beyond which halation (glow around light text, worst with astigmatism) sets in. WCAG 2 ratios are kept only for surface-vs-surface checks (selection visibility), where they still work.

#### Text contrast on the editor background (APCA |Lc|)

| Role | Range | Reasoning |
|------|-------|-----------|
| Foreground, Variables | 65–85 | Most-read text. Between APCA "content" (60) and "body" (75–90) levels; capped at 85, below the halation ceiling, to keep the Apex softness. Popular dark themes sit at 56–80 (One Dark 56, Tokyo Night 74, Dark+ 78, Catppuccin 80). |
| Core syntax: keywords, control flow, strings, functions, numbers, properties, parameters, classes, structs, interfaces, enums, type parameters, tags | 60–90 | APCA content-text minimum. Code tokens are short words read in context, not long paragraphs. |
| Secondary: namespace, operator, punctuation, decorator, regexp, bracket colors | 45–90 | Intentionally receding glyphs; still at APCA's large/heavy-text level. |
| Comments | 35–48 | Above APCA's Lc 30 spot-text floor (old rule allowed ~Lc 20, which APCA treats as near-invisible), capped so comments stay clearly behind code. |
| Doc comments | ≥ 30 and ≥ 3 below comments | Documentation recedes behind regular comments but stays readable prose. |
| Doc keywords | 38–55 and ≥ comments | Tags inside doc comments must stand out of the doc body. |
| Line numbers / active line number | 27–45 / 45–85 | Gutter numbers are spot text: dim but above Lc 15 invisibility (the old values were Lc 10–13). |

Workbench text pairs (sidebar, buttons, badges, inputs, dropdowns, hover and suggest widgets, active tab, terminal, list selection) need **Lc ≥ 60**; secondary text (description text, status bar, inactive tabs) needs **Lc ≥ 30**.

#### Chroma (OKLCH)
- Syntax colors: **C ≤ 0.16** (Neon ≤ 0.19 via `chromaMax` in its token file, Pastel ≤ 0.09). Material Design's dark-theme guidance: saturated colors "vibrate" against dark surfaces and cause eye strain; use lighter, desaturated tones.
- Foreground and variables: **C ≤ 0.03** (near-neutral text).
- Hue and lightness are judged in OKLCH, not HSL. HSL lightness and hue are not perceptually uniform (HSL 50% yellow looks far brighter than 50% blue, and 30° of HSL hue is a small step in greens but a big one in blues).

#### Distinctness (OKLab ΔE, Euclidean ×100)
Text glyphs are tiny marks, and perceived color difference shrinks as mark size shrinks (Szafir, *Modeling Color Difference for Visualization Design*, IEEE VIS 2017). So the minimums are several times the ~2-unit just-noticeable difference measured on large swatches:

| Check | Standard | Low-chroma (Pastel) |
|-------|---------|--------------------|
| Every two core roles (C# depth spec: every type category distinct) | ≥ 8 | ≥ 6 |
| Tokens that sit side by side (keyword↔property, keyword↔function, class↔function, tag↔attribute, parameter↔string, property↔string, property↔number, number↔string, …; full list in `scripts/apex-audit.js`) | ≥ 10 | ≥ 8 |
| Enum ↔ keyword | ≥ 12 | ≥ 12 |
| Highlighted token ↔ plain identifier (variable) | ≥ 12 | ≥ 9 |

This replaces the old "≥30° HSL hue gap" and "≥1.2:1 luminance between adjacent tokens" rules: ΔE accounts for lightness, chroma and hue together, so it catches near-duplicates the hue rule missed (Carbon class vs type parameter was ΔE 0.5 with "different" values) and does not reject pairs that differ strongly in lightness.

#### Color vision deficiency
About 1 in 12 men has a red-green deficiency. After simulating deuteranopia and protanopia (Machado, Oliveira & Fernandes 2009, severity 1.0):
- every highlighted role must stay **ΔE ≥ 5** from plain identifier text (≥ 4 for Pastel), so "is this a keyword or a name?" survives without color vision;
- **keyword ↔ property ≥ 4** — the C# auto-property case (`public static int TotalUsers { get; private set; }`), where a property is surrounded by keywords.

#### Control flow
Same hue family as keywords (≤ 15° OKLCH hue apart) and more contrast (ΔL ≥ 0.02: lighter on a dark theme, darker on a light one). Always italic.

#### Selection
| Check | Target | Reasoning |
|-------|--------|-----------|
| Selection vs editor BG (WCAG) | 1.6–1.9:1 | Popular themes use 1.2–2.0 (Dark+ 1.96). Below ~1.4 selection was reported nearly invisible (Carbon at 1.36). The top is 1.9, not 2.2: find matches, word highlights and diff colors are drawn *over* the selection, and a brighter selection leaves them no room before comments vanish (see **Overlays**). |
| Selection vs sidebar BG (WCAG) | ≥ 1.4:1 | List selection must read as a highlight. |
| Core syntax on selection (APCA) | ≥ 40 | Selected code stays readable. The old bright selections left Ember/Frost/Neon comments at 1.06:1 (invisible) when selected. |
| Foreground / variables on selection | ≥ 45 | |
| Selection foreground on selection | ≥ 55, and at least as light as foreground and variables (as dark, on a light theme) | List text on a selected row. |
| Comments / doc comments / doc keywords on selection | ≥ 20 / 15 / 22 | Comments must not vanish when selected (achromatic themes are most at risk). |

All 10 selection background keys (8 opaque + 2 inactive at `66` alpha) and all 5 selection foreground keys must match the tokens — see **Selection color consistency**.

#### Overlays (highlights under the code)
VS Code paints the editor in this order (`src/vs/editor/browser/view.ts`): background → current-line highlight → **selection** → decorations (find matches, word and selection highlights, diff lines and changed words, merge conflict blocks, bracket match). Decorations sit *on top of* the selection, so selected text inside a diff or a find match shows both colors mixed. That stacked case is where things broke: before these checks, a comment inside a selected find match measured Lc 0 (invisible) in Carbon, and Steel's added and removed diff lines were indistinguishable for red-green color-blind readers (CVD ΔE 0.1).

The audit composites every overlay onto what is beneath it and checks:

| Check | Target |
|-------|--------|
| Visible against what is beneath (OKLab ΔE) | current line 2–8, hover 4, inactive selection 5, diff lines and changed words 5, selection highlight, bracket match and merge content 8, other find matches 10, current find match and peek match 10–12, word highlights and merge headers 12 |
| Code on the overlay (APCA) | the selection text rules: core ≥ 40, text ≥ 45, comments ≥ 20, doc body ≥ 15, doc keywords ≥ 22 |
| Decoration stacked on the selection | selected still ΔE ≥ 8 from unselected; code one APCA step lower than on a single overlay: core ≥ 35, text ≥ 40, comments ≥ 15, doc body ≥ 12, doc keywords ≥ 15 |
| Added ↔ removed (diff lines and changed words), merge current ↔ incoming | ΔE ≥ 6, and ≥ 3 after color-blindness simulation |
| Ordering | inactive selection fainter than the selection, other find matches fainter than the current one, merge content fainter than its header |
| Current find match | `editor.findMatchBorder` at APCA Lc ≥ 45: a fill strong enough to set the current match apart would make the code under it unreadable, so the border does it |
| Alpha | every overlay except the current-line highlight is `#RRGGBBAA`, so the selection and other decorations show through |

Why these numbers: on a dark theme every bit of lightness an overlay adds is taken from the text on it, and the stacked case adds two layers. The single-overlay floors are the selection floors; the stacked floors drop one APCA step because the state is momentary, but stay at or above Lc 12–15, APCA's point of invisibility. Popular themes do not meet this: Dark+'s current find match leaves comments at Lc 11–22, Tokyo Night's at 12, GitHub Dark's at 11.

Diff colors: red and green overlays at 10–20% alpha differ mostly in hue, which red-green color blindness removes. Apex removed lines use a deep red base that tints without lightening, inserted lines a bright green that lightens, so the lightness gap survives. The thresholds are in `rules.json` → `overlays`.

#### Font weight and style
APCA ties contrast to size and weight. Its lookup table (`fontMatrixAscend` in apca-w3 0.1.9, reference font Helvetica/Barlow) gives the smallest font size in px for fluent reading at each level:

| Lc | weight 300 | 400 | 500 | 700 |
|----|-----------|-----|-----|-----|
| 45 | 72 | 42 | 32 | 24 |
| 60 | 42 | 24 | 21 | 16 |
| 75 | 24 | 18 | 16 | 14 |
| 90 | 21 | 16 | 15.5 | 14 |

What follows for Apex:
- **Weight**: at a 14px editor font and weight 400, APCA asks for more contrast than dark mode can give before halation. Code is read token by token, not as fluent prose, so tokens use APCA's content level (Lc 60) and plain text 65–85. The user's font settings still matter: weight 500 or a 15–16px font buys about one APCA level, and thin weights (300 and below) need 1.5–2× the size at the same contrast. The README recommends weight 400–500 and no "Light" font variants.
- **Bold** is a marker, not a readability fix. Paterson & Tinker (1940, 200 readers) found no reading-speed difference between bold and regular; Sheedy et al. (2005) measured a modest 1–10% legibility gain. Apex uses bold only on Markdown bold/headings and, in low-chroma themes, on function and method declarations (landmarks where hue alone cannot separate them).
- **Italic** reads slower than roman in Tinker & Paterson's studies, who advise it for emphasis on short runs, not long passages. Fonts without an italic face get a synthesized slant from VS Code, which distorts letter shapes. Apex keeps italic as a modifier on short tokens (control flow, static, C# readonly, enum members, constants, `self`/`cls`/Go receivers, Rust lifetimes, consts and statics, dunder methods, CSS pseudo-classes). The one underline is rust-analyzer's own marker for mutable bindings (`*.mutable`) and on comments and docs, where it marks prose that is skimmed rather than read as code. Comments are the one place italics run long; that is a deliberate trade, and the README recommends a font with a true italic (Cascadia Code, JetBrains Mono, Fira Code has none).
- `rules.json` → `fontStyle` lists every bold and italic an Apex theme may use (semantic tokens by key, TextMate rules by first scope). A new one fails the audit until it is added there on purpose.

#### Light themes
Apex Prime Light is the first light Apex theme. A theme file with `"type": "light"` is audited with `rules.json` → `profiles.light`, which overrides only what polarity changes. APCA Lc and OKLab ΔE are polarity-neutral by design, so the text minimums, comment levels, distinctness, color-blindness and overlay rules stay the same.

| Rule | Dark | Light | Reasoning |
|------|------|-------|-----------|
| Foreground / variables | Lc 65–85 | Lc 75–100 | Halation is a dark-mode effect, so the ceiling goes; APCA's body-text minimum is 75. Measured: Catppuccin Latte 79, Tokyo Night Day 81, One Light 93, Light Modern 96, GitHub Light 101, Light+ 106. |
| Core / secondary / active line number ceiling | 90 / 90 / 85 | 100 | Same reason. |
| Chroma ceiling | 0.16 | 0.20 | Material's desaturation advice is for dark surfaces. Colors dark enough for Lc 60 on a light background sit at OKLCH L 0.45–0.6, where 0.16 looks muddy. Measured maxima: Tokyo Night Day 0.16, GitHub Light 0.19, One Light 0.21, Latte 0.25, Light+ 0.31. |
| Selection vs editor (WCAG) | 1.6–1.9 | 1.5–1.8 | The same CIELAB lightness step (ΔL* ≈ 16–21); WCAG ratios compress near white. Light+ uses 1.52, Latte 1.38, GitHub Light 1.23. |
| Selection vs sidebar | ≥ 1.4 | ≥ 1.3 | Same step. |
| Sidebar | lighter than editor | darker than editor | Light Modern, GitHub Light, Latte, One Light, Tokyo Night Day and Solarized Light all do this. |
| Editor background | — | OKLCH L 0.93–0.99 | Off-white keeps the Apex softness; pure white is the glare end. Latte 0.958, Solarized 0.974, One Light 0.985, Tokyo Night Day 0.929. |
| Control flow, selection foreground | lighter | darker | "More contrast" in both modes. |
| Comments / doc keywords | Lc 35–48 / 38–55 | Lc 35–58 / 38–62 | The dark cap keeps comments clear of halation, which light backgrounds do not have; on light it left comments at the faint gray users complain about (Nord-style "I have to squint" issues). 58 stays below the core floor of 60, so comments still sit behind code. Measured: One Light 47, Solarized Light 47, Catppuccin Latte 59, IntelliJ Light (New UI) 61, GitHub Light 72, Light+ 75. |

Overlays on a light theme are harder than on a dark one: the selection already darkens code, and a highlight stacked on it darkens it again. What worked for Apex Prime Light:
- **Core colors at Lc ~66–70 or more**, not the floor of 60: the light selection takes about 26 Lc off every color, leaving room for one more layer.
- **Bright, saturated highlighter bases** at OKLCH L ≈ 0.8–0.9 (green find, cyan read access, amber write access, pink-red removed text): they add color without darkening the text much. Violet and mid blue have too little chroma at that lightness to be visible, and darker mid-tone bases leave code under them unreadable when stacked on the selection.
- **Alpha around `50`–`6C`**: above about 50% the selection no longer shows through the highlight (`selectionThrough`).

#### Brackets
Bracket pair colors override token colors on brackets. Each of the six levels must be **ΔE ≥ 6** from every syntax color, levels 1–3 **ΔE ≥ 12** from keywords (C# accessor blocks `{ get; set; }` sit between keywords), and meet the secondary contrast range.

#### Surfaces
Sidebar lighter than editor (darker on a light theme). Achromatic themes (`achromaticSurfaces: true`) keep editor, sidebar and selection at R=G=B.

#### Calibration
Thresholds were checked against Dark+, One Dark Pro, Tokyo Night, Catppuccin Mocha, Dracula and GitHub Dark: the selection range and foreground levels sit inside what those themes use, most of their token-vs-text pairs clear the plain-identifier ΔE bar, and the floors are set where APCA's guidance and the size-dependent color-difference research put them.

#### Sources
- APCA introduction and use-case levels: https://github.com/Myndex/apca-introduction
- APCA dark-mode maximum contrast (Lc −90 small text, −85 large): https://github.com/Myndex/SAPC-APCA/discussions/111
- Material Design dark theme (desaturated colors, dark gray surfaces): https://m2.material.io/design/color/dark-theme
- OKLab / OKLCH perceptual color space: https://bottosson.github.io/posts/oklab/
- Szafir 2017, color difference vs mark size: https://cmci.colorado.edu/visualab/VisColors/
- Machado, Oliveira & Fernandes 2009, CVD simulation: https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html
- APCA font lookup table (weight and size per Lc): `fontMatrixAscend` in the apca-w3 npm package, https://github.com/Myndex/apca-w3
- Tinker, *Legibility of Print* (1963), summarizing Tinker & Paterson on italics: https://en.wikipedia.org/wiki/Miles_Tinker
- Paterson & Tinker 1940 (bold vs regular reading speed) and Sheedy et al. 2005 (bold legibility), as reviewed in a 2018 study of bold print for readers with central vision loss: https://pmc.ncbi.nlm.nih.gov/articles/PMC6287928
- VS Code editor layer order (current line, selection, decorations): https://github.com/microsoft/vscode/blob/main/src/vs/editor/browser/view.ts
- Light theme calibration: Light+, Light Modern, Solarized Light and Quiet Light from microsoft/vscode, Catppuccin Latte (@catppuccin/vscode), GitHub Light (github-vscode-theme), One Light, Tokyo Night Day.

## Change Protocol (Apex)

> *For ported themes, changes must be verified against official source files — see [Ported Theme Primacy Rule](#color-sources--accuracy).*

No color exists in isolation: changing a background changes every contrast on it; changing a syntax color changes its distance to every neighbor and every overlay derived from it. The audit re-checks the whole ripple chain on every run, so the protocol is:

1. Make the change in the token file and run `npm run sync`.
2. Run `npm test` until it passes. Never loosen `rules.json` to make a theme pass without saying so in the PR and updating the reasoning above.
3. Things the audit does **not** check, verify by hand:
   - **Overlays**: highlight overlays use a bright palette color as base with the alpha in the **Alpha guidelines** table (sync keeps the base in step with the role).
   - **Temperature coherence**: tinted themes keep every background in one hue family.
   - **Surface hierarchy beyond sidebar**: Editor BG < Sidebar BG < Input BG in lightness.
   - **Invalid or deprecated keys**: check the VS Code Problems panel.
4. Run `npm run docs` and update `CHANGELOG.md`.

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
2. When updating a theme family (e.g., IntelliJ), add the rule to **all** variants with the appropriate color for each palette
3. Use semantic token colors where VS Code supports them for more precise highlighting
4. Keep scope arrays sorted alphabetically within each rule
5. **Never** add a flat `"comment"` entry to `semanticTokenColors` — it overrides all comment sub-types (including doc comments) with a single color. Instead, rely on TextMate `tokenColors` for comment styling.

### Bold Function/Method Declarations
Themes with low-chroma syntax palettes (every core syntax color at OKLCH C ≤ 0.09, such as Pastel) must use `fontStyle: "bold"` on `function.declaration` and `method.declaration` semantic tokens. At low saturation, hue differences between keywords and function names become hard to perceive — bold provides a secondary visual cue that makes method definitions stand out as landmarks regardless of color proximity.

**When to apply:**
- Required when every core syntax color has OKLCH chroma ≤ 0.09 (the hue channel alone cannot carry the distinction). `npm test` enforces it.
- Not needed for standard-chroma themes (Ember, Frost, Steel, Neon, Carbon), where hue differences are clearly visible

**Scope:** Only `function.declaration` and `method.declaration` in `semanticTokenColors` — not function calls/references (call sites should stay visually subtle), and not TextMate `tokenColors` (no reliable declaration-vs-call scope distinction in TextMate grammars).

**Current themes using bold declarations:** Pastel only.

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
| IntelliJ Dark (New UI) | `#5F826B` | `#67A37C` | Green-tinted (official JetBrains DEFAULT_DOC_COMMENT) |
| IntelliJ Darcula | `#629755` | `#629755` | Green, italic (DEFAULT_DOC_COMMENT) |
| IntelliJ Light (New UI) | `#8C8C8C` | `#999999` | Gray, italic |
| IntelliJ Light (Classic) | `#808080` | `#808080` | Gray, italic + bold tags |
| Rider Dark | `#85C46C` | `#487D34` | Green, italic (Rider DEFAULT_DOC_COMMENT / DEFAULT_DOC_COMMENT_TAG) |
| Rider Light | `#248700` | `#8BC775` | Green, italic (Rider DEFAULT_DOC_COMMENT / DEFAULT_DOC_COMMENT_TAG) |
| Rider Islands Dark | `#85C46C` | `#487D34` | Same as Rider Dark |
| Visual Studio Dark 2019 | `#608B4E` | `#608B4E` | Green (Roslyn VisualStudio2019.xml xml doc comment) |
| Visual Studio Dark 2022 | `#608B4E` | `#608B4E` | Green (Roslyn VisualStudio2019.xml xml doc comment) |
| Visual Studio Dark 2026 | `#608B4E` | `#608B4E` | Green (Roslyn VisualStudio2019.xml xml doc comment) |

Apex doc comment colors are the `comments.docBody` / `comments.docKeyword` tokens in `design/apex/*.json` (Doc Comments / Doc Keywords rows of each Apex palette table).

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

**IntelliJ Dark (New UI):**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#CF8E6D` | Same as keyword (JetBrains doesn't distinguish) |
| `operatorOverloaded` | `#BCBEC4` | Same as operator |
| `stringVerbatim` | `#6AAB73` | Same as string |
| `stringEscapeCharacter` | `#CF8E6D` | JetBrains DEFAULT_VALID_STRING_ESCAPE |
| `preprocessorKeyword` | `#CF8E6D` | Same as keyword |
| `preprocessorText` | `#BCBEC4` | Foreground |
| `excludedCode` | `#808080` | Gray |
| `punctuation` | `#BCBEC4` | Foreground |
| `delegate` | `#BCBEC4` | DEFAULT_CLASS_NAME (same as text) |
| `extensionMethod` | `#56A8F5` | Function color |
| `recordClass` | `#BCBEC4` | DEFAULT_CLASS_NAME (same as text) |
| `recordStruct` | `#BCBEC4` | DEFAULT_CLASS_NAME (same as text) |
| `plainKeyword` | `#CF8E6D` | Same as keyword |
| `field` | `#C77DBB` | DEFAULT_INSTANCE_FIELD |
| `local` | `#BCBEC4` | Foreground |

**IntelliJ Darcula:**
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

**IntelliJ Light (New UI):**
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

**IntelliJ Light (Classic):**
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

**Rider Dark:**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#6C95EB` | Same as keyword (Rider doesn't distinguish) |
| `operatorOverloaded` | `#BDBDBD` | DEFAULT_OPERATION_SIGN |
| `stringVerbatim` | `#C9A26D` | Same as string |
| `stringEscapeCharacter` | `#D688D4` | DEFAULT_VALID_STRING_ESCAPE |
| `preprocessorKeyword` | `#6C95EB` | Same as keyword |
| `preprocessorText` | `#D0D0D0` | TEXT |
| `excludedCode` | `#787878` | ReSharper.INACTIVE_PREPROCESSOR_BRANCH |
| `punctuation` | `#BDBDBD` | DEFAULT_BRACES |
| `delegate` | `#E1BFFF` | ReSharper.DELEGATE_IDENTIFIER |
| `extensionMethod` | `#39CC9B` | ReSharper.EXTENSION_METHOD_IDENTIFIER |
| `recordClass` | `#C191FF` | DEFAULT_CLASS_NAME |
| `recordStruct` | `#E1BFFF` | ReSharper.STRUCT_IDENTIFIER |
| `plainKeyword` | `#6C95EB` | Same as keyword |
| `field` | `#66C3CC` | DEFAULT_INSTANCE_FIELD |
| `local` | `#BDBDBD` | DEFAULT_LOCAL_VARIABLE |

**Rider Islands Dark:** same as Rider Dark.

**Rider Light:**
| Token | Color | Source |
|-------|-------|--------|
| `controlKeyword` | `#0F54D6` | Same as keyword (Rider doesn't distinguish) |
| `operatorOverloaded` | `#383838` | DEFAULT_OPERATION_SIGN |
| `stringVerbatim` | `#8C6C41` | Same as string |
| `stringEscapeCharacter` | `#941290` | DEFAULT_VALID_STRING_ESCAPE |
| `preprocessorKeyword` | `#0F54D6` | Same as keyword |
| `preprocessorText` | `#202020` | TEXT |
| `excludedCode` | `#949494` | ReSharper.INACTIVE_PREPROCESSOR_BRANCH |
| `punctuation` | `#383838` | DEFAULT_BRACES |
| `delegate` | `#300073` | ReSharper.DELEGATE_IDENTIFIER |
| `extensionMethod` | `#00855F` | ReSharper.EXTENSION_METHOD_IDENTIFIER |
| `recordClass` | `#6B2FBA` | DEFAULT_CLASS_NAME |
| `recordStruct` | `#300073` | ReSharper.STRUCT_IDENTIFIER |
| `plainKeyword` | `#0F54D6` | Same as keyword |
| `field` | `#0093A1` | DEFAULT_INSTANCE_FIELD |
| `local` | `#383838` | DEFAULT_LOCAL_VARIABLE |

### When Adding Workbench Colors
1. Look up the VS Code color key in the [Theme Color Reference](https://code.visualstudio.com/api/references/theme-color)
2. Transparency is **required** for overlay/highlight colors (e.g., `editor.wordHighlightBackground` must include alpha like `#RRGGBBAA`)
3. Use the deprecated key checker — prefer `editorIndentGuide.background1` over `editorIndentGuide.background`
4. Add the color to **all** theme files in the same family

### Overlay & Highlight Color Rules

> *These guidelines apply to **original themes only**. For ported themes, see [Ported Theme Primacy Rule](#color-sources--accuracy).*

Overlay/highlight colors are semi-transparent backgrounds layered on top of the editor. The critical rule:

> **Always use a bright, saturated color as the base** (accent, keyword, string color from the palette) with reduced alpha — **never** use a dark/muted color close to the editor background as the base.

A dark base at any alpha is nearly invisible against a dark editor background. A bright base at low alpha produces a clearly visible tinted highlight. Two exceptions: the diff *removed* overlays use a deep red that tints without lightening (so added and removed stay apart for red-green color-blind readers), and light themes use mid-tone bases.

`npm test` decides: it checks every overlay for visibility, for readable code on it, and stacked on the selection (see **Overlays** under the Apex Design Standard). The alphas below are where the six themes landed; pick the alpha the audit accepts.

#### Alpha guidelines by category

| Category | Base color | Alpha range | Notes |
|----------|-----------|------------|-------|
| `editor.selectionBackground` | Opaque selection | No alpha | 1.6–1.9:1 vs editor BG, hue-matched (Apex Design Standard) |
| `editor.selectionHighlightBackground` | Accent | `30` | Same-word occurrences |
| `editor.wordHighlightBackground` | Accent | `35`–`3E` | Read-access highlights |
| `editor.wordHighlightStrongBackground` | Keyword | `35`–`42` | Write-access highlights |
| `editor.findMatchBackground` | String (green) | `2C`–`3D` | Active find match |
| `editor.findMatchBorder` | String (green) | Opaque | Sets the active match apart from the others |
| `editor.findMatchHighlightBackground` | String (green) | `24`–`2E` | Other find matches |
| `editor.hoverHighlightBackground` | Accent | `20` | Hover glow |
| `editorBracketMatch.background` | Accent or keyword | `30` | Bracket pair |
| `peekViewEditor.matchHighlightBackground` | String | `4A`–`50` | Peek match |
| `peekViewResult.matchHighlightBackground` | String | `50` | Peek result match |
| `minimap.findMatchHighlight` | String | `80` | Minimap markers (smaller = needs more opacity) |
| `minimap.selectionHighlight` | Accent | `BB` | Minimap selection |
| `diffEditor.insertedLineBackground` | String (green) | `14`–`24` | Added line |
| `diffEditor.insertedTextBackground` | String (green) | `14`–`1C` | Added characters, on top of the line color |
| `diffEditor.removedLineBackground` | Deep red (`#B71532`-ish) | `2A`–`3E` | Removed line |
| `diffEditor.removedTextBackground` | Deep red | `30`–`32` | Removed characters, on top of the line color |
| `merge.currentContentBackground` | Green | `1D`–`3D` | Merge current |
| `merge.incomingContentBackground` | Accent, or another palette hue where the accent sits too close to the green | `22`–`3E` | Merge incoming |
| `merge.currentHeaderBackground` | Green | `3A`–`50` | Merge current header (stronger than content) |
| `merge.incomingHeaderBackground` | Same base as incoming content | `48`–`56` | Merge incoming header |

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

**Foreground keys** (5 keys — must all use the `surfaces.selectionForeground` token):

| Key |
|-----|
| `list.activeSelectionForeground` |
| `list.focusForeground` |
| `quickInputList.focusForeground` |
| `peekViewResult.selectionForeground` |
| `editorSuggestWidget.selectedForeground` |

> **Selection foreground rule**: the selection foreground is at least as light as the foreground and variable colors and reaches APCA Lc ≥ 55 on the selection background. Usually it is simply the foreground. `npm test` checks the 15 keys and both contrast rules.

### Bracket Pair Colorization Rules

> *These rules apply to **original themes only**. Ported themes should not define bracket colors unless the source IDE specifies them. See [Ported Theme Primacy Rule](#color-sources--accuracy).*

VS Code's bracket pair colorization assigns colors to nested brackets by level. When active (the default), these colors **override** any TextMate `tokenColors` for brackets. This creates a critical collision risk:

> **Never assign a syntax token color to bracket levels 1–3.** Levels 1–3 are the most commonly encountered nesting depths in typical code (class body, method body, control flow blocks). If a bracket level color matches a syntax token color (especially keywords), brackets at that level become visually indistinguishable from the surrounding code.

The most dangerous collision is **keyword color at level 2** — in C#, level 2 brackets include property accessor blocks (`{ get; set; }`), method bodies inside classes, and inner control flow blocks. These are surrounded by keyword-colored tokens, making identical-colored brackets invisible.

#### Rules
1. **Distinct from syntax**: every `editorBracketHighlight.foregroundN` is ΔEok ≥ 6 from every syntax color — near-matches count, not only exact hex matches
2. **Distinct from keywords at levels 1–3**: ΔEok ≥ 12 from the keyword color, since keywords are the most common neighbors of brackets
3. **Readable**: APCA Lc 45–90 on the editor background
4. **Level 1–3 priority**: Levels 1–3 are high-traffic — assign your most visually distinct, non-syntax colors here

`npm test` checks all six levels against all syntax colors.

#### Recommended bracket color strategy
Draw from the palette but **avoid** the keyword, property, and variable/foreground colors:
- Level 1: Numbers or warm accent color
- Level 2: A type color (class, interface, struct) or a color NOT used for any syntax token
- Level 3: Function/method color (less collision risk since brackets rarely sit next to function names)
- Levels 4–6: Remaining palette colors, including keyword if needed

### Packaging
```bash
npm ci
npm run package
```
This validates the themes and produces a `.vsix` file. `npx vsce ls` lists what the VSIX will contain.

### Publishing
Releases go out through CI only — nobody publishes from a local machine and no publishing token exists anywhere.

- **Trigger**: `.github/workflows/publish.yml` runs on every push to `main` that changes `package.json`. It validates, packages, checks both registries, and publishes `package.json`'s version to each registry that does not have it yet. A push that does not change `version` publishes nothing; a run that failed half way can simply be rerun.
- **Release flow**: bump `version` in `package.json`, turn the `[Unreleased]` CHANGELOG entries into user-facing release notes under the new version, check that `README.md` (the store page) describes what ships, open a PR (CI's summary says what the merge will publish), squash-merge.
- **Manual run**: Actions → Publish → Run workflow. `dry_run` (default on) validates and packages only. Publishing only happens from `main`.
- **Visual Studio Marketplace**: `vsce publish --oidc` through the publisher's Trusted Publishing policy (publisher `Gasrulle`, owner `gasrulle`, repository `gasrulle-theme`, workflow `publish.yml`, no environment). Needs `@vscode/vsce` 4.1.0+ and Node 22+ (`.nvmrc` pins 24).
- **Open VSX**: `ovsx publish <vsix> --trusted-publishing` through the extension's trusted publisher (GitHub, `gasrulle/gasrulle-theme`, `publish.yml`, no environment). Runs after the Marketplace step and is skipped if that step fails. Open VSX registers trusted publishers per extension (one each), so the very first version was uploaded by hand at open-vsx.org and the trusted publisher was added afterwards.
- **Do not** rename `publish.yml` (both trust policies name it), add a GitHub environment, or add a `VSCE_PAT`/`OVSX_PAT` secret.
- **No tags**: the `main tag` ruleset blocks tag creation for everyone but admins, so the workflow does not tag releases.

### Other Editors (Open VSX)
The themes are plain `contributes.themes` JSON and work in every VS Code-based editor that installs from Open VSX (VSCodium, Cursor, Windsurf, Eclipse Theia, code-server, Gitpod). Verified 2026-12-19 in code-server 4.151.0 (Code 1.151.0): all 13 themes of that day (the Rider and Apex Prime themes came later) load with the expected editor background and keyword colors and no theme errors. The full C# semantic depth relies on Roslyn semantic tokens from Microsoft's C# extension, which is licensed for Microsoft's VS Code only; elsewhere C# is colored by the TextMate `tokenColors` rules (or by whatever semantic tokens the editor's C# extension emits), so type categories show fewer distinctions.

### Testing
- `npm test` — Apex design-system audit (token fidelity, every Apex Design Standard rule including overlays stacked on the selection, font styles and the light profile, generated docs up to date), ported theme fidelity audit (every ported theme matches its pinned official sources) and UI readability audit (every theme's window text, see **UI Readability**). Needs only Node.js and network access on the first run; no `npm install`.
- Press `F5` in VS Code to launch the Extension Development Host, then select the theme under **File > Preferences > Color Theme**.
