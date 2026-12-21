import { Link, useNavigate } from 'react-router';
import {
  Button,
  Menu,
  MenuHandler,
  MenuItem,
  MenuList,
} from '@material-tailwind/react';
import { useContext } from 'react';
import { AuthContext } from '../contexts/auth-context';

function HeaderAdmin() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  return (
    <>
      <section className="bg-black text-white py-4">
        <div className="flex container mx-auto justify-between items-center">
          <div className="flex align-middle">
            <Link to="/" className="text-3xl hover:text-blue-500 font-bold">
              Blog
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <Menu placement="bottom-start">
              <MenuHandler>
                <Button
                  variant="text"
                  ripple={false}
                  className="flex items-center gap-2 rounded-lg px-4 py-2  text-lg font-medium normal-case text-white hover:bg-white/10 focus:bg-white/10 active:bg-white/10"
                >
                  Postagem
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
              </MenuHandler>
              <MenuList className="min-w-[200px] rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                <MenuItem
                  onClick={() => navigate('/dashboard/create-post')}
                  className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                >
                  Criar Artigo
                </MenuItem>
              </MenuList>
            </Menu>
            <Menu placement="bottom-start">
              <MenuHandler>
                <Button
                  variant="text"
                  ripple={false}
                  className="flex items-center gap-2 rounded-lg px-4 py-2  text-lg font-medium normal-case text-white hover:bg-white/10 focus:bg-white/10 active:bg-white/10"
                >
                  Categorias
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Button>
              </MenuHandler>
              <MenuList className="min-w-[200px] rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                <MenuItem
                  onClick={() => navigate('/dashboard/create-category')}
                  className="block rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                >
                  Criar Categoria
                </MenuItem>
              </MenuList>
            </Menu>

            <button className="rounded-lg text-lg hover:underline decoration-2 hover:decoration-blue-600" onClick={logout}>Sair</button>
          </div>
        </div>
      </section>
    </>
  );
}

export default HeaderAdmin;
