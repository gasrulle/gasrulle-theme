# Changelog

## [Unreleased]

### Added
- **Apex Prime Dark** and **Apex Prime Light**, the flagship of the Apex family and its first light theme. Designed from user reviews and issue trackers of the popular themes, the methods of professional theme teams (JetBrains Islands, VS Code Dark Modern, GitHub Primer, Flexoki, Linear) and readability research (APCA contrast, dark vs light mode, color blindness). Near-neutral graphite (dark) and faint cool off-white (light) editors, copper keywords against blue functions (apart for red-green color-blind readers too), comments and line numbers readable without squinting, highlights told apart by hue (blue selection, teal/cyan read, orange write, green find), lavender upright ghost text so AI suggestions never look like comments, and the same role hues in both modes with lightness and chroma solved for each background.
- **Apex Language Layer, phase 2: Rust, Go and Java**. Rust (rust-analyzer): lifetimes in the type-parameter color (italic), `self` like `this`, `Self` as a type, built-in types (`u32`, `str`) in the keyword color, `true`/`false` as constants, `const`/`static` italic, attributes in the decorator color, macros in the function color, format specifiers and escapes in the escape color, `union` as a struct, and `mut` bindings underlined (rust-analyzer's convention). Go (gopls): struct and interface types in their own colors, built-in types in the keyword color, receivers like `self`, `%v` verbs in the escape color, `true`/`false`/`nil`/`iota` as constants. Java: annotations in the decorator color, annotation arguments in the parameter color, enum constants italic. Matching TextMate rules for when the language server is off. No new palette colors.
- **Apex Language Layer tests**: the whole Language Layer mapping (phase 1 and 2) now lives in `design/apex/rules.json` → `languageLayer`. `npm test` fails an Apex theme that lacks an entry or colors it differently from its role, and checks six new side-by-side pairs (type parameter/keyword, function/string, number/class, control flow/number, decorator/keyword, decorator/class). `npm run sync` adds missing Language Layer entries to a theme file.
- **Rider Dark** and **Rider Light**: Rider's own default color schemes, ported from the official [JetBrains/rider-theme-pack](https://github.com/JetBrains/rider-theme-pack) (Rider 2025.3). Syntax from `RiderDark.xml` / `RiderLight.xml`, including Rider's C# keys (structs, enums and delegates in their own color, type parameters, namespaces, events, extension methods), and window colors from the Rider Night / Rider Day New UI themes.
- **Rider Islands Dark**: Rider's default scheme for the Islands UI (`RiderIslandsDark.xml`, Rider Dark on `#191A1C`) with the window colors of IntelliJ's Islands Dark theme (`ManyIslandsDark.theme.json`).
- Fidelity audit: `JetBrains/rider-theme-pack` and `intellij-community` branch `253` pinned as sources; the audit resolves UI themes whose `parentTheme` names a theme id (`ExperimentalDark`), source files split across two repositories, and scheme values written with a `#`.
- **Apex overlay tests**: the audit now checks every highlight VS Code paints under code (find matches, word and selection highlights, git diff lines and changed characters, merge conflicts, bracket match, hover, inactive selection, current line). Each must be visible, keep code readable, and keep both true when stacked on a selection (VS Code draws these highlights over the selection). Added vs removed diff lines and merge current vs incoming must stay apart for red-green color-blind readers.
- **Apex font style rules**: every bold and italic an Apex theme uses is listed in the design rules and checked, based on reading research on italics and bold and APCA's font weight table.
- **Apex light theme rules**: a ready light-theme profile (text contrast without the dark-mode ceiling, chroma, selection, sidebar and background lightness), calibrated on eight popular light themes, for when the first light Apex theme arrives.
- README: recommended font settings for the Apex themes.

### Changed
- **Apex light rules**: comments may reach APCA Lc 58 and doc keywords 62 on light themes (dark stays 48 / 55). The dark cap guards against glare that light backgrounds do not have, and on light it forced the faint gray comments users complain about. The docs also record what made highlights work on a light selection.
- **Apex Neon**: control flow `#F8A5D4` → `#FEA6CC` and **Apex Pastel**: type parameters `#B1B5C4` → `#B6B3C3`, small shifts (ΔEok 1.6 and 0.8) so `return true` and Rust `&'a mut` pass the new side-by-side checks.
- **Breaking: the Apex themes drop the "++" suffix**. Every Apex theme has the maximum C# depth now, so the suffix no longer told them apart from anything. If you use one of them, VS Code falls back to its default theme after the update; pick the new name under **Preferences: Color Theme**.
  - Gasrulle - Apex Ember++ → **Gasrulle - Apex Ember**
  - Gasrulle - Apex Frost++ → **Gasrulle - Apex Frost**
  - Gasrulle - Apex Steel++ → **Gasrulle - Apex Steel**
  - Gasrulle - Apex Neon++ → **Gasrulle - Apex Neon**
  - Gasrulle - Apex Carbon++ → **Gasrulle - Apex Carbon**
  - Gasrulle - Apex Pastel++ → **Gasrulle - Apex Pastel**
- Apex theme files renamed to match (`apex-{variant}-color-theme.json`), and the docs call the "++ specification" the C# depth specification.
- IntelliJ theme comments no longer call JetBrains defaults "Rider" behavior.
- **Apex: highlights fixed for selected text**. Selecting text inside a search result, word highlight, git diff or merge conflict could make comments disappear (contrast Lc 0 in Carbon). Highlight strengths were rebalanced in all six themes, the current search match now has a border, and git diffs get their own added/removed line colors with a deep red for removed lines so added and removed stay apart for color-blind readers.
- **Apex Ember, Frost, Neon, Steel**: selection a step darker (`#524892` → `#453C7C`, `#334E9E` → `#2A4186`, `#4C4E7F` → `#40416B`, `#445277` → `#384464`) so highlights drawn on top of it stay readable.
- **Apex Carbon** numbers `#E4BD73` → `#E1C46C`, **Pastel** numbers `#FFDBC2` → `#FDDBB5`, **Steel** numbers `#DCAD6D` → `#E2AA65` and properties `#FF9A87` → `#FF979D`: CSS values (`display: block`), JSON values, Python `self.name` and string escapes now stand apart from the colors next to them.

## [0.12.0] - 2026-12-19

### Changed
- **Breaking: the four JetBrains platform themes are renamed from "Rider" to "IntelliJ"**. They come from `intellij-community`, the schemes IntelliJ IDEA ships by default, not from Rider's own color schemes. If you use one of them, VS Code falls back to its default theme after the update; pick the new name under **Preferences: Color Theme**.
  - Gasrulle - Rider Dark (New UI) → **Gasrulle - IntelliJ Dark (New UI)**
  - Gasrulle - Rider Dark (Darcula) → **Gasrulle - IntelliJ Darcula**
  - Gasrulle - Rider Light (New UI) → **Gasrulle - IntelliJ Light (New UI)**
  - Gasrulle - Rider Light (Classic) → **Gasrulle - IntelliJ Light (Classic)**
- Theme files, port configs and reset skills renamed to match (`intellij-*`).

### Fixed
- **IntelliJ Dark (New UI)**: classes, structs, interfaces, enums, delegates and records `#6FAFBD` → `#BCBEC4`. `#6FAFBD` was Rider's closed-source C# type color; IntelliJ's Dark scheme gives types (`DEFAULT_CLASS_NAME`) the text color. The theme now has no unsourced colors.

## [0.11.0] - 2026-12-19

### Added
- **Apex design system**: one token file per Apex theme (`design/apex/{variant}.json`) holds every palette role with a design note, and `design/apex/rules.json` holds every threshold. Three dev scripts (not shipped in the VSIX): `npm test` audits the themes against their tokens and the rules, `npm run sync` pushes token changes into the theme files (including derived overlays), `npm run docs` regenerates the Apex palette tables in README.md, CLAUDE.md and copilot-instructions.md.
- **Ported theme fidelity audit** (`scripts/ported-audit.js`, part of `npm test`): every ported theme is checked against the official files of the IDE it ports, pinned to a commit in `design/ported/sources.json` (intellij-community, Roslyn, VS Code). Mapped roles must match their source key exactly (JetBrains schemes resolved through `parent_scheme`, `baseAttributes` and the Java fallback keys), and every other color must appear in the sources or be listed under `unsourced` with the reason.
- **CI**: `.github/workflows/apex-design.yml` runs `npm test` on pull requests that touch themes, tokens, scripts or docs.
- **Apex Design Standard** (CLAUDE.md / copilot-instructions.md), replacing the WCAG minimums, HSL hue-gap and luminance-ratio rules with research-backed checks: APCA text contrast with a dark-mode halation ceiling, OKLCH chroma ceilings, OKLab color distance between token types (scaled for small text), separation from plain text under deuteranopia/protanopia simulation, selection visibility and readability, bracket distance, line-number and workbench text contrast. Sources and calibration against Dark+, One Dark Pro, Tokyo Night, Catppuccin, Dracula and GitHub Dark are documented.

### Changed
- **Apex themes (all 6)**: palettes re-tuned with the smallest changes that meet the new standard (lightness first, chroma second, hue by at most 15°). Notable effects:
  - **Selections** in Ember, Frost, Steel and Neon are darker (3.0–3.2:1 → 2.16:1 vs editor). The old selections hid comments completely when selected (APCA Lc 0); comments now stay readable (Lc 21). Carbon and Pastel keep their selections.
  - **Comments** are brighter in every theme (APCA Lc 19–25 → 36; the old values sat below APCA's Lc 30 minimum for any text), with doc comments one step dimmer (Lc 31) and doc keywords above both (Lc 39).
  - **Foreground / variables** are lighter (Lc 59–72 → 72–85) so plain identifiers read differently from highlighted tokens, also with red-green color blindness.
  - **Syntax colors** below APCA Lc 60 were lifted (lowest was Lc 41 in Steel). Steel's keywords and properties change most (One Dark purple and red lifted to `#E598FA` and `#FF9A87`).
  - Near-duplicate roles separated: Carbon class vs type parameter (were 0.5 ΔE apart), string vs struct in several themes, Pastel number vs property and parameter vs class.
  - **Line numbers** brighter (Lc 10–13 → 28; below Lc 15 counts as invisible).
  - Pastel drops its "3-band" luminance scheme: its low band (functions, interfaces, enums at Lc 44) was below the content-text floor.
- **Theme Auditor agent**: runs `npm test` for all metrics and only checks the remaining structural rules by hand.
- Apex README prose no longer repeats hex values; the generated tables are the reference.

### Fixed
- **Ported themes now match their sources** (found by the new fidelity audit):
  - **Rider Dark (New UI)**: editor selection `#2E436E` → `#214283` (the scheme's `SELECTION_BACKGROUND`, inherited from Darcula; list selections keep the UI's `#2E436E`), HTML attribute names `#BCBEC4` → `#BABABA`, input validation borders, find range highlight, terminal ANSI colors from the scheme's console colors.
  - **Rider Dark (Darcula)**: panels, sidebar, tab strip and widgets `#2D2F31` → `#3C3F41` and UI text `#D0D0D0` → `#BBBBBB` (Darcula's `*.background` / `*.foreground`), default button `#4A88C7` → `#365880`, word highlights and find match use the scheme's own colors instead of accent overlays, deleted-line gutter `#BC3F3C` → `#656E76`, seven invented grays and blues replaced by Darcula UI keys, terminal ANSI colors.
  - **Rider Light (New UI)**: HTML tag names `#080808` → `#0033B3` (angle brackets stay text color), inactive title bar text, terminal ANSI colors.
  - **Rider Light (Classic)**: HTML tag names `#000000` → `#000080`, active line number `#787878` → `#999999`, default button `#4083C9` → `#528CC7`, bracket match and find match borders, active link color, terminal ANSI colors.
  - **Visual Studio Dark 2019 / 2022**: TextMate comments `#7A7E85` → `#57A64A`, doc comments `#656A6E` → `#608B4E` and doc tags `#A89888` → `#608B4E` (Rider colors had leaked in). **2026**: TextMate doc tags `#C8C8C8` → `#608B4E`. **All three**: `descriptionForeground` `#9DA0A8` (a Rider gray) → VS Code's default `#CCCCCCB3`.
  - README's Darcula descriptions and comparison column listed colors the theme never used; corrected.
- **Apex Frost++, Steel++**: secondary buttons kept readable after the line-number change (`button.secondaryBackground` stays dark; Frost's secondary button text now uses the variable color, Lc 48 → 73).
- README palette tables had drifted from the theme files (for example Neon and Ember's editor background); they are now generated.

## [0.10.0] - 2026-12-19

### Added
- **Apex themes (all 6)**: Language Layer, phase 1. Language-specific colors for TypeScript/JavaScript, React (JSX/TSX), Vue, HTML, CSS/SCSS/Less and Python, all reusing existing palette roles:
  - HTML character entities (`&amp;`) in the escape/number color; doctype recedes to the operator color.
  - Vue directive shorthands (`:`, `@`, `#`) and `{{ }}` interpolation in the keyword color.
  - CSS pseudo-classes and pseudo-elements in keyword italic; nesting `&` in keyword color; `@keyframes` offsets in number color; SCSS/Less variables in the property color (same as CSS custom properties).
  - Python f-string placeholders and format specs in the escape/number color, docstrings in the doc comment color (italic), keyword arguments at call sites in the parameter color.
  - Semantic tokens: TS/JS built-ins (`variable.defaultLibrary`: `console`, `window`, `document`) in the class color, Vue `component`, Pylance `selfParameter`/`clsParameter` (number italic), `magicFunction` (function italic) and `module` (namespace color).
- **Docs**: New **Language Layer — Specification** section in `CLAUDE.md` and `.github/copilot-instructions.md`; Tags and Attributes added as documented roles in every Apex palette table.

### Changed
- **Apex themes**: Standardized on the ++ (maximum) C# semantic depth only. Removed the base and + tier specifications, scope reduction guides and tier file naming from the project instructions (`CLAUDE.md`, `.github/copilot-instructions.md`) and the theme auditor agent. No theme files change.
- **Apex themes (all 6)**: `variable.readonly` is now italic only in C# (`variable.readonly:csharp`). TypeScript/JavaScript mark every `const` as readonly, which made most variables italic.
- **Apex themes (all 6)**: CSS class and id selectors now use the Attributes (parameter) color, matching HTML attributes. Changes Ember (`#F9E2AF` → `#E5C890`), Neon (`#61E984` → `#EFD090`), Carbon (`#D9B086` → `#A8C98E`) and Pastel (`#D8C890` → `#C7D3B3`); Frost and Steel already used it.

### Fixed
- **Apex Steel++**: Tag color was identical to the property color (`#E06C75`). Tags are now periwinkle `#8579D8` (4.55:1 on editor BG, 2.12:1 vs attributes).
- **Apex Frost++**: Tag color was identical to the enum color (`#F7768E`). Tags are now coral red `#DE6A6A` (5.05:1 on editor BG, 1.36:1 vs attributes, 1.24:1 vs enums).

## [0.9.0] - 2026-04-17

### Added
- **Apex themes (all 6)**: Terminal UI chrome tokens — 18 new `terminal.*` / `terminalCursor.*` / `terminalCommandDecoration.*` / `terminalStickyScroll.*` / `terminalOverviewRuler.*` / `terminalCommandGuide.*` keys per theme. Covers: inactive selection, cursor background, find match highlights + border, command gutter decorations (success/error/default), hover highlight, terminal border, tab active border, initial hint text, drop target, sticky scroll, overview ruler markers, and command guide lines. All colors derived from each theme's existing palette (accent, string, comment, ANSI green/red).

### Fixed
- **Apex Steel++**: Brightened `terminal.ansiBrightBlack` from `#5B6270` (2.72:1) to `#5E6575` (2.85:1) to meet ≥2.75:1 minimum contrast requirement.

## [0.8.0] - 2026-04-09

### Added
- **Rider Light (New UI)**: New ported theme — the modern JetBrains 2023+ New UI light theme. White editor canvas, cool gray sidebar (`#F7F8FA`), dark title bar (`#27282E`), blue accent (`#3574F0`). Syntax: teal functions (`#00627A`), blue keywords (`#0033B3`), green strings (`#067D17`), purple fields (`#871094`), blue numbers (`#1750EB`). Type parameters in teal (`#007E8A`), metadata in olive (`#9E880D`). All 15 Roslyn custom semantic tokens + 10 XML doc comment tokens included.
- **Rider Light (Classic)**: New ported theme — the classic JetBrains IntelliJ light theme. Warm gray panels (`#F2F2F2`), light title bar, blue accent (`#4083C9`). Syntax from the Default scheme: bold blue keywords (`#000080`), bold green strings (`#008000`), blue numbers (`#0000FF`), bold purple fields (`#660E7A`), italic comments (`#808080`). Type parameters in teal (`#20999D`), metadata in olive (`#808000`). All 15 Roslyn custom semantic tokens + 10 XML doc comment tokens included.

## [0.6.8] - 2026-03-27

### Fixed
- **Apex themes (all 6)**: Standardized diff editor overlay alpha to `28` across all themes for consistent diff visibility.

## [0.6.7] - 2026-03-17

### Fixed
- **Apex Carbon++**: Brightened selection background from `#363636` to `#444444` across all 10 selection keys — old selection was nearly invisible (1.36:1 vs editor BG), now 1.69:1. All contrast requirements verified passing.
- **Apex Carbon++**: Increased diff/merge overlay alpha from `30`/`44` to `50`/`66` — inserted/removed text backgrounds were barely distinguishable from editor BG on achromatic surfaces. Effective inserted contrast improved from 1.54:1 to 2.14:1, removed from 1.31:1 to 1.63:1.
- **Apex Pastel++**: Fixed inactive selection consistency bug — `editor.inactiveSelectionBackground` and `list.inactiveSelectionBackground` were using wrong base (`#2C2C2C66`, effective contrast 1.06:1 — invisible) instead of matching active selection base (`#42424266`, effective contrast 1.20:1).
- **Apex Pastel++**: Increased diff/merge overlay alpha from `30`/`44` to `50`/`66` — same achromatic background visibility issue as Carbon++.

## [0.6.6] - 2026-03-12

### Fixed
- **Apex Carbon++**: Adjusted selection background colors for better contrast compliance on achromatic surfaces.

## [0.6.5] - 2026-03-12

### Changed
- Version bump for release.

## [0.6.4] - 2026-03-07

### Changed
- **Apex Frost++**: "Midnight Frost" redesign — shifted theme from "fire and ice" to cohesive frost identity. Pronounced frost tint on all backgrounds (+6-8 blue channel: editor `#1A1D30`, sidebar `#22243A`, inputs `#323548`). Muted warm syntax colors: numbers from hot orange (`#FF9E64`) to peach-sand (`#E8B48A`), parameters from amber (`#E0AF68`) to dim frosted sand (`#BAA478`). Cooled bracket pair colors: level 1 from golden (`#ECCC78`) to frosted sage (`#B8D4C0`), level 3 from copper (`#B07858`) to frosted lavender (`#9890B8`). Brightened comments (`#586390`) to maintain 2.85:1 contrast vs darker BG. Warning UI colors kept amber by convention. All contrast ratios verified passing.

## [0.6.3] - 2026-03-07

### Changed
- **Apex Frost++**: Reduced blue-on-blue saturation across canvas and syntax. Desaturated all background surfaces — editor BG (`#1A1C2A`), sidebar BG (`#222332`), inputs (`#323540`), overlays — from heavy blue tint (S≈38%) to subtle cool tint (S≈24%), so azure blue keywords pop through saturation contrast against the canvas. Neutralized foreground/canvas colors — foreground (`#B0B4C4`), variables (`#C4C8D6`), operators (`#808498`) shifted from blue-tinted to neutral silver. Redistributed structs from cyan (`#89DDFF`) to frosted mint (`#8BD4A0`) to fix 3° hue gap vs classes. Blue syntax roles reduced from 80% to ~40% of palette. All contrast ratios verified passing; surface hierarchy maintained.

## [0.6.2] - 2026-03-06

### Changed
- **Apex Pastel++**: Shifted foreground colors toward achromatic to match pure gray backgrounds. Rose saturation reduced from 7–14% to 1–6% across foreground (`#BEBBBD`), comments (`#6E6A6C`), doc comments (`#5D5B5C`), doc keywords (`#6E6862`), inactive UI (`#535153`). All contrast ratios verified passing.

## [0.6.1] - 2026-03-06

### Changed
- **Apex Pastel++**: Replaced rose-tinted dusk backgrounds with achromatic pure gray (R=G=B). Editor BG `#1F1F1F`, sidebar `#272727`, inputs `#303030`. All foreground/syntax colors unchanged. All contrast ratios verified passing.

## [0.6.0] - 2026-03-06

### Added
- **Visual Studio Dark 2026**: Ported theme — VS 2026 shell appearance with Fluent Design System tokens. Darker environment (#1C1C1C), brighter lavender accent (#9184EE), unified surface hierarchy. Syntax highlighting identical to VS 2022/2019.

## [0.5.1] - 2026-03-04

### Changed
- **Apex Pastel++**, **Apex Steel++**: Refined background, border, and highlight color values for improved visual consistency and readability.

## [0.5.0] - 2026-02-22

### Added
- **Visual Studio Dark 2022**: New ported theme — VS 2022 shell appearance with identical syntax to VS 2019. Unified title bar + activity bar (`#1F1F1E`), purple accent indicators (`#715FE7`), gray status bar (`#424242`), updated input field colors. Shell colors sourced from Microsoft Color Value Reference and community references (best effort — no official machine-readable VS 2022 color file exists).
- **Apex Pastel++**: New original theme — rose-tinted dark pastel (Dusk direction) with 3-band WCAG luminance strategy. Rose background (`#170E11`, H≈340°) with teal keywords (`#8CBDC6`), lilac functions (`#AA8BC1`), amber classes (`#D5CFB5`), sage strings (`#97BF93`), salmon numbers (`#DECBC4`), rose properties (`#E2C8CF`), chartreuse parameters (`#C7D3B3`). Five distinct type colors: amber classes, jade structs, orchid interfaces, periwinkle enums. Full ++ tier C# semantic depth with XML doc comment support. All syntax tokens S≤36% (strict pastel).
- **Apex Pastel++**: Bold `function.declaration` and `method.declaration` semantic tokens — compensates for low-saturation keyword↔function hue similarity at S≤36%
- **Bold Declaration Rule**: New project rule — themes with all-pastel syntax (S≤40%) must use bold on function/method declarations to provide a secondary visual cue beyond color

## [0.4.10] - 2026-02-20

### Added
- **Rider Dark (New UI)**: C# XML doc comment semantic tokens (`xmlDocCommentText`, `xmlDocCommentDelimiter`, `xmlDocCommentName`, `xmlDocCommentAttributeName`, `xmlDocCommentAttributeQuotes`, `xmlDocCommentAttributeValue`, `xmlDocCommentCDataSection`, `xmlDocCommentEntityReference`, `xmlDocCommentProcessingInstruction`, `xmlDocCommentComment`) using official JetBrains colors (`#5F826B` / `#67A37C`)
- **Rider Dark (New UI)**: `newOperator` semantic token (`#CF8E6D`) and `event` semantic token (`#C77DBB`) sourced from official JetBrains syntax scheme
- **Rider Dark (New UI)**: `editorSuggestWidget.selectedForeground` set to `#DFE1E5` (JetBrains Gray12)
- **Ported Theme Primacy Rule**: New rule in copilot-instructions establishing that ported themes always follow the original creator's design — project-specific rules (bracket colors, overlay alphas, depth tiers, etc.) apply only to original themes

### Changed
- Scoped 6 sections in copilot-instructions to "original themes only": Overlay & Highlight Color Rules, Selection Color Consistency, Bracket Pair Colorization Rules, Minimum Contrast Requirements, C# Semantic Depth Tiers, Holistic Change Protocol
- Updated Rider Dark (New UI) reset skill (`SKILL.md` and reference JSON) to reflect verified faithful state with official JetBrains source provenance
- Fixed Rider Dark (New UI) doc comment palette in copilot-instructions from incorrect values to official `#5F826B` / `#67A37C`

### Removed
- **Rider Dark (New UI)**: Removed flat `"comment"` entry from `semanticTokenColors` — it was overriding all comment sub-types (including doc comments) with a single color

## [0.4.9] - 2026-02-19

### Fixed
- **Apex Neon++**: Changed enum color from `#FF6E6E` (neon coral) to `#718BF4` (electric blue) — the old color collided with the hot pink keyword color (`#FF79C6`), violating the ≥45° hue gap requirement
- **Apex Carbon++**: Changed enum color from `#D48C94` (garnet) to `#8A8EC8` (slate indigo) — the old color collided with the dusty rose keyword color (`#E68CA5`)

### Added
- Minimum hue gap rule (≥30° between all syntax roles, ≥45° for enum vs keyword) in copilot-instructions palette methodology
- Inter-token luminance contrast rule (≥1.2:1 for commonly adjacent syntax roles) in copilot-instructions
- Bracket pair colorization rules section in copilot-instructions with collision avoidance guidelines

## [0.4.8] - 2026-02-19

### Fixed
- **Bracket pair colorization**: Moved keyword color from bracket level 2 to level 5/6 across all five Apex themes — level 2 brackets (property accessors, inner blocks) were previously identical to keyword-colored tokens, making them invisible in lines like `{ get; private set; }`
- **Apex Carbon++ property visibility**: Changed property color from `#DB9685` (salmon) to `#E8A898` (bright salmon) — the old color had a 1.01:1 contrast ratio against keywords, making properties nearly indistinguishable in keyword-heavy lines

## [0.4.7] - 2026-02-16

### Changed
- Adjusted foreground colors across Apex Frost++, Apex Neon++, Apex Steel++, and Rider Dark (Darcula) for improved readability and visual harmony
- Updated `editorCodeLens`, tab, breadcrumb, and other UI element colors for consistency

## [0.4.6] - 2026-02-15

### Added
- Reset skills for all three ported themes (Rider Dark New UI, Rider Dark Darcula, Visual Studio Dark 2019) with original reference theme files for easy restoration to initial state

## [0.4.5] - 2026-02-15

### Changed
- Overhauled selection background colors across Apex Carbon++, Apex Ember++, Apex Frost++, Apex Neon++, and Apex Steel++ for improved visibility and consistency
- Updated inactive selection and related UI properties to match new selection scheme

### Removed
- Cleaned up misplaced icon file from root directory

## [0.4.4] - 2026-02-15

### Changed
- Refined color values across all five Apex themes for improved visibility and contrast consistency
- Updated doc comment color guidelines in copilot instructions

## [0.4.3] - 2026-02-15

### Changed
- Adjusted Apex Carbon++ color values for improved visibility and consistency

## [0.4.2] - 2026-02-14

### Changed
- Major color value overhaul across all five Apex themes to enhance visual consistency and readability
- Apex Carbon++ received the largest rework (~500 lines) for better UI cohesion
- Updated palette documentation in copilot instructions to reflect new color values

## [0.4.1] - 2026-02-14

### Added
- **C# XML Doc Comment support** across all 8 themes via Roslyn custom semantic tokens
  - Styled `xmlDocCommentText`, `xmlDocCommentDelimiter`, `xmlDocCommentName`, `xmlDocCommentAttributeName`, `xmlDocCommentAttributeQuotes`, `xmlDocCommentAttributeValue`, and more
  - Dimmed doc body text with italic styling, warm sand doc keywords for tag names
  - Each theme uses temperature-matched doc comment colors (see palette tables)
- Refined doc comment colors for improved visibility across all themes
- Updated extension icon

## [0.4.0] - 2026-02-13

### Added
- **Apex Carbon++** — Achromatic dark theme with pure gray backgrounds and measured syntax
  - First Apex variant with truly achromatic backgrounds (R=G=B, zero color tint)
  - Measured saturation (25–54%) syntax palette with evenly distributed hues
  - Dusty rose keywords, steel blue functions, copper properties, sage green strings
  - Pure gray foreground tiers — comments, operators, variables all achromatic
  - Maximum C# semantic depth (++) with full workbench, syntax, and semantic token coverage

## [0.3.0] - 2026-02-13

### Added
- **Apex Frost++** — Cool blue-tinted dark theme inspired by Tokyo Night Storm
  - Azure blue keywords, cyan functions, teal-green properties
  - Cool blue-gray comments, sky blue structs, lavender interfaces
- **Apex Steel++** — Neutral balanced dark theme inspired by One Dark Pro
  - Purple keywords, clear blue functions, red-rose properties
  - Neutral gray comments, balanced green structs, soft lavender interfaces
- **Apex Neon++** — Vibrant high-energy dark theme inspired by Dracula
  - Hot pink keywords, neon green functions, bright orange properties
  - Dracula blue-gray comments, electric cyan classes, vivid coral enums
- All three new themes include maximum C# semantic depth (++) with full workbench, syntax, and semantic token coverage

## [0.2.0] - 2026-02-13

### Added
- **Apex Ember++** — Dark theme with warm pastel palette
  - Synthesized from best elements of Night Owl, Catppuccin, Tokyo Night, One Dark Pro, and Dracula
  - Maximum C# semantic differentiation: unique colors for classes, structs, interfaces, enums, properties, parameters
  - Accessibility-informed design: blue for reading comprehension, meaningful contrast hierarchy
  - Warm purple-tinted backgrounds, italic control flow keywords, italic static modifiers
  - Full workbench, syntax, and semantic token coverage
  - First theme in the Apex family (Ember/Frost/Steel/Neon)

## [0.1.0] - 2026-02-13

### Added
- Initial release
- **Rider Dark (New UI)** — JetBrains New UI dark theme (2023+)
- **Rider Dark (Darcula)** — Classic JetBrains Darcula dark theme
- **Visual Studio Dark 2019** — Faithful port of the VS IDE Dark theme with type differentiation (struct/interface/enum), properties/namespaces as white text, VS IDE string/comment colors, and more
- Full workbench color customization for both themes
- Syntax highlighting for: C#, TypeScript, JavaScript, Python, Java, HTML, CSS, JSON, YAML, Markdown, Shell/Bash, Regular Expressions
- Semantic token colors for enhanced highlighting
- Terminal ANSI color schemes for both themes
