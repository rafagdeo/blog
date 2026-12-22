import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import ArticleImage from '../components/ArticleImage';
import { loadArticle } from '../api/index';

function SinglePost() {
  const { id } = useParams();
  return <PostContent key={id} id={id} />;
}

function PostContent({ id }) {

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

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

      <main className="reading-page page">
        {loading ? (
          <p>Carregando artigo...</p>
        ) : error ? (
          <p>Não foi possível carregar o artigo: {error}</p>
        ) : !article ? (
          <p>Artigo não encontrado.</p>
        ) : (
          <article>
            <ArticleImage
              className="reading-image"
              src={article.primary_image}
              alt={article.title}
            />
            <div className="flex flex-wrap gap-4 items-center py-4">
              <span>{formattedDate}</span>
              <span className='bg-blue-200 rounded-xl px-3'>{article.category_name}</span>
            </div>

            <h1 className="reading-title">{article.title}</h1>

            <p className="my-4">{article.short_description}</p>

            <div className="article-body whitespace-pre-wrap">{article.description}</div>
          </article>
        )}
      </main>
    </>
  );
}

export default SinglePost;
