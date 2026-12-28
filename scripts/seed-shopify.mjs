// Copies the template's 21 placeholder products (src/data) into a Shopify store, so the connected site looks the same
// as the template from day one. Safe to re-run: products and collections are matched by handle and overwritten.
// Usage: SHOPIFY_STORE_DOMAIN=x.myshopify.com SHOPIFY_ADMIN_TOKEN=... npm run seed:shopify
// Admin API scopes: write_products, read_publications, write_publications, write_inventory.
import { readFile } from "node:fs/promises";

const { SHOPIFY_STORE_DOMAIN: domain, SHOPIFY_ADMIN_TOKEN: token } = process.env;
if (!domain || !token) throw new Error("Set SHOPIFY_STORE_DOMAIN and SHOPIFY_ADMIN_TOKEN.");

const read = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}.json`, import.meta.url), "utf8"));
const [products, collections] = await Promise.all([read("products"), read("collections")]);

async function admin(query, variables = {}) {
  const res = await fetch(`https://${domain}/admin/api/2026-10/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": token },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json();
  if (!res.ok || body.errors) throw new Error(`Admin API ${res.status}: ${JSON.stringify(body.errors ?? body)}`);
  return body.data;
}

function check(label, payload, ignore = []) {
  const errors = payload.userErrors.filter((e) => !ignore.includes(e.code));
  if (errors.length) throw new Error(`${label}: ${JSON.stringify(errors)}`);
}

const DEFINITIONS = [
  ["PRODUCT", "chakra", "Chakra", "single_line_text_field"],
  ["PRODUCT", "summary", "Summary", "multi_line_text_field"],
  ["PRODUCT", "material_line", "Material line", "single_line_text_field"],
  ["PRODUCT", "launch_date", "Launch date", "date"],
  ["PRODUCT", "bestseller", "Bestseller", "boolean"],
  ["PRODUCT", "popularity", "Popularity (sort order)", "number_integer"],
  ["PRODUCT", "details", "Detail accordions", "json"],
  ["PRODUCT", "features", "Features", "json"],
  ["PRODUCT", "faqs", "FAQs", "json"],
  ["PRODUCT", "finishes", "Finish swatches and galleries", "json"],
  ["PRODUCTVARIANT", "size_in", "Size in inches", "single_line_text_field"],
  ["PRODUCTVARIANT", "size_cm", "Size in cm", "single_line_text_field"],
];

for (const [ownerType, key, name, type] of DEFINITIONS) {
  const { metafieldDefinitionCreate } = await admin(
    `mutation ($definition: MetafieldDefinitionInput!) { metafieldDefinitionCreate(definition: $definition) { userErrors { code message } } }`,
    { definition: { ownerType, namespace: "aakaura", key, name, type, access: { storefront: "PUBLIC_READ" } } },
  );
  check(`definition ${key}`, metafieldDefinitionCreate, ["TAKEN"]);
}

const { publications } = await admin(`{ publications(first: 20, catalogType: APP) { nodes { id name } } }`);
// Placeholder products must not reach other sales channels such as Online Store or Point of Sale.
const channels = publications.nodes.filter((p) => /headless|hydrogen/i.test(p.name));
if (!channels.length) console.warn("No Headless channel found: products are created but not published. Install the channel and run this again.");
const publish = async (id) => {
  if (!channels.length) return;
  const { publishablePublish } = await admin(
    `mutation ($id: ID!, $input: [PublicationInput!]!) { publishablePublish(id: $id, input: $input) { userErrors { message } } }`,
    { id, input: channels.map((p) => ({ publicationId: p.id })) },
  );
  check(`publish ${id}`, publishablePublish);
};

const collectionIds = {};
for (const c of collections.filter((x) => x.layout !== "grouped")) {
  const { collectionByIdentifier } = await admin(`query ($handle: String!) { collectionByIdentifier(identifier: { handle: $handle }) { id } }`, { handle: c.slug });
  let id = collectionByIdentifier?.id;
  if (!id) {
    const { collectionCreate } = await admin(
      `mutation ($input: CollectionInput!) { collectionCreate(input: $input) { collection { id } userErrors { message } } }`,
      { input: { handle: c.slug, title: c.name, descriptionHtml: c.description } },
    );
    check(`collection ${c.slug}`, collectionCreate);
    id = collectionCreate.collection.id;
  }
  collectionIds[c.slug] = id;
  await publish(id);
}

const field = (key, type, value) => ({ namespace: "aakaura", key, type, value: typeof value === "string" ? value : JSON.stringify(value) });

for (const p of products) {
  const sizes = [...new Set(p.variants.flatMap((v) => v.sizes.map((s) => s.label)))];
  const input = {
    handle: p.handle,
    title: p.title,
    productType: p.category,
    vendor: "Aakaura",
    status: "ACTIVE",
    descriptionHtml: p.summary,
    tags: [...p.tags, ...(p.priceTodo ? ["price-todo"] : [])],
    collections: [collectionIds[p.collection]],
    productOptions: [
      { name: "Finish", position: 1, values: p.variants.map((v) => ({ name: v.name })) },
      { name: "Size", position: 2, values: sizes.map((name) => ({ name })) },
    ],
    metafields: [
      field("chakra", "single_line_text_field", p.chakra),
      field("summary", "multi_line_text_field", p.summary),
      field("material_line", "single_line_text_field", p.materialLine),
      field("launch_date", "date", p.createdAt),
      field("bestseller", "boolean", p.bestseller),
      field("popularity", "number_integer", p.popularity),
      field("details", "json", p.details),
      field("features", "json", p.features),
      field("faqs", "json", p.faqs),
      field("finishes", "json", p.variants.map(({ name, swatch, card, images }) => ({ name, swatch, card, images }))),
    ],
    variants: p.variants.flatMap((v) =>
      v.sizes.map((s) => ({
        optionValues: [
          { optionName: "Finish", name: v.name },
          { optionName: "Size", name: s.label },
        ],
        price: String(p.price),
        // Sold-out sizes are tracked with no stock; the rest stay untracked until real stock is entered.
        inventoryItem: { tracked: !s.available },
        inventoryPolicy: "DENY",
        metafields: [field("size_in", "single_line_text_field", s.detailIn), field("size_cm", "single_line_text_field", s.detailCm)].filter((m) => m.value),
      })),
    ),
  };
  const { productSet } = await admin(
    `mutation ($input: ProductSetInput!, $identifier: ProductSetIdentifiers) {
      productSet(synchronous: true, input: $input, identifier: $identifier) { product { id } userErrors { field message } }
    }`,
    { input, identifier: { handle: p.handle } },
  );
  check(`product ${p.handle}`, productSet);
  await publish(productSet.product.id);
  console.log("seeded", p.handle);
}
