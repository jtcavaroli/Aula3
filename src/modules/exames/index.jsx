import { useState } from "react";
import ExamesTable from "../exames/ExamesTable";
import { usePaciente } from "../../hooks/usePaciente";

function Exames() {
  const { dados, atualizarExames } = usePaciente();
  const { exames } = dados;
  const [carregando, setCarregando] = useState(false);

  const examesOrdenados = [...exames].sort(
    (a, b) => new Date(b.data) - new Date(a.data),
  );

  const handleAtualizar = async () => {
    setCarregando(true);
    await atualizarExames();
    setCarregando(false);
  };

  return (
    <div className="main-content">
      <div className="page-header">
        <h2>Exames</h2>
        <p>Confira todos os exames.</p>
      </div>
      <div style={{ marginBottom: "16px" }}>
        <button
          className="btn-primary"
          onClick={handleAtualizar}
          disabled={carregando}
        >
          {carregando ? "Atualizando..." : "Atualizar dados"}
        </button>
      </div>
      {exames && exames.length > 0 ? (
        <ExamesTable exames={examesOrdenados} />
      ) : (
        <p>Não há exames disponíveis.</p>
      )}
    </div>
  );
}

export default Exames;
