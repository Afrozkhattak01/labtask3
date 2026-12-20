import pour from '../assets/pour.webp';

/** A photo beside a short form or message. */
export default function SplitPage({ title, children }) {
  return (
    <section className="split">
      <div className="split-media">
        <img className="split-image" src={pour} alt="" />
      </div>
      <div className="split-body">
        <h1 className="title-lg mb-4">{title}</h1>
        {children}
      </div>
    </section>
  );
}
