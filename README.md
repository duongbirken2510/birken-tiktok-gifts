# 🎁 `@birken/tiktok-gifts` — Shared TikTok LIVE Gift Catalog, Icons & 50 VFX/SFX Library

Shared media & gift catalog repository powering **TikApp Live ([www.tik.ap.vn](https://www.tik.ap.vn))** interactive TikTok LIVE games by **Duong Birken**.

## ✨ Key Features

1. **Vietnam-Prioritized Ascending-Coin TikTok Gift Catalog (`data/tiktok-gifts-vn.json`)**:
   - `1,254+` TikTok LIVE gifts sorted ascending from **`1 xu → 44.999 xu`**, prioritizing Vietnam (`region=VN`) gifts first within each coin tier.
2. **1,254 Crisp `.webp` Gift Icons (`assets/icons/` & Release `icons-pack.zip`)**:
   - Dual-CDN delivery via **jsDelivr** (`https://cdn.jsdelivr.net/gh/duongbirken2510/birken-tiktok-gifts@main/assets/icons/<file>.webp`) + single-shot `icons-pack.zip` (`~10 MB`) extracted once into shared local SSD storage.
3. **50 High-Impact `9:16` Gift Celebration `.webm` Video & SFX Effects (`data/effects-manifest.json` + Release `media-v1`)**:
   - Includes official TikTok screen-blend neon effects (`hoa-hong-tiktok`, `rose-hand`, `phao-hoa-giay`, `xe-may`, `o-to-the-thao`, `may-bay-phan-luc`, `tiktok-universe`), Festive Tết effects (`xuan-ma`, `phuong-hoang-lua`, `den-treo`), 3D Alpha emblems (`vfx-dragon-3d`, `vfx-lion-3d`, `vfx-crown-3d`, `vfx-diamond-3d`), comedic gags (`chao-dap`, `dam-ga-con-chay-tan-loan`), and special Game/Anime showcase cutscenes (`raiden-shogun`, `kinich-xuat-tran`, `nikki`, `dieu-thuyen`, `bach-nguyet-quang`...).
4. **Zero-Duplication Shared Customer SSD Vault (`BirkenShared`)**:
   - Every game downloads into **one shared OS folder** (sibling to `world-nations-media`):
     - **Windows**: `%LOCALAPPDATA%\BirkenShared\tiktok-gifts-media\`
     - **macOS**: `~/Library/Application Support/BirkenShared/tiktok-gifts-media/`
   - Installing a second, third, or tenth Birken game reuses 100% of already-cached icons and `.webm` effects in **`0 ms`** without keeping heavy media inside every `.EXE` installer!
