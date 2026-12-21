import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { getCategoryWithPosts } from '../api/index';
import concatFuntion from '../auxiliar/functions';

function PostsDaCategoria() {
  const { url } = useParams();

  const formatCategoryName = url.replaceAll('-', ' ');

  return (
    <>
      <section className="container mx-auto my-12">
        <h1 className="mb-6 text-3xl font-bold">Posts da categoria <span className='text-blue-600 font-bold'>{formatCategoryName}</span></h1>
        <ListaDePosts key={url} categoryUrl={url} />
      </section>
    </>
  );
}

function ListaDePosts({ categoryUrl }) {
  const [posts, setPosts] = useState([]);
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

    async function carregar() {
      try {
        const postsDaCategoria = await getCategoryWithPosts(categoryUrl);
        if (!Array.isArray(postsDaCategoria)) {
          throw new Error('A API não retornou uma lista de posts.');
        }
        if (!ignore) setPosts(postsDaCategoria);
      } catch (error) {
        if (!ignore) setError(error.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    carregar();
    return () => {
      ignore = true;
    };
  }, [categoryUrl]);

  if (loading) return <p>Carregando posts...</p>;
  if (error)
    return <p role="alert">Não foi possível carregar os posts: {error}</p>;
  if (posts.length === 0) return <p>Essa categoria ainda não tem posts.</p>;

  const postsRenderizados = [];

  for (const post of posts) {
    postsRenderizados.push(
      <article key={post.id}>
        <img
          className="w-full object-cover h-60 rounded-3xl"
          src={urlImagem(post.primary_image)}
          alt={post.title}
        />
        <Link to={`/posts/${post.id}`}>
          <h3 className="text-xl font-semibold hover:underline">
            {concatFuntion(post.title)}
          </h3>
        </Link>
        {post.short_description && (
          <p className="mt-2 mb-6">{post.short_description}</p>
        )}
        <Link
          to={`/posts/${post.id}`}
          className="bg-blue-500 hover:bg-blue-200 text-black font-bold px-6 py-2 rounded-lg"
        >
          Ver noticia
        </Link>
      </article>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {postsRenderizados}
    </div>
  );
}

export default PostsDaCategoria;
