import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RADIUS = 1.7;
const SEGMENTS = 72;
const IDLE_SPEED = 0.15;
const TILT = 0.35;

const createGlobeGeometry = (meridians, parallels) => {
  const points = [];
  const addPoint = (polar, azimuth) =>
    points.push(
      new THREE.Vector3().setFromSphericalCoords(RADIUS, polar, azimuth),
    );

  for (let m = 0; m < meridians; m++) {
    const azimuth = (m / meridians) * Math.PI * 2;
    for (let s = 0; s < SEGMENTS; s++) {
      addPoint((s / SEGMENTS) * Math.PI, azimuth);
      addPoint(((s + 1) / SEGMENTS) * Math.PI, azimuth);
    }
  }

  for (let p = 1; p <= parallels; p++) {
    const polar = (p / (parallels + 1)) * Math.PI;
    for (let s = 0; s < SEGMENTS; s++) {
      addPoint(polar, (s / SEGMENTS) * Math.PI * 2);
      addPoint(polar, ((s + 1) / SEGMENTS) * Math.PI * 2);
    }
  }

  return new THREE.BufferGeometry().setFromPoints(points);
};

const GlobeLines = ({
  drag,
  meridians,
  parallels,
  color,
  opacity,
  isMotionReduced,
}) => {
  const tiltRef = useRef();
  const spinRef = useRef();
  const materialRef = useRef();
  const geometry = useMemo(
    () => createGlobeGeometry(meridians, parallels),
    [meridians, parallels],
  );
  const targetColor = useMemo(() => new THREE.Color(color), [color]);

  useFrame((_, frameDelta) => {
    const delta = Math.min(frameDelta, 0.05);
    const { current } = drag;

    if (current.isDragging) {
      spinRef.current.rotation.y += current.dx;
      tiltRef.current.rotation.x = THREE.MathUtils.clamp(
        tiltRef.current.rotation.x + current.dy,
        -1.2,
        1.2,
      );
      current.velocity = THREE.MathUtils.lerp(
        current.velocity,
        current.dx / delta,
        0.3,
      );
      current.dx = 0;
      current.dy = 0;
    } else {
      const idleSpeed = isMotionReduced ? 0 : IDLE_SPEED;
      current.velocity = isMotionReduced
        ? 0
        : THREE.MathUtils.damp(current.velocity, 0, 2, delta);
      spinRef.current.rotation.y += (idleSpeed + current.velocity) * delta;
      tiltRef.current.rotation.x = THREE.MathUtils.damp(
        tiltRef.current.rotation.x,
        TILT,
        2,
        delta,
      );
    }

    materialRef.current.color.lerp(
      targetColor,
      1 - Math.exp(-8 * delta),
    );
  });

  return (
    <group ref={tiltRef} rotation={[TILT, 0, 0.2]}>
      <lineSegments ref={spinRef} geometry={geometry}>
        <lineBasicMaterial ref={materialRef} transparent opacity={opacity} />
      </lineSegments>
    </group>
  );
};

const Globe = ({
  meridians = 20,
  parallels = 9,
  color,
  activeColor,
  background,
  opacity = 0.7,
  isDraggable = true,
}) => {
  const containerRef = useRef();
  const drag = useRef({ isDragging: false, dx: 0, dy: 0, velocity: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isGrabbed, setIsGrabbed] = useState(false);
  const [isMotionReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting),
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const release = () => {
    drag.current.isDragging = false;
    setIsGrabbed(false);
  };

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={`size-full select-none ${
        isDraggable ? "cursor-grab active:cursor-grabbing touch-pan-y" : ""
      }`}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      onPointerDown={(e) => {
        if (!isDraggable) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        Object.assign(drag.current, {
          isDragging: true,
          dx: 0,
          dy: 0,
          velocity: 0,
          x: e.clientX,
          y: e.clientY,
        });
        setIsGrabbed(true);
      }}
      onPointerMove={(e) => {
        const { current } = drag;
        if (!current.isDragging) return;
        current.dx += (e.clientX - current.x) * 0.006;
        current.dy += (e.clientY - current.y) * 0.006;
        current.x = e.clientX;
        current.y = e.clientY;
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 45 }}
      >
        <fog attach="fog" args={[background, 3.3, 6.6]} />
        <GlobeLines
          drag={drag}
          meridians={meridians}
          parallels={parallels}
          color={isHovered || isGrabbed ? activeColor : color}
          opacity={opacity}
          isMotionReduced={isMotionReduced}
        />
      </Canvas>
    </div>
  );
};

export default Globe;
