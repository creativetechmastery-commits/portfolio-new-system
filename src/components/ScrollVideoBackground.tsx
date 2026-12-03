import {useEffect, useRef} from 'react';

const TOTAL_FRAMES = 203;
const SMOOTHING_FACTOR = 11;
const MAX_CONCURRENT_LOADS = 8;

function getFrameUrl(index: number): string {
  return `/frames/frame_${String(index + 1).padStart(3, '0')}.webp`;
}

function buildPriorityOrder(startIndex: number): number[] {
  const seen = new Set<number>();
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < TOTAL_FRAMES && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  push(startIndex);
  push(0);
  push(TOTAL_FRAMES - 1);

  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < TOTAL_FRAMES; i += step) {
      push(i);
    }
  }

  return order;
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  frame: ImageBitmap,
  canvasWidth: number,
  canvasHeight: number,
) {
  const scale = Math.max(canvasWidth / frame.width, canvasHeight / frame.height);
  const drawWidth = frame.width * scale;
  const drawHeight = frame.height * scale;
  const drawX = (canvasWidth - drawWidth) * 0.5;
  const drawY = (canvasHeight - drawHeight) * 0.5;
  ctx.drawImage(frame, drawX, drawY, drawWidth, drawHeight);
}

export function ScrollVideoBackground() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas) return;

    const ctx = canvas.getContext('2d', {alpha: false});
    if (!ctx) return;

    const abortController = new AbortController();
    const frames: Array<ImageBitmap | null> = new Array(TOTAL_FRAMES).fill(null);
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const getScrollProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return 0;
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    let targetProgress = getScrollProgress();
    let currentProgress = targetProgress;
    let lastDrawnProgress = -1;
    let rafId: number | null = null;
    let lastTimestamp = 0;
    let needsRedraw = true;

    const findNearestLoaded = (targetIdx: number): ImageBitmap | null => {
      const direct = frames[targetIdx];
      if (direct) return direct;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = targetIdx - offset;
        if (prev >= 0 && frames[prev]) return frames[prev];
        const next = targetIdx + offset;
        if (next < TOTAL_FRAMES && frames[next]) return frames[next];
      }
      return null;
    };

    const renderFrame = (progress: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;

      const exactFrame = progress * (TOTAL_FRAMES - 1);
      const indexA = Math.floor(exactFrame);
      const indexB = Math.min(TOTAL_FRAMES - 1, indexA + 1);
      const blend = exactFrame - indexA;

      const frameA = frames[indexA];
      const frameB = frames[indexB];

      if (frameA) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.globalAlpha = 1;
        drawCover(ctx, frameA, cw, ch);

        if (frameB && indexB !== indexA && blend > 0.002) {
          ctx.globalAlpha = blend;
          drawCover(ctx, frameB, cw, ch);
          ctx.globalAlpha = 1;
        }
        return;
      }

      const fallback = findNearestLoaded(Math.round(exactFrame));
      if (fallback) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.globalAlpha = 1;
        drawCover(ctx, fallback, cw, ch);
      }
    };

    const tick = (timestamp: number) => {
      if (lastTimestamp === 0) lastTimestamp = timestamp;
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      if (reducedMotionQuery.matches) {
        currentProgress = targetProgress;
      } else {
        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) < 0.00004) {
          currentProgress = targetProgress;
        } else {
          const factor = 1 - Math.exp(-SMOOTHING_FACTOR * dt);
          currentProgress += diff * factor;
        }
      }

      if (needsRedraw || Math.abs(currentProgress - lastDrawnProgress) > 0.00001) {
        renderFrame(currentProgress);
        lastDrawnProgress = currentProgress;
        needsRedraw = false;
      }

      if (Math.abs(targetProgress - currentProgress) >= 0.00004 || needsRedraw) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
        lastTimestamp = 0;
      }
    };

    const scheduleRender = () => {
      if (rafId === null) {
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateCanvasSize = () => {
      const rect = viewport.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }
      targetProgress = getScrollProgress();
      needsRedraw = true;
      scheduleRender();
    };

    const handleScroll = () => {
      targetProgress = getScrollProgress();
      scheduleRender();
    };

    const resizeObserver = new ResizeObserver(updateCanvasSize);
    resizeObserver.observe(viewport);
    resizeObserver.observe(document.documentElement);
    window.addEventListener('scroll', handleScroll, {passive: true});
    window.addEventListener('resize', updateCanvasSize, {passive: true});
    updateCanvasSize();

    const initialIndex = Math.round(targetProgress * (TOTAL_FRAMES - 1));
    const queue = buildPriorityOrder(initialIndex);
    let cursor = 0;
    let disposed = false;

    const loadNext = async () => {
      while (!disposed && cursor < queue.length) {
        const index = queue[cursor++];
        if (frames[index] !== null) continue;

        try {
          const response = await fetch(getFrameUrl(index), {
            signal: abortController.signal,
          });
          if (!response.ok) continue;

          const blob = await response.blob();
          const bitmap = await createImageBitmap(blob);

          if (disposed) {
            bitmap.close();
            return;
          }

          frames[index] = bitmap;
          const activeIndex = Math.round(currentProgress * (TOTAL_FRAMES - 1));
          if (Math.abs(index - activeIndex) <= 2 || lastDrawnProgress === -1) {
            needsRedraw = true;
            scheduleRender();
          }
        } catch {
          if (abortController.signal.aborted) return;
        }
      }
    };

    const workerCount = Math.min(MAX_CONCURRENT_LOADS, queue.length);
    for (let i = 0; i < workerCount; i++) {
      void loadNext();
    }

    return () => {
      disposed = true;
      abortController.abort();
      resizeObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateCanvasSize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      for (let i = 0; i < frames.length; i++) {
        frames[i]?.close();
        frames[i] = null;
      }
    };
  }, []);

  return (
    <div
      ref={viewportRef}
      className="fixed inset-0 z-0 w-full h-dvh overflow-hidden bg-black pointer-events-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/60" />
    </div>
  );
}
