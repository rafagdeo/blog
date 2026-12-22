import { useContext } from 'react';
import { AuthContext } from '../contexts/auth-context';
import Navigation from './Navigation';

export default function HeaderAdmin() {
  const { logout } = useContext(AuthContext);
  return <Navigation admin logout={logout} />;
}
