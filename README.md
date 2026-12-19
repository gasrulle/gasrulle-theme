# Gasrulle Theme

A curated **theme pack** for Visual Studio Code — featuring faithfully ported IDE themes and original creations.

![Theme Preview](https://raw.githubusercontent.com/gasrulle/gasrulle-theme/main/theme-hero.gif)

## Currently Included

### IntelliJ Dark (New UI)
The modern JetBrains New UI dark theme (2023+), featuring the refined gray palette, blue accents, and updated syntax highlighting with distinct colors for functions (`#56A8F5`), keywords (`#CF8E6D`), strings (`#6AAB73`), and more.

### IntelliJ Darcula
The classic JetBrains Darcula theme, featuring the iconic warm color palette with golden functions (`#FFC66D`), orange keywords (`#CC7832`), green strings (`#6A8759`), and purple properties (`#9876AA`).

### IntelliJ Light (New UI)
The modern JetBrains New UI light theme, featuring a white editor canvas, cool gray sidebar (`#F7F8FA`), dark title bar (`#27282E`), and refined syntax highlighting with teal functions (`#00627A`), blue keywords (`#0033B3`), green strings (`#067D17`), and purple fields (`#871094`).

Colors sourced from `expUI_light.theme.json` (workbench) and `expUI_lightScheme.xml` (syntax) from the [JetBrains IntelliJ Community Edition](https://github.com/JetBrains/intellij-community) repository (Apache 2.0).

### IntelliJ Light (Classic)
The classic JetBrains IntelliJ light theme, featuring a warm gray panel (`#F2F2F2`), light title bar, bold blue keywords (`#000080`), bold green strings (`#008000`), blue numbers (`#0000FF`), and bold purple fields (`#660E7A`). Uses the "Default" editor scheme with its distinctively bold styling on keywords and strings.

Colors sourced from `intellijlaf.theme.json` (workbench) and `DefaultColorSchemesManager.xml` Default scheme (syntax) from the [JetBrains IntelliJ Community Edition](https://github.com/JetBrains/intellij-community) repository (Apache 2.0).

### Rider Dark
Rider's own default dark color scheme, the one Rider shows out of the box, with its Rider Night window colors: neutral grays (`#262626` editor), blue keywords (`#6C95EB`), tan strings (`#C9A26D`), pink numbers (`#ED94C0`), green methods (`#39CC9B`), teal fields and properties (`#66C3CC`), purple classes and interfaces (`#C191FF`), lighter purple structs, enums and delegates (`#E1BFFF`) and italic green comments (`#85C46C`).

### Rider Light
Rider's own default light color scheme with its Rider Day window colors: blue keywords (`#0F54D6`), brown strings (`#8C6C41`), green methods (`#00855F`), teal fields (`#0093A1`), purple classes (`#6B2FBA`) and italic green comments (`#248700`).

### Rider Islands Dark
Rider's default scheme for JetBrains' new Islands UI: the Rider Dark syntax colors on a deeper `#191A1C` editor, with the window colors of IntelliJ's Islands Dark theme (`#26282B` toolbar, stripe and status bar, `#191A1C` tool windows and tabs). Islands' rounded, floating panels have no VS Code equivalent, so only the colors carry over.

The Rider themes are sourced from `RiderDark.xml` / `RiderLight.xml` and `RiderNight.theme.json` / `RiderDay.theme.json` in the official [JetBrains/rider-theme-pack](https://github.com/JetBrains/rider-theme-pack) repository (Apache 2.0), as bundled with Rider 2025.3. Rider Islands Dark uses `RiderIslandsDark.xml` with IntelliJ's `ManyIslandsDark.theme.json`. The IntelliJ themes above are IntelliJ IDEA's defaults; these are what Rider itself uses.

### Visual Studio Dark 2019
A faithful port of the Visual Studio IDE Dark theme, with key differences from VS Code's built-in Dark+:
- **Type differentiation**: Structs (`#86C691`), interfaces/enums (`#B8D7A3`), and classes (`#4EC9B0`) each have distinct colors
- **Properties as white**: `.Services`, `.Length`, etc. render as plain text (`#DCDCDC`), not variable-blue
- **Namespaces as white**: `using System.Text` shows namespaces in white, not teal
- **`using` keyword in blue**: Treated as a regular keyword (`#569CD6`), not purple
- **VS IDE string color**: Pinkish `#D69D85` instead of orange `#CE9178`
- **Comment color**: VS IDE green `#57A64A` instead of VS Code's `#6A9955`
- **Control flow keywords**: Lavender `#D8A0DF` instead of purple `#C586C0`

Colors sourced from [Roslyn VisualStudio2019.xml](https://github.com/dotnet/roslyn/blob/main/src/VisualStudio/Core/Def/ColorSchemes/VisualStudio2019.xml) (MIT License).

### Visual Studio Dark 2022
The updated VS 2022 shell appearance with identical syntax highlighting to VS 2019. Key visual differences:
- **Unified title bar + activity bar**: Both use `#1F1F1E` for a seamless top chrome (vs `#383838`/`#313131` in 2019)
- **Purple accent indicators**: Active tab top border, activity bar indicator, and panel title border use `#715FE7` (vs blue `#0078D4`)
- **Gray status bar**: `#424242` instead of blue `#007ACC`
- **Updated input fields**: Darker `#333337` background with `#434346` border

Shell colors sourced from the [Microsoft Color Value Reference](https://learn.microsoft.com/en-us/visualstudio/extensibility/ux-guidelines/color-value-reference-for-visual-studio?view=vs-2022) and community references (best effort — no official machine-readable color file exists for VS 2022).

### Visual Studio Dark 2026
The VS 2026 shell appearance built on the Fluent Design System, with identical syntax highlighting to VS 2022/2019. Key visual differences from VS 2022:
- **Darker environment**: `#1C1C1C` environment background (vs `#1F1F1E` in 2022)
- **Editor background**: `#1C1C1C` (vs `#1E1E1E`)
- **Brighter lavender accent**: `#9184EE` for active indicators and focus borders (vs `#715FE7`)
- **Fluent surface hierarchy**: Sidebar/widgets use `#2C2C2C`, tab strip/inputs use `#282828`

Shell colors sourced from VS 2026 Fluent Design System tokens documented in the [Modernize Theme Colors](https://learn.microsoft.com/en-us/visualstudio/extensibility/migration/modernize-theme-colors?view=visualstudio) migration guide. Syntax highlighting identical to VS 2022/2019.

---

### Apex Prime Dark and Apex Prime Light *(the flagship)*
The best of the Apex family in one dark and light pair. Apex Prime was designed from the evidence rather than from taste: what thousands of developers praise and complain about in the most popular themes, how professional teams build their IDE themes (JetBrains Islands, VS Code Dark Modern, GitHub Primer, Flexoki, Linear), and what readability research shows about contrast, dark and light mode, and color blindness.

What that adds up to:
- **Calm, not loud.** A near-neutral graphite editor, not near-black, with soft white text. No neon, no glare, no single color shouting across the screen.
- **A signature that works for everyone.** Copper keywords against clear blue functions. The pair stays apart even for red-green color-blind readers, where the usual purple keywords and blue functions can blur together.
- **Comments you can actually read.** Comments, doc comments and line numbers sit clearly above the faint gray many themes use, while still staying behind your code.
- **Highlights you can tell apart.** Selection is blue, reads of a symbol teal, writes orange and search results green, and code stays readable when they overlap, even inside a selected diff or search match.
- **Inline suggestions don't look like comments.** AI ghost text is lavender and upright, comments are gray and italic.
- **A real light theme, not an inverted dark one.** Prime Light keeps every role in the same hue family, with deeper, richer colors tuned for a soft off-white background: no pure-white glare, no washed-out yellows or cyans, and readable comments.
- Full C# depth and the whole Apex language layer (TypeScript, React, Vue, HTML, CSS, Python, Rust, Go, Java) in both modes.

### Apex Ember
An original "golden standard" dark theme synthesized from the best elements of the most popular community themes. Designed with warm pastels, accessibility research, and maximum C# semantic differentiation.

**Design Philosophy** — what makes this theme special:
- **Night Owl** — Accessibility-first: blue for functions (reading comprehension research), meaningful contrast hierarchy, muted UI chrome
- **Catppuccin** — Warm pastel harmony: soothing colors, balanced saturation, neither too dull nor too bright
- **Tokyo Night** — Semantic sophistication: rich semantic token scoping, intentionally low-contrast UI
- **One Dark Pro** — Clean C# scoping: well-organized type/variable differentiation
- **Dracula** — Vivid accent distinctiveness: every syntax role clearly separated

**Maximum C# Semantic Depth**:
- Every type category has a unique color: classes (teal), structs (sage), interfaces (lavender), enums (flamingo)
- Properties (pink) are distinct from variables (foreground)
- Parameters (amber) are distinct from local variables
- Control flow keywords (italic) stand out from regular keywords
- Static members get italic styling across all categories
- Enum members use italic to distinguish from the enum type

**Apex Theme Family** — seven variants, each with maximum C# semantic depth:
| Variant | Color Temperature | Inspiration | Key Accent |
|---------|------------------|-------------|------------|
| **Ember** | Warm pastels | Catppuccin + Night Owl warmth | warm blue |
| **Frost** | Cool & modern | Tokyo Night blue-tinted | azure |
| **Steel** | Balanced neutral | One Dark Pro balance | clear blue |
| **Neon** | Vibrant & bold | Dracula high energy | vivid purple |
| **Carbon** | Achromatic dark | Pure gray, measured saturation | steel blue |
| **Pastel** | Soft pastel | Achromatic BG, chalky pastels | teal |
| **Prime** (Dark + Light) | Near-neutral graphite / off-white | Research-built flagship | copper and blue |

All of them use **maximum C# semantic depth** — every type category gets a unique color, properties are distinct from variables, parameters are distinct from locals, static members get italic styling.

Beyond C#, every Apex theme also carries a **language layer** for TypeScript/JavaScript, React (JSX/TSX), Vue, HTML, CSS/SCSS/Less and Python: dedicated tag and attribute colors, CSS pseudo-classes, Vue directive shorthands, Python f-string placeholders, docstrings and keyword arguments, plus semantic colors for JS built-ins (`console`, `window`), Vue components and Python `self`/`cls` and dunder methods. TypeScript/JavaScript `const` stays upright; italic readonly variables are kept for C#. Rust, Go and Java are covered too: Rust lifetimes, `self`, built-in types, macros, format specifiers and underlined `mut` bindings; Go struct and interface types, receivers, built-ins and `%v` verbs; Java annotations and their arguments.

Every Apex palette is checked automatically against the **Apex Design Standard**: perceptual (APCA) text contrast with a ceiling against glare, a saturation ceiling for dark backgrounds, minimum perceptual color distance between token types, separation from plain text under red-green color-blindness simulation, and readable text on selections. Details are in [CLAUDE.md](CLAUDE.md#apex-design-system).

### Apex Pastel *(Soft & Chalky)*
An achromatic dark theme with soft, chalky pastel syntax. Pure gray backgrounds (R=G=B) paired with teal keywords, lilac functions, and amber classes — entirely different hue families from Ember. Low chroma throughout (OKLCH C ≤ 0.09), with lightness spread and bold function declarations doing the work hue cannot.
- Keywords in pastel teal, functions in lilac
- Properties in pastel rose, parameters in chartreuse
- Five distinct type colors: classes in amber, structs in jade, interfaces in orchid, enums in periwinkle

### Apex Frost *(Cool & Modern temperature)*
A cool blue-tinted dark theme inspired by Tokyo Night Storm. Sleek and professional with sharp syntax against quiet chrome.
- Keywords in azure blue, functions in cyan
- Properties in teal-green for a cool, functional feel
- Blue-gray comments blend into the cool background

### Apex Steel *(Balanced Neutral)*
A neutral, balanced dark theme inspired by One Dark Pro. Professional clarity without color temperature bias.
- Keywords in purple, functions in blue
- Properties in salmon-rose, the One Dark red lifted for readability
- Neutral gray comments for clean readability

### Apex Neon *(Vibrant & Bold)*
A high-energy dark theme inspired by Dracula. Maximum visual intensity with vivid, saturated colors.
- Keywords in hot pink, functions in neon green
- Properties in warm gold, apart from the golden parameters
- Dracula blue-gray comments stay quiet while neon blazes

### Apex Carbon *(Achromatic Dark)*
The only theme in the family with truly achromatic backgrounds (R=G=B). Pure graphite editor surface with zero color cast — every other Apex theme has blue or purple undertones. Syntax hues are spread evenly across the color wheel for temperature neutrality.
- Keywords in rose pink, functions in steel blue
- Properties in bright salmon, warm and clearly visible
- Pure gray comments — achromatic scaffolding for measured syntax

### Tested for readability
Every Apex theme is checked by an automated test suite before release: contrast of every code color (APCA, the contrast method planned for WCAG 3), color differences between tokens that sit side by side, separation for red-green color-blind readers, and every highlight VS Code draws under your code. That includes the awkward cases: selecting text inside a git diff or a search result still keeps your code and comments readable, and added and removed diff lines stay apart for color-blind readers too.

### Recommended font settings
The Apex themes are tuned for a 14–16px editor font at regular or medium weight (`"editor.fontWeight": "400"` or `"500"`). Thin and "Light" font weights need noticeably more contrast to read comfortably, so avoid them. Comments, doc comments and a few modifiers (control flow, static members) are italic: a font with a real italic face, such as Cascadia Code or JetBrains Mono, reads better than one VS Code has to slant itself.

## Color Palette Comparison

### Ported Themes

| Element        | IntelliJ Dark (New UI) | IntelliJ Darcula | Rider Dark |
|----------------|---------------|---------------|---------------|
| Editor BG      | `#1E1F22`     | `#2B2B2B`     | `#262626`     |
| Sidebar BG     | `#2B2D30`     | `#3C3F41`     | `#2B2B2B`     |
| Foreground     | `#BCBEC4`     | `#A9B7C6`     | `#D0D0D0`     |
| Keywords       | `#CF8E6D`     | `#CC7832`     | `#6C95EB`     |
| Strings        | `#6AAB73`     | `#6A8759`     | `#C9A26D`     |
| Functions      | `#56A8F5`     | `#FFC66D`     | `#39CC9B`     |
| Numbers        | `#2AACB8`     | `#6897BB`     | `#ED94C0`     |
| Properties     | `#C77DBB`     | `#9876AA`     | `#66C3CC`     |
| Comments       | `#7A7E85`     | `#808080`     | `#85C46C`     |
| Annotations    | `#B3AE60`     | `#BBB529`     | `#C191FF`     |
| Accent         | `#3574F0`     | `#4A88C7`     | `#3574F0`     |

Apex palette tables are generated from the design tokens in [`design/apex/`](design/apex/). APCA Lc is the measured text contrast on the editor background.

### Apex Ember (Warm Pastels)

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

### Apex Frost (Cool & Modern)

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

### Apex Steel (Balanced Neutral)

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

### Apex Neon (Vibrant & Bold)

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

### Apex Carbon (Achromatic Dark)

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

### Apex Pastel (Soft & Chalky)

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

### Apex Prime Dark (Flagship)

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

### Apex Prime Light (Flagship)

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

## Credits

JetBrains theme colors sourced from the official [JetBrains IntelliJ Community Edition](https://github.com/JetBrains/intellij-community) repository (Apache 2.0 License).

Rider theme colors sourced from the official [JetBrains Rider UI Theme Pack](https://github.com/JetBrains/rider-theme-pack) repository (Apache 2.0 License).

Visual Studio Dark 2019 theme colors sourced from the [Roslyn VisualStudio2019.xml](https://github.com/dotnet/roslyn/blob/main/src/VisualStudio/Core/Def/ColorSchemes/VisualStudio2019.xml) color scheme (MIT License).

Visual Studio Dark 2022 shell colors sourced from the [Microsoft Color Value Reference](https://learn.microsoft.com/en-us/visualstudio/extensibility/ux-guidelines/color-value-reference-for-visual-studio?view=vs-2022) and community references. Syntax highlighting identical to VS 2019.

## License

[Apache 2.0](LICENSE)
