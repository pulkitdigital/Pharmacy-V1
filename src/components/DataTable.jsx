import Section from './Section.jsx';

/* On phones each row becomes a small card, with the column name before each value */
export function Table({ columns, children }) {
  return (
    <div className="tbl">
      <table>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th scope="col" key={i}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        {children}
      </table>
    </div>
  );
}

export default function DataTable({ columns, rows, note, ...section }) {
  return (
    <Section {...section}>
      <Table columns={columns}>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((cell, i) => (
                <td key={i} data-h={columns[i + 1]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
      {note}
    </Section>
  );
}
