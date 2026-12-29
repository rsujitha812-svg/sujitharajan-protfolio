import { useState } from "react";
import { SOCIALS } from "../data.js";

export default function Hero() {
  const [ok, setOk] = useState(true);

  return (
    <section id="home" className="wrap hero">
      <div className="hero-copy">
      <p className="hero-kicker">Computer Science · AI &amp; ML</p>
      <h1>
        Hi, I’m Sujitha R.
        <br />
        I build and learn with technology.
      </h1>
      <p className="lead">
        A second-year Computer Science and AI & ML student exploring Python, web development and practical projects.
      </p>
      <div className="actions">
        <a className="btn" href="#work">
          Explore my work
        </a>
        <a className="more" href={`mailto:${SOCIALS.email}`}>
          Get in touch
        </a>
      </div>
      </div>
      <div className="portrait">
        {ok ? (
          <img
            src="/Sujitha%20r.jpg"
            alt="Sujitha R"
            
            loading="eager"
            decoding="async"
            onError={() => setOk(false)}
          />
        ) : (
          <div className="avatar-fallback" aria-hidden="true">
            SR
          </div>
        )}
      </div>
    </section>
  );
}
