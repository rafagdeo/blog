import { loginUser, verificarSessao } from '../api/index';
import { useNavigate } from 'react-router';
import { useContext, useState } from 'react';
import { AuthContext } from '../contexts/auth-context';

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback('');

    const formData = { email, password };

    try {
      const loginResult = await loginUser(formData);

      if (!loginResult?.accessToken) {
        throw new Error('A API não retornou um token de acesso.');
      }

      const sessao = await verificarSessao(loginResult.accessToken);

      login(loginResult.accessToken);

      console.log(sessao.userId);

      navigate('/dashboard', { replace: true });
    } catch (error) {
      setFeedback(error.message || 'Erro ao efetuar o login.');
    }
  }

  return (
    <section className="w-full md:w-[600px] mx-auto mt-40 border border-gray-200 rounded-xl p-12 bg-gray-100  ">
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
          <label htmlFor="passwordId">Senha</label>
          <input
            type="password"
            name="password"
            id="passwordId"
            value={password}
            onChange={(event) => setPass(event.target.value)}
            required
            className="input"
          />
        </div>
        <button type="submit" className="btn-primary">
          Login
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

export default Login;
