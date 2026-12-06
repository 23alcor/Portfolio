import { useEffect, useRef } from "react";
import * as THREE from "three";

const systems = {
  blackhole: { blackHole: true, tilt: 0.3, planets: [] },
  void: { blackHole: true, tilt: -0.4, planets: [] },
  primary: {
    sun: 0xffa534, tilt: 0.12,
    planets: [
      { radius: 1.1, size: 0.12, color: 0xd79a61, speed: 0.28 },
      { radius: 1.9, size: 0.18, color: 0x78acc5, speed: 0.17 },
      { radius: 2.8, size: 0.24, color: 0xd9b879, speed: 0.1, rings: true },
    ],
  },
  distant: {
    sun: 0xffcd83, tilt: -0.35,
    planets: [
      { radius: 1.4, size: 0.25, color: 0xc17151, speed: 0.19 },
      { radius: 2.7, size: 0.3, color: 0x7fbbb0, speed: 0.08 },
    ],
  },
  amber: {
    sun: 0xff8752, tilt: 0.45,
    planets: [
      { radius: 0.9, size: 0.09, color: 0xa4a0a0, speed: 0.32 },
      { radius: 1.5, size: 0.16, color: 0xe6c57f, speed: 0.22 },
      { radius: 2.1, size: 0.22, color: 0xb46a47, speed: 0.14 },
      { radius: 2.9, size: 0.16, color: 0x9aacc7, speed: 0.07 },
    ],
  },
  ice: {
    sun: 0xe8f3ff, tilt: -0.55,
    planets: [
      { radius: 0.85, size: 0.08, color: 0xbcc9d5, speed: 0.3 },
      { radius: 1.3, size: 0.1, color: 0x799bb5, speed: 0.23 },
      { radius: 1.85, size: 0.2, color: 0x8cbdc7, speed: 0.16, rings: true },
      { radius: 2.4, size: 0.13, color: 0xdfc3a0, speed: 0.1 },
      { radius: 3, size: 0.18, color: 0x607da5, speed: 0.06 },
    ],
  },
};

export default function SolarSystem({ variant, style }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const system = systems[variant];
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      // Keep the static sun on devices without WebGL support.
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 30);
    camera.position.set(0, 4.5, 8);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const sunlight = new THREE.PointLight(0xffe5ae, 12, 15, 1);
    scene.add(sunlight);
    const keyLight = new THREE.DirectionalLight(0xffffff, 2);
    keyLight.position.set(-3, 5, 4);
    scene.add(keyLight);

    const sphere = new THREE.SphereGeometry(1, 32, 24);
    const sun = new THREE.Mesh(sphere, system.blackHole
      ? new THREE.MeshBasicMaterial({ color: 0x010102 })
      : new THREE.MeshStandardMaterial({
        color: system.sun, emissive: system.sun, emissiveIntensity: 0.2, roughness: 0.9,
      }));
    sun.scale.setScalar(system.blackHole ? 0.62 : 0.42);
    scene.add(sun);

    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.z = system.tilt;
    scene.add(orbitGroup);
    if (system.blackHole) {
      [0.8, 1.05, 1.35].forEach((radius, index) => {
        const disk = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.045 - index * 0.012, 8, 96, Math.PI * 1.7),
          new THREE.MeshBasicMaterial({
            color: index === 0 ? 0xffd085 : 0xe67e3c,
            transparent: true,
            opacity: 0.8 - index * 0.2,
          }),
        );
        disk.rotation.x = Math.PI / 2;
        disk.rotation.z = index * 2;
        orbitGroup.add(disk);
      });
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.64, 0.025, 8, 96),
        new THREE.MeshBasicMaterial({ color: 0xffbd70, transparent: true, opacity: 0.6 }),
      );
      rim.lookAt(camera.position);
      scene.add(rim);
    }
    const planets = system.planets.map((planet, index) => {
      const pivot = new THREE.Group();
      pivot.rotation.y = index * 2.3 + system.tilt * 4;
      const body = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({ color: planet.color, roughness: 0.8 }));
      body.scale.setScalar(planet.size);
      body.position.x = planet.radius;
      pivot.add(body);
      if (planet.rings) {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(planet.size * 1.35, planet.size * 2, 64),
          new THREE.MeshStandardMaterial({ color: 0xc6ac80, side: THREE.DoubleSide, transparent: true, opacity: 0.8 }),
        );
        ring.rotation.x = -Math.PI / 2.5;
        ring.position.x = planet.radius;
        pivot.add(ring);
      }
      orbitGroup.add(pivot);
      return { pivot, speed: planet.speed };
    });

    const render = () => renderer.render(scene, camera);
    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    container.dataset.ready = "true";

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let previousTime;
    const animate = (time) => {
      const delta = previousTime === undefined ? 0 : Math.min((time - previousTime) / 1000, 0.1);
      previousTime = time;
      planets.forEach(({ pivot, speed }) => { pivot.rotation.y += delta * speed; });
      if (system.blackHole) orbitGroup.rotation.y += delta * 0.15;
      render();
    };
    const updateAnimation = () => {
      previousTime = undefined;
      const visible = !document.hidden && document.documentElement.classList.contains("dark");
      renderer.setAnimationLoop(!visible || reducedMotion.matches ? null : animate);
      if (visible) render();
    };
    const themeObserver = new MutationObserver(updateAnimation);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", updateAnimation);
    reducedMotion.addEventListener("change", updateAnimation);
    updateAnimation();

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", updateAnimation);
      reducedMotion.removeEventListener("change", updateAnimation);
      const geometries = new Set();
      const materials = new Set();
      scene.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        if (object.material) materials.add(object.material);
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      delete container.dataset.ready;
    };
  }, [variant]);

  return (
    <div ref={containerRef} className={`solar-system solar-system--${variant}`} style={style}>
      <span className="solar-sun" />
    </div>
  );
}
