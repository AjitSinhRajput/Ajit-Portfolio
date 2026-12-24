import { useEffect, useRef, useState } from "react";

// A trefoil swept with circular cross sections. Project each cross section
// onto the screen as an ellipse perpendicular to the projected tangent.
export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const turn = useRef(0);
  // Rotate in screen space so drag direction stays consistent even upside down.
  const orientation = useRef([[1, 0, 0], [0, 1, 0], [0, 0, 1]]);
  const [paused, pause] = useState(false);
  const rotate = useRef(() => {});
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = true,
      previous = 0,
      yaw = turn.current,
      pointer: number | null = null,
      lastX = 0,
      lastY = 0;
    const { sin, cos, PI } = Math;
    const samples = Array.from({ length: 360 }, (_, i) => {
      const a = (2 * PI * i) / 360;
      return [
        sin(a) + 2 * sin(2 * a),
        cos(a) - 2 * cos(2 * a),
        -1.2 * sin(3 * a),
      ];
    });
    function draw() {
      const c = ctx!;
      const time = yaw * 0.5;
      const angle = 0.25 + yaw + 0.37 * sin(time * 0.46),
        tilt = 0.36 + 0.26 * cos(time * 0.36);
      const spin = -0.28 + 0.16 * sin(time * 0.32);
      const pts = samples.map(([x, y, z]) => {
        const u = x * cos(angle) + z * sin(angle),
          v = z * cos(angle) - x * sin(angle);
        const w = y * cos(tilt) - v * sin(tilt);
        const a = u * cos(spin) - w * sin(spin);
        const b = u * sin(spin) + w * cos(spin);
        const d = y * sin(tilt) + v * cos(tilt);
        const [rx, ry, rz] = orientation.current;
        return {
          x: rx[0] * a + rx[1] * b + rx[2] * d,
          y: ry[0] * a + ry[1] * b + ry[2] * d,
          z: rz[0] * a + rz[1] * b + rz[2] * d,
        };
      });
      const left = Math.min(...pts.map((p) => p.x)),
        right = Math.max(...pts.map((p) => p.x));
      const top = Math.min(...pts.map((p) => p.y)),
        bottom = Math.max(...pts.map((p) => p.y));
      const scale = el!.width / 7.65;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, el!.width, el!.height);
      c.setTransform(
        scale,
        0,
        0,
        scale,
        el!.width / 2 - (scale * (left + right)) / 2,
        el!.height / 2 - (scale * (top + bottom)) / 2,
      );
      const rings = pts
        .map((p, i) => {
          const a = pts[(i + 359) % 360],
            b = pts[(i + 1) % 360],
            dx = b.x - a.x,
            dy = b.y - a.y,
            dz = b.z - a.z;
          return {
            ...p,
            i,
            rot: Math.atan2(dy, dx),
            ratio: Math.abs(dz) / Math.hypot(dx, dy, dz),
          };
        })
        .sort((a, b) => a.z - b.z);
      for (const { x, y, z, rot, ratio, i } of rings) {
        const r = 0.68 + 0.07 * cos((i * PI) / 60 + time * 0.4),
          lit = sin((i * PI) / 45 + time * 0.55);
        const hue = 223 + 23 * cos((i * PI) / 90 + 0.4) + 9 * sin(time * 0.6);
        c.beginPath();
        c.ellipse(x, y, Math.max(0.04, r * ratio), r, rot, 0, 2 * PI);
        c.fillStyle = "hsl(" + hue + " 95% " + (22 + z * 4 + lit * 7) + "%)";
        c.fill();
        c.lineWidth = 0.014;
        c.strokeStyle =
          "hsl(" + hue + " 100% " + (65 + z * 8 + lit * 13) + "%)";
        c.stroke();
      }
    }
    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const dest =
        turn.current +
        (media.matches || paused
          ? 0
          : Math.min(1, window.scrollY / innerHeight) * 2.1);
      if (now - previous >= 16 || !previous) {
        previous = now;
        yaw += (dest - yaw) * (media.matches || pointer !== null ? 1 : 0.28);
        if (Math.abs(dest - yaw) < 0.004) yaw = dest;
        draw();
      }
      if (dest !== yaw) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function refresh() {
      previous = 0;
      schedule();
    }
    rotate.current = () => {
      turn.current += PI / 3;
      refresh();
    };
    function scroll() {
      if (visible && !paused && !media.matches) schedule();
    }
    window.addEventListener("scroll", scroll, { passive: true });
    function resize() {
      const size = Math.min(
        1250,
        Math.round(el!.clientWidth * Math.min(devicePixelRatio, 2)),
      );
      if (el!.width === size) return;
      el!.width = el!.height = size;
      draw();
      refresh();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const intersection = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      refresh();
    });
    intersection.observe(el);
    function start(e: PointerEvent) {
      if (pointer !== null || !e.isPrimary || e.button !== 0) return;
      pointer = e.pointerId;
      lastX = e.clientX;
      lastY = e.clientY;
      el!.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      if (pointer !== e.pointerId) return;
      const speed = 2 * PI / Math.max(320, el!.clientWidth);
      const dx = (e.clientX - lastX) * speed;
      const dy = (e.clientY - lastY) * speed;
      lastX = e.clientX;
      lastY = e.clientY;
      const [x, y, z] = orientation.current;
      for (let i = 0; i < 3; i++) {
        const depth = z[i] * cos(dx) - x[i] * sin(dx);
        x[i] = x[i] * cos(dx) + z[i] * sin(dx);
        z[i] = depth * cos(dy) - y[i] * sin(dy);
        y[i] = y[i] * cos(dy) + depth * sin(dy);
      }
      refresh();
    }
    function end(e: PointerEvent) {
      if (pointer === e.pointerId) pointer = null;
    }
    el.addEventListener("pointerdown", start);
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", end);
    document.addEventListener("visibilitychange", refresh);
    media.addEventListener("change", refresh);
    resize();
    schedule();
    return () => {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      media.removeEventListener("change", refresh);
      el.removeEventListener("pointerdown", start);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("lostpointercapture", end);
    };
  }, [paused]);
  return (
    <div className={paused ? "sculpture paused" : "sculpture"}>
      <canvas ref={canvas} width="640" height="640" aria-hidden="true" />
      <div className="motion-controls">
        <button
          onClick={() => rotate.current()}
          aria-label="Rotate sculpture"
          title="Rotate sculpture"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
          </svg>
        </button>
        <button
          className="motion"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => pause(!paused)}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d={paused ? "M4 2L18 10L4 18Z" : "M4 3h4v14H4zM12 3h4v14h-4z"}
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
