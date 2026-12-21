import { useEffect, useState } from 'react';
import { loadCategories } from '../api/index';
import { Link } from 'react-router';
import concatFuntion from '../auxiliar/functions';

function Header() {
  const [categories, setCategories] = useState([]);
  const [errorApi, setError] = useState('');

  useEffect(() => {
    loadCategories()
      .then(setCategories)
      .catch((error) => setError(error.message));
  }, []);

  return (
    <>
      <section className="bg-black text-white py-4">
        <div className="flex container mx-auto justify-between items-center">
          <div className="flex align-middle">
            <Link to="/" className="text-3xl hover:text-blue-500 font-bold">
              Blog
            </Link>
          </div>
          {errorApi && (
            <p className="mt-4 text-center text-sm text-gray-600">
              API de categorias indisponível no momento.
            </p>
          )}
          {categories.length > 0  && (
            <div className="flex gap-6">
              {categories.map((category) => (
                <Link
                  key={category.id ?? category.name}
                  className="rounded-lg text-lg hover:underline decoration-2 hover:decoration-blue-600"
                  to={`/category/${category.slug}`}
                >
                  {concatFuntion(category.name)}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Header;
