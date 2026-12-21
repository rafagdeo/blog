import { useEffect, useState } from 'react';
import { AuthContext } from './auth-context';
import { verificarSessao } from '../api';

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let cancelado = false;

    async function recuperarSessao() {
      const tokenSalvo = sessionStorage.getItem('accessToken');

      try {
        if (!tokenSalvo) return;

        await verificarSessao(tokenSalvo);

        if (!cancelado) {
          setAccessToken(tokenSalvo);
        }
      } catch {
        if (!cancelado) {
          sessionStorage.removeItem('accessToken');
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    recuperarSessao();

    return () => {
      cancelado = true;
    };
  }, []);

  function login(token) {
    sessionStorage.setItem('accessToken', token);
    setAccessToken(token);
  }

  function logout() {
    sessionStorage.removeItem('accessToken');
    setAccessToken(null);
  }

  return (
    <AuthContext.Provider
      value={{ accessToken, carregando, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}