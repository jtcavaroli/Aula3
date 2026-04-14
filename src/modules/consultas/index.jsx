import { useState } from "react";
import ConsultasTable from "../consultas/ConsultasTable";
import { usePaciente } from "../../hooks/usePaciente";

function Consultas() {
  const { dados, atualizarConsultas } = usePaciente();
  const { consultas } = dados;
  const [carregando, setCarregando] = useState(false);

  const [filtro, setFiltro] = useState("");

  const consultasOrdenadas = [...consultas].sort(
    (a, b) => new Date(b.data) - new Date(a.data),
  );

  const parseDataParcial = (valor) => {
    const partes = valor.split("/");

    return {
      dia: partes[0] ? parseInt(partes[0]) : null,
      mes: partes[1] ? parseInt(partes[1]) : null,
      ano: partes[2] ? parseInt(partes[2]) : null,
    };
  };

  const matchDataParcial = (dataConsulta, filtro) => {
    const { dia, mes, ano } = parseDataParcial(filtro);

    if (dia && dataConsulta.getDate() !== dia) return false;
    if (mes && dataConsulta.getMonth() + 1 !== mes) return false;
    if (ano && dataConsulta.getFullYear() !== ano) return false;

    return true;
  };

  const consultasFiltradas = consultasOrdenadas.filter((c) => {
    const termos = (filtro || "").toLowerCase().trim().split(/\s+/);

    const dataConsulta = new Date(c.data);

    let matchTexto = true;
    let matchData = true;

    const textoBase = `
      ${c.medico}
      ${c.especialidade}
      ${c.status}
      ${c.local}
    `.toLowerCase();

    for (const termo of termos) {
      if (!termo) continue;

      if (termo.includes("/")) {
        matchData = matchDataParcial(dataConsulta, termo);
        continue;
      }

      if (!textoBase.includes(termo)) {
        matchTexto = false;
      }
    }

    return matchData && matchTexto;
  });

  const handleAtualizar = async () => {
    setCarregando(true);
    setFiltro("");
    await atualizarConsultas();
    setCarregando(false);
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <h2>Consultas</h2>
        <p>Confira todas as suas consultas agendadas e realizadas.</p>
      </div>

      <div className="toolbar">
        <button
          className="btn-primary"
          onClick={handleAtualizar}
          disabled={carregando}
        >
          {carregando ? "Atualizando..." : "Atualizar dados"}
        </button>

        <div className="toolbar-search">
          <input
            type="text"
            placeholder="Buscar Data (dd/mm/aaaa), Médico, Especialidade, Status ou Local"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="input-toolbar"
          />
        </div>
      </div>

      {consultas && consultas.length > 0 ? (
        <ConsultasTable consultas={consultasFiltradas} />
      ) : (
        <div className="card-consultas">
          <p>Não há consultas disponíveis.</p>
        </div>
      )}
    </div>
  );
}

export default Consultas;
