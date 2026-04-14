import { createContext, useState, useCallback } from "react";
import { post, get } from "../services/api";

export const PacienteContext = createContext(null);

const dadosIniciais = {
  paciente: null,
  exames: [],
  consultas: [],
  notificacoes: [],
};

export const PacienteProvider = ({ children }) => {
  const [dados, setDados] = useState(dadosIniciais);
  const [error, setError] = useState(null);

  const login = useCallback(async (carteirinha, senha) => {
    setError(null);
    try {
      const paciente = await post("/login", { carteirinha, senha });

      const [exames, consultas, notificacoes] = await Promise.all([
        get(`/exames?pacienteId=${paciente.id}`),
        get(`/consultas?pacienteId=${paciente.id}`),
        get(`/notificacoes?pacienteId=${paciente.id}`),
      ]);

      setDados({ paciente, exames, consultas, notificacoes });
    } catch (error) {
      console.error("Login error:", error);
      setError("Falha no login. Verifique suas credenciais e tente novamente.");
    }
  }, []);

  const logout = useCallback(() => {
    setDados(dadosIniciais);
  }, []);

  const atualizarExames = async () => {
    const exames = await get(`/exames?pacienteId=${dados.paciente.id}`);
    setDados((prev) => ({ ...prev, exames }));
  };

  const atualizarConsultas = async () => {
    const consultas = await get(`/consultas?pacienteId=${dados.paciente.id}`);
    setDados((prev) => ({ ...prev, consultas }));
  };

  const atualizarNotificaoes = async () => {
    const notificacoes = await get(`/notificacoes?pacienteId=${paciente.id}`);
    setDados((prev) => ({ ...prev, notificacoes }));
  };

  return (
    <PacienteContext.Provider
      value={{
        dados,
        login,
        logout,
        atualizarExames,
        atualizarConsultas,
        atualizarNotificaoes,
        error,
      }}
    >
      {children}
    </PacienteContext.Provider>
  );
};
