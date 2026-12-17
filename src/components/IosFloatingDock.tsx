"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import {
  Command,
  Cpu,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Orbit,
  TrainFront,
} from "lucide-react";
import { APPS, type AppProject } from "@/lib/i18n";
import { useApp } from "./AppProvider";

const APP_ICONS: Record<AppProject["id"], React.ComponentType<{ className?: string }>> = {
  jabotransit: TrainFront,
  anteroid: Orbit,
  mydevice: Cpu,
  urusin: FileCheck2,
  ruangortu: HeartPulse,
  catsimulasi: GraduationCap,
};

function DockIcon({
  app,
  mouseX,
  onSelect,
}: {
  app: AppProject;
  mouseX: MotionValue<number>;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-120, 0, 120], [44, 66, 44]);
  const width = useSpring(widthSync, { mass: 0.15, stiffness: 260, damping: 18 });

  const Icon = APP_ICONS[app.id];

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="liquid-glass pointer-events-none absolute -top-11 whitespace-nowrap rounded-xl px-2.5 py-1 text-[11px] font-semibold shadow-xl"
        >
          <span>{app.name}</span>
          <span className="ml-1.5 font-mono text-[9px] text-cyan-400">{app.version}</span>
        </motion.div>
      )}
      <motion.button
        ref={ref}
        type="button"
        style={{ width, height: width }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={onSelect}
        whileTap={{ scale: 0.9 }}
        aria-label={app.name}
        className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br ${app.accentFrom} ${app.accentTo} text-white shadow-lg transition-shadow hover:shadow-xl`}
      >
        {/* iOS Specular Top Sheen */}
        <span className="pointer-events-none absolute inset-x-1 top-0.5 h-1/3 rounded-t-xl bg-gradient-to-b from-white/40 to-transparent" />
        <Icon className="relative z-10 h-5 w-5 sm:h-6 sm:w-6" />
      </motion.button>
      <span className="mt-1 h-1 w-1 rounded-full bg-white/45" />
    </div>
  );
}

export function IosFloatingDock() {
  const { setSelectedApp, setCommandOpen } = useApp();
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 sm:block"
    >
      <div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="ios-dock flex h-[74px] items-end gap-2.5 rounded-[26px] px-3.5 pb-2.5"
      >
        {APPS.map((app) => (
          <DockIcon
            key={app.id}
            app={app}
            mouseX={mouseX}
            onSelect={() => setSelectedApp(app)}
          />
        ))}

        <div className="mx-1 mb-3 h-8 w-px bg-white/15" />

        <div className="relative flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.18, y: -4 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => setCommandOpen(true)}
            aria-label="Open Command Palette"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[var(--text-primary)] backdrop-blur-xl transition hover:border-cyan-400/60"
          >
            <Command className="h-5 w-5 text-cyan-400" />
          </motion.button>
          <span className="mt-1 h-1 w-1 rounded-full bg-cyan-400/80" />
        </div>
      </div>
    </motion.div>
  );
}
