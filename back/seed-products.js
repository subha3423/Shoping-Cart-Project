import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, "db.json");

const res = await fetch("https://dummyjson.com/products?limit=100");
if (!res.ok) {
  throw new Error(`Failed to fetch products: ${res.status}`);
}
const { products } = await res.json();

const normalized = products.map((p) => ({
  id: String(p.id),
  title: p.title,
  price: p.price,
  description: p.description,
  category: p.category,
  image: p.thumbnail || p.images?.[0] || "",
}));

const db = JSON.parse(readFileSync(dbPath, "utf8"));
db.products = normalized;
writeFileSync(dbPath, JSON.stringify(db, null, 2) + "\n");
console.log(`Seeded ${normalized.length} products into db.json`);
