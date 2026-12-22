import { Routes, Route } from 'react-router';
import Home from '../pages/home';
import Category from '../pages/category';
import CreatePost from '../pages/createPost';
import SinglePost from '../pages/singlePost';
import CategoryPage from '../pages/categorySingle';
import Login from '../pages/login';
import Dashboard from '../pages/dashboard';
import ProtectedRoute from './ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import Register from '../pages/register';

function WebRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="posts/:id" element={<SinglePost />} />
        <Route path="category/:url" element={<CategoryPage />} />
      </Route>

      <Route path="painel" element={<Login />} />
      <Route path="register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="dashboard" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="create-post" element={<CreatePost />} />
          <Route path="edit-post" element={<CreatePost />} />
          <Route path="create-category" element={<Category />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default WebRoutes;
