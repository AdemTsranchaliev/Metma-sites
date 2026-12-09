/**
 * Upload every raster image from each storefront public/ folder to R2.
 * Keys: sites/{bg|de|usa|vesache|meh}/{path under public}
 *
 *   node scripts/upload-site-assets.mjs
 */
import { createHash } from "crypto";
import { readdirSync, readFileSync, statSync } from "fs";
import { extname, join, relative, resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ADMIN = resolve(__dirname, "..");
const ROOT = resolve(ADMIN, "..");

function loadEnv(file) {
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const eq = trimmed.indexOf("=");
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnv(resolve(ADMIN, ".env.local"));

const bucket = process.env.R2_BUCKET;
const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
  requestChecksumCalculation: "WHEN_REQUIRED",
  responseChecksumValidation: "WHEN_REQUIRED",
});

const SITES = [
  { code: "bg", dir: "metma-bg/public" },
  { code: "de", dir: "metma-de/public" },
  { code: "usa", dir: "metma-usa/public" },
  { code: "vesache", dir: "vesache/public" },
  { code: "meh", dir: "metma-mehanizmi/public" },
];

const SKIP_NAMES = new Set([
  "file.svg",
  "globe.svg",
  "next.svg",
  "vercel.svg",
  "window.svg",
]);

function contentType(file) {
  const ext = extname(file).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".ico") return "image/x-icon";
  return "image/jpeg";
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === ".DS_Store" || name === "uploads") continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

let uploaded = 0;
let skipped = 0;
let bytes = 0;

for (const site of SITES) {
  const root = resolve(ROOT, site.dir);
  const files = walk(root).filter((file) => {
    const name = file.split("/").pop();
    if (SKIP_NAMES.has(name)) return false;
    return /\.(jpe?g|png|webp|gif)$/i.test(name);
  });
  console.log(`\n${site.code}: ${files.length} files`);
  for (const file of files) {
    const rel = relative(root, file).split("\\").join("/");
    const key = `sites/${site.code}/${rel}`;
    try {
      await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
      skipped += 1;
      continue;
    } catch {
      /* upload */
    }
    const body = readFileSync(file);
    let attempt = 0;
    for (;;) {
      try {
        await s3.send(
          new PutObjectCommand({
            Bucket: bucket,
            Key: key,
            Body: body,
            ContentType: contentType(file),
            CacheControl: "public, max-age=31536000, immutable",
          }),
        );
        break;
      } catch (error) {
        attempt += 1;
        if (attempt >= 5) throw error;
        const wait = attempt * 1500;
        console.log(`  retry ${attempt} ${key} in ${wait}ms`);
        await new Promise((resolveWait) => setTimeout(resolveWait, wait));
      }
    }
    uploaded += 1;
    bytes += body.length;
    if (uploaded % 25 === 0) console.log(`  uploaded ${uploaded}…`);
  }
}

console.log(`\nDone. uploaded=${uploaded} skipped=${skipped} bytes=${bytes}`);
process.exit(0);
