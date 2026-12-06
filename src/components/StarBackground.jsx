import { lazy, Suspense } from "react";

const SolarSystem = lazy(() => import("./SolarSystem"));

export const StarBackground = ({ field }) => (
  <div aria-hidden="true" className="star-field fixed inset-0 overflow-hidden pointer-events-none z-0">
    {field.stars.map((star, index) => (
      <span
        key={index}
        className="star"
        style={{
          left: `${star.x}%`,
          top: `${star.y}%`,
          width: star.size,
          height: star.size,
          "--drift-duration": `${star.duration}s`,
          "--twinkle-duration": `${star.twinkle}s`,
          "--star-delay": `${star.delay}s`,
        }}
      />
    ))}
    {field.streaks.map((streak, index) => (
      <span
        key={`streak-${index}`}
        className="shooting-streak"
        style={{
          left: `${streak.x}%`,
          top: `${streak.y}%`,
          animationDelay: `${streak.delay}s`,
        }}
      />
    ))}
    <Suspense fallback={null}>
      {field.objects.map((object) => (
        <SolarSystem key={object.variant} variant={object.variant} style={{
          left: `${object.x}%`, top: `${object.y}%`,
          width: `clamp(60px, ${object.size}vw, 150px)`,
          opacity: object.opacity, filter: `blur(${object.blur}px)`,
        }} />
      ))}
    </Suspense>
  </div>
);
