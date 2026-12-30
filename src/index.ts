export const GITHUB_GIFT_HUB_SLUG = 'duongbirken2510/birken-tiktok-gifts';
export const GITHUB_RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_GIFT_HUB_SLUG}/main`;
export const JSDELIVR_CDN_BASE = `https://cdn.jsdelivr.net/gh/${GITHUB_GIFT_HUB_SLUG}@main`;
export const GITHUB_RELEASE_MEDIA_BASE = `https://github.com/${GITHUB_GIFT_HUB_SLUG}/releases/download/media-v1`;

/**
 * Shared OS cache folder under BirkenShared (sibling to `world-nations-media`):
 * - Windows: `%LOCALAPPDATA%\BirkenShared\tiktok-gifts-media`
 * - macOS:   `~/Library/Application Support/BirkenShared/tiktok-gifts-media`
 * - Linux:   `~/.local/share/BirkenShared/tiktok-gifts-media`
 */
export const SHARED_CACHE_SUBDIR = 'tiktok-gifts-media';

export type GiftVfxCategory =
  | 'tiktok_classic'
  | 'tet_royal'
  | 'vehicle_luxury'
  | 'funny_gag'
  | 'anime_ip'
  | '3d_alpha';

export type GiftVfxRenderMode = 'native_alpha' | 'screen_blend' | 'cinema_card';

export interface SharedGiftVfxItem {
  id: string;
  fileName: string;
  posterFile: string;
  nameVi: string;
  nameEn: string;
  category: GiftVfxCategory;
  renderMode: GiftVfxRenderMode;
  width: number;
  height: number;
  durationSec: number;
  hasAudio: boolean;
  sizeBytes: number;
  sha256: string;
  minCoinsHint: number;
  matchedGiftIds: number[];
  keywords: string[];
}

export interface SharedGiftVfxManifest {
  schemaVersion: number;
  repoSlug: string;
  releaseTag: string;
  updatedAt: string;
  iconsPack: {
    fileName: string;
    iconCount: number;
    sizeBytes: number;
    sha256: string;
  };
  effectCount: number;
  effects: SharedGiftVfxItem[];
}
