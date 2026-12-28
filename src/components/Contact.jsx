import CopyEmail from "./CopyEmail.jsx";
import ExternalLink from "./ExternalLink.jsx";
import { SOCIALS } from "../data.js";

export default function Contact() {
  return (
    <section id="contact" className="band">
      <div className="wrap block">
        <h2>Let’s talk</h2>
        <p className="lead">I’m open to internships, collaborations and learning opportunities.</p>
        <a className="mail" href={`mailto:${SOCIALS.email}`}>{SOCIALS.email}</a>
        <div className="links">
          <CopyEmail email={SOCIALS.email} />
          <ExternalLink href={SOCIALS.github}>GitHub</ExternalLink>
          <ExternalLink href={SOCIALS.linkedin}>LinkedIn</ExternalLink>
        </div>
      </div>
    </section>
  );
}
