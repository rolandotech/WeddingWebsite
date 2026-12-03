import { useEffect, useRef, useState } from "react";
import { wedding } from "../data/wedding";

const PAGE_SIZE = 9;

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [viewer, setViewer] = useState(null);
  const [frame, setFrame] = useState({ current: 0, previous: null, direction: 1 });
  const swipe = useRef(null);
  const slideSwipe = useRef(null);
  const photos = wedding.gallery.slice(0, visibleCount);
  const hasMore = visibleCount < wedding.gallery.length;
  const total = wedding.gallery.length;
  const currentPhoto = viewer ? wedding.gallery[viewer.current] : null;
  const previousPhoto = viewer?.previous === null || viewer?.previous === undefined
    ? null
    : wedding.gallery[viewer.previous];
  const slidePhoto = wedding.gallery[frame.current];
  const leavingSlide = frame.previous === null ? null : wedding.gallery[frame.previous];

  const openAt = (index) => {
    setViewer({ current: index, previous: null, direction: 1 });
  };

  const stepViewer = (direction) => {
    setViewer((viewer) => {
      if (!viewer) return viewer;
      return {
        current: (viewer.current + direction + total) % total,
        previous: viewer.current,
        direction,
      };
    });
  };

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
      if (!mobile.matches || viewer || reduced.matches) return;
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
  }, [viewer, frame.current, total]);

  useEffect(() => {
    if (!viewer) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return undefined;

    const timer = window.setInterval(() => stepViewer(1), 4000);
    return () => window.clearInterval(timer);
  }, [viewer?.current]);

  useEffect(() => {
    if (!viewer) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") setViewer(null);
      if (event.key === "ArrowRight") stepViewer(1);
      if (event.key === "ArrowLeft") stepViewer(-1);
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [viewer?.current]);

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
              onClick={() => openAt(index)}
              aria-label={`Open photograph: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
          ))}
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
        <div className="gallery-carousel" aria-roledescription="carousel" aria-label="Pre-nup photos">
          <button
            className="gallery-carousel__slide"
            type="button"
            onPointerDown={(event) => {
              slideSwipe.current = { x: event.clientX, moved: false };
            }}
            onPointerUp={(event) => {
              if (!slideSwipe.current) return;
              const delta = event.clientX - slideSwipe.current.x;
              slideSwipe.current.moved = Math.abs(delta) > 40;
              if (delta <= -40) stepSlide(1);
              if (delta >= 40) stepSlide(-1);
            }}
            onClick={() => {
              if (slideSwipe.current?.moved) return;
              openAt(frame.current);
            }}
            aria-label={`Open photograph: ${slidePhoto.alt}`}
          >
            <span className="gallery-carousel__stage">
              {leavingSlide ? (
                <img
                  className={`gallery-carousel__photo is-leaving ${frame.direction > 0 ? "is-next" : "is-prev"}`}
                  src={leavingSlide.src}
                  alt=""
                  onAnimationEnd={() => setFrame((frame) => ({ ...frame, previous: null }))}
                />
              ) : null}
              <img
                className={`gallery-carousel__photo${leavingSlide ? ` is-entering ${frame.direction > 0 ? "is-next" : "is-prev"}` : ""}`}
                key={slidePhoto.src}
                src={slidePhoto.src}
                alt={slidePhoto.alt}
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
      </div>
      {viewer && currentPhoto ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer">
          <div className="lightbox__toolbar">
            <button type="button" onClick={() => setViewer(null)}>
              Close
            </button>
          </div>
          <div
            className="lightbox__stage"
            onPointerDown={(event) => {
              swipe.current = { x: event.clientX, moved: false };
            }}
            onPointerUp={(event) => {
              if (!swipe.current) return;
              const delta = event.clientX - swipe.current.x;
              swipe.current.moved = Math.abs(delta) > 40;
              if (delta <= -40) stepViewer(1);
              if (delta >= 40) stepViewer(-1);
            }}
          >
            {previousPhoto ? (
              <img
                className={`lightbox__photo is-leaving ${viewer.direction > 0 ? "is-next" : "is-prev"}`}
                src={previousPhoto.src}
                alt=""
                onAnimationEnd={() => setViewer((viewer) => (viewer ? { ...viewer, previous: null } : viewer))}
              />
            ) : null}
            <img
              className={`lightbox__photo${previousPhoto ? ` is-entering ${viewer.direction > 0 ? "is-next" : "is-prev"}` : ""}`}
              key={currentPhoto.src}
              src={currentPhoto.src}
              alt={currentPhoto.alt}
            />
          </div>
          <div className="lightbox__nav">
            <button type="button" onClick={() => stepViewer(-1)}>
              Previous
            </button>
            <span>
              {viewer.current + 1} / {total}
            </span>
            <button type="button" onClick={() => stepViewer(1)}>
              Next
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
