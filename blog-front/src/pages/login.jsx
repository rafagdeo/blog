import { loginUser, verificarSessao } from '../api/index';
import { useNavigate } from 'react-router';
import { useContext, useState } from 'react';
import { AuthContext } from '../contexts/auth-context';
import { Eye, EyeOff } from 'lucide-react';

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPass] = useState('');
  const [feedback, setFeedback] = useState('');

  const [mostrarSenha, setMostrarSenha] = useState(false);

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
    <section className="login-page form-panel">
      <p className="eyebrow">Blog / Painel</p>
      <h1 className="form-title">Bem-vindo de volta.</h1>
      <p className="login-description">
        Entre para gerenciar suas publicações.
      </p>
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
          <div className="relative">
            <input
              type={mostrarSenha ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPass(event.target.value)}
              autoComplete="current-password"
              className="input pr-12"
            />

            <button
              type="button"
              onClick={() => setMostrarSenha((atual) => !atual)}
              aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center"
            >
              {mostrarSenha ? (
                <EyeOff size={20} aria-hidden="true" />
              ) : (
                <Eye size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <button type="submit" className="btn-primary">
          Entrar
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
