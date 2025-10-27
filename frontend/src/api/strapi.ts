// src/api/strapi.ts

// OBS: Ändra URL:en om din Strapi-backend körs på en annan port/domän.
const STRAPI_URL = "http://localhost:1337/api";

// Funktion för att hämta alla artiklar (inklusive kategori-namnet)
export async function getArticles() {
  const res = await fetch(`${STRAPI_URL}/articles?populate=category`);
  if (!res.ok) {
    throw new Error("Failed to fetch articles");
  }
  const data = await res.json();
  // Strapi returnerar datan i formatet { data: [ ... ], meta: { ... } }
  return data.data;
}

// Funktion för att hämta en specifik artikel via slug
export async function getArticleBySlug(slug: string) {
  // Använder filter: [filters][slug][$eq]=<slug> för att hitta rätt artikel
  // Använder populate=category för att inkludera kategorin
  const res = await fetch(
    `${STRAPI_URL}/articles?filters[slug][$eq]=${slug}&populate=category`
  );
  if (!res.ok) {
    throw new Error("Failed to fetch article");
  }
  const data = await res.json();
  // Vi förväntar oss en array med 0 eller 1 element.
  return data.data[0];
}

// Lägg till funktion för VG-uppgiften senare:
export async function getCategories() {
  const res = await fetch(`${STRAPI_URL}/categories`);
  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }
  const data = await res.json();
  return data.data;
}
