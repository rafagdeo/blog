import { useEffect, useState } from 'react';
import { loadCategories } from './api';
import { loadArticles } from './api';

function App() {
  const [categories, setCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    loadCategories()
      .then(setCategories)
      .catch((error) => setApiError(error.message));
  }, []);

  useEffect(() => {
    loadArticles()
      .then(setArticles)
      .catch((error) => setApiError(error.message));
  }, []);

  return (
    <>
      <section className="container mx-auto text-center flex">
        <h1 className="text-4xl font-bold text-blue-700">Meu primeiro site</h1>
      </section>
      {apiError && (
        <p className="mt-4 text-center text-sm text-gray-600">
          API de categorias indisponível no momento.
        </p>
      )}
      {categories.length > 0 && (
        <ul className="mx-auto mt-4 max-w-md space-y-2 px-4">
          {categories.map((category) => (
            <li
              key={category.id ?? category.name}
              className="rounded bg-gray-100 p-3"
            >
              {category.name}
            </li>
          ))}
        </ul>
      )}

      <section className="container mx-auto text-center flex">
        <h1 className="text-4xl font-bold text-blue-700">Artigos site</h1>
      </section>
      {apiError && (
        <p className="mt-4 text-center text-sm text-gray-600">
          API de categorias indisponível no momento.
        </p>
      )}
      {articles.length > 0 && (
        <ul className="mx-auto mt-4 max-w-md space-y-2 px-4">
          {articles.map((article) => (
            <article key={article.id}>
              <h2>{article.title}</h2>
              <p>{article.short_description}</p>
              <p>{article.description}</p>
              <p>Status: {article.status}</p>
            </article>
          ))}
        </ul>
      )}
    </>
  );
}

export default App;
