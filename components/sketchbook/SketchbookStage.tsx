import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { DiagramKey, INK, SKETCH_BY_KEY, SKETCH_DIAGRAMS, SVG_H, SVG_W } from './diagrams';
import { Pen3DOverlay } from './pen3d';
import styles from './SketchbookStage.module.css';

const SVG_NS = 'http://www.w3.org/2000/svg';

const DRAW_SPEED = { pxPerSec: 1350, hopMs: 85 } as const;

const DOODLE_COLORS = ['#141824', '#6b4de6', '#0c825d', '#cf3636'] as const;

type QueueItem =
  | { type: 'fill' | 'text'; el: SVGElement }
  | {
      type: 'path';
      el: SVGPathElement;
      len: number;
      dashed: string;
      speedMult: number;
      highlighter: boolean;
      accent: string;
      hlColor: string;
    };

interface SketchbookStageProps {
  activeKey: DiagramKey;
  onSelectKey: (key: DiagramKey) => void;
}

export default function SketchbookStage({ activeKey, onSelectKey }: SketchbookStageProps) {
  const [autoFlip, setAutoFlip] = useState(true);
  const [soundOn, setSoundOn] = useState(false);
  const [doodleMode, setDoodleMode] = useState(false);
  const [doodleColor, setDoodleColor] = useState<string>(DOODLE_COLORS[0]);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [statusText, setStatusText] = useState('Scroll down to sketch');
  const [flipping, setFlipping] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const penHostRef = useRef<HTMLDivElement | null>(null);
  const doodleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const optionsRef = useRef<HTMLDivElement | null>(null);

  const penOverlayRef = useRef<Pen3DOverlay | null>(null);
  const autoFlipRef = useRef(autoFlip);
  const doodleModeRef = useRef(doodleMode);
  const activeKeyRef = useRef(activeKey);
  const onSelectKeyRef = useRef(onSelectKey);
  const inViewRef = useRef(false);

  // Audio synthesizer refs (optional subtle pencil-on-paper scratch)
  const audioCtxRef = useRef<AudioContext | null>(null);
  const noiseGainRef = useRef<GainNode | null>(null);
  const soundOnRef = useRef(false);

  // Animation mutable refs
  const queueRef = useRef<QueueItem[]>([]);
  const qIdxRef = useRef(0);
  const totalLenRef = useRef(1);
  const drawnLenRef = useRef(0);
  const phaseRef = useRef<'hop' | 'draw' | 'parked'>('parked');
  const phaseStartRef = useRef(0);
  const hopFromRef = useRef({ x: 200, y: 120 });
  const hopToRef = useRef({ x: 200, y: 120 });
  const activeItemRef = useRef<Extract<QueueItem, { type: 'path' }> | null>(null);
  const pen2DRef = useRef({ x: 200, y: 120 });
  const prev2DRef = useRef({ x: 200, y: 120 });
  const penLiftRef = useRef(0.05);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Doodle drawing state
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => { autoFlipRef.current = autoFlip; }, [autoFlip]);
  useEffect(() => { doodleModeRef.current = doodleMode; }, [doodleMode]);
  useEffect(() => { activeKeyRef.current = activeKey; }, [activeKey]);
  useEffect(() => { onSelectKeyRef.current = onSelectKey; }, [onSelectKey]);
  useEffect(() => { soundOnRef.current = soundOn; }, [soundOn]);

  useEffect(() => {
    if (!optionsOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (optionsRef.current && !optionsRef.current.contains(e.target as Node)) {
        setOptionsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOptionsOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [optionsOpen]);

  const setScratch = useCallback((vol: number) => {
    if (!soundOnRef.current || !noiseGainRef.current || !audioCtxRef.current) return;
    noiseGainRef.current.gain.setTargetAtTime(vol, audioCtxRef.current.currentTime, 0.025);
  }, []);

  const clearDoodle = useCallback(() => {
    const c = doodleCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, c.width, c.height);
  }, []);

  const scheduleAutoFlip = useCallback(() => {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    if (!autoFlipRef.current || doodleModeRef.current || !inViewRef.current) return;
    const idx = SKETCH_DIAGRAMS.findIndex((d) => d.key === activeKeyRef.current);
    const nextKey = SKETCH_DIAGRAMS[(idx + 1) % SKETCH_DIAGRAMS.length].key;
    autoTimerRef.current = setTimeout(() => {
      if (autoFlipRef.current && !doodleModeRef.current && inViewRef.current) {
        onSelectKeyRef.current(nextKey);
      }
    }, 5200);
  }, []);

  const advanceToNextPath = useCallback(
    (now: number) => {
      const queue = queueRef.current;
      while (qIdxRef.current < queue.length) {
        const item = queue[qIdxRef.current];
        if (item.type === 'fill' || item.type === 'text') {
          item.el.style.transition = 'opacity 0.2s ease';
          item.el.setAttribute('opacity', '1');
          qIdxRef.current++;
        } else if (item.type === 'path') {
          activeItemRef.current = item;
          const p0 = item.el.getPointAtLength(0);
          hopFromRef.current = { ...pen2DRef.current };
          hopToRef.current = { x: p0.x, y: p0.y };
          phaseRef.current = 'hop';
          phaseStartRef.current = now;
          return true;
        }
      }
      phaseRef.current = 'parked';
      setScratch(0);
      setProgressPct(100);
      setStatusText('Complete');
      scheduleAutoFlip();
      return false;
    },
    [scheduleAutoFlip, setScratch],
  );

  const buildDiagram = useCallback(
    (key: DiagramKey) => {
      const svg = svgRef.current;
      if (!svg) return;
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
      setScratch(0);

      const spec = SKETCH_BY_KEY[key];
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      setFlipping(false);
      requestAnimationFrame(() => setFlipping(true));

      svg.innerHTML = '';
      const createEl = <K extends keyof SVGElementTagNameMap>(
        tag: K,
        attrs: Record<string, string | number> = {},
      ) => {
        const el = document.createElementNS(SVG_NS, tag);
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
        return el;
      };

      const defs = createEl('defs');
      defs.innerHTML = `<filter id="sb-box-sh" x="-8%" y="-8%" width="120%" height="124%"><feDropShadow dx="2" dy="2.5" stdDeviation="1.5" flood-color="#141824" flood-opacity="0.06" /></filter>`;
      svg.appendChild(defs);

      const gFills = createEl('g');
      const gUnder = createEl('g');
      const gStrokes = createEl('g');
      const gText = createEl('g');
      svg.append(gFills, gUnder, gStrokes, gText);

      const queue: QueueItem[] = [];
      let totalLen = 0;

      for (const step of spec.steps) {
        if (step.type === 'fill') {
          const p = createEl('path', {
            d: step.d,
            fill: step.fill,
            stroke: 'none',
            opacity: reducedMotion ? '1' : '0',
          });
          if (step.shadow) p.setAttribute('filter', 'url(#sb-box-sh)');
          gFills.appendChild(p);
          queue.push({ type: 'fill', el: p });
        } else if (step.type === 'path') {
          const p = createEl('path', {
            d: step.d,
            fill: 'none',
            stroke: step.stroke || INK.black,
            'stroke-width': step.strokeWidth || 1.95,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            opacity: step.opacity ?? 1,
          });
          (step.layer === 'under' ? gUnder : gStrokes).appendChild(p);
          const len = p.getTotalLength();
          totalLen += len;
          if (reducedMotion) {
            if (step.dashed) p.setAttribute('stroke-dasharray', step.dashed);
          } else {
            p.setAttribute('stroke-dasharray', `${len} ${len}`);
            p.setAttribute('stroke-dashoffset', String(len));
          }
          queue.push({
            type: 'path',
            el: p,
            len,
            dashed: step.dashed || '',
            speedMult: step.speedMult || 1,
            highlighter: !!step.highlighter,
            accent: step.accent || step.stroke || INK.lavender,
            hlColor: step.hlColor || '#b9a4ff',
          });
        } else {
          const t = createEl('text', {
            x: step.x,
            y: step.y,
            'text-anchor': step.anchor || 'middle',
            'font-family': "var(--font-hand), 'Architects Daughter', cursive",
            'font-size': step.size || 14,
            'font-weight': step.weight || 600,
            fill: step.fill || INK.black,
            opacity: reducedMotion ? '1' : '0',
          });
          t.textContent = step.text;
          gText.appendChild(t);
          queue.push({ type: 'text', el: t });
        }
      }

      queueRef.current = queue;
      totalLenRef.current = Math.max(1, totalLen);
      drawnLenRef.current = 0;
      qIdxRef.current = 0;

      if (reducedMotion) {
        phaseRef.current = 'parked';
        setProgressPct(100);
        setStatusText('Complete');
        return;
      }

      setProgressPct(0);
      setStatusText('Sketching...');

      const firstPath = queue.find((q): q is Extract<QueueItem, { type: 'path' }> => q.type === 'path');
      if (firstPath) {
        const p0 = firstPath.el.getPointAtLength(0);
        pen2DRef.current = { x: Math.max(40, p0.x - 45), y: Math.max(30, p0.y - 35) };
        prev2DRef.current = { ...pen2DRef.current };
      }

      advanceToNextPath(performance.now());
    },
    [advanceToNextPath, setScratch],
  );

  // Initialize Three.js 3D Pen Overlay + ResizeObserver + unified RAF loop
  useEffect(() => {
    const host = penHostRef.current;
    const doodleCanvas = doodleCanvasRef.current;
    if (!host) return;

    let overlay: Pen3DOverlay | null = null;
    try {
      overlay = new Pen3DOverlay(host);
      penOverlayRef.current = overlay;
    } catch {
      // Graceful fallback if WebGL context is unavailable — crisp SVG still draws cleanly!
      penOverlayRef.current = null;
    }

    const syncSize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (overlay) overlay.resize(w, h);
      if (doodleCanvas && w > 0 && h > 0) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        doodleCanvas.width = Math.floor(w * dpr);
        doodleCanvas.height = Math.floor(h * dpr);
        const ctx = doodleCanvas.getContext('2d');
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const ro = new ResizeObserver(syncSize);
    ro.observe(host);
    syncSize();

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Pause 3D pen & stroke playback while off-screen so it never competes with the Hero flipbook
      if (!inViewRef.current) {
        setScratch(0);
        rafId = requestAnimationFrame(tick);
        return;
      }

      const phase = phaseRef.current;
      const item = activeItemRef.current;
      const sp = DRAW_SPEED;

      if (phase === 'hop' && item) {
        setScratch(0);
        const from = hopFromRef.current;
        const to = hopToRef.current;
        const dist = Math.hypot(to.x - from.x, to.y - from.y);
        const hopDur = Math.max(34, Math.min(sp.hopMs * 1.4, sp.hopMs * (0.45 + dist / 420)));
        const t = Math.min(1, (now - phaseStartRef.current) / hopDur);
        const ease = 1 - Math.pow(1 - t, 3);

        pen2DRef.current.x = from.x + (to.x - from.x) * ease;
        pen2DRef.current.y = from.y + (to.y - from.y) * ease;
        penLiftRef.current = 0.09 + Math.sin(t * Math.PI) * 0.42;

        if (t >= 1) {
          phaseRef.current = 'draw';
          phaseStartRef.current = now;
        }
      } else if (phase === 'draw' && item) {
        const drawDur = Math.max(48, (item.len / (sp.pxPerSec * item.speedMult)) * 1000);
        const rawT = Math.min(1, (now - phaseStartRef.current) / drawDur);
        const easedT = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
        const d = item.len * easedT;

        item.el.setAttribute('stroke-dashoffset', String(Math.max(0, item.len - d)));
        const pt = item.el.getPointAtLength(d);
        pen2DRef.current.x = pt.x;
        pen2DRef.current.y = pt.y;
        penLiftRef.current = 0.003;

        setScratch(item.highlighter ? 0.028 : 0.045);
        setProgressPct(Math.min(100, ((drawnLenRef.current + d) / totalLenRef.current) * 100));

        if (rawT >= 1) {
          if (item.dashed) {
            item.el.setAttribute('stroke-dasharray', item.dashed);
            item.el.removeAttribute('stroke-dashoffset');
          } else {
            item.el.setAttribute('stroke-dashoffset', '0');
          }
          drawnLenRef.current += item.len;
          qIdxRef.current++;
          advanceToNextPath(now);
        }
      }

      const vx = pen2DRef.current.x - prev2DRef.current.x;
      const vy = pen2DRef.current.y - prev2DRef.current.y;
      prev2DRef.current.x = pen2DRef.current.x;
      prev2DRef.current.y = pen2DRef.current.y;

      if (overlay) {
        overlay.updateAndRender(
          {
            x: pen2DRef.current.x,
            y: pen2DRef.current.y,
            lift: penLiftRef.current,
            vx,
            vy,
            parked: phaseRef.current === 'parked',
            highlighter: !!item?.highlighter,
            accent: item?.accent || INK.lavender,
            hlColor: item?.hlColor || '#b9a4ff',
          },
          dt,
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
      if (overlay) overlay.dispose();
      penOverlayRef.current = null;
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [advanceToNextPath, setScratch]);

  // Only start 3D pen drawing & auto-flip once the Architecture Sketchbook enters the viewport
  useEffect(() => {
    const el = shellRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      inViewRef.current = true;
      setHasEnteredView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const visible = !!entries[0]?.isIntersecting;
        inViewRef.current = visible;
        if (visible) {
          setHasEnteredView(true);
          if (phaseRef.current === 'parked' && autoFlipRef.current && !doodleModeRef.current) {
            scheduleAutoFlip();
          }
        } else {
          setScratch(0);
          if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scheduleAutoFlip, setScratch]);

  // Render a faint 2H pencil under-drawing before viewport entry so the canvas never feels blank
  const renderGhostBlueprint = useCallback((key: DiagramKey) => {
    const svg = svgRef.current;
    if (!svg) return;
    const spec = SKETCH_BY_KEY[key];
    svg.innerHTML = '';
    const gGhost = document.createElementNS(SVG_NS, 'g');
    gGhost.setAttribute('opacity', '0.18');
    svg.appendChild(gGhost);

    for (const step of spec.steps) {
      if (step.type === 'path' && !step.highlighter) {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('d', step.d);
        p.setAttribute('fill', 'none');
        p.setAttribute('stroke', '#525a6e');
        p.setAttribute('stroke-width', String(step.strokeWidth || 1.6));
        p.setAttribute('stroke-linecap', 'round');
        p.setAttribute('stroke-linejoin', 'round');
        if (step.dashed) p.setAttribute('stroke-dasharray', step.dashed);
        gGhost.appendChild(p);
      } else if (step.type === 'text') {
        const t = document.createElementNS(SVG_NS, 'text');
        t.setAttribute('x', String(step.x));
        t.setAttribute('y', String(step.y));
        t.setAttribute('text-anchor', step.anchor || 'middle');
        t.setAttribute('font-family', "var(--font-hand), 'Architects Daughter', cursive");
        t.setAttribute('font-size', String(step.size || 14));
        t.setAttribute('font-weight', String(step.weight || 600));
        t.setAttribute('fill', '#525a6e');
        t.textContent = step.text;
        gGhost.appendChild(t);
      }
    }
  }, []);

  // Rebuild diagram once visible (or show faint pencil blueprint beforehand)
  useEffect(() => {
    if (!hasEnteredView) {
      renderGhostBlueprint(activeKey);
      return;
    }
    clearDoodle();
    buildDiagram(activeKey);
  }, [activeKey, hasEnteredView, buildDiagram, clearDoodle, renderGhostBlueprint]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundOnRef.current = next;
    if (next) {
      if (!audioCtxRef.current) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AC) {
          const ctx = new AC();
          const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          const flt = ctx.createBiquadFilter();
          flt.type = 'bandpass';
          flt.frequency.value = 2400;
          flt.Q.value = 2.6;
          const gain = ctx.createGain();
          gain.gain.value = 0;
          src.connect(flt);
          flt.connect(gain);
          gain.connect(ctx.destination);
          src.start();
          audioCtxRef.current = ctx;
          noiseGainRef.current = gain;
        }
      }
      if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
    } else if (noiseGainRef.current && audioCtxRef.current) {
      noiseGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.02);
    }
  };

  const toggleAutoFlip = () => {
    const next = !autoFlip;
    setAutoFlip(next);
    autoFlipRef.current = next;
    if (!next && autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
    } else if (next && phaseRef.current === 'parked') {
      scheduleAutoFlip();
    }
  };

  const toggleDoodle = () => {
    const next = !doodleMode;
    setDoodleMode(next);
    doodleModeRef.current = next;
    if (next && autoTimerRef.current) clearTimeout(autoTimerRef.current);
  };

  // Pointer handlers for touch/mouse/stylus doodling
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!doodleMode) return;
    const c = doodleCanvasRef.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    isDrawingRef.current = true;
    lastPtRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    c.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !doodleMode) return;
    const c = doodleCanvasRef.current;
    if (!c || !lastPtRef.current) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const r = c.getBoundingClientRect();
    const pt = { x: e.clientX - r.left, y: e.clientY - r.top };
    ctx.strokeStyle = doodleColor;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPtRef.current = pt;
  };

  const endDoodle = () => {
    isDrawingRef.current = false;
    lastPtRef.current = null;
  };

  const currentSpec = SKETCH_BY_KEY[activeKey];

  return (
    <div ref={shellRef} className={styles.shell}>
      <div className={styles.tabs} role="tablist" aria-label="Production architecture sketches">
        {SKETCH_DIAGRAMS.map((d) => {
          const isAct = d.key === activeKey;
          return (
            <button
              key={d.key}
              type="button"
              role="tab"
              aria-selected={isAct}
              className={`${styles.tab} ${isAct ? styles.tabActive : ''}`}
              onClick={() => onSelectKey(d.key)}
            >
              <span className={styles.swatch} style={{ background: d.swatch }} />
              <span>{d.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.padFrame}>
        <div className={styles.padBar}>
          <div className={styles.padMeta}>
            <span className={styles.padTitle}>{currentSpec.title}</span>
            <span className={styles.padBadge}>{currentSpec.badge}</span>
          </div>

          <div className={styles.padActions}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => buildDiagram(activeKey)}
              title="Redraw architecture from scratch"
            >
              ↻ Replay
            </button>
            <button
              type="button"
              className={`${styles.ctrlBtn} ${doodleMode ? styles.ctrlDoodle : ''}`}
              onClick={toggleDoodle}
              title="Draw your own notes right on top of the sketchpad"
            >
              {doodleMode ? '✎ Drawing' : '✎ Draw'}
            </button>
            <div className={styles.moreWrap} ref={optionsRef}>
              <button
                type="button"
                className={`${styles.ctrlBtn} ${styles.moreBtn} ${optionsOpen ? styles.ctrlOn : ''}`}
                onClick={() => setOptionsOpen((prev) => !prev)}
                aria-label="Sketchbook options"
                aria-expanded={optionsOpen}
                title="Options"
              >
                ···
              </button>
              {optionsOpen && (
                <div className={styles.moreMenu} role="menu">
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={autoFlip}
                    className={styles.menuItem}
                    onClick={toggleAutoFlip}
                  >
                    <span>Auto-flip slides</span>
                    <span className={`${styles.menuState} ${autoFlip ? styles.menuStateOn : ''}`}>
                      {autoFlip ? 'On' : 'Off'}
                    </span>
                  </button>
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={soundOn}
                    className={styles.menuItem}
                    onClick={toggleSound}
                  >
                    <span>Paper sound</span>
                    <span className={`${styles.menuState} ${soundOn ? styles.menuStateOn : ''}`}>
                      {soundOn ? 'On' : 'Off'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className={`${styles.padStage} ${doodleMode ? styles.doodleMode : ''} ${flipping ? styles.flipping : ''}`}
        >
          <svg
            ref={svgRef}
            className={styles.archSvg}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            preserveAspectRatio="xMidYMid meet"
            aria-label={currentSpec.title}
          />
          <canvas
            ref={doodleCanvasRef}
            className={styles.doodleCanvas}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDoodle}
            onPointerCancel={endDoodle}
          />
          <div ref={penHostRef} className={styles.penHost} aria-hidden="true" />

          {doodleMode && (
            <div className={styles.doodleBar}>
              {DOODLE_COLORS.map((col) => (
                <button
                  key={col}
                  type="button"
                  className={`${styles.colorDot} ${doodleColor === col ? styles.colorSelected : ''}`}
                  style={{ background: col }}
                  aria-label={`Select ink color ${col}`}
                  onClick={() => setDoodleColor(col)}
                />
              ))}
              <button type="button" className={styles.clearBtn} onClick={clearDoodle}>
                Clear
              </button>
            </div>
          )}
        </div>

        <div className={styles.padFoot}>
          <div className={styles.progWrap}>
            <div className={styles.progTrack}>
              <div className={styles.progFill} style={{ width: `${progressPct.toFixed(1)}%` }} />
            </div>
            <span>{statusText}</span>
          </div>
          <Link href={currentSpec.detailHref} className={styles.detailLink}>
            Read full case study →
          </Link>
        </div>
      </div>
    </div>
  );
}
