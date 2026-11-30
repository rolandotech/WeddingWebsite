import { wedding } from "../data/wedding";

const marks = {
  Arrival: Clock,
  Ceremony: Rings,
  Photographs: Camera,
  Reception: Glasses,
  Dinner: Plate,
  Celebration: Notes,
};

export default function Timeline() {
  return (
    <section className="section section--paper" id="timeline">
      <div className="wrap">
        <header className="section-header">
          <h2 className="section-title">Wedding Timeline</h2>
        </header>
        <MarkDefs />
        <ol className="program">
          {wedding.program.map((item) => {
            const Mark = marks[item.title];
            return (
              <li className="program-item" key={item.title}>
                <div className="program-item__when">
                  <p className="program-item__time">{item.time}</p>
                  {Mark ? <Mark /> : null}
                </div>
                <div className="program-item__body">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function MarkDefs() {
  return (
    <svg className="program-item__defs" aria-hidden="true">
      <defs>
        <linearGradient id="mark-sage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7efe0" />
          <stop offset="0.42" stopColor="#8b9a7d" />
          <stop offset="1" stopColor="#3c4b39" />
        </linearGradient>
        <linearGradient id="mark-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff8e8" />
          <stop offset="0.38" stopColor="#e4c48a" />
          <stop offset="1" stopColor="#8a6438" />
        </linearGradient>
        <radialGradient id="mark-face" cx="36%" cy="30%" r="72%">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="0.58" stopColor="#f4e6cc" />
          <stop offset="1" stopColor="#c9b089" />
        </radialGradient>
        <linearGradient id="mark-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#e7f0df" />
          <stop offset="1" stopColor="#8fa184" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Clock() {
  return (
    <svg className="program-item__mark" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16.7" cy="17.2" r="11" fill="#31402f" />
      <circle cx="16" cy="15.6" r="11" fill="url(#mark-sage)" />
      <circle cx="16" cy="15.6" r="8.1" fill="url(#mark-face)" />
      <path d="M16 10.4v5.4l3.4 2.2" fill="none" stroke="#3c4b39" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16" cy="15.6" r="1.05" fill="#5d6b5a" />
      <ellipse cx="12.4" cy="11.6" rx="3.1" ry="1.35" fill="#fff" opacity="0.55" transform="rotate(-28 12.4 11.6)" />
    </svg>
  );
}

function Rings() {
  return (
    <svg className="program-item__mark" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="13.4" cy="18.6" r="6.3" fill="none" stroke="#6a4e30" strokeWidth="3.2" />
      <circle cx="19.6" cy="15.4" r="6.3" fill="none" stroke="#6a4e30" strokeWidth="3.2" />
      <circle cx="12.6" cy="17.4" r="6.3" fill="none" stroke="url(#mark-gold)" strokeWidth="2.9" />
      <circle cx="18.8" cy="14.2" r="6.3" fill="none" stroke="url(#mark-gold)" strokeWidth="2.9" />
      <path d="M8.4 14.6a6.3 6.3 0 0 1 6.8-3.6" fill="none" stroke="#fff8ea" strokeWidth="1" strokeLinecap="round" />
      <path d="M14.6 11.4a6.3 6.3 0 0 1 6.8-3.6" fill="none" stroke="#fff8ea" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function Camera() {
  return (
    <svg className="program-item__mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="5.6" y="12.2" width="22" height="14" rx="2.2" fill="#31402f" />
      <path d="M11.4 11.2 13.2 8h5.6l1.8 3.2" fill="#31402f" />
      <rect x="4.6" y="10.6" width="22" height="14" rx="2.2" fill="url(#mark-sage)" />
      <path d="M10.4 10.6 12.2 7.4h5.6l1.8 3.2z" fill="url(#mark-sage)" />
      <circle cx="15.6" cy="17.6" r="4.3" fill="url(#mark-gold)" />
      <circle cx="15.6" cy="17.6" r="2.15" fill="#243024" />
      <circle cx="14.5" cy="16.5" r="0.75" fill="#fff" opacity="0.9" />
      <rect x="6.4" y="12.4" width="3.2" height="1.3" rx="0.4" fill="#fff6e2" opacity="0.75" />
    </svg>
  );
}

function Glasses() {
  return (
    <svg className="program-item__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5.2 6.4h6.6l-1.3 8.4H6.5z" fill="#6d7a62" />
      <path d="M18.2 6.4h6.6l-1.3 8.4h-4z" fill="#6d7a62" />
      <path d="M4.2 5h6.6L9.5 13.4H5.5z" fill="url(#mark-glass)" />
      <path d="M17.2 5h6.6L22.5 13.4h-4z" fill="url(#mark-glass)" />
      <path d="M5.2 6.2 6.2 12" fill="none" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      <path d="M18.2 6.2 19.2 12" fill="none" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      <path d="M7.5 13.4v6.2M5.6 19.6h3.8" fill="none" stroke="url(#mark-gold)" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M20.5 13.4v6.2M18.6 19.6h3.8" fill="none" stroke="url(#mark-gold)" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function Plate() {
  return (
    <svg className="program-item__mark" viewBox="0 0 32 32" aria-hidden="true">
      <ellipse cx="19.4" cy="18.6" rx="9" ry="7" fill="#6a4e30" />
      <ellipse cx="18.4" cy="17" rx="9" ry="7" fill="url(#mark-face)" />
      <ellipse cx="18.4" cy="17" rx="5.6" ry="4.1" fill="#fffdf8" />
      <ellipse cx="18.4" cy="17" rx="5.6" ry="4.1" fill="none" stroke="#d7c4a0" strokeWidth="0.7" />
      <path d="M6.6 5.4v6.6c0 1.5 2.4 1.5 2.4 0V5.4" fill="none" stroke="#6a4e30" strokeWidth="2" strokeLinecap="round" />
      <path d="M7.8 8v13.4" fill="none" stroke="#6a4e30" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.4 5.4v6.6c0 1.5 2.4 1.5 2.4 0V5.4" fill="none" stroke="url(#mark-gold)" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M7.6 8v13.4" fill="none" stroke="url(#mark-gold)" strokeWidth="1.05" strokeLinecap="round" />
    </svg>
  );
}

function Notes() {
  return (
    <svg className="program-item__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M20.4 6.6v11.2" fill="none" stroke="#31402f" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17.6" cy="19.8" r="3" fill="#31402f" />
      <path d="M20.4 7.2 13 9.6v11" fill="none" stroke="#31402f" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10.2" cy="22.6" r="3" fill="#31402f" />
      <path d="M19.4 5.4v11.2" fill="none" stroke="url(#mark-gold)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16.6" cy="18.4" r="2.7" fill="url(#mark-gold)" />
      <path d="M19.4 6 12 8.4v11" fill="none" stroke="url(#mark-gold)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="9.2" cy="21.2" r="2.7" fill="url(#mark-gold)" />
      <path d="M15.4 16.8a2 2 0 0 1 1.5-0.2" fill="none" stroke="#fff8ea" strokeWidth="0.7" strokeLinecap="round" />
    </svg>
  );
}
