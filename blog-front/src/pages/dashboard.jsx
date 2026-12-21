import { useEffect, useState } from 'react';
import { loadArticlesPage } from '../api';
import { ArrowLeft, ArrowRight, SquarePen } from 'lucide-react';
import { Link } from 'react-router';

function Dashboard() {
  const thead = [
    'ID',
    'Título',
    'Breve descrição',
    'Categoria',
    'Capa',
    'Criado',
    'Status',
    'Editar',
  ];

  const [posts, setPosts] = useState([]);
  const [erro, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ignorar = false;

    setCarregando(true);
    setError('');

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

  function urlImagem(caminho) {
    const path = caminho.startsWith('/storage/library/')
      ? caminho
      : `/storage/library/${caminho}`;

    return `http://localhost:3000${path}`;
  }

  function StatusBadge({ status }) {
    const estilos = 'inline-block rounded-full px-3 py-1 text-xs font-semibold';

    if (status === 'public') {
      return (
        <span className={`${estilos} bg-green-100 text-green-700`}>
          Publicado
        </span>
      );
    }

    if (status === 'draft') {
      return (
        <span className={`${estilos} bg-yellow-100 text-yellow-800`}>
          Rascunho
        </span>
      );
    }

    return (
      <span className={`${estilos} bg-gray-100 text-gray-700`}>
        Desconhecido
      </span>
    );
  }
  return (
    <>
      <section className="my-24 container mx-auto">
        <h1 className="text-3xl font-bold">Lista de artigos</h1>
        <table className="mt-12 border border-gray-300 rounded-xl w-100">
          <thead className="bg-gray-200 p-4">
            <tr className="p-4">
              {thead.map((head) => (
                <th key={head} scope="col" className="p-4 text-left">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {carregando ? (
              <tr>
                <td colSpan={thead.length} className="p-4" role="status">
                  Carregando artigos...
                </td>
              </tr>
            ) : erro ? (
              <tr>
                <td
                  colSpan={thead.length}
                  className="p-4 text-red-600"
                  role="alert"
                >
                  {erro}
                </td>
              </tr>
            ) : posts.length === 0 ? (
              <tr>
                <td colSpan={thead.length} className="p-4">
                  Nenhum artigo encontrado.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-t border-gray-200 hover:bg-gray-50"
                >
                  <td className="p-3">{post.id}</td>
                  <td className="p-3 font-medium">{post.title}</td>
                  <td className="p-3">{post.short_description}</td>
                  <td className="p-3">
                    {post.category_name || 'Sem categoria'}
                  </td>
                  <td className="p-3">
                    {post.primary_image ? (
                      <img
                        src={urlImagem(post.primary_image)}
                        alt={post.title}
                        className="h-16 w-24 rounded-lg object-cover"
                      />
                    ) : (
                      'Sem capa'
                    )}
                  </td>
                  <td className="p-3">
                    {post.created_at
                      ? new Date(post.created_at).toLocaleDateString('pt-BR')
                      : '—'}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={post.status} />
                  </td>
                  <td className="justidy-end flex align-middle items-center">
                    <Link
                      to={`/dashboard/edit-post/${post.slug}`}
                      className="w-100"
                    >
                      <SquarePen />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot className="bg-gray-200">
            <tr>
              <td colSpan={thead.length} className="p-4">
                Total de artigos: {pagination?.total ?? 0}
              </td>
            </tr>
          </tfoot>
        </table>
        {pagination && (
          <div className="mt-4 flex w-full justify-between items-center gap-4">
            <span className="w-1/2">
              Página {pagination.page} de {pagination.totalPages || 1}
            </span>
            <div className="flex w-1/2  gap-4 items-center justify-end">
              <button
                type="button"
                disabled={carregando || !pagination.hasPreviousPage}
                onClick={() => setPage((atual) => atual - 1)}
                className="rounded border px-3 py-2 disabled:opacity-50 flex items-center gap-2"
              > 
                < ArrowLeft width={20} />
                Anterior
              </button>

              <button
                type="button"
                disabled={carregando || !pagination.hasNextPage}
                onClick={() => setPage((atual) => atual + 1)}
                className="rounded border px-3 py-2 disabled:opacity-50 flex items-center gap-2"
              >
                Próxima
                < ArrowRight width={20} />
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default Dashboard;
