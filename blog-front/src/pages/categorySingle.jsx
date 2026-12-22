import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getCategoryWithPosts } from '../api/index';
import ArticleCard from '../components/ArticleCard';

function PostsDaCategoria() {
  const { url } = useParams();

  const formatCategoryName = url.replaceAll('-', ' ');

  return (
    <>
      <section className="container page">
        <h1 className="category-heading">Posts da categoria <span className='text-blue-600 font-bold'>{formatCategoryName}</span></h1>
        <ListaDePosts key={url} categoryUrl={url} />
      </section>
    </>
  );
}

function ListaDePosts({ categoryUrl }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  return <div className="articles-grid">{posts.map(post => <ArticleCard key={post.id} article={post} />)}</div>;
}

export default PostsDaCategoria;
