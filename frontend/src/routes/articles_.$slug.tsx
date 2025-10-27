// routes/articles_.$slug.tsx
import { createFileRoute } from "@tanstack/react-router";
import { getArticleBySlug } from "../api/strapi";
import { BlocksRenderer } from "@strapi/blocks-react-renderer"; // <-- KORREKT PAKET

// 1. KORRIGERING: Sökvägen måste vara dynamisk /articles/$slug
export const Route = createFileRoute("/articles_/$slug")({
  // Loader-funktionen är nu korrekt (får parametern slug)
  loader: async ({ params }) => {
    // params.slug är nu typat och existerar
    const article = await getArticleBySlug(params.slug);
    if (!article) {
      throw new Error("Article not found");
    }
    return { article };
  },
  component: ArticleComponent,
});

function ArticleComponent() {
  // 2. KORRIGERING: Byt till article
  const { article } = Route.useLoaderData();

  // 3. KORRIGERING: Använd article
  const attributes = article.attributes;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1>{attributes.title}</h1>
      {attributes.category.data && (
        <p className="text-gray-500">
          Kategori: {attributes.category.data.attributes.name}
        </p>
      )}

      <div className="prose lg:prose-xl mt-6">
        <BlocksRenderer content={attributes.blocks} />{" "}
      </div>
    </div>
  );
}
