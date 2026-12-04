import type { CSSProperties } from "react";


export type StoryStatus = "ongoing" | "completed" | "hiatus";
export type StoryReaderWidth = "narrow" | "standard" | "wide";

export interface StoryProfile {
  subtitle: string;
  authorName: string;
  status: StoryStatus;
  language: string;
  genres: string[];
  tags: string[];
  contentRating: string | null;
}

export interface StoryAssets {
  coverImageUrl: string | null;
  heroImageUrl: string | null;
  logoImageUrl: string | null;
}

export const STORY_CARD_SLOTS = ["art", "logo", "title", "subtitle", "description", "metadata", "genres", "action", "ornament"] as const;
export type StoryCardSlotKey = typeof STORY_CARD_SLOTS[number];
export interface StoryCardSlot {
  key: StoryCardSlotKey; x: number; y: number; w: number; h: number;
  align: "start" | "center" | "end"; size: number; color: string | null; background: string | null;
  opacity: number; fit: "cover" | "contain"; layer: number;
}
export interface StoryCardGrid { minHeight: number; gap: number; padding: number; slots: StoryCardSlot[]; }
export function normalizeStoryCardGrid(value: unknown): StoryCardGrid {
  const v = isRecord(value) ? value : {};
  const bound = (n: unknown, min: number, max: number, fallback: number) => typeof n === "number" && Number.isFinite(n) ? Math.round(Math.min(max,Math.max(min,n))) : fallback;
  const hex = (n: unknown) => typeof n === "string" && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(n) ? n : null;
  const starter = [{key:"art",x:1,y:1,w:12,h:5},{key:"title",x:1,y:6,w:12,h:2,size:28},{key:"description",x:1,y:8,w:12,h:3},{key:"action",x:1,y:11,w:12,h:2}];
  const slots: StoryCardSlot[] = [];
  for (const s of (Array.isArray(v.slots) ? v.slots : starter).slice(0,9)) {
    if (!isRecord(s) || !STORY_CARD_SLOTS.includes(s.key as StoryCardSlotKey) || slots.some(slot=>slot.key===s.key)) continue;
    const x=bound(s.x,1,12,1), y=bound(s.y,1,12,1);
    slots.push({key:s.key as StoryCardSlotKey,x,y,w:bound(s.w,1,13-x,13-x),h:bound(s.h,1,13-y,1),
      align:s.align==="center"||s.align==="end"?s.align:"start",size:bound(s.size,10,64,16),color:hex(s.color),background:hex(s.background),
      opacity:typeof s.opacity==="number"&&Number.isFinite(s.opacity)?Math.min(1,Math.max(0,s.opacity)):1,
      fit:s.fit==="contain"?"contain":"cover",layer:bound(s.layer,0,9,0)});
  }
  return {minHeight:bound(v.minHeight,180,720,380),gap:bound(v.gap,0,24,8),padding:bound(v.padding,0,40,16),slots};
}

export interface StoryCardDesign {
  grid?: StoryCardGrid;
  composition: "editorial" | "poster" | "split" | "minimal" | "custom";
  alignment: "start" | "center" | "end";
  image: "cover" | "hero" | "none";
  imageOpacity: number;
  radius: number;
  showDescription: boolean;
  showMetadata: boolean;
  showLogo: boolean;
  actionLabel: string;
}

export function normalizeStoryCardDesign(value: unknown): StoryCardDesign {
  const v = isRecord(value) ? value : {};
  const number = (n: unknown, fallback: number, max: number) =>
    typeof n === "number" && Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : fallback;
  return {
    composition: v.composition === "poster" || v.composition === "split" || v.composition === "minimal" || v.composition === "custom" ? v.composition : "editorial",
    ...(v.composition === "custom" || v.grid !== undefined ? {grid: normalizeStoryCardGrid(v.grid)} : {}),
    alignment: v.alignment === "center" || v.alignment === "end" ? v.alignment : "start",
    image: v.image === "hero" || v.image === "none" ? v.image : "cover",
    imageOpacity: number(v.imageOpacity, 0.75, 1),
    radius: number(v.radius, 12, 40),
    showDescription: v.showDescription !== false,
    showMetadata: v.showMetadata !== false,
    showLogo: v.showLogo !== false,
    actionLabel: normalizeText(v.actionLabel).slice(0, 60) || "Abrir obra",
  };
}

export interface StoryVisuals {
  text?: string | null;
  muted?: string | null;
  cardDesign?: StoryCardDesign;
  accent: string | null;
  accentSoft: string | null;
  background: string | null;
  panel: string | null;
  displayFontKey: string | null;
  bodyFontKey: string | null;
  ornamentKey: string | null;
  textureKey: string | null;
  readerWidth: StoryReaderWidth;
}

type StoryVisualStyle = CSSProperties & {
  "--story-bg"?: string;
  "--story-panel"?: string;
  "--story-text"?: string;
  "--story-muted"?: string;
  "--story-accent"?: string;
  "--story-accent-soft"?: string;
  "--story-display-font"?: string;
  "--story-body-font"?: string;
  "--story-reader-width"?: string;
};

const FONT_REGISTRY = {
  serif: 'Georgia, "Times New Roman", serif',
  sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
} as const;

const TEXTURE_CLASS_REGISTRY = {
  none: "",
  grain: "story-texture-grain",
  paper: "story-texture-paper",
  scanlines: "story-texture-scanlines",
} as const;

const ORNAMENT_REGISTRY = {
  section: "§",
  diamond: "◆",
  star: "✦",
  none: "",
} as const;

const READER_WIDTH_REGISTRY: Record<StoryReaderWidth, string> = {
  narrow: "44rem",
  standard: "56rem",
  wide: "68rem",
};

const HEX_COLOR_PATTERN = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function normalizeText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeOptionalText(value: unknown) {
  const normalized = normalizeText(value);
  return normalized ? normalized : null;
}

function normalizeStringList(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return Array.from(
    new Set(
      value
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );
}

function normalizeStoryStatus(value: unknown): StoryStatus {
  switch (value) {
    case "completed":
    case "hiatus":
    case "ongoing":
      return value;
    default:
      return "ongoing";
  }
}

function normalizeReaderWidth(value: unknown): StoryReaderWidth {
  switch (value) {
    case "narrow":
    case "wide":
    case "standard":
      return value;
    default:
      return "standard";
  }
}

export function createDefaultStoryProfile(): StoryProfile {
  return {
    subtitle: "",
    authorName: "",
    status: "ongoing",
    language: "es",
    genres: [],
    tags: [],
    contentRating: null,
  };
}

export function createDefaultStoryAssets(): StoryAssets {
  return {
    coverImageUrl: null,
    heroImageUrl: null,
    logoImageUrl: null,
  };
}

export function createDefaultStoryVisuals(): StoryVisuals {
  return {
    accent: null,
    accentSoft: null,
    background: null,
    panel: null,
    displayFontKey: null,
    bodyFontKey: null,
    ornamentKey: null,
    textureKey: null,
    readerWidth: "standard",
  };
}

export function normalizeStoryProfile(value: unknown): StoryProfile {
  if (!isRecord(value)) {
    return createDefaultStoryProfile();
  }

  return {
    subtitle: normalizeText(value.subtitle),
    authorName: normalizeText(value.authorName),
    status: normalizeStoryStatus(value.status),
    language: normalizeText(value.language) || "es",
    genres: normalizeStringList(value.genres),
    tags: normalizeStringList(value.tags),
    contentRating: normalizeOptionalText(value.contentRating),
  };
}

export function normalizeStoryAssets(value: unknown): StoryAssets {
  if (!isRecord(value)) {
    return createDefaultStoryAssets();
  }

  return {
    coverImageUrl: normalizeOptionalText(value.coverImageUrl),
    heroImageUrl: normalizeOptionalText(value.heroImageUrl),
    logoImageUrl: normalizeOptionalText(value.logoImageUrl),
  };
}

export function normalizeStoryVisuals(value: unknown): StoryVisuals {
  if (!isRecord(value)) {
    return createDefaultStoryVisuals();
  }

  return {
    accent: normalizeOptionalText(value.accent),
    accentSoft: normalizeOptionalText(value.accentSoft),
    background: normalizeOptionalText(value.background),
    panel: normalizeOptionalText(value.panel),
    displayFontKey: normalizeOptionalText(value.displayFontKey),
    bodyFontKey: normalizeOptionalText(value.bodyFontKey),
    ornamentKey: normalizeOptionalText(value.ornamentKey),
    textureKey: normalizeOptionalText(value.textureKey),
    text: normalizeOptionalText(value.text),
    muted: normalizeOptionalText(value.muted),
    ...(isRecord(value.cardDesign) ? { cardDesign: normalizeStoryCardDesign(value.cardDesign) } : {}),
    readerWidth: normalizeReaderWidth(value.readerWidth),
  };
}

function resolveSafeHexColor(value: string | null) {
  if (!value || !HEX_COLOR_PATTERN.test(value)) {
    return undefined;
  }

  return value;
}

function resolveFontFamily(key: string | null) {
  if (!key || !Object.hasOwn(FONT_REGISTRY, key)) {
    return undefined;
  }

  return FONT_REGISTRY[key as keyof typeof FONT_REGISTRY];
}

export function getStoryVisualStyle(
  visuals: StoryVisuals,
): StoryVisualStyle {

  const style: StoryVisualStyle = {
    "--story-bg": "#101116",
    "--story-panel": "#191a20",
    "--story-text": "#f1f1f1",
    "--story-muted": "#b5b5bd",
    "--story-accent": "#a4a6b2",
    "--story-accent-soft": "#d4d4dc",
    "--story-reader-width": READER_WIDTH_REGISTRY[visuals.readerWidth],
  };

  const background = resolveSafeHexColor(visuals.background);
  const panel = resolveSafeHexColor(visuals.panel);
  const accent = resolveSafeHexColor(visuals.accent);
  const accentSoft = resolveSafeHexColor(visuals.accentSoft);
  const displayFont = resolveFontFamily(visuals.displayFontKey);
  const bodyFont = resolveFontFamily(visuals.bodyFontKey);

  const text = resolveSafeHexColor(visuals.text ?? null);
  const muted = resolveSafeHexColor(visuals.muted ?? null);
  if (text) style["--story-text"] = text;
  if (muted) style["--story-muted"] = muted;
  if (background) style["--story-bg"] = background;
  if (panel) style["--story-panel"] = panel;
  if (accent) style["--story-accent"] = accent;
  if (accentSoft) style["--story-accent-soft"] = accentSoft;
  if (displayFont) style["--story-display-font"] = displayFont;
  if (bodyFont) style["--story-body-font"] = bodyFont;

  return style;
}

export function getStoryTextureClass(textureKey: string | null) {
  if (!textureKey || !Object.hasOwn(TEXTURE_CLASS_REGISTRY, textureKey)) {
    return "";
  }

  return TEXTURE_CLASS_REGISTRY[
    textureKey as keyof typeof TEXTURE_CLASS_REGISTRY
  ];
}

export function getStoryOrnament(ornamentKey: string | null) {
  if (!ornamentKey || !Object.hasOwn(ORNAMENT_REGISTRY, ornamentKey)) {
    return ORNAMENT_REGISTRY.section;
  }

  return ORNAMENT_REGISTRY[ornamentKey as keyof typeof ORNAMENT_REGISTRY];
}

export function getStoryStatusLabel(status: StoryStatus) {
  switch (status) {
    case "completed":
      return "Completada";
    case "hiatus":
      return "En pausa";
    default:
      return "En publicación";
  }
}

/** A missing Writer design is not an authored style. Reader defaults remain neutral. */
export function usesArchiveCardFallback(visuals: StoryVisuals): boolean {
  return !visuals.cardDesign && usesArchiveLandingIdentity(visuals);
}

/** Catalog-only defaults; explicit Writer colors and neutral reader defaults stay intact. */
export function getStoryCardVisualStyle(visuals: StoryVisuals): StoryVisualStyle {
  const style = getStoryVisualStyle(visuals);
  if (!resolveSafeHexColor(visuals.background)) style["--story-bg"] = "#08080b";
  if (!resolveSafeHexColor(visuals.panel)) style["--story-panel"] = "#101014";
  return style;
}

/** Default landing only. A story's explicit palette always overrides these institutional defaults. */
export function getStoryLandingVisualStyle(visuals: StoryVisuals): StoryVisualStyle {
 const style=getStoryVisualStyle(visuals);
 if(!resolveSafeHexColor(visuals.background))style["--story-bg"]="#08080b";
 if(!resolveSafeHexColor(visuals.panel))style["--story-panel"]="#101014";
 if(!resolveSafeHexColor(visuals.accent))style["--story-accent"]="#812638";
 if(!resolveSafeHexColor(visuals.accentSoft))style["--story-accent-soft"]="#c1afb4";
 return style;
}

/** Card composition and reader width do not define a landing's narrative identity. */
export function usesArchiveLandingIdentity(visuals: StoryVisuals): boolean {
 return ![visuals.accent,visuals.accentSoft,visuals.background,visuals.panel,visuals.text,visuals.muted,visuals.displayFontKey,visuals.bodyFontKey,visuals.ornamentKey,visuals.textureKey].some(Boolean);
}

/** Reader-only defaults follow Codex identity without overwriting any authored tokens. */
export function getStoryReaderVisualStyle(visuals: StoryVisuals): StoryVisualStyle {
 const style=getStoryLandingVisualStyle(visuals);
 if(usesArchiveLandingIdentity(visuals)) {
   style["--story-body-font"]=FONT_REGISTRY.serif;
   style["--story-display-font"]=FONT_REGISTRY.serif;
   style["--story-text"]="#eeeae8";
   style["--story-muted"]="#c1b9bc";
 }
 return style;
}
