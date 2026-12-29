import { useState } from "react";
import { SOCIALS } from "../data.js";

export default function Hero() {
  const [ok, setOk] = useState(true);

  return (
    <section id="home" className="wrap hero">
      <div className="hero-copy">
      <p className="hero-kicker">Computer Science · AI &amp; ML</p>
      <h1>
        Sujitha R.
        <br />
        Building and learning with technology.
      </h1>
      <p className="lead">
        A second-year Computer Science student building with Python and the web.
      </p>
      <div className="actions">
        <a className="btn" href="#work">
          See my work
        </a>
        <a className="more" href={`mailto:${SOCIALS.email}`}>
          Email me
        </a>
      </div>
      </div>
      <div className="portrait">
        {ok ? (
          <img
            src="/sujitha.jpg"
            alt="Sujitha R"
            width="720"
            height="960"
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
