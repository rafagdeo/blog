import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router';
import { AuthContext } from '../contexts/auth-context';

export default function ProtectedRoute() {
  const { accessToken, carregando } = useContext(AuthContext);

  if (carregando) {
    return <p>Verificando seu login...</p>;
  }

  if (!accessToken) {
    return <Navigate to="/painel" replace />;
  }

  return <Outlet />;
}