import LoginHeader from "./LoginHeader";
import LoginForm from "./LoginForm";
import LoginTip from "./LoginTip";

import { useContext } from "react";
import { PacienteContext } from "../../contexts/PacienteContext";

const LoginPage = () => {
  const { setPaciente } = useContext(PacienteContext);
  return (
    <main className="login-page" id="login-page">
      <div className="login-card">
        <LoginHeader title="Portal do Paciente" brand="Unimed" icon="🏥" />
        <LoginForm setPaciente={setPaciente} />
        <LoginTip carteirinha="0089234000012" senha={123456} />
      </div>
    </main>
  );
};

export default LoginPage;
