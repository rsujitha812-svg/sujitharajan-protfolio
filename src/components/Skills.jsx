import { SKILLS } from "../data.js";

export default function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap block">
        <h2>Skills</h2>
        <dl>
          {SKILLS.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
