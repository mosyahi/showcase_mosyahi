"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useApp } from "./AppProvider";

interface SphereSpec {
  color: number;
  emissive: number;
  radius: number;
  pos: [number, number, number];
  speed: number;
  amp: number;
  phase: number;
}

const SPHERES: SphereSpec[] = [
  // Lush green sphere (top-right, like reference)
  { color: 0x4ade80, emissive: 0x16a34a, radius: 1.55, pos: [3.6, 1.85, -1.6], speed: 0.55, amp: 0.42, phase: 0 },
  // Glossy coral-red sphere (overlapping top-right)
  { color: 0xf43f5e, emissive: 0xbe123c, radius: 0.92, pos: [2.25, 2.45, 0.4], speed: 0.72, amp: 0.35, phase: 1.1 },
  // Rose-pink centerpiece orb (behind glass cards)
  { color: 0xfb7185, emissive: 0x9f1239, radius: 1.38, pos: [-0.8, 0.45, -1.2], speed: 0.48, amp: 0.48, phase: 2.2 },
  // Soft mint accent orb
  { color: 0x86efac, emissive: 0x059669, radius: 0.78, pos: [0.55, -0.75, -0.4], speed: 0.68, amp: 0.36, phase: 3.1 },
  // Sky cyan pearl orb (right edge)
  { color: 0x38bdf8, emissive: 0x0284c7, radius: 0.68, pos: [4.35, 0.35, 0.8], speed: 0.85, amp: 0.38, phase: 4.0 },
  // Warm golden-amber orb (bottom-right)
  { color: 0xfbbf24, emissive: 0xb45309, radius: 1.18, pos: [3.1, -2.55, -0.8], speed: 0.52, amp: 0.44, phase: 1.8 },
  // Pearl lavender orb (left side)
  { color: 0xc4b5fd, emissive: 0x6d28d9, radius: 1.32, pos: [-3.95, -0.85, -1.0], speed: 0.45, amp: 0.42, phase: 2.8 },
  // Deep cobalt-violet orb (top-left)
  { color: 0x818cf8, emissive: 0x3730a3, radius: 0.95, pos: [-3.2, 2.75, -1.5], speed: 0.62, amp: 0.34, phase: 0.6 },
];

export function SpatialGlassScene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useApp();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === "dark" ? 1.18 : 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.2);

    // Bright studio 3-point lighting for candy-glossy 3D spheres
    const ambient = new THREE.AmbientLight(0xffffff, theme === "dark" ? 0.95 : 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xa5b4fc, 14, 30);
    fillLight.position.set(-6, -4, 6);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 12, 28);
    rimLight.position.set(6, -5, 4);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    const meshes: { mesh: THREE.Mesh; spec: SphereSpec }[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    SPHERES.forEach((spec) => {
      const geo = new THREE.SphereGeometry(spec.radius, 48, 48);
      const mat = new THREE.MeshPhysicalMaterial({
        color: spec.color,
        emissive: spec.emissive,
        emissiveIntensity: theme === "dark" ? 0.22 : 0.14,
        metalness: 0.18,
        roughness: 0.14,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        reflectivity: 0.95,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...spec.pos);
      group.add(mesh);
      meshes.push({ mesh, spec });
      geometries.push(geo);
      materials.push(mat);
    });

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollRatio = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = window.scrollY / maxScroll;
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

      group.rotation.y = currentMouse.x * 0.16 + scrollRatio * 0.45;
      group.rotation.x = -currentMouse.y * 0.1;

      meshes.forEach(({ mesh, spec }) => {
        mesh.position.y =
          spec.pos[1] + Math.sin(t * spec.speed + spec.phase) * spec.amp + scrollRatio * 1.1;
        mesh.position.x =
          spec.pos[0] + Math.cos(t * spec.speed * 0.7 + spec.phase) * (spec.amp * 0.6);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-95"
    />
  );
}
