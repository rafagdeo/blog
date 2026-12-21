import { createArtigo, loadCategories } from '../api/index';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/auth-context';

function CreatePost() {
  const [name, setName] = useState('');
  const [shortMessage, setShortMessage] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [categoryId, setCategoryId] = useState('');
  const userFixed = 'test@test.com';
  const [status, setStatus] = useState('draft');
  const [feedback, setFeedback] = useState('');

  const [categories, setCategories] = useState([]);
  const [errorApi, setError] = useState('');

  const { accessToken } = useContext(AuthContext);

  useEffect(() => {
    loadCategories()
      .then(setCategories)
      .catch((error) => setError(error.message));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback('');

    if (!name.trim() || !shortMessage.trim() || !description.trim()) {
      setFeedback('Preencha o título, o resumo e a descrição.');
      return;
    }

    if (!categoryId) {
      setFeedback('Selecione uma categoria.');
      return;
    }

    if (image) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

      if (!allowedTypes.includes(image.type)) {
        setFeedback('Selecione uma imagem JPEG, PNG ou WebP.');
        return;
      }

      if (image.size > 5 * 1024 * 1024) {
        setFeedback('A imagem deve ter no máximo 5 MB.');
        return;
      }
    }

    const formData = new FormData();

    formData.append('title', name.trim());
    formData.append('shortDescription', shortMessage.trim());
    formData.append('description', description.trim());
    formData.append('status', status);
    formData.append('category', categoryId);
    formData.append('user', userFixed);

    if (image) {
      formData.append('images', image);
    }

    try {
      await createArtigo(formData, accessToken);
      setFeedback('Artigo criado com sucesso!');
    } catch (error) {
      setFeedback(error.message || 'Erro ao criar o artigo.');
    }
  }

  return (
    <>
      <section className="w-full md:w-[600px] mx-auto my-24">
        <h1 className="font-bold text-4xl mb-4">Criar artigo</h1>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="name">Name</label>
            <input
              className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
              placeholder="Nome da sua postagem"
              id="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              type="text"
            />
          </div>

          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="name">Short Description</label>
            <input
              className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
              placeholder="Breve descrição do artigo..."
              id="shortDescription"
              value={shortMessage}
              onChange={(event) => setShortMessage(event.target.value)}
              type="text"
            />
          </div>

          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="name">Descrição do artigo</label>
            <textarea
              rows={9}
              cols={40}
              className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
              placeholder="Descrição do artigo..."
              id="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              type="textarea"
            />
          </div>

          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="name">Imagem capa do artigo</label>
            <input
              type="file"
              id="file-input"
              accept="image/*"
              onChange={(event) => setImage(event.target.files?.[0] ?? null)}
              className='input-select'
            />
          </div>

          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="name">Selecione a categoria</label>
            {errorApi && (
              <p className="mt-4 text-center text-sm text-gray-600">
                API de categorias indisponível no momento.
              </p>
            )}
            {categories.length > 0 && (
              <select
                id="categoriesId"
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                required
                className='input-select'
              >
                <option value="">Selecione uma categoria</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="flex flex-col gap-2 mb-8">
            <label htmlFor="name">Selecione o status</label>
            <select
              id="statusId"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className='input-select'
            >
              <option value="draft">Draft</option>
              <option value="public">Public</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 rounded-xl text-white px-8 py-2"
          >
            Cadastrar
          </button>
        </form>
        {feedback && <p role="status">{feedback}</p>}
      </section>
    </>
  );
}

export default CreatePost;
