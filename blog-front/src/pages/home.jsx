import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { loadArticles } from '../api';
import ArticleImage from '../components/ArticleImage';
import ArticleCard from '../components/ArticleCard';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let ignore = false;
    loadArticles()
      .then((data) => {
        if (!ignore) setArticles(data);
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
  }, []);
  const featured = articles[0];
  return (
    <main className="container page">
      <div className="editorial-heading">
        <p className="eyebrow">Ideias que merecem espaço</p>
        <h1>
          Novas histórias.
          <br />
          <span>Outros pontos de vista.</span>
        </h1>
      </div>
      {loading ? (
        <p className="empty-state" role="status">
          Carregando artigos...
        </p>
      ) : error ? (
        <p className="empty-state error-message" role="alert">
          Não foi possível carregar os artigos: {error}
        </p>
      ) : !featured ? (
        <p className="empty-state">Novas histórias chegam em breve.</p>
      ) : (
        <>
          <article className="featured-article">
            <div className="featured-content">
              <span className="featured-label">Em destaque</span>
              <h2>
                <Link to={`/posts/${featured.id}`}>{featured.title}</Link>
              </h2>
              <p>{featured.short_description}</p>
              <Link className="btn-primary" to={`/posts/${featured.id}`}>
                Ler história <ArrowUpRight size={18} />
              </Link>
            </div>
            <ArticleImage
              src={featured.primary_image}
              alt={featured.title}
              className="featured-image"
            />
          </article>
          {articles.length > 1 && (
            <section className="latest-section">
              <div className="section-heading">
                <h2>Últimas publicações</h2>
                <span>Mais para descobrir</span>
              </div>
              <div className="articles-grid">
                {articles.slice(1).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </main>
  );
}
