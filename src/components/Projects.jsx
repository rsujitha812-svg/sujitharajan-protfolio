import { WEB, PYTHON } from "../data.js";
const concepts = [
  ["01","Student Data Dashboard","Data analysis","Exploring student marks, averages and pass/fail patterns through clear visual summaries.",["Python","Data visualization"],"Runnable Python example","https://github.com/rsujitha812-svg/sujitharajan-protfolio/tree/main/examples/student-dashboard"],
  ["02","House Price Prediction","Machine learning","Exploring how house size, room count and location can help estimate property prices.",["Python","Machine learning"],"Runnable formula example","https://github.com/rsujitha812-svg/sujitharajan-protfolio/tree/main/examples/house-price-estimator"],
  ["03","E-commerce Application","Web development","Exploring a simple shopping experience with product browsing and a clear user journey.",["Django","Web development"],"Application concept"]
];
export default function Projects(){
  return <section id="work" className="wrap block portfolio-work">
    <p className="hero-kicker">01 / Selected work</p>
    <h2>Ideas into practice.</h2>
    <p className="section-intro">Concepts I’m exploring, alongside smaller tools from my portfolio.</p>
    <div className="concept-grid">{concepts.map(([number,name,category,text,tags,status,source])=><article className="concept-card" key={name}>
      <div className="concept-top"><span>{number}</span><span>{category}</span></div>
      <h3>{name}</h3><p>{text}</p><div className="concept-tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div><span className="concept-status">{status}</span>{source && <a href={source}>View source and instructions</a>}
    </article>)}</div>
    <details className="project-archive"><summary>More experiments</summary><p>Links below are listed in my portfolio; availability has not been verified.</p>
      <ul>{[...WEB,...PYTHON].map(({name,text,code,live})=><li key={name}><strong>{name}</strong><p>{text}</p><div className="links">{live&&<a href={live}>Demo <span className="skip">for {name}</span></a>}<a href={code}>Code <span className="skip">for {name}</span></a></div></li>)}</ul>
    </details>
  </section>;
}
