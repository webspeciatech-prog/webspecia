'use client';

import { useCursorPosition } from '../../hooks';

export default function CursorGlow() {
  const { x, y } = useCursorPosition();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden md:block"
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.07), transparent 50%)`,
      }}
    />
  );
}
