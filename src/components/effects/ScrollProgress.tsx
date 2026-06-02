'use client';

import { useScrollProgress } from '../../hooks';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[999] h-[3px]">
      <div
        className="h-full transition-all duration-100 ease-out"
        style={{
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, #7C3AED, #06B6D4, #9D5CF6)',
        }}
      />
    </div>
  );
}
