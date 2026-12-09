/**
 * Upload metma-mehanizmi product photos to R2 and link them in Firestore
 * under site code Meh.
 *
 *   SEED_EMAIL=... SEED_PASSWORD=... node scripts/seed-mehanizmi.mjs
 */
import { readFileSync, readdirSync, statSync } from "fs";
import { basename, extname, resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getFirestore, serverTimestamp, setDoc } from "firebase/firestore";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ADMIN = resolve(__dirname, "..");
const ROOT = resolve(ADMIN, "..");
const PRODUCTS_TS = resolve(ROOT, "metma-mehanizmi/src/data/products.ts");
const BLOG_TS = resolve(ROOT, "metma-mehanizmi/src/data/blog.ts");
const IMAGES = resolve(ROOT, "metma-mehanizmi/public/images/products");

const email = process.env.SEED_EMAIL;
const password = process.env.SEED_PASSWORD;
if (!email || !password) {
  console.error("Set SEED_EMAIL and SEED_PASSWORD");
  process.exit(1);
}

function loadEnv(file) {
  const text = readFileSync(file, "utf8");
  for (const line of text.split("\n")) {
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
const publicBase = (process.env.R2_PUBLIC_BASE_URL || "https://media.metma-bg.com").replace(
  /\/$/,
  "",
);
if (!bucket || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY) {
  console.error("R2 credentials are missing from .env.local");
  process.exit(1);
}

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

const SITE = "Meh";
const SITE_ID = "11111111-1111-1111-1111-111111111104";

function publicUrl(file) {
  return `${publicBase}/mehanizmi/products/${encodeURIComponent(file)}`;
}

function contentType(file) {
  const ext = extname(file).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  return "image/jpeg";
}

const catalogText = readFileSync(PRODUCTS_TS, "utf8");
const products = [...catalogText.matchAll(
  /slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*category:\s*"([^"]+)",\s*images:\s*\[([^\]]*)\]/g,
)].map((match) => ({
  slug: match[1],
  title: match[2],
  category: match[3],
  images: [...match[4].matchAll(/"([^"]+)"/g)].map((item) => basename(item[1])),
}));

const categories = [...catalogText.matchAll(
  /\{\s*id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*summary:\s*"([^"]+)"\s*\}/g,
)].map((match, index) => ({
  id: match[1],
  name: match[2],
  summary: match[3],
  sortOrder: index + 1,
}));

const featured = new Set(
  [...catalogText.matchAll(/featuredSlugs = \[([\s\S]*?)\]/g)[0]?.[1].matchAll(/"([^"]+)"/g) ?? []].map(
    (match) => match[1],
  ),
);

const categoryName = Object.fromEntries(categories.map((category) => [category.id, category.name]));

const blogText = readFileSync(BLOG_TS, "utf8");
const posts = [...blogText.matchAll(
  /slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*excerpt:\s*"([^"]+)",\s*date:\s*"([^"]+)"[\s\S]*?image:\s*"([^"]+)"[\s\S]*?paragraphs:\s*\[([\s\S]*?)\]/g,
)].map((match) => ({
  slug: match[1],
  title: match[2],
  excerpt: match[3],
  date: match[4],
  image: basename(match[5]),
  bodyHtml: [...match[6].matchAll(/"([^"]+)"/g)]
    .map((paragraph) => `<p>${paragraph[1]}</p>`)
    .join(""),
}));

if (products.length < 40 || categories.length < 6) {
  console.error(`Catalog parse failed: ${products.length} products, ${categories.length} categories`);
  process.exit(1);
}

const files = readdirSync(IMAGES).filter((name) =>
  /\.(jpe?g|png|webp|gif)$/i.test(name),
);

let uploaded = 0;
let skipped = 0;
for (const file of files) {
  const key = `mehanizmi/products/${file}`;
  try {
    await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    skipped += 1;
    continue;
  } catch {
    /* upload */
  }
  const body = readFileSync(resolve(IMAGES, file));
  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType(file),
    }),
  );
  uploaded += 1;
  if ((uploaded + skipped) % 20 === 0) {
    console.log(`images ${uploaded + skipped}/${files.length}`);
  }
}
console.log(`R2 images uploaded ${uploaded}, already there ${skipped}, total ${files.length}`);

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

for (const category of categories) {
  const id = `cat-meh-${category.id}`;
  await setDoc(
    doc(db, "categories", id),
    {
      site: SITE,
      siteId: SITE_ID,
      name: category.name,
      slug: category.id,
      description: category.summary,
      sortOrder: category.sortOrder,
      isActive: true,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

for (const [index, product] of products.entries()) {
  const imageUrls = product.images.map(publicUrl);
  await setDoc(
    doc(db, "products", `meh-${product.slug}`),
    {
      site: SITE,
      siteId: SITE_ID,
      categoryId: `cat-meh-${product.category}`,
      category: product.category,
      brand: null,
      sku: product.slug,
      name: product.title,
      slug: product.slug,
      shortDescription: categoryName[product.category] ?? null,
      description: null,
      price: null,
      currency: "BGN",
      imageUrl: imageUrls[0] ?? null,
      imageUrls,
      videoUrl: null,
      videoIsInstruction: false,
      isFeatured: featured.has(product.slug),
      isActive: true,
      sortOrder: index + 1,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

for (const file of files) {
  const full = resolve(IMAGES, file);
  await setDoc(
    doc(db, "media", `meh-img-${file.replace(/\./g, "-")}`),
    {
      site: SITE,
      siteId: SITE_ID,
      fileName: file,
      contentType: contentType(file),
      sizeBytes: statSync(full).size,
      publicUrl: publicUrl(file),
      altText: file.replace(/\.[^.]+$/, "").replace(/-/g, " "),
      storagePath: `mehanizmi/products/${file}`,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

for (const post of posts) {
  await setDoc(
    doc(db, "blogPosts", `meh-post-${post.slug}`),
    {
      site: SITE,
      siteId: SITE_ID,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      bodyHtml: post.bodyHtml,
      coverImageUrl: publicUrl(post.image),
      isPublished: true,
      publishedAtUtc: new Date(`${post.date}T08:00:00.000Z`).toISOString(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

console.log(
  `Firestore Meh: ${categories.length} categories, ${products.length} products, ${files.length} media, ${posts.length} posts`,
);
process.exit(0);
