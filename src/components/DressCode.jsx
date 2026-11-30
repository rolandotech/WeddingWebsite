import { wedding } from "../data/wedding";

export default function DressCode() {
  const { dressCode } = wedding;

  return (
    <section className="section section--sage-soft" id="dress">
      <div className="wrap">
        <header className="section-header">
          <h2 className="section-title">Dress Code</h2>
        </header>

        {[
          {
            title: "Principal Sponsors",
            looks: [dressCode.ninong, dressCode.ninang],
            showLabels: true,
          },
          {
            title: "Secondary Sponsors",
            looks: [dressCode.secondaryNinong, dressCode.secondaryNinang],
          },
        ].map((group) => (
          <div className="sponsor-block" key={group.title}>
            <h3 className="subhead">{group.title}</h3>
            <div className="sponsor-grid">
              {group.looks.map((person) => (
                <article className="look-card" key={`${group.title}-${person.copy}`}>
                  <img
                    src={person.image}
                    alt={person.alt}
                    className={person.fit === "contain" ? "look-card__fit" : undefined}
                  />
                  {group.showLabels ? <p className="kicker">{person.title}</p> : null}
                  <p>{person.copy}</p>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="guest-block">
          <h3 className="subhead">Guests</h3>
          <div className="palette palette--photos" aria-label="Guest colour palette">
            {dressCode.palette.map((tone) => (
              <figure className="swatch swatch--photo" key={tone.name}>
                <img src={tone.image} alt="" />
                <i style={{ background: tone.hex }} />
                <figcaption>{tone.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="dress-notes">
          {dressCode.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
