import React, { useEffect, useRef } from 'react';

interface TubesBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  enableClickInteraction?: boolean;
}

const randomGoldish = (n: number) => {
  const palette = ['#C9A96E', '#f3d9a4', '#8a6d3b', '#C4877A', '#e6c98f', '#a8855a'];
  return Array.from({ length: n }, () => palette[Math.floor(Math.random() * palette.length)]);
};

export function TubesBackground({ children, className, enableClickInteraction = true }: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tubesRef = useRef<any>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!canvasRef.current) return;
      try {
        // @ts-ignore
        const mod = await import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js');
        if (!mounted) return;
        const TubesCursor = mod.default;
        const app = TubesCursor(canvasRef.current, {
          tubes: {
            colors: ['#C9A96E', '#C4877A', '#f3d9a4'],
            lights: {
              intensity: 200,
              colors: ['#C9A96E', '#f3d9a4', '#C4877A', '#e6c98f'],
            },
          },
        });
        tubesRef.current = app;
      } catch (e) {
        console.error('TubesCursor failed:', e);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const handleClick = () => {
    if (!enableClickInteraction || !tubesRef.current) return;
    tubesRef.current.tubes.setColors(randomGoldish(3));
    tubesRef.current.tubes.setLightsColors(randomGoldish(4));
  };

  return (
    <div className={`relative w-full h-full overflow-hidden ${className ?? ''}`} onClick={handleClick}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ display: 'block' }} />
      <div className="relative z-10 w-full h-full pointer-events-none">
        <div className="pointer-events-auto">{children}</div>
      </div>
    </div>
  );
}

export default TubesBackground;
