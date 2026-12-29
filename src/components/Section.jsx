/* A page band with a heading. tone: "tint" (grey) or "warm" (cream) */
export default function Section({ id, title, lead, tone, className = '', action, children }) {
  const heading = (
    <>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </>
  );
  return (
    <section className={['band', tone, className].filter(Boolean).join(' ')} id={id}>
      {action ? (
        <div className="row">
          <div>{heading}</div>
          {action}
        </div>
      ) : (
        heading
      )}
      {children}
    </section>
  );
}
