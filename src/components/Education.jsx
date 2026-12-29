import { CERTS } from "../data.js";

export default function Education() {
  return (
    <section id="education" className="wrap block">
      <h2>Education</h2>
      <ul className="rows">
        <li>
          <h3>B.E. Computer Science and Engineering (AI & ML)</h3>
          <p>Second year, ongoing</p>
        </li>
        {CERTS.map(([n, o]) => (
          <li key={n}>
            <h3>{n}</h3>
            <p>{o}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
