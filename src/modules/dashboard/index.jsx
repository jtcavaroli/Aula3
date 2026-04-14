import { useMemo } from "react";

import LoadingSpinner from "../../components/LoadingSpinner";
import { usePaciente } from "../../hooks/usePaciente";
import { formatarDataHora } from "../../utils/formatarDataHora";
import { formatarStatus } from "../../utils/formatarStatus";

function DashboardPage() {
  const { dados } = usePaciente();
  const { paciente, exames, consultas } = dados;

  const consultasRecentes = useMemo(() => {
    return consultas
      .filter((c) => c.status !== "cancelada")
      .sort((a, b) => new Date(b.data) - new Date(a.data))
      .slice(0, 5);
  }, [consultas]);

  if (!paciente || !exames.length || !consultas.length) {
    return <LoadingSpinner />;
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Bem-vindo, {paciente.nome}!</p>
      </div>
      <div className="card-consultas">
        <h3 className="card-title">Consultas Recentes</h3>
        {consultasRecentes.slice(0, 3).map((consulta) => {
          const { data, hora } = formatarDataHora(consulta.data);
          return (
            <div key={consulta.id} className="consulta-item">
              <div className="consulta-info">
                <strong>{consulta.especialidade}</strong>
                <span> — {consulta.medico}</span>
              </div>
              <div className="consulta-meta">
                <span className="consulta-data">
                  {data} às {hora}
                </span>
                <span
                  className={`badge ${consulta.status?.trim().toLowerCase()}`}
                >
                  {formatarStatus(consulta.status)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DashboardPage;
