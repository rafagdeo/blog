import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import { loadArticles } from '../api/index';
import concatFuntion from '../auxiliar/functions';

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [errorApi, setErrorApi] = useState('');

  useEffect(() => {
    loadArticles()
      .then(setArticles)
      .catch((error) => setErrorApi(error.message));
  }, []);

  const featuredArticle = articles[0];
  const otherArticles = articles.slice(1);

  function urlImagem(caminho) {
    if (!caminho) return null;

    const path = caminho.startsWith('/storage/library/')
      ? caminho
      : `/storage/library/${caminho}`;

    return `http://localhost:3000${path}`;
  }

  return (
    <>
      <section className="my-12 container mx-auto">
        {errorApi && (
          <p className="mt-4 text-center text-sm text-gray-600">
            Não foi possível carregar os artigos: {errorApi}
          </p>
        )}

        {featuredArticle ? (
          <article className="flex justify-between items-center rounded-3xl bg-black p-8 text-white h-[450px]">
            <div className="w-full lg:w-1/2 flex-col inline-block p-12">
              <p className="mb-2 text-sm uppercase tracking-wide bg-blue-200 px-4 font-bold rounded-lg text-black inline-block">
                Destaque
              </p>
              <Link to={`/posts/${featuredArticle.id}`}>
                <h1 className="text-3xl font-bold hover:underline">
                  {concatFuntion(featuredArticle.title)}
                </h1>
              </Link>
              {featuredArticle.short_description && (
                <p className="my-4">{featuredArticle.short_description}</p>
              )}
              <Link
                to={`/posts/${featuredArticle.id}`}
                className="inline-block bg-blue-500 hover:bg-blue-200 text-black font-bold px-6 py-2 rounded-lg"
              >
                Ver noticia
              </Link>
            </div>
            {featuredArticle.primary_image && (
              <img
                className="w-full lg:w-1/2 object-cover h-full rounded-3xl"
                src={urlImagem(featuredArticle.primary_image)}
                alt={featuredArticle.title}
              />
            )}
          </article>
        ) : (
          !errorApi && <p>Carregando artigos...</p>
        )}
        {otherArticles.length > 0 && (
          <div className="mt-12 container mx-auto">
            <h2 className="mb-4 text-2xl font-bold">Últimas notícias</h2>
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {otherArticles.map((article) => (
                <article key={article.id}>
                  <img
                    className="w-full object-cover h-60 rounded-3xl"
                    src={urlImagem(article.primary_image)}
                    alt={article.title}
                  />
                  <Link to={`/posts/${article.id}`}>
                    <h3 className="text-xl font-semibold hover:underline">
                      {concatFuntion(article.title)}
                    </h3>
                  </Link>
                  {article.short_description && (
                    <p className="mt-2 mb-6">{article.short_description}</p>
                  )}
                  <Link
                    to={`/posts/${article.id}`}
                    className="bg-blue-500 hover:bg-blue-200 text-black font-bold px-6 py-2 rounded-lg"
                  >
                    Ver noticia
                  </Link>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Home;
