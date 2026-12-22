import { useState } from 'react';
import { ImageOff } from 'lucide-react';

export default function ArticleImage({ src, alt, className = '', ...props }) {
  return <ImageContent key={src} src={src} alt={alt} className={className} {...props} />;
}

function ImageContent({ src, alt, className, ...props }) {
  const [failed, setFailed] = useState(false);
  const url = !src ? null : /^(https?:)?\/\//.test(src) ? src : src.startsWith('/storage/library/') ? src : `/storage/library/${src}`;
  if (!url || failed) return <div className={`image-placeholder ${className}`} role="img" aria-label={alt || 'Imagem indisponível'}><ImageOff size={24} aria-hidden="true" /><span>Sem imagem</span></div>;
  return <img {...props} src={url} alt={alt} className={className} onError={() => setFailed(true)} />;
}
