/**
 * Upload catalogs that are still only local files:
 * USA products and the German static catalog.
 *
 *   SEED_EMAIL=... SEED_PASSWORD=... node scripts/seed-remaining.mjs
 */
import { readFileSync, statSync } from "fs";
import { basename, extname, resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getFirestore, serverTimestamp, setDoc } from "firebase/firestore";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ADMIN = resolve(__dirname, "..");
const ROOT = resolve(ADMIN, "..");

const email = process.env.SEED_EMAIL;
const password = process.env.SEED_PASSWORD;
if (!email || !password) {
  console.error("Set SEED_EMAIL and SEED_PASSWORD");
  process.exit(1);
}

function loadEnv(file) {
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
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
const publicBase = (process.env.R2_PUBLIC_BASE_URL || "https://media.metma-bg.com").replace(/\/$/, "");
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

function contentType(file) {
  const ext = extname(file).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  return "image/jpeg";
}

const uploadedKeys = new Set();

async function putImage(filePath, key) {
  if (uploadedKeys.has(key)) return `${publicBase}/${key.split("/").map(encodeURIComponent).join("/")}`;
  try {
    await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
  } catch {
    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: readFileSync(filePath),
        ContentType: contentType(filePath),
      }),
    );
    console.log("uploaded", key);
  }
  uploadedKeys.add(key);
  return `${publicBase}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

const app = initializeApp({
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
});
const auth = getAuth(app);
const db = getFirestore(app);
await signInWithEmailAndPassword(auth, email, password);

const usa = JSON.parse(readFileSync(resolve(ROOT, "metma-usa/src/data/usa-catalog.json"), "utf8"));
const USA_ID = "11111111-1111-1111-1111-111111111103";
const usaCategories = [
  { slug: "classic", name: "Classic kits", description: "Tablets, cups and crayons", sortOrder: 1 },
  { slug: "children", name: "Children kits", description: "Character kits for children", sortOrder: 2 },
  { slug: "display", name: "Display", description: "Retail display", sortOrder: 3 },
  { slug: "decoration", name: "Egg decoration", description: "Stamps, wraps, pens and stickers", sortOrder: 4 },
];

for (const category of usaCategories) {
  await setDoc(
    doc(db, "categories", `cat-usa-${category.slug}`),
    {
      site: "Usa",
      siteId: USA_ID,
      name: category.name,
      slug: category.slug,
      description: category.description,
      sortOrder: category.sortOrder,
      isActive: true,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

const usaFiles = new Map();
for (const [index, product] of usa.entries()) {
  const files = [...new Set(product.images || [product.image])];
  const imageUrls = [];
  for (const rel of files) {
    const file = basename(rel);
    const key = `metma/Usa/${file}`;
    const filePath = resolve(ROOT, "metma-usa/public", rel.replace(/^\//, ""));
    const url = await putImage(filePath, key);
    imageUrls.push(url);
    usaFiles.set(file, { filePath, key, url });
  }
  await setDoc(
    doc(db, "products", `usa-${product.slug}`),
    {
      site: "Usa",
      siteId: USA_ID,
      categoryId: `cat-usa-${product.category}`,
      category: product.category,
      brand: null,
      sku: product.sku,
      name: product.name,
      slug: product.slug,
      shortDescription: product.shortDescription || null,
      description: product.contents ? `Contents: ${product.contents}` : product.shortDescription || null,
      contents: product.contents || "",
      instructionsUrl: product.instructionsUrl || null,
      price: null,
      currency: "USD",
      imageUrl: imageUrls[0] ?? null,
      imageUrls,
      videoUrl: null,
      videoIsInstruction: false,
      isFeatured: Boolean(product.isFeatured),
      isActive: true,
      sortOrder: product.sortOrder || index + 1,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

for (const [file, item] of usaFiles) {
  await setDoc(
    doc(db, "media", `usa-img-${file.replace(/\./g, "-")}`),
    {
      site: "Usa",
      siteId: USA_ID,
      fileName: file,
      contentType: contentType(file),
      sizeBytes: statSync(item.filePath).size,
      publicUrl: item.url,
      altText: file.replace(/\.[^.]+$/, "").replace(/-/g, " "),
      storagePath: item.key,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

const deText = readFileSync(resolve(ROOT, "metma-de/src/data/home.ts"), "utf8");
const deProducts = [...deText.matchAll(
  /id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*slug:\s*"([^"]+)",\s*image:\s*"([^"]+)",\s*category:\s*"([^"]+)",\s*shortDescription:\s*"([^"]+)",\s*description:\s*"([^"]+)"/g,
)].map((match) => ({
  id: match[1],
  name: match[2],
  slug: match[3],
  image: match[4],
  category: match[5],
  shortDescription: match[6],
  description: match[7],
}));

if (deProducts.length < 12) {
  console.error(`German catalog parse failed: ${deProducts.length}`);
  process.exit(1);
}

const DE_ID = "11111111-1111-1111-1111-111111111102";
const deFiles = new Map();
for (const [index, product] of deProducts.entries()) {
  const file = basename(product.image);
  const key = `metma/De/catalog/${file}`;
  const filePath = resolve(ROOT, "metma-de/public", product.image.replace(/^\//, ""));
  const url = await putImage(filePath, key);
  deFiles.set(file, { filePath, key, url });
  await setDoc(
    doc(db, "products", `de-static-${product.slug}`),
    {
      site: "De",
      siteId: DE_ID,
      categoryId: `cat-de-${product.category}`,
      category: product.category,
      brand: null,
      sku: product.id,
      name: product.name,
      slug: product.slug,
      shortDescription: product.shortDescription,
      description: product.description,
      price: null,
      currency: "EUR",
      imageUrl: url,
      imageUrls: [url],
      videoUrl: null,
      videoIsInstruction: false,
      isFeatured: false,
      isActive: true,
      sortOrder: 100 + index,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

for (const [file, item] of deFiles) {
  await setDoc(
    doc(db, "media", `de-img-${file.replace(/\./g, "-")}`),
    {
      site: "De",
      siteId: DE_ID,
      fileName: file,
      contentType: contentType(file),
      sizeBytes: statSync(item.filePath).size,
      publicUrl: item.url,
      altText: file.replace(/\.[^.]+$/, ""),
      storagePath: item.key,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

console.log(`USA ${usa.length} products, ${usaFiles.size} images; DE static ${deProducts.length} products, ${deFiles.size} images`);
process.exit(0);
