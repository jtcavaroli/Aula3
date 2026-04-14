import { useContext } from "react";
import { PacienteContext } from "../../contexts/PacienteContext";

const Agendamento = () => {
  const { paciente } = useContext(PacienteContext);
  return <div>consultas {paciente?.nome}</div>;
};

export default Agendamento;
