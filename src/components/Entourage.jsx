import { wedding } from "../data/wedding";

function EntourageCard({ group }) {
  return (
    <article className="entourage-card">
      <p className="kicker">{group.title}</p>
      {group.names.map((name) => (
        <p className="entourage-card__name" key={name}>
          {name}
        </p>
      ))}
    </article>
  );
}

export default function Entourage() {
  return (
    <section className="section section--white" id="entourage">
      <div className="wrap">
        <div className="arch-frame">
          <svg className="arch-frame__crest" viewBox="0 0 140 64" aria-hidden="true">
            <path d="M70 58V22" stroke="#c4a574" strokeWidth="1.1" />
            <path d="M70 40C52 36 38 24 28 8C48 14 60 26 70 34" fill="none" stroke="#5d6b5a" strokeWidth="1.3" />
            <path d="M70 40C88 36 102 24 112 8C92 14 80 26 70 34" fill="none" stroke="#5d6b5a" strokeWidth="1.3" />
            <path d="M70 32C54 28 42 18 36 6" fill="none" stroke="#c4a574" strokeWidth="1" />
            <path d="M70 32C86 28 98 18 104 6" fill="none" stroke="#c4a574" strokeWidth="1" />
            <circle cx="70" cy="48" r="2.2" fill="#c4a574" />
          </svg>
          <div className="arch-frame__inner">
            <header className="section-header">
              <h2 className="section-title">Presenting our parents, sponsors and entourage</h2>
            </header>
            <div className="entourage-grid">
              {wedding.entourage.parents.map((group) => (
                <EntourageCard group={group} key={group.title} />
              ))}
            </div>
            <div className="entourage-grid entourage-grid--party">
              {wedding.entourage.party.map((group) => (
                <EntourageCard group={group} key={group.title} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
