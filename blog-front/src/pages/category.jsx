import { useState } from 'react';
import { createCategoryApi } from '../api/index';

function Category() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await createCategoryApi(name);
      setMessage('Categoria criada com sucesso!');
    } catch (error) {
      setMessage(error.message || 'Erro ao criar a categoria');
    }
  }

  return (
    <>
      <section className="form-page page">
        <h1 className="form-title">Criar categoria</h1>

        <form onSubmit={handleSubmit} className="form-panel">
          <label htmlFor="name">Nome da categoria</label>
          <input
            className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            type="text"
          />
          <button
            type="submit"
            className="mt-4 btn-primary"
          >
            Cadastrar
          </button>
        </form>

        {message && <p>{message}</p>}
      </section>
    </>
  );
}

export default Category;
