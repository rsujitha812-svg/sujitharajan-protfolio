import ExternalLink from "./ExternalLink.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { WEB, PYTHON } from "../data.js";

export default function Projects() {
  return (
    <section id="work" className="wrap block">
      <p className="hero-kicker">Selected work</p>
      <h2>Projects &amp; experiments.</h2>
      <div className="cards">
        {WEB.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
      <h2 className="sub">Python projects for the terminal.</h2>
      <ul className="rows">
        {PYTHON.map(({ name, text, code }) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
            <ExternalLink href={code} aria-label={`View code for ${name}`}>View code</ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
