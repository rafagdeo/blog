import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarUsuario() {
      try {
        const resposta = await fetch("/api/me", {
          credentials: "include", // envia o cookie da sessão
        });

        if (resposta.status === 401) {
          setUsuario(null);
          return;
        }

        if (!resposta.ok) {
          throw new Error("Não foi possível consultar a sessão");
        }

        setUsuario(await resposta.json());
      } catch (erro) {
        setUsuario(null);
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    }

    carregarUsuario();
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, setUsuario, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}