import { useContext } from "react";
import { PacienteContext } from "../contexts/PacienteContext";

export const usePaciente = () => {
  const context = useContext(PacienteContext);
  if (!context) {
    throw new Error('usePaciente deve ser usado dentro de um PacienteProvider');
  }
  return context;
};