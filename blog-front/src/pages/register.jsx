import { createUser } from '../api/authApi';
import { useNavigate } from 'react-router';
import { useState } from 'react';

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback('');

    const formData = { name, email, phone, pass, confirmPass };

    try {
      const registerResult = await createUser(formData);

      if (!registerResult) {
        throw new Error('Erro ao criar usuário');
      }

      navigate('/dashboard', { replace: true });
    } catch (error) {
      setFeedback(error.message || 'Erro ao efetuar o cadastro.');
    }
  }

  return (
    <section className="login-page form-panel">
      <h1 className="form-title">Bem-vindo</h1>
      <p className="login-description">
        Cadastre-se para gerenciar suas publicações.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <label htmlFor="nameId">Nome Completo</label>
          <input
            type="text"
            name="name"
            id="nameId"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="input"
          />
        </div>
        <div className="flex flex-col gap-4">
          <label htmlFor="emailId">E-mail</label>
          <input
            type="email"
            name="email"
            id="emailId"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="input"
          />
        </div>
        <div className="flex flex-col gap-4">
          <label htmlFor="phoneId">Telefone</label>
          <input
            type="text"
            name="phone"
            id="phoneId"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            className="input"
          />
        </div>
        <div className="flex flex-col gap-4">
          <label htmlFor="passwordId">Senha</label>
          <input
            type="text"
            name="password"
            id="passwordId"
            value={pass}
            onChange={(event) => setPass(event.target.value)}
            required
            className="input"
          />
        </div>
        <div className="flex flex-col gap-4">
          <label htmlFor="passwordConfirmId">Confirme sua senha</label>
          <input
            type="text"
            name="confirmPassword"
            id="passwordConfirmId"
            value={confirmPass}
            onChange={(event) => setConfirmPass(event.target.value)}
            required
            className="input"
          />
        </div>
        <button type="submit" className="btn-primary">
          Cadastre-se
        </button>
      </form>

      {feedback && (
        <p role="status" className="mt-4 text-center">
          {feedback}
        </p>
      )}
    </section>
  );
}

export default Register;
