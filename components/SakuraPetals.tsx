"use client";

import type { CSSProperties, FC } from "react";

interface SakuraPetalsProps {
  children?: never;
}

interface Petal {
  id: number;
  left: number;
  size: number;
  fallDuration: number;
  swayDuration: number;
  delay: number;
  opacity: number;
  color: string;
  drift: number;
  rotation: number;
}

type PetalStyle = CSSProperties & {
  "--petal-fall-duration": string;
  "--petal-sway-duration": string;
  "--petal-delay": string;
  "--petal-drift": string;
  "--petal-start-rotation": string;
  "--petal-end-rotation": string;
};

const PETALS: Petal[] = [
  { id: 1, left: 3, size: 15, fallDuration: 19, swayDuration: 4.2, delay: -8, opacity: 0.62, color: "#FADCE4", drift: 26, rotation: -24 },
  { id: 2, left: 10, size: 19, fallDuration: 24, swayDuration: 5.1, delay: -15, opacity: 0.78, color: "#F7B9C8", drift: -32, rotation: 40 },
  { id: 3, left: 17, size: 13, fallDuration: 17, swayDuration: 3.8, delay: -4, opacity: 0.52, color: "#F29BB2", drift: 38, rotation: 12 },
  { id: 4, left: 24, size: 21, fallDuration: 22, swayDuration: 4.7, delay: -18, opacity: 0.84, color: "#FADCE4", drift: -24, rotation: -38 },
  { id: 5, left: 31, size: 16, fallDuration: 26, swayDuration: 5.5, delay: -11, opacity: 0.68, color: "#F7B9C8", drift: 32, rotation: 58 },
  { id: 6, left: 38, size: 12, fallDuration: 18, swayDuration: 3.6, delay: -2, opacity: 0.48, color: "#F29BB2", drift: -36, rotation: -12 },
  { id: 7, left: 45, size: 20, fallDuration: 23, swayDuration: 4.4, delay: -20, opacity: 0.82, color: "#FADCE4", drift: 28, rotation: 32 },
  { id: 8, left: 52, size: 14, fallDuration: 20, swayDuration: 5.2, delay: -6, opacity: 0.58, color: "#F7B9C8", drift: -30, rotation: -46 },
  { id: 9, left: 59, size: 18, fallDuration: 25, swayDuration: 4.1, delay: -13, opacity: 0.74, color: "#F29BB2", drift: 34, rotation: 20 },
  { id: 10, left: 66, size: 13, fallDuration: 16, swayDuration: 5.7, delay: -9, opacity: 0.5, color: "#FADCE4", drift: -22, rotation: -30 },
  { id: 11, left: 73, size: 21, fallDuration: 21, swayDuration: 3.9, delay: -17, opacity: 0.85, color: "#F7B9C8", drift: 36, rotation: 50 },
  { id: 12, left: 80, size: 15, fallDuration: 27, swayDuration: 4.9, delay: -3, opacity: 0.64, color: "#F29BB2", drift: -34, rotation: -18 },
  { id: 13, left: 86, size: 18, fallDuration: 18, swayDuration: 5.4, delay: -21, opacity: 0.76, color: "#FADCE4", drift: 24, rotation: 42 },
  { id: 14, left: 91, size: 12, fallDuration: 24, swayDuration: 4.3, delay: -12, opacity: 0.46, color: "#F7B9C8", drift: -28, rotation: -54 },
  { id: 15, left: 96, size: 17, fallDuration: 20, swayDuration: 3.7, delay: -5, opacity: 0.7, color: "#F29BB2", drift: 30, rotation: 26 },
  { id: 16, left: 6, size: 14, fallDuration: 28, swayDuration: 5.8, delay: -23, opacity: 0.56, color: "#FADCE4", drift: -26, rotation: -42 },
  { id: 17, left: 13, size: 16, fallDuration: 22, swayDuration: 4.6, delay: -10, opacity: 0.62, color: "#F7B9C8", drift: 28, rotation: 38 },
  { id: 18, left: 20, size: 19, fallDuration: 25, swayDuration: 5.3, delay: -14, opacity: 0.78, color: "#F29BB2", drift: -32, rotation: -14 },
  { id: 19, left: 27, size: 15, fallDuration: 23, swayDuration: 4.8, delay: -16, opacity: 0.66, color: "#FADCE4", drift: 30, rotation: 40 },
  { id: 20, left: 34, size: 18, fallDuration: 21, swayDuration: 5.1, delay: -7, opacity: 0.74, color: "#F7B9C8", drift: -28, rotation: -26 },
  { id: 21, left: 41, size: 16, fallDuration: 26, swayDuration: 5.0, delay: -19, opacity: 0.68, color: "#F29BB2", drift: 32, rotation: 52 },
  { id: 22, left: 48, size: 14, fallDuration: 19, swayDuration: 4.5, delay: -1, opacity: 0.58, color: "#FADCE4", drift: -34, rotation: -34 },
  { id: 23, left: 55, size: 20, fallDuration: 24, swayDuration: 5.6, delay: -22, opacity: 0.82, color: "#F7B9C8", drift: 36, rotation: 44 },
  { id: 24, left: 62, size: 13, fallDuration: 17, swayDuration: 3.9, delay: -18, opacity: 0.5, color: "#F29BB2", drift: -30, rotation: -20 },
  { id: 25, left: 69, size: 17, fallDuration: 22, swayDuration: 4.2, delay: -6, opacity: 0.7, color: "#FADCE4", drift: 28, rotation: 36 },
  { id: 26, left: 76, size: 15, fallDuration: 20, swayDuration: 5.5, delay: -13, opacity: 0.64, color: "#F7B9C8", drift: -32, rotation: -48 },
  { id: 27, left: 83, size: 19, fallDuration: 27, swayDuration: 4.7, delay: -9, opacity: 0.78, color: "#F29BB2", drift: 34, rotation: 24 },
  { id: 28, left: 90, size: 12, fallDuration: 18, swayDuration: 5.2, delay: -15, opacity: 0.46, color: "#FADCE4", drift: -26, rotation: -36 },
  { id: 29, left: 95, size: 16, fallDuration: 23, swayDuration: 4.4, delay: -20, opacity: 0.68, color: "#F7B9C8", drift: 30, rotation: 48 },
  { id: 30, left: 100, size: 14, fallDuration: 25, swayDuration: 5.0, delay: -11, opacity: 0.58, color: "#F29BB2", drift: -32, rotation: -40 },
  { id: 31, left: 5, size: 13, fallDuration: 18, swayDuration: 4.0, delay: -12, opacity: 0.52, color: "#FADCE4", drift: 26, rotation: 38 },
  { id: 32, left: 12, size: 17, fallDuration: 22, swayDuration: 5.3, delay: -7, opacity: 0.66, color: "#F7B9C8", drift: -28, rotation: -22 },
  { id: 33, left: 19, size: 15, fallDuration: 20, swayDuration: 4.6, delay: -14, opacity: 0.62, color: "#F29BB2", drift: 30, rotation: 44 },
  { id: 34, left: 26, size: 18, fallDuration: 24, swayDuration: 5.1, delay: -9, opacity: 0.74, color: "#FADCE4", drift: -32, rotation: -28 },
  { id: 35, left: 33, size: 14, fallDuration: 21, swayDuration: 4.3, delay: -16, opacity: 0.58, color: "#F7B9C8", drift: 28, rotation: 50 },
  { id: 36, left: 40, size: 16, fallDuration: 23, swayDuration: 5.4, delay: -5, opacity: 0.68, color: "#F29BB2", drift: -30, rotation: -16 },
  { id: 37, left: 47, size: 19, fallDuration: 26, swayDuration: 4.8, delay: -18, opacity: 0.78, color: "#FADCE4", drift: 32, rotation: 42 },
  { id: 38, left: 54, size: 15, fallDuration: 20, swayDuration: 5.2, delay: -11, opacity: 0.62, color: "#F7B9C8", drift: -28, rotation: -34 },
  { id: 39, left: 61, size: 17, fallDuration: 22, swayDuration: 4.5, delay: -14, opacity: 0.7, color: "#F29BB2", drift: 30, rotation: 36 },
  { id: 40, left: 68, size: 14, fallDuration: 25, swayDuration: 5.0, delay: -9, opacity: 0.58, color: "#FADCE4", drift: -32, rotation: -26 },

];

const SakuraPetals: FC<SakuraPetalsProps> = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-x-0 bottom-0 top-[4.5rem] z-0 overflow-hidden motion-reduce:hidden"
  >
    {PETALS.map((petal) => {
      const style: PetalStyle = {
        left: `${petal.left}%`,
        opacity: petal.opacity,
        "--petal-fall-duration": `${petal.fallDuration}s`,
        "--petal-sway-duration": `${petal.swayDuration}s`,
        "--petal-delay": `${petal.delay}s`,
        "--petal-drift": `${petal.drift}px`,
        "--petal-start-rotation": `${petal.rotation}deg`,
        "--petal-end-rotation": `${petal.rotation + 280}deg`,
      };

      return (
        <span key={petal.id} className="sakura-petal absolute left-0 top-0 block" style={style}>
          <span className="sakura-petal-sway block">
            <svg
              aria-hidden="true"
              width={petal.size}
              height={petal.size * 1.25}
              viewBox="0 0 28 35"
              fill="none"
            >
              <path
                d="M14 3C11.3 7.2 4.2 12.1 4.2 20.1c0 7.2 4.4 12.1 9.8 13.9 5.4-1.8 9.8-6.7 9.8-13.9C23.8 12.1 16.7 7.2 14 3Z"
                fill={petal.color}
              />
              <path
                d="M14 8.5c.1 7.8-.2 15.1-1 22"
                stroke="#E86F8A"
                strokeLinecap="round"
                strokeOpacity=".28"
                strokeWidth="1"
              />
            </svg>
          </span>
        </span>
      );
    })}
  </div>
);

export default SakuraPetals;
