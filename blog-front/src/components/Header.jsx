import { useEffect, useState } from 'react';
import { loadCategories } from '../api';
import Navigation from './Navigation';

export default function Header() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    let ignore = false;
    loadCategories().then(data => {
      if (!ignore) setCategories(data);
    }).catch(error => {
      if (!ignore) setError(error.message);
    });
    return () => { ignore = true; };
  }, []);
  return <Navigation categories={categories} error={error} />;
}
