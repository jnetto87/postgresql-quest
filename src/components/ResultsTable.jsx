export default function ResultsTable({ columns, rows, error }) {
  if (error) {
    return <div className="results-error">⚠ {error}</div>;
  }
  if (!columns || columns.length === 0) {
    return <div className="results-empty">Nenhum resultado ainda. Execute a consulta.</div>;
  }
  if (rows.length === 0) {
    return (
      <div className="results-table-wrap">
        <table className="results-table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
        </table>
        <div className="results-empty">0 linhas retornadas.</div>
      </div>
    );
  }
  return (
    <div className="results-table-wrap">
      <table className="results-table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c}>{row[c] === null ? <span className="null-cell">NULL</span> : String(row[c])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
