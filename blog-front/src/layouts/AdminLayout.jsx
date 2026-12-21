import { Outlet } from 'react-router';
import HeaderAdmin from '../components/HeaderAdmin';

export default function AdminLayout() {
  return (
    <>
      <HeaderAdmin />
      <Outlet />
    </>
  );
}