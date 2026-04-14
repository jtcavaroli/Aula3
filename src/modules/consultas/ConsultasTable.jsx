import { formatarDataHora } from "../../utils/formatarDataHora";
import { formatarStatus } from "../../utils/formatarStatus";

function ConsultasTable({ consultas }) {
  return (
    <div className="tabela-container">
      <table className="tabela-consultas">
        <thead>
          <tr>
            <th>Data</th>
            <th>Médico</th>
            <th>Especialidade</th>
            <th>Status</th>
            <th>Local</th>
          </tr>
        </thead>
        <tbody>
          {consultas.map((consulta) => {
            const { data, hora } = formatarDataHora(consulta.data);

            return (
              <tr key={consulta.id}>
                <td>
                  {data} às {hora}
                </td>
                <td>{consulta.medico}</td>
                <td>{consulta.especialidade}</td>
                <td>
                  <span className={`badge ${consulta.status}`}>
                    {formatarStatus(consulta.status)}
                  </span>
                </td>
                <td>{consulta.local}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ConsultasTable;
