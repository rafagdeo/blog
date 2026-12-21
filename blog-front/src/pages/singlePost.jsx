import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { loadArticle } from '../api/index';

function SinglePost() {
  const { id } = useParams();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function urlImagem(caminho) {
    if (!caminho) return null;

    const path = caminho.startsWith('/storage/library/')
      ? caminho
      : `/storage/library/${caminho}`;

    return `http://localhost:3000${path}`;
  }

  useEffect(() => {
    let ignore = false;

    setLoading(true);
    setError('');
    setArticle(null);

    loadArticle(id)
      .then((data) => {
        if (!ignore) setArticle(data);
      })
      .catch((error) => {
        if (!ignore) setError(error.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const formattedDate = article?.created_at
    ? new Intl.DateTimeFormat('pt-BR').format(new Date(article.created_at))
    : '';

  return (
    <>

      <main className="w-full md:w-[800px] mx-auto my-12 px-4">
        {loading ? (
          <p>Carregando artigo...</p>
        ) : error ? (
          <p>Não foi possível carregar o artigo: {error}</p>
        ) : !article ? (
          <p>Artigo não encontrado.</p>
        ) : (
          <article>
            <img
              className="w-full object-cover h-full md:h-[400px] rounded-3xl mb-4 border-gray-300 border"
              src={urlImagem(article.primary_image)}
              alt={article.title}
            />
            <div className="flex gap-4 items-center py-4">
              <span>{formattedDate}</span>
              <span className='bg-blue-200 rounded-xl px-3'>{article.category_name}</span>
            </div>

            <h1 className="text-3xl font-bold">{article.title}</h1>

            <p className="my-4">{article.short_description}</p>

            <div className="whitespace-pre-wrap">{article.description}</div>
          </article>
        )}
      </main>
    </>
  );
}

export default SinglePost;
