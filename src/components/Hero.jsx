import { SOCIALS } from "../data.js";

export default function Hero() {
  return (
    <section id="home" className="wrap hero">
      <h1>
        Sujitha R.
        <br />
        I make useful things.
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
      <div className="portrait">
        <img
          src="/sujitha.jpg"
          alt="Sujitha R"
          width="720"
          height="960"
          loading="eager"
          decoding="async"
        />
      </div>
    </section>
  );
}
