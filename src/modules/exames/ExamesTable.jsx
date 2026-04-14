import { formatarData } from "../../utils/formatarDataHora";
import { formatarStatus } from "../../utils/formatarStatus";

function ExamesTable({ exames }) {
  return (
    <div className="card-consultas">
      <h3 className="titulo">Exames</h3>

      <div className="lista-exames">
        {exames.map((exame) => {
          const { data } = formatarData(exame.data);

          return (
            <div key={exame.id} className="consulta-item">
              <div className="consulta-info">
                <strong>{exame.tipo}</strong>
              </div>

              <div className="consulta-meta">
                <span className="data">{data}</span>

                <span className={`badge ${exame.status}`}>
                  {formatarStatus(exame.status)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExamesTable;
