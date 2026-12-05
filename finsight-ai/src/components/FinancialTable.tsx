export function FinancialTable({ head, rows, label }: { head: string[]; rows: string[][]; label: string }) {
  return (
    <div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead><tr>{head.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map(([first, ...rest]) => (
          <tr key={first}><th scope="row">{first}</th>{rest.map((value, index) => <td key={head[index + 1]} className="num">{value}</td>)}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}
