import { useLayoutEffect, useRef, useState } from "react";

export function OpeningIntro({ onComplete, onArrive }) {
  const skipRef = useRef(null);
  const overlayRef = useRef(null);
  const [trails] = useState(() => Array.from({ length: 120 }, () => ({
    angle: Math.random() * 360,
    distance: 5 + Math.random() * 56,
    delay: Math.random() * 200,
    size: Math.random() < 0.15 ? 3 : 1.5,
  })));

  useLayoutEffect(() => {
    const root = overlayRef.current.parentElement;
    const heading = root.querySelector("#hero h1");
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const measure = () => {
      // Offset measurements stay stable while the heading is being transformed.
      let x = 0;
      let y = 0;
      for (let element = heading; element; element = element.offsetParent) {
        x += element.offsetLeft;
        y += element.offsetTop;
      }
      root.style.setProperty("--intro-name-x", `${window.innerWidth / 2 - x - heading.offsetWidth / 2}px`);
      root.style.setProperty("--intro-name-y", `${window.innerHeight / 2 - y - heading.offsetHeight / 2}px`);
    };
    measure();
    root.dataset.introReady = "true";
    window.addEventListener("resize", measure);
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    skipRef.current.focus({ preventScroll: true });
    const timeout = window.setTimeout(onComplete, 7000);
    const arrivalTimeout = window.setTimeout(onArrive, 3500);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotion = () => { if (reducedMotion.matches) onComplete(); };
    reducedMotion.addEventListener("change", handleMotion);
    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(arrivalTimeout);
      window.removeEventListener("resize", measure);
      delete root.dataset.introReady;
      root.style.removeProperty("--intro-name-x");
      root.style.removeProperty("--intro-name-y");
      reducedMotion.removeEventListener("change", handleMotion);
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      previousFocus?.focus({ preventScroll: true });
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, [onComplete, onArrive]);

  return (
    <div
      ref={overlayRef}
      className="opening-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening animation"
      onKeyDown={(event) => {
        if (event.key === "Escape") onComplete();
        if (event.key === "Tab") {
          event.preventDefault();
          skipRef.current.focus();
        }
      }}
    >
      <div className="intro-space" aria-hidden="true">
        {trails.map((trail, index) => (
          <span key={index} className="intro-star" style={{
            "--angle": `${trail.angle}deg`,
            "--distance": `${trail.distance}vmin`,
            "--flight-delay": `${trail.delay}ms`,
            "--star-size": `${trail.size}px`,
          }} />
        ))}
      </div>
      <button ref={skipRef} type="button" className="intro-skip" onClick={onComplete}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
