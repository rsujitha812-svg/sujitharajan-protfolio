import { WEB, PYTHON } from "../data.js";

const concepts = [
  ["01", "Student Data Dashboard", "Data analysis", "Exploring student marks, averages and pass/fail patterns through clear visual summaries.", ["Python", "Data visualization"], "Dashboard concept"],
  ["02", "House Price Prediction", "Machine learning", "Exploring how house size, room count and location can help estimate property prices.", ["Python", "Machine learning"], "ML concept"],
  ["03", "E-commerce Application", "Web development", "Exploring a simple shopping experience with product browsing and a clear user journey.", ["Django", "Web development"], "Application concept"]
];

export default function Projects() {
  return (
    <section id="work" className="wrap block portfolio-work">
      <p className="hero-kicker">01 / Selected work</p>
      <h2>Ideas into practice.</h2>
      <p className="section-intro">A mix of concepts I’m exploring and practical tools I’m building as I learn.</p>
      <div className="concept-grid">
        {concepts.map(([number, name, category, text, tags, status]) => (
          <article className="concept-card" key={name}>
            <div className="concept-top"><span>{number}</span><span>{category}</span></div>
            <h3>{name}</h3><p>{text}</p>
            <div className="concept-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            <span className="concept-status">{status}</span>
          </article>
        ))}
      </div>
      <details className="project-archive">
        <summary>More experiments <span aria-hidden="true">↗</span></summary>
        <p>Web and Python tools from my existing portfolio. Links have not been independently verified.</p>
        <ul>
          {[...WEB, ...PYTHON].map(({name, text}) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}
        </ul>
      </details>
    </section>
  );
}
