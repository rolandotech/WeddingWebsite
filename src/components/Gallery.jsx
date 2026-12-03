import { useEffect, useRef, useState } from "react";
import { wedding } from "../data/wedding";

const PAGE_SIZE = 9;

export default function Gallery() {
  const [active, setActive] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [frame, setFrame] = useState({ current: 0, previous: null, direction: 1 });
  const swipe = useRef(null);
  const photos = wedding.gallery.slice(0, visibleCount);
  const hasMore = visibleCount < wedding.gallery.length;
  const total = wedding.gallery.length;
  const currentPhoto = wedding.gallery[frame.current];
  const previousPhoto = frame.previous === null ? null : wedding.gallery[frame.previous];

  const stepSlide = (direction) => {
    setFrame((frame) => ({
      current: (frame.current + direction + total) % total,
      previous: frame.current,
      direction,
    }));
  };

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 799px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;

    const start = () => {
      window.clearInterval(timer);
      if (!mobile.matches || active !== null || reduced.matches) return;
      timer = window.setInterval(() => {
        setFrame((frame) => ({
          current: (frame.current + 1) % total,
          previous: frame.current,
          direction: 1,
        }));
      }, 4000);
    };

    start();
    mobile.addEventListener("change", start);
    return () => {
      window.clearInterval(timer);
      mobile.removeEventListener("change", start);
    };
  }, [active, frame.current, total]);

  useEffect(() => {
    if (active === null) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((index) => (index + 1) % wedding.gallery.length);
      }
      if (event.key === "ArrowLeft") {
        setActive((index) => (index - 1 + wedding.gallery.length) % wedding.gallery.length);
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="section section--white gallery-section" id="gallery">
      <div className="wrap--wide">
        <header className="section-header">
          <h2 className="section-title">Pre-nup Photos</h2>
        </header>
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              className="gallery-item"
              type="button"
              key={photo.src}
              onClick={() => setActive(index)}
              aria-label={`Open photograph: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
          ))}
        </div>
        <div className="gallery-carousel" aria-roledescription="carousel" aria-label="Pre-nup photos">
          <button
            className="gallery-carousel__slide"
            type="button"
            onPointerDown={(event) => {
              swipe.current = { x: event.clientX, moved: false };
            }}
            onPointerUp={(event) => {
              if (!swipe.current) return;
              const delta = event.clientX - swipe.current.x;
              swipe.current.moved = Math.abs(delta) > 40;
              if (delta <= -40) stepSlide(1);
              if (delta >= 40) stepSlide(-1);
            }}
            onClick={() => {
              if (swipe.current?.moved) return;
              setActive(frame.current);
            }}
            aria-label={`Open photograph: ${currentPhoto.alt}`}
          >
            <span className="gallery-carousel__stage">
              {previousPhoto ? (
                <img
                  className={`gallery-carousel__photo is-leaving ${frame.direction > 0 ? "is-next" : "is-prev"}`}
                  src={previousPhoto.src}
                  alt=""
                  onAnimationEnd={() => setFrame((frame) => ({ ...frame, previous: null }))}
                />
              ) : null}
              <img
                className={`gallery-carousel__photo${previousPhoto ? ` is-entering ${frame.direction > 0 ? "is-next" : "is-prev"}` : ""}`}
                key={currentPhoto.src}
                src={currentPhoto.src}
                alt={currentPhoto.alt}
              />
            </span>
          </button>
          <div className="gallery-carousel__nav">
            <button type="button" onClick={() => stepSlide(-1)}>
              Previous
            </button>
            <span>
              {frame.current + 1} / {total}
            </span>
            <button type="button" onClick={() => stepSlide(1)}>
              Next
            </button>
          </div>
        </div>
        {hasMore ? (
          <button
            className="btn gallery-more"
            type="button"
            onClick={() =>
              setVisibleCount((count) => Math.min(count + PAGE_SIZE, wedding.gallery.length))
            }
          >
            Load more
          </button>
        ) : null}
      </div>
      {active !== null ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer">
          <div className="lightbox__toolbar">
            <button type="button" onClick={() => setActive(null)}>
              Close
            </button>
          </div>
          <img src={wedding.gallery[active].src} alt={wedding.gallery[active].alt} />
          <div className="lightbox__nav">
            <button
              type="button"
              onClick={() =>
                setActive((index) => (index - 1 + wedding.gallery.length) % wedding.gallery.length)
              }
            >
              Previous
            </button>
            <span>
              {active + 1} / {wedding.gallery.length}
            </span>
            <button
              type="button"
              onClick={() => setActive((index) => (index + 1) % wedding.gallery.length)}
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
