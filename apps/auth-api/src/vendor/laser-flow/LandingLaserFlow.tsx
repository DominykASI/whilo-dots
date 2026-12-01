import { type Component, onCleanup, onSettled } from "solid-js";

export interface LandingBeamProps {
  surface: () => HTMLElement | undefined;
  beamPosition: number;
  source?: () => HTMLElement | undefined;
  avoid?: () => readonly Element[];
  color: string;
  start?: Promise<void>;
  onImpact?: () => void;
  class?: string;
}

const BEAM_DURATION_MS = 1400;
const FADE_OUT_MS = 700;
const HOLD_MS = 2600;

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  const parsed = Number.parseInt(full, 16);
  return [(parsed >> 16) & 255, (parsed >> 8) & 255, parsed & 255];
}

function pointOnElement(element: HTMLElement, fraction: number): { x: number; y: number } {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width * fraction, y: rect.top + rect.height * fraction };
}

function beamPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  progress: number,
): { x: number; y: number }[] {
  const lift = Math.max(48, Math.abs(to.y - from.y) * 0.35);
  const midX = (from.x + to.x) / 2;
  const midY = Math.min(from.y, to.y) - lift;
  const points: { x: number; y: number }[] = [];
  const steps = 48;
  for (let i = 0; i <= steps * progress; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    points.push({
      x: mt * mt * from.x + 2 * mt * t * midX + t * t * to.x,
      y: mt * mt * from.y + 2 * mt * t * midY + t * t * to.y,
    });
  }
  return points;
}

export const LandingLaserFlow: Component<LandingBeamProps> = (props) => {
  let canvas: HTMLCanvasElement | undefined;
  let frame = 0;
  let startedAt = 0;
  let fadeStartedAt = 0;
  let holding = false;
  let impacted = false;
  let disposed = false;

  const color = () => hexToRgb(props.color);

  const targets = () => {
    const surface = props.surface();
    if (!surface) return undefined;
    const from = props.source?.();
    const to = pointOnElement(surface, props.beamPosition);
    const origin = from
      ? {
          x: from.getBoundingClientRect().left + from.getBoundingClientRect().width / 2,
          y: from.getBoundingClientRect().top,
        }
      : { x: to.x, y: to.y - 120 };
    return { origin, to };
  };

  const resize = () => {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  };

  const draw = (now: number) => {
    const element = canvas;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    const elapsed = now - startedAt;
    const [r, g, b] = color();
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    let alpha = 1;
    if (holding) {
      const holdElapsed = now - fadeStartedAt;
      if (holdElapsed > HOLD_MS) alpha = Math.max(0, 1 - (holdElapsed - HOLD_MS) / FADE_OUT_MS);
    }
    if (alpha <= 0) {
      frame = 0;
      return;
    }

    const target = targets();
    if (!target) {
      frame = requestAnimationFrame(draw);
      return;
    }

    const progress = Math.min(1, elapsed / BEAM_DURATION_MS);
    const eased = 1 - (1 - progress) * (1 - progress) * (1 - progress);
    const points = beamPath(target.origin, target.to, eased);
    const head = points[points.length - 1];
    if (!head) {
      frame = requestAnimationFrame(draw);
      return;
    }

    const flicker = 0.82 + Math.sin(now / 90) * 0.1 + Math.sin(now / 47) * 0.08;
    const strokeAlpha = alpha * flicker;

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.strokeStyle = `rgba(${r},${g},${b},${0.16 * strokeAlpha})`;
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.strokeStyle = `rgba(${r},${g},${b},${0.4 * strokeAlpha})`;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,255,255,${0.85 * strokeAlpha})`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 26);
    glow.addColorStop(0, `rgba(255,255,255,${0.9 * strokeAlpha})`);
    glow.addColorStop(0.35, `rgba(${r},${g},${b},${0.5 * strokeAlpha})`);
    glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(head.x, head.y, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    if (progress >= 1 && !impacted) {
      impacted = true;
      props.onImpact?.();
      holding = true;
      fadeStartedAt = now;
    }
    if (!holding || alpha > 0) frame = requestAnimationFrame(draw);
  };

  onSettled(() => {
    resize();
    window.addEventListener("resize", resize);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const begin = () => {
      if (disposed || startedAt) return;
      startedAt = performance.now();
      if (reduced) {
        props.onImpact?.();
        impacted = true;
        holding = true;
        fadeStartedAt = startedAt + HOLD_MS;
      }
      frame = requestAnimationFrame(draw);
    };

    if (props.start) {
      props.start.then(begin, begin);
    } else {
      begin();
    }
  });

  onCleanup(() => {
    disposed = true;
    window.removeEventListener("resize", resize);
    if (frame) cancelAnimationFrame(frame);
  });

  return (
    <canvas
      ref={canvas}
      class={props.class}
      style={{
        position: "fixed",
        inset: "0",
        width: "100vw",
        height: "100vh",
        "pointer-events": "none",
        "z-index": "3",
      }}
    />
  );
};
