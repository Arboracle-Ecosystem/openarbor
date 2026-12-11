/**
 * Deterministic Zero-Dependency PWA Asset & Manifest Builder (web/pwa-assets.mjs)
 * Emits:
 *   - out/manifest.webmanifest (subpath-portable relative start_url, scope, id, icons, shortcuts)
 *   - out/icons/icon.svg (two-color geometric tree-ring and root-zone contour mark)
 *   - out/icons/icon-192.png (192x192 RGBA PNG, purpose: "any")
 *   - out/icons/icon-512.png (512x512 RGBA PNG, purpose: "any")
 *   - out/icons/icon-maskable-512.png (512x512 RGBA PNG, purpose: "maskable" 80% safe-zone compliant)
 *   - out/icons/apple-touch-icon.png (180x180 opaque PNG for iOS Home Screen)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_ICONS_DIR = path.join(__dirname, 'assets', 'icons');

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(typeStr, dataBuf) {
  const typeBuf = Buffer.from(typeStr, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(dataBuf.length, 0);
  const crcInput = Buffer.concat([typeBuf, dataBuf]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, dataBuf, crcBuf]);
}

function encodeRgbaPng(width, height, pixelFn) {
  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * stride;
    raw[rowOffset] = 0; // Filter type 0 (None)
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixelFn(x, y, width, height);
      const idx = rowOffset + 1 + x * 4;
      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = a;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA color type
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idatData = zlib.deflateSync(raw, { level: 9 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idatData),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function mixColor(bg, fg, alpha) {
  const t = clamp01(alpha);
  return [
    Math.round(bg[0] * (1 - t) + fg[0] * t),
    Math.round(bg[1] * (1 - t) + fg[1] * t),
    Math.round(bg[2] * (1 - t) + fg[2] * t),
    255,
  ];
}

/**
 * Signed-distance anti-aliased Open Arbor Sequoia & Root-Zone Emblem renderer.
 * Draws:
 *   - Rounded forest-slate card (or full bleed for maskable / iOS touch icon)
 *   - Outer Critical Root Zone (CRZ) emerald ring
 *   - Inner Mattheck 0.30 sound-shell copper ring
 *   - Living canopy crown + trunk flare silhouette
 */
function createEmblemSampler({ maskable = false, opaqueRounded = false } = {}) {
  const bgDeep = [11, 27, 17, 255];      // #0b1b11
  const bgInner = [20, 48, 31, 255];     // #14301f
  const emerald = [82, 183, 136, 255];   // #52b788
  const brightLeaf = [116, 198, 157, 255]; // #74c69d
  const copper = [226, 157, 86, 255];    // #e29d56
  const cream = [245, 240, 232, 255];    // #f5f0e8

  const emblemScale = maskable ? 0.76 : 0.92;

  return (px, py, w, h) => {
    const nx = ((px + 0.5) / w) * 2 - 1;
    const ny = ((py + 0.5) / h) * 2 - 1;
    const aa = 2.5 / w;

    // Rounded rect alpha for non-maskable "any" icon
    if (!maskable && !opaqueRounded) {
      const cornerR = 0.36;
      const qx = Math.abs(nx) - (1 - cornerR);
      const qy = Math.abs(ny) - (1 - cornerR);
      const outsideDist =
        Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
        Math.min(Math.max(qx, qy), 0) -
        cornerR;
      if (outsideDist > aa) {
        return [0, 0, 0, 0];
      }
    }

    const sx = nx / emblemScale;
    const sy = ny / emblemScale;
    const r = Math.hypot(sx, sy);

    // Subtle radial gradient background
    let color = mixColor(bgInner, bgDeep, clamp01(r * 0.85));

    // 1. Outer CRZ Emerald Ring (r = 0.78, thickness = 0.055)
    const crzDist = Math.abs(r - 0.78) - 0.028;
    if (crzDist < aa) {
      color = mixColor(color, emerald, clamp01(0.5 - crzDist / (2 * aa)) * 0.95);
    }

    // 2. Inner Mattheck t/R Copper Ring (r = 0.63, thickness = 0.036)
    const shellDist = Math.abs(r - 0.63) - 0.018;
    if (shellDist < aa) {
      color = mixColor(color, copper, clamp01(0.5 - shellDist / (2 * aa)) * 0.9);
    }

    // 3. Soil Horizon Line at sy = 0.28 inside the inner circle
    if (Math.abs(sx) < 0.52) {
      const soilDist = Math.abs(sy - 0.28) - 0.016;
      if (soilDist < aa) {
        color = mixColor(color, copper, clamp01(0.5 - soilDist / (2 * aa)) * 0.85);
      }
    }

    // 4. Root Plate Arcs below soil line (sy between 0.28 and 0.50)
    if (sy > 0.27 && sy < 0.50 && Math.abs(sx) < 0.44) {
      const rootCurve = 0.28 + 0.65 * sx * sx;
      const rootDist = Math.abs(sy - rootCurve) - 0.022;
      if (rootDist < aa) {
        color = mixColor(color, copper, clamp01(0.5 - rootDist / (2 * aa)) * 0.92);
      }
    }

    // 5. Canopy Crown (3 overlapping botanical ellipses above trunk)
    const c1 = Math.hypot(sx / 0.36, (sy + 0.18) / 0.24) - 1;
    const c2 = Math.hypot((sx + 0.18) / 0.24, (sy + 0.10) / 0.19) - 1;
    const c3 = Math.hypot((sx - 0.18) / 0.24, (sy + 0.10) / 0.19) - 1;
    const crownDist = Math.min(c1, c2, c3) * 0.24;
    if (crownDist < aa) {
      const crownShade = sy < -0.20 ? brightLeaf : emerald;
      color = mixColor(color, crownShade, clamp01(0.5 - crownDist / (2 * aa)));
    }

    // 6. Living Trunk & Root Flare (sy from -0.10 to +0.29)
    if (sy >= -0.12 && sy <= 0.29) {
      const flareT = clamp01((sy + 0.12) / 0.41);
      const halfWidth = 0.052 + 0.085 * flareT * flareT;
      const trunkDist = Math.abs(sx) - halfWidth;
      if (trunkDist < aa) {
        color = mixColor(color, cream, clamp01(0.5 - trunkDist / (2 * aa)));
      }
    }

    // Apply outer rounded-rect edge anti-aliasing for transparent "any" icons
    if (!maskable && !opaqueRounded) {
      const cornerR = 0.36;
      const qx = Math.abs(nx) - (1 - cornerR);
      const qy = Math.abs(ny) - (1 - cornerR);
      const outsideDist =
        Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
        Math.min(Math.max(qx, qy), 0) -
        cornerR;
      const edgeAlpha = Math.round(clamp01(0.5 - outsideDist / (2 * aa)) * 255);
      return [color[0], color[1], color[2], edgeAlpha];
    }

    return color;
  };
}

export function generatePwaAssets(outDir) {
  const iconsDir = path.join(outDir, 'icons');
  fs.mkdirSync(iconsDir, { recursive: true });

  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Open Arbor emblem">
  <title>Open Arbor</title>
  <path d="M 468.65 255.75 C 464.81 268.01 457.13 279.16 452.79 290.49 C 448.45 301.83 444.97 311.96 442.59 323.75 C 440.21 335.55 441.19 348.72 438.51 361.27 C 435.83 373.82 433.22 388.31 426.52 399.04 C 419.82 409.77 409.30 419.27 398.30 425.64 C 387.31 432.01 372.93 434.33 360.53 437.24 C 348.13 440.14 335.52 440.05 323.92 443.05 C 312.32 446.06 302.29 450.43 290.93 455.26 C 279.57 460.09 268.06 468.73 255.75 472.04 C 243.44 475.35 229.22 477.79 217.07 475.13 C 204.92 472.47 193.39 463.20 182.84 456.06 C 172.30 448.92 164.29 438.73 153.81 432.31 C 143.33 425.89 131.44 423.11 119.98 417.56 C 108.52 412.00 94.18 407.62 85.04 398.99 C 75.90 390.36 69.89 377.59 65.14 365.80 C 60.40 354.01 60.09 340.37 56.57 328.25 C 53.06 316.13 47.41 305.16 44.06 293.08 C 40.70 280.99 35.54 268.03 36.44 255.75 C 37.34 243.47 43.88 230.65 49.44 219.37 C 55.00 208.09 64.83 198.99 69.79 188.07 C 74.76 177.14 76.11 165.95 79.22 153.83 C 82.33 141.71 82.58 126.45 88.45 115.37 C 94.32 104.28 103.84 93.89 114.43 87.33 C 125.01 80.76 139.68 78.88 151.96 75.99 C 164.25 73.09 176.61 72.80 188.12 69.93 C 199.63 67.07 209.75 63.11 221.02 58.80 C 232.29 54.48 243.50 47.87 255.75 44.05 C 268.00 40.22 281.76 35.63 294.52 35.85 C 307.28 36.08 321.10 39.36 332.31 45.40 C 343.52 51.45 353.07 62.64 361.77 72.11 C 370.47 81.59 376.56 93.18 384.53 102.28 C 392.49 111.37 400.47 118.75 409.57 126.68 C 418.67 134.61 429.93 141.04 439.13 149.88 C 448.33 158.71 458.65 168.50 464.76 179.68 C 470.87 190.86 475.13 204.27 475.78 216.95 C 476.43 229.63 472.48 243.49 468.65 255.75 Z" fill="#1b4332"/>
  <path d="M 380.23 158.50 A 157.97 157.97 0 1 1 352.46 130.85 L 309.77 185.98 A 88.24 88.24 0 1 0 325.28 201.43 Z" fill="#f4f0e6"/>
</svg>\n`;

  fs.writeFileSync(path.join(iconsDir, 'icon.svg'), iconSvg, 'utf8');

  const prebuiltFiles = [
    'icon-68.png',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
    'apple-touch-icon.png',
  ];

  const allPrebuiltExist = prebuiltFiles.every((f) =>
    fs.existsSync(path.join(ASSETS_ICONS_DIR, f))
  );

  if (allPrebuiltExist) {
    for (const file of prebuiltFiles) {
      fs.copyFileSync(path.join(ASSETS_ICONS_DIR, file), path.join(iconsDir, file));
    }
  } else {
    const anySampler = createEmblemSampler({ maskable: false, opaqueRounded: false });
    const maskableSampler = createEmblemSampler({ maskable: true, opaqueRounded: true });
    const touchSampler = createEmblemSampler({ maskable: false, opaqueRounded: true });

    fs.writeFileSync(path.join(iconsDir, 'icon-68.png'), encodeRgbaPng(68, 68, anySampler));
    fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), encodeRgbaPng(192, 192, anySampler));
    fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), encodeRgbaPng(512, 512, anySampler));
    fs.writeFileSync(
      path.join(iconsDir, 'icon-maskable-512.png'),
      encodeRgbaPng(512, 512, maskableSampler)
    );
    fs.writeFileSync(
      path.join(iconsDir, 'apple-touch-icon.png'),
      encodeRgbaPng(180, 180, touchSampler)
    );
  }

  const optionalScreenshots = ['screenshot-mobile.png', 'screenshot-desktop.png'];
  const hasScreenshots = optionalScreenshots.every((f) =>
    fs.existsSync(path.join(ASSETS_ICONS_DIR, f))
  );
  if (hasScreenshots) {
    for (const shot of optionalScreenshots) {
      fs.copyFileSync(path.join(ASSETS_ICONS_DIR, shot), path.join(iconsDir, shot));
    }
  }

  const socialCardSrc = path.join(ASSETS_ICONS_DIR, 'social-1200x630.png');
  if (fs.existsSync(socialCardSrc)) {
    fs.copyFileSync(socialCardSrc, path.join(iconsDir, 'social-1200x630.png'));
  }

  const manifest = {
    id: './',
    name: 'Open Arbor: Sovereign Field Studio & Tree Law Engine',
    short_name: 'Open Arbor',
    description:
      'Offline-capable arboricultural field instrument for ANSI A300 root protection zones, Claus Mattheck t/R shell biomechanics, municipal tree ordinances, and STIM-aligned evidentiary reports.',
    lang: 'en-US',
    dir: 'ltr',
    start_url: './',
    scope: './',
    display: 'standalone',
    orientation: 'any',
    background_color: '#f4f0e6',
    theme_color: '#1b4332',
    categories: ['utilities', 'productivity', 'education'],
    icons: [
      {
        src: './icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: './icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: './icons/icon-maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: './icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
    ...(hasScreenshots
      ? {
          screenshots: [
            {
              src: './icons/screenshot-mobile.png',
              sizes: '540x960',
              type: 'image/png',
              form_factor: 'narrow',
              label: 'Open Arbor Living Tree Lens and Mobile Field Studio',
            },
            {
              src: './icons/screenshot-desktop.png',
              sizes: '1280x800',
              type: 'image/png',
              form_factor: 'wide',
              label: 'Open Arbor Desktop Arboricultural Field Studio and Ordinance Engine',
            },
          ],
        }
      : {}),
    shortcuts: [
      {
        name: 'Open Field Studio',
        short_name: 'Field Studio',
        description: 'Run single-tree, multi-tree stand union, or Open Badges 3.0 field workflows',
        url: './demo/',
        icons: [{ src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'City Tree Laws',
        short_name: 'Ordinances',
        description: 'Inspect verified Central Texas and Rogue Valley municipal tree codes',
        url: './ordinances/',
        icons: [{ src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: '41-Tool Forestry Workbench',
        short_name: 'Workbench',
        description: 'Explore sovereign LiDAR, dendrochronology, and core ESM forestry tools',
        url: './tools/',
        icons: [{ src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };

  fs.writeFileSync(
    path.join(outDir, 'manifest.webmanifest'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );
}
