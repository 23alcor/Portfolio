export function createSpaceField(random = Math.random) {
  const between = (min, max) => min + random() * (max - min);
  const variants = ["primary", "distant", "amber", "ice", "blackhole", "void"];
  for (let index = variants.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [variants[index], variants[swap]] = [variants[swap], variants[index]];
  }
  // Spread the objects around the edges so the main text stays readable.
  const regions = [
    [8, 24, 10, 25], [38, 58, 8, 20], [76, 91, 12, 27],
    [8, 23, 74, 88], [40, 60, 80, 91], [77, 91, 73, 88],
  ];
  return {
    stars: Array.from({ length: 72 }, () => ({
      x: between(0, 100), y: between(0, 100),
      size: random() < 0.15 ? between(3, 4) : between(1.5, 2.5),
      duration: between(24, 60), twinkle: between(5, 13), delay: between(-60, 0),
    })),
    streaks: Array.from({ length: 3 }, () => ({
      x: between(0, 80), y: between(0, 45), delay: between(-16, 0),
    })),
    objects: variants.map((variant, index) => {
      const [minX, maxX, minY, maxY] = regions[index];
      return {
        variant, x: between(minX, maxX), y: between(minY, maxY),
        size: between(7, 12), opacity: between(0.22, 0.4), blur: between(1.4, 2.6),
      };
    }),
  };
}
