import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./modules/auth/LoginPage";
import DashboardPage from "./modules/dashboard";
import ConsultasPage from "./modules/consultas";
import ExamesPage from "./modules/exames";
import AgendamentoPage from "./modules/agendamento";
import MainLayout from "./components/MainLayout";

import { PacienteProvider } from "./contexts/PacienteContext";
import { usePaciente } from "./hooks/usePaciente";

function AppRoutes() {
  const { dados } = usePaciente();
  const { paciente } = dados;

  return (
    <Routes>
      <Route
        path="/login"
        element={!paciente ? <LoginPage /> : <Navigate to="/" />}
      />

      <Route element={paciente ? <MainLayout /> : <Navigate to="/login" />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/consultas" element={<ConsultasPage />} />
        <Route path="/exames" element={<ExamesPage />} />
        <Route path="/agendamento" element={<AgendamentoPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <PacienteProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </PacienteProvider>
  );
}

export default App;
