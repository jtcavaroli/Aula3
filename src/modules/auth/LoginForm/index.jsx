import { useState, useRef, useEffect, useCallback } from "react";

import InputField from "../../../components/InputField";
import { usePaciente } from "../../../hooks/usePaciente";

//import "./style.css";

function LoginForm() {
  const { login, error } = usePaciente();
  const [formData, setFormData] = useState({ carteirinha: "", senha: "" });

  const carteirinhaRef = useRef(null);

  useEffect(() => {
    carteirinhaRef.current?.focus();
  }, []);

  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      await login(formData.carteirinha, formData.senha);
    },
    [login, formData.carteirinha, formData.senha],
  );

  return (
    <form onSubmit={handleSubmit} className="login-form" id="login-form">
      <InputField
        ref={carteirinhaRef}
        id="carteirinha"
        type="text"
        placeholder="Digite sua carteirinha"
        label="Carteirinha"
        value={formData.carteirinha}
        onChange={handleChange}
      />

      <InputField
        id="senha"
        type="password"
        placeholder="Digite sua senha"
        label="Senha"
        value={formData.senha}
        onChange={handleChange}
      />

      {error && (
        <div className="error-message" id="login-error">
          {error}
        </div>
      )}

      <button type="submit" className="btn-primary">
        Entrar
      </button>
    </form>
  );
}

export default LoginForm;
