"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useApp } from "./AppProvider";

const ORBIT_COLORS = [0x22d3ee, 0xa855f7, 0x10b981, 0xf59e0b, 0xf43f5e, 0x6366f1];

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
    renderer.toneMappingExposure = theme === "dark" ? 1.25 : 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.5);

    // Lighting — iOS studio iridescent rim lights
    const ambient = new THREE.AmbientLight(0xffffff, theme === "dark" ? 0.65 : 1.1);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x38bdf8, 18, 30);
    keyLight.position.set(6, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc084fc, 16, 30);
    rimLight.position.set(-6, -4, 5);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x34d399, 12, 26);
    accentLight.position.set(0, 6, -4);
    scene.add(accentLight);

    // Master floating 3D sculpture group
    const sculpture = new THREE.Group();
    sculpture.position.set(2.3, 0.1, 0);
    scene.add(sculpture);

    // 1. Liquid Glass TorusKnot Core
    const knotGeo = new THREE.TorusKnotGeometry(1.35, 0.36, 160, 28);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: theme === "dark" ? 0xbae6fd : 0x38bdf8,
      metalness: 0.15,
      roughness: 0.08,
      transmission: 0.72,
      thickness: 1.4,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 1,
      iridescenceIOR: 1.35,
      transparent: true,
      opacity: theme === "dark" ? 0.82 : 0.55,
    });
    const knotMesh = new THREE.Mesh(knotGeo, glassMat);
    sculpture.add(knotMesh);

    // 2. Outer Iridescent Wireframe Geodesic Shell
    const shellGeo = new THREE.IcosahedronGeometry(2.55, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: theme === "dark" ? 0x67e8f9 : 0x0284c7,
      wireframe: true,
      transparent: true,
      opacity: theme === "dark" ? 0.14 : 0.12,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    sculpture.add(shellMesh);

    // 3. 6 Orbiting App Glass Spheres
    const orbitGroup = new THREE.Group();
    sculpture.add(orbitGroup);
    const satGeo = new THREE.SphereGeometry(0.18, 24, 24);
    const satellites: { mesh: THREE.Mesh; angle: number; radius: number; yOff: number; speed: number }[] = [];

    ORBIT_COLORS.forEach((hex, idx) => {
      const satMat = new THREE.MeshPhysicalMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: theme === "dark" ? 0.45 : 0.25,
        roughness: 0.15,
        metalness: 0.2,
        clearcoat: 1,
      });
      const mesh = new THREE.Mesh(satGeo, satMat);
      orbitGroup.add(mesh);
      satellites.push({
        mesh,
        angle: (idx / ORBIT_COLORS.length) * Math.PI * 2,
        radius: 2.85 + (idx % 2) * 0.45,
        yOff: (idx % 3 - 1) * 0.65,
        speed: 0.32 + idx * 0.04,
      });
    });

    // 4. Shimmering 3D Spatial Particles
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: theme === "dark" ? 0x93c5fd : 0x3b82f6,
      size: 0.055,
      transparent: true,
      opacity: theme === "dark" ? 0.55 : 0.35,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse, Gyroscope & Scroll parallax state
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollRatio = 0;
    let baseBeta: number | null = null;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null && e.beta === null) return;
      const gamma = e.gamma ?? 0;
      const beta = e.beta ?? 0;
      if (baseBeta === null) baseBeta = beta;
      targetMouse.x = Math.max(-1, Math.min(1, gamma / 28));
      targetMouse.y = Math.max(-1, Math.min(1, -(beta - baseBeta) / 28));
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
    window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      // Responsive center shift on mobile vs desktop
      const isMobile = window.innerWidth < 1024;
      const baseX = isMobile ? 0 : 2.5 - scrollRatio * 2.4;
      const baseY = isMobile ? 1.2 - scrollRatio * 1.4 : 0.1 - scrollRatio * 0.6;

      sculpture.position.x += (baseX + currentMouse.x * 0.6 - sculpture.position.x) * 0.06;
      sculpture.position.y += (baseY + currentMouse.y * 0.45 - sculpture.position.y) * 0.06;

      knotMesh.rotation.x = t * 0.22 + scrollRatio * 2.6 + currentMouse.y * 0.35;
      knotMesh.rotation.y = t * 0.31 + scrollRatio * 3.2 + currentMouse.x * 0.45;

      shellMesh.rotation.x = -t * 0.12 - scrollRatio * 1.4;
      shellMesh.rotation.y = -t * 0.16;

      satellites.forEach((s) => {
        const a = s.angle + t * s.speed;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a * 1.4) * 0.55 + s.yOff,
          Math.sin(a) * s.radius
        );
      });

      particles.rotation.y = t * 0.025 + currentMouse.x * 0.08;
      particles.rotation.x = currentMouse.y * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("deviceorientation", onDeviceOrientation);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      knotGeo.dispose();
      glassMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      satGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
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
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-85"
    />
  );
}
