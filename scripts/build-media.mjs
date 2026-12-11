import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const FIG_PATH = path.resolve(
  PROJECT_ROOT,
  "..",
  "inforisen frontend task.fig",
);
const PLAN_PATH = path.join(__dirname, "media-plan.json");
const MEDIA_ROOT = path.join(PROJECT_ROOT, "public", "media");
const MANIFEST_OUT = path.join(PROJECT_ROOT, "src", "lib", "asset-manifest.ts");

function readZipEntries(buf) {
  // Locate End of Central Directory (EOCD)
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) throw new Error("Invalid .fig zip: EOCD not found");

  const cdCount = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);

  const entries = new Map();
  let pos = cdOffset;
  for (let i = 0; i < cdCount; i++) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) break;
    const method = buf.readUInt16LE(pos + 10);
    const compSize = buf.readUInt32LE(pos + 20);
    const nameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localHeaderOffset = buf.readUInt32LE(pos + 42);
    const name = buf.subarray(pos + 46, pos + 46 + nameLen).toString("utf8");
    pos += 46 + nameLen + extraLen + commentLen;

    if (name.startsWith("images/") && !name.endsWith("/")) {
      const hash = name.slice("images/".length);
      entries.set(hash, { method, compSize, localHeaderOffset });
    }
  }

  return {
    getBuffer(hash) {
      const entry = entries.get(hash);
      if (!entry) return null;
      const lh = entry.localHeaderOffset;
      if (buf.readUInt32LE(lh) !== 0x04034b50) {
        throw new Error(`Invalid local header for ${hash}`);
      }
      const fnLen = buf.readUInt16LE(lh + 26);
      const exLen = buf.readUInt16LE(lh + 28);
      const dataStart = lh + 30 + fnLen + exLen;
      const compressed = buf.subarray(dataStart, dataStart + entry.compSize);
      if (entry.method === 0) return compressed;
      if (entry.method === 8) return zlib.inflateRawSync(compressed);
      throw new Error(
        `Unsupported zip compression method ${entry.method} for ${hash}`,
      );
    },
  };
}

function isSvgBuffer(buf) {
  const head = buf.subarray(0, 256).toString("utf8").trimStart();
  return head.startsWith("<svg") || head.startsWith("<?xml");
}

function walkSize(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) total += walkSize(p);
    else total += fs.statSync(p).size;
  }
  return total;
}

async function main() {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const figBuf = fs.readFileSync(FIG_PATH);
  const zip = readZipEntries(figBuf);

  fs.mkdirSync(path.dirname(MANIFEST_OUT), { recursive: true });
  fs.mkdirSync(MEDIA_ROOT, { recursive: true });

  const manifest = {};
  let converted = 0;

  for (const item of plan) {
    const raw = zip.getBuffer(item.hash);
    if (!raw) {
      throw new Error(`Missing image hash in .fig archive: ${item.hash}`);
    }

    const sectionDir = path.join(MEDIA_ROOT, item.section);
    fs.mkdirSync(sectionDir, { recursive: true });
    const baseName = `${item.name}-${item.hash.slice(0, 8)}`;

    if (isSvgBuffer(raw)) {
      const outFile = path.join(sectionDir, `${baseName}.svg`);
      fs.writeFileSync(outFile, raw);
      manifest[item.hash] = {
        src: `/media/${item.section}/${baseName}.svg`,
        width: item.w || 100,
        height: item.h || 100,
        section: item.section,
        name: item.name,
        visible: item.visible,
      };
    } else {
      const outFile = path.join(sectionDir, `${baseName}.webp`);
      const img = sharp(raw, { animated: false });
      const meta = await img.metadata();
      const maxTargetW = Math.max((item.w || 1920) * 2, 256);
      const pipeline =
        meta.width && meta.width > maxTargetW && meta.width > 1920
          ? img.resize({ width: maxTargetW, withoutEnlargement: true })
          : img;
      await pipeline.webp({ quality: 86, effort: 4 }).toFile(outFile);
      const outMeta = await sharp(outFile).metadata();
      manifest[item.hash] = {
        src: `/media/${item.section}/${baseName}.webp`,
        width: outMeta.width || item.w || 100,
        height: outMeta.height || item.h || 100,
        section: item.section,
        name: item.name,
        visible: item.visible,
      };
    }
    converted++;
  }

  const totalBytes = walkSize(MEDIA_ROOT);
  const totalMb = (totalBytes / (1024 * 1024)).toFixed(2);

  if (Object.keys(manifest).length !== plan.length) {
    throw new Error(
      `Expected ${plan.length} mapped hashes, got ${Object.keys(manifest).length}`,
    );
  }
  if (totalBytes > 20 * 1024 * 1024) {
    throw new Error(`public/media exceeds 20 MB (${totalMb} MB)`);
  }

  const tsContent = `// Auto-generated by scripts/build-media.mjs — do not edit manually.
export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  section: string;
  name: string;
  visible: boolean;
}

export const SVG_MARKS = {
  visa: "/media/svg/visa.svg",
  mastercard: "/media/svg/mastercard.svg",
  amex: "/media/svg/amex.svg",
  unionpay: "/media/svg/unionpay.svg",
  bkash: "/media/svg/bkash.svg",
  nagad: "/media/svg/nagad.svg",
  inforisenWordmark: "/media/svg/inforisen-wordmark.svg",
} as const;

export const ASSET_MANIFEST: Record<string, MediaAsset> = ${JSON.stringify(manifest, null, 2)};
`;

  fs.writeFileSync(MANIFEST_OUT, tsContent, "utf8");
  console.log(`Mapped ${converted}/${plan.length} hashes.`);
  console.log(`public/media total size: ${totalMb} MB (< 20 MB OK).`);
  console.log(`Wrote ${MANIFEST_OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
