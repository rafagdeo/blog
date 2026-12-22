import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ArrowUpRight, LogOut, Menu, X } from 'lucide-react';

export default function Navigation(props) {
  const location = useLocation();
  return <NavigationContent key={location.pathname} {...props} />;
}

function NavigationContent({ admin = false, categories = [], error, logout }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeMenu(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeMenu}>
      <div className="container header-inner">
        <Link
          to={admin ? '/dashboard' : '/'}
          className="brand"
          aria-label={admin ? 'Blog — painel' : 'Blog — início'}
        >
          Blog
          <span className="brand-dot">.</span>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Menu principal"
          className={`main-navigation ${open ? 'is-open' : ''}`}
        >
          {admin ? (
            <>
              <NavLink end to="/dashboard">
                Artigos
              </NavLink>
              <NavLink to="/dashboard/create-post">Criar artigo</NavLink>
              <NavLink to="/dashboard/create-category">Criar categoria</NavLink>
              <Link to="/" className="nav-site">
                Ver blog <ArrowUpRight size={15} />
              </Link>
              <button type="button" onClick={logout} className="nav-logout">
                <LogOut size={16} /> Sair
              </button>
            </>
          ) : (
            <>
              <NavLink end to="/">
                Início
              </NavLink>
              {categories.map((category) => (
                <NavLink
                  key={category.id ?? category.slug}
                  to={`/category/${category.slug}`}
                >
                  {category.name}
                </NavLink>
              ))}
              {error && (
                <span className="nav-message">Categorias indisponíveis</span>
              )}
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
