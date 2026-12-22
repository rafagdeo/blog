import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import ArticleImage from './ArticleImage';

export default function ArticleCard({ article }) {
  return <article className="article-card">
    <Link to={`/posts/${article.id}`} tabIndex={-1} aria-hidden="true"><ArticleImage src={article.primary_image} alt="" className="card-image" loading="lazy" /></Link>
    <div className="card-content">
      <span className="eyebrow">{article.category_name || 'Artigo'}</span>
      <h3><Link to={`/posts/${article.id}`}>{article.title}</Link></h3>
      <p>{article.short_description}</p>
      <Link to={`/posts/${article.id}`} className="text-link">Ler artigo <ArrowUpRight size={17} /></Link>
    </div>
  </article>;
}
