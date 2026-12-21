import { useEffect, useState } from 'react';
import { loadArticles } from '../api';
import { SquarePen } from 'lucide-react';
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
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ignorar = false;

    loadArticles()
      .then((artigos) => {
        if (!Array.isArray(artigos)) {
          throw new Error('A API não retornou uma lista de artigos.');
        }
        if (!ignorar) setPosts(artigos);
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
  }, []);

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
        <table className="mt-12 border border-gray-300 rounded-xl overflow-x-scroll">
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
                  <td className="p-3">{post.category_name || 'Sem categoria'}</td>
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
                      to={`/dashoard/edit-post/${post.slug}`}
                      className="w-100"
                    >
                      <SquarePen />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </>
  );
}

export default Dashboard;
