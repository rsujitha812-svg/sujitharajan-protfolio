import ExternalLink from "./ExternalLink.jsx";

const ART = {
  quicknotes: <div className="art notes"><i /><i /><i /><i /></div>,
  "pomodoro-focus": <div className="art ring"><b>25:00</b></div>,
  linkvault: <div className="art chips"><span>docs</span><span>learning</span><span>tools</span><span>ideas</span></div>,
};

export default function ProjectCard({ name, text, live, code }) {
  const slug = code.split("/").pop();
  const follow = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  return (
    <article className={`tile ${slug}`} onPointerMove={follow}>
      <h3>{name}</h3>
      <p>{text}</p>
      <div className="links">
        <ExternalLink className="btn small" href={live} aria-label={`Open ${name}`}>Open app</ExternalLink>
        <ExternalLink className="more" href={code} aria-label={`View code for ${name}`}>View code</ExternalLink>
      </div>
      <div aria-hidden="true">{ART[slug]}</div>
    </article>
  );
}
