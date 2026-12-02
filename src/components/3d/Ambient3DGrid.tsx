import React, { useEffect, useRef } from 'react';

export const Ambient3DGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || window.innerWidth < 768) return;

    let started = false;
    let animationFrameId: number | null = null;
    let idleTimerId: number | null = null;
    let idleCallbackId: number | null = null;
    let cleanupCanvas: (() => void) | null = null;

    const initGrid = () => {
      if (started) return;
      started = true;

      window.removeEventListener('pointerdown', initGrid);
      window.removeEventListener('scroll', initGrid);
      window.removeEventListener('keydown', initGrid);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = (canvas.width = canvas.clientWidth || window.innerWidth);
      let height = (canvas.height = canvas.clientHeight || window.innerHeight);

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width: w, height: h } = entry.contentRect;
          if (w > 0 && h > 0) {
            width = canvas.width = Math.round(w);
            height = canvas.height = Math.round(h);
          }
        }
      });
      resizeObserver.observe(canvas);

      let mouseX = width / 2;
      let mouseY = height / 2;
      const handleMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      interface Point3D {
        baseX: number;
        baseY: number;
        z: number;
        size: number;
        opacity: number;
      }

      const points: Point3D[] = [];
      const count = 60;
      for (let i = 0; i < count; i++) {
        points.push({
          baseX: (Math.random() - 0.5) * width * 1.5,
          baseY: (Math.random() - 0.5) * height * 1.5,
          z: Math.random() * 800 + 200,
          size: Math.random() * 2 + 1,
          opacity: Math.random() * 0.4 + 0.15,
        });
      }

      let isPageVisible = !document.hidden;
      const render = () => {
        if (!isPageVisible) {
          animationFrameId = null;
          return;
        }

        ctx.clearRect(0, 0, width, height);
        const fov = 400;
        const cx = width / 2;
        const cy = height / 2;
        const targetOffX = (mouseX - cx) * 0.08;
        const targetOffY = (mouseY - cy) * 0.08;

        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          p.z -= 0.6;
          if (p.z <= 50) p.z = 1000;

          const scale = fov / (fov + p.z);
          const projX = cx + (p.baseX + targetOffX) * scale;
          const projY = cy + (p.baseY + targetOffY) * scale;

          if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
            const alpha = p.opacity * scale * 1.2;
            ctx.beginPath();
            ctx.arc(projX, projY, p.size * scale * 1.5, 0, Math.PI * 2);
            ctx.fillStyle =
              i % 3 === 0 ? `rgba(250, 132, 45, ${alpha})` : `rgba(255, 255, 255, ${alpha * 0.6})`;
            ctx.fill();
          }
        }

        animationFrameId = requestAnimationFrame(render);
      };

      const handleVisibilityChange = () => {
        isPageVisible = !document.hidden;
        if (isPageVisible && animationFrameId === null) {
          animationFrameId = requestAnimationFrame(render);
        } else if (!isPageVisible && animationFrameId !== null) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);
      animationFrameId = requestAnimationFrame(render);

      cleanupCanvas = () => {
        if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('mousemove', handleMouseMove);
      };
    };

    window.addEventListener('pointerdown', initGrid, { once: true, passive: true });
    window.addEventListener('scroll', initGrid, { once: true, passive: true });
    window.addEventListener('keydown', initGrid, { once: true, passive: true });

    const scheduleIdle = () => {
      idleTimerId = window.setTimeout(() => {
        const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
          .requestIdleCallback;
        if (typeof ric === 'function') {
          idleCallbackId = ric(initGrid);
        } else {
          initGrid();
        }
      }, 3600);
    };

    if (document.readyState === 'complete') {
      scheduleIdle();
    } else {
      window.addEventListener('load', scheduleIdle, { once: true });
    }

    return () => {
      window.removeEventListener('pointerdown', initGrid);
      window.removeEventListener('scroll', initGrid);
      window.removeEventListener('keydown', initGrid);
      window.removeEventListener('load', scheduleIdle);
      if (idleTimerId !== null) clearTimeout(idleTimerId);
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void })
        .cancelIdleCallback;
      if (idleCallbackId !== null && typeof cic === 'function') {
        cic(idleCallbackId);
      }
      if (cleanupCanvas) cleanupCanvas();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden md:block fixed inset-0 w-full h-full pointer-events-none -z-10 opacity-60"
      aria-hidden="true"
    />
  );
};
