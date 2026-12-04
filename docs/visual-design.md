# Codex V2 — Editorial Renaissance

The institutional identity belongs to Codex (obsidian, wine, platinum). A story's identity comes only from its published Writer visuals and isolated custom landing. Legacy theme keys are retained for data compatibility, not used by the rendering engine. Unconfigured fields use neutral defaults. No author HTML/CSS is removed.

- Library shell is mounted explicitly by institutional pages.
- Story cards use a bounded, declarative design with four standard layouts and an advanced 12×12 custom grid with individual element position, scale, alignment, color, opacity and layering; no arbitrary CSS or iframes in catalog.
- Story landing retains the existing sandbox and navigation bridge.
- All chapters use a shared reader, with explicit scroll containment and published palette.
- Catalog and chapter payloads exclude landing HTML/CSS.
- Validate CSS isolation, keyboard navigation, mobile layout, catalog errors and long reading sessions before production.
- Author-level legacy theme migration: inspect existing works, set explicit Writer colors if needed, then republish. No bulk mutation of author records is performed.

## Institutional hero: Victorian engraving
Wine is the dominant chromatic field; graphite supports depth and platinum defines legibility. The hero uses static damask, symmetric engraved corners, an ornate heraldic register and editorial typography. Ornamentation is isolated in Home.module.css and decorative SVGs, without pointer tracking, continuous animation or filters. Narrative cards, published palettes and story routes remain independent.

The institutional hero uses a dark blackened-wine field (#180710, #300a1c), localized wine highlights (#65132f), antique platinum engravings and a visible damask. Avoid large bright crimson fields and warm gold; retain the ornamental density and readable foreground contrast.

## Institutional continuity and branding
The public library is named The Darkest Advance — The Codex. The hero, navigation, institutional surfaces, catalog toolbar, archive sections and footer share blackened wine, antique platinum engraving, and dark damask. Story entries have an external institutional frame only; the inner Writer card remains unchanged, including custom grid, colors, typography and artwork. All story pages and readers retain their existing scope.

Gothic revival refinement: replace festive-looking foliage, crown and ribbon with pointed arches, architectural tracery, and an engraved stone-like plaque. Institutional metals are neutral aged silver and the wine is a darker oxblood hue. Remove repetitive archive labels from story frames; preserve their Writer content.

## Institutional rune
The supplied six-path Darkest Advance rune replaces the typographic D across CodexSeal, hero, masthead, navigation, footer, reader returns and favicon. The ceremonial variant adds thin angular engraved metal lines and a red oxblood gradient without changing the original rune paths. The mini variant prioritizes small-size contrast. No narrative palette or custom author asset is modified. No SVG blur or animated filters are used.

## Catalog bookplates
Undesigned story cards use a compact institutional oxblood bookplate with actual cover/hero art when available, otherwise a Gothic engraved title initial. This fallback is catalog-only and applies only when there is no explicit Writer card design or visual override. Missing descriptions are not filled with invented text. The surrounding redundant frames are removed; Writer cards retain their own borders, radius, grid, typography and colors. Neutral reader and landing defaults remain unchanged.

Card contrast refinement: black obsidian surfaces, neutral silver edge highlights, and restrained oxblood spine marks contrast against the surrounding wine library. Unspecified Writer card surface colors inherit dark catalog-only defaults; explicit author colors and reader defaults remain unchanged.

The hero emblem is decorative, not an interactive register. The redundant register button, plaque and client state are removed; the archive and library links remain functional and the count remains visible in the masthead.

## Default story landing
The default story route uses a scoped editorial cover, architectural bookplate when cover art is absent, actual published metadata, a first-chapter link only when chapters exist, and a compact chapter index or clear empty state. Missing landing palette fields inherit obsidian and oxblood defaults; explicit Writer values remain authoritative. Custom HTML/CSS sandbox and reader tokens are unchanged.

Default folios with no authored visual overrides now share the institutional LibraryShell (navigation, footer, dark wine background), engraved Gothic hero frame, patterned wine field, obsidian bookplate and chapter panels. Writer-authored visual profiles keep their independent shell and palette; card composition alone is not a landing override. Custom HTML/CSS and chapter reader remain isolated.

## Chapter reader
Default unstyled chapters use obsidian manuscript surfaces, a restrained oxblood rail, engraved dividers and serif body typography. Authored fonts and palette values remain authoritative; custom readers retain their colors. Reading width is bounded to 55/68/82ch according to Writer's narrow/standard/wide settings and the existing maximum widths. The bounded scroll region stays keyboard accessible; mobile navigation is compact and no global navbar/footer is injected. No narrative content or MDX parsing changes.

## Writer Reader Design
Chapter endpoint returns optional effective ReaderDesign only. Structured controls override palette, body font, typography, line width, rail, ornament and drop cap. Custom reader HTML/CSS runs in an isolated no-script iframe, with React portal of the original safe RemoteMdx tree into a single required content slot. Standard reading remains available via an external toggle, including while loading or on missing mount. No manuscript or landing CSS is shared with the custom frame. No site-global overrides.

Reader CSS-only mode: a shared generated template exposes stable reader selectors and visual tokens inside the existing no-script iframe; author CSS does not reach institutional controls or other pages. The normal reader is still available via the outer toggle. Standard mode ignores stored CSS and HTML mode retains its own markup.
