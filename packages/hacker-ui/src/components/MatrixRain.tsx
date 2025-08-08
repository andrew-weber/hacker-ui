import React, { useEffect, useRef } from 'react';

export type MatrixRainProps = {
  className?: string;
  speed?: number; // pixels per frame
  density?: number; // number of columns
  opacity?: number;
};

export function MatrixRain({ className = '', speed = 2, density = 40, opacity = 0.5 }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const glyphs = 'アァカサタナハマヤャラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();

    const columnCount = Math.max(10, density);
    const columnY: number[] = Array.from({ length: columnCount }, () => Math.random() * canvas.height);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < columnCount; i++) {
        const text = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = (i * canvas.width) / columnCount;
        const y = columnY[i];
        ctx.fillStyle = `rgba(57, 255, 20, ${opacity})`;
        ctx.font = '16px VT323, monospace';
        ctx.fillText(text, x, y);
        columnY[i] = y > canvas.height + Math.random() * 80 ? 0 : y + speed + Math.random() * 2;
      }
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [density, opacity, speed]);

  return <canvas ref={canvasRef} className={`block w-full ${className}`} />;
}
