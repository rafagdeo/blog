import { useEffect, useState } from 'react';
import { loadArticlesPage } from '../api';
import { ArrowLeft, ArrowRight, Eye, Plus, SquarePen } from 'lucide-react';
import { Link } from 'react-router';
import ArticleImage from '../components/ArticleImage';

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [erro, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ignorar = false;

    loadArticlesPage(page, 10)
      .then(({ posts, pagination }) => {
        if (!Array.isArray(posts)) {
          throw new Error('A API não retornou uma lista de artigos.');
        }

        if (!ignorar) {
          setPosts(posts);
          setPagination(pagination);
        }
      })
      .catch((error) => {
        if (!ignorar) setError(error.message);
      })
      .finally(() => {
        if (!ignorar) setCarregando(false);
      });

    return () => {
      ignorar = true;
    };
  }, [page]);

  function changePage(nextPage) {
    setCarregando(true);
    setError('');
    setPage(nextPage);
  }

  return (
    <main className="container page dashboard-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Seu conteúdo</p>
          <h1>Artigos</h1>
          <p>Organize suas ideias e acompanhe suas publicações.</p>
        </div>
        <Link to="/dashboard/create-post" className="btn-primary">
          <Plus size={18} /> Criar artigo
        </Link>
      </div>
      <section
        className="content-panel"
        aria-label="Lista de artigos"
        aria-busy={carregando}
      >
        <div className="panel-heading">
          <h2>Todas as publicações</h2>
          <span className="count-badge">
            {pagination?.total ?? '—'} artigos
          </span>
        </div>
        {carregando ? (
          <p className="empty-state" role="status">
            Carregando artigos...
          </p>
        ) : erro ? (
          <p className="empty-state error-message" role="alert">
            {erro}
          </p>
        ) : !posts.length ? (
          <div className="empty-state">
            <h2>Nenhum artigo por aqui ainda</h2>
            <p>Comece compartilhando sua primeira ideia.</p>
            <Link className="text-link" to="/dashboard/create-post">
              Criar primeiro artigo <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <table className="articles-table">
            <caption className="sr-only">
              Artigos, categorias, datas e status de publicação
            </caption>
            <thead>
              <tr>
                <th scope="col">Artigo</th>
                <th scope="col">Categoria</th>
                <th scope="col">Publicado em</th>
                <th scope="col">Status</th>
                <th scope="col">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <div className="article-cell">
                      <ArticleImage
                        src={post.primary_image}
                        alt=""
                        className="table-thumbnail"
                      />
                      <div>
                        <span className="article-id">ID #{post.id}</span>
                        <Link
                          className="article-title"
                          to={`/posts/${post.id}`}
                        >
                          {post.title}
                        </Link>
                        <p className="article-summary">
                          {post.short_description}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td data-label="Categoria">
                    <span className="category-tag">
                      {post.category_name || 'Sem categoria'}
                    </span>
                  </td>
                  <td data-label="Publicado em" className="date-cell">
                    {post.created_at
                      ? new Date(post.created_at).toLocaleDateString('pt-BR')
                      : '—'}
                  </td>
                  <td data-label="Status">
                    <span
                      className={`status-badge ${post.status === 'public' ? 'published' : post.status === 'draft' ? 'draft' : ''}`}
                    >
                      {post.status === 'public'
                        ? 'Publicado'
                        : post.status === 'draft'
                          ? 'Rascunho'
                          : 'Desconhecido'}
                    </span>
                  </td>
                  <td className="table-action">
                    <Link
                      to={`/posts/${post.id}`}
                      className="icon-button"
                      aria-label={`Visualizar artigo: ${post.title}`}
                      title='Visualizar'
                    >
                      <Eye size={19} />
                      <span className="mobile-action-label">
                        Visualizar artigo
                      </span>
                    </Link>
                    <Link
                      to={`/posts/${post.id}`}
                      className="icon-button"
                      aria-label={`Editar artigo: ${post.title}`}
                      title='Editar'
                    >
                      <SquarePen size={19} />
                      <span className="mobile-action-label">
                        Editar artigo
                      </span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {pagination && !erro && (
          <div className="pagination">
            <span>
              Página <strong>{pagination.page}</strong> de{' '}
              {pagination.totalPages || 1}
            </span>
            <div className="pagination-actions">
              <button
                type="button"
                disabled={carregando || !pagination.hasPreviousPage}
                onClick={() => changePage(page - 1)}
                className="btn-secondary"
              >
                <ArrowLeft size={16} /> Anterior
              </button>
              <button
                type="button"
                disabled={carregando || !pagination.hasNextPage}
                onClick={() => changePage(page + 1)}
                className="btn-secondary"
              >
                Próxima <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
