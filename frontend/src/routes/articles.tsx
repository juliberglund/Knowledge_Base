// routes/articles.tsx
import { createFileRoute, Link } from "@tanstack/react-router";
import { getArticles } from "../api/strapi";
// 1. Loader (Datahämtning)
export const Route = createFileRoute("/articles")({
  loader: async () => {
    const articles = await getArticles();
    return { articles };
  },
  // 2. Component (Presentation)
  component: ArticlesComponent,
});

function ArticlesComponent() {
  const { articles } = Route.useLoaderData();

  return (
    <div>
      <h1>Alla Artiklar</h1>
      <ul>
        {articles.map((article: any) => (
          <li key={article.id}>
            <Link to="/articles/$slug" params={{ slug: article.slug }}>
              {article.title}
            </Link>

            {article.category && article.category.name && (
              <span> - Kategori: {article.category.name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
