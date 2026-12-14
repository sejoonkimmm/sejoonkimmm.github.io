import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './CareerStorybook.module.css';
import {
  ArmyAviationScene,
  CloudCopsScene,
  DischargeAnd42Scene,
  DkvAstonScene,
  Projects42Scene,
  SeameGermanyScene,
  SketchFilterDefs,
  STORY_CHAPTERS,
} from './StoryScenes';

const TRAIL_POINTS = [
  { x: 64, y: 26 },
  { x: 222, y: 14 },
  { x: 382, y: 30 },
  { x: 540, y: 14 },
  { x: 698, y: 28 },
  { x: 856, y: 16 },
];

type DrawPhase = 'drawing' | 'alive';

type DrawItem =
  | {
      type: 'stroke';
      el: SVGGeometryElement;
      len: number;
      origDash: string;
      origFill: string;
    }
  | {
      type: 'reveal';
      el: SVGElement;
    };

export default function CareerStorybook() {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [yearStepIdx, setYearStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [boilFrame, setBoilFrame] = useState(0);
  const [flipNonce, setFlipNonce] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);
  const [manualNight, setManualNight] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<DrawPhase>('drawing');
  const [countdownSec, setCountdownSec] = useState<number>(7);
  const [turningSheet, setTurningSheet] = useState<{ key: number; wasNight: boolean } | null>(null);
  const [calOutgoing, setCalOutgoing] = useState<{ key: number; year: string; sub: string } | null>(null);
  const [isInView, setIsInView] = useState(true);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const sceneRootRef = useRef<SVGGElement | null>(null);
  const penGroupRef = useRef<SVGGElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const turnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const calTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const chapter = STORY_CHAPTERS[chapterIdx];
  const currentYear = chapter.yearsSequence[Math.min(yearStepIdx, chapter.yearsSequence.length - 1)];

  const isNight =
    chapter.id === 'army'
      ? manualNight !== null
        ? manualNight
        : yearStepIdx >= 3
      : false;

  const triggerPageTurn = useCallback((wasNight: boolean) => {
    const key = Date.now() + Math.random();
    setTurningSheet({ key, wasNight });
    if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    turnTimerRef.current = setTimeout(() => {
      setTurningSheet(null);
    }, 880);
  }, []);

  const triggerCalLeaf = useCallback((prevYear: string, prevSub: string) => {
    const key = Date.now() + Math.random();
    setCalOutgoing({ key, year: prevYear, sub: prevSub });
    if (calTimerRef.current) clearTimeout(calTimerRef.current);
    calTimerRef.current = setTimeout(() => {
      setCalOutgoing(null);
    }, 700);
  }, []);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
      if (calTimerRef.current) clearTimeout(calTimerRef.current);
    };
  }, []);

  // Pause timers & stop-motion boil whenever CareerStorybook scrolls out of view
  useEffect(() => {
    const el = shellRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 3-frame hand-drawn line boil at ~5 fps ONLY once the drawing comes alive & in view
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || phase !== 'alive' || !isInView) return;

    const timer = setInterval(() => {
      setBoilFrame((prev) => (prev + 1) % 3);
    }, 200);
    return () => clearInterval(timer);
  }, [phase, isInView]);

  // ==========================================================================
  // PHASE 1 -> PHASE 2 CHOREOGRAPHY:
  // Pen draws every SVG geometry stroke sequentially (with nib tracking the
  // exact tip + slight velocity tilt), then lifts off and wakes up the scene!
  // ==========================================================================
  useEffect(() => {
    const root = sceneRootRef.current;
    const penEl = penGroupRef.current;
    if (!root) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const allEls = Array.from(root.querySelectorAll<SVGElement>('path, circle, rect, text'));

    const restoreAll = () => {
      for (const el of allEls) {
        const dash = el.getAttribute('data-dash');
        if (dash) {
          el.style.strokeDasharray = dash;
        } else {
          el.style.removeProperty('stroke-dasharray');
        }
        el.style.removeProperty('stroke-dashoffset');
        el.style.removeProperty('fill-opacity');
        el.style.removeProperty('opacity');
        el.style.removeProperty('transition');
      }
      if (penEl) {
        penEl.style.opacity = '0';
      }
    };

    if (reduced) {
      restoreAll();
      setPhase('alive');
      return;
    }

    setPhase('drawing');

    const queue: DrawItem[] = [];
    let totalLen = 0;

    for (const el of allEls) {
      if (el.tagName.toLowerCase() === 'text') {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.22s ease';
        queue.push({ type: 'reveal', el });
        continue;
      }

      const geom = el as SVGGeometryElement;
      const strokeAttr = geom.getAttribute('stroke');
      const computedStroke = strokeAttr ?? getComputedStyle(geom).stroke;
      const hasStroke = computedStroke && computedStroke !== 'none';

      let len = 0;
      try {
        len = geom.getTotalLength();
      } catch {
        len = 0;
      }

      if (hasStroke && len > 2) {
        const origDash = geom.getAttribute('data-dash') || '';
        const origFill = geom.getAttribute('fill') || 'none';
        geom.style.strokeDasharray = `${len} ${len}`;
        geom.style.strokeDashoffset = `${len}`;
        if (origFill !== 'none') {
          geom.style.fillOpacity = '0';
        }
        totalLen += len;
        queue.push({ type: 'stroke', el: geom, len, origDash, origFill });
      } else {
        geom.style.opacity = '0';
        geom.style.transition = 'opacity 0.16s ease';
        queue.push({ type: 'reveal', el: geom });
      }
    }

    totalLen = Math.max(1, totalLen);
    // Unhurried, cozy sketchbook pace (~3.3s - 4.6s per page)
    const targetDrawSec = Math.min(4.6, Math.max(3.3, totalLen / 1500));
    const pxPerSec = totalLen / targetDrawSec;

    let idx = 0;
    let strokeElapsed = 0;
    let prevPt = { x: 140, y: 180 };
    let rafId = 0;
    let lastNow = performance.now();

    const flushReveals = () => {
      while (idx < queue.length && queue[idx].type === 'reveal') {
        const item = queue[idx] as Extract<DrawItem, { type: 'reveal' }>;
        item.el.style.opacity = '1';
        idx++;
      }
    };

    const finishDrawing = () => {
      restoreAll();
      setPhase('alive');
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;

      let budget = pxPerSec * dt;

      flushReveals();

      while (idx < queue.length && budget > 0) {
        const item = queue[idx];
        if (item.type === 'reveal') {
          item.el.style.opacity = '1';
          idx++;
          continue;
        }

        const remaining = item.len - strokeElapsed;
        if (budget >= remaining) {
          if (item.origDash) {
            item.el.style.strokeDasharray = item.origDash;
            item.el.style.removeProperty('stroke-dashoffset');
          } else {
            item.el.style.strokeDashoffset = '0';
          }
          if (item.origFill !== 'none') {
            item.el.style.fillOpacity = '1';
          }
          budget -= remaining;
          idx++;
          strokeElapsed = 0;
          flushReveals();
        } else {
          strokeElapsed += budget;
          item.el.style.strokeDashoffset = String(Math.max(0, item.len - strokeElapsed));
          budget = 0;
        }
      }

      if (idx < queue.length && queue[idx].type === 'stroke' && penEl) {
        const current = queue[idx] as Extract<DrawItem, { type: 'stroke' }>;
        try {
          const localPt = current.el.getPointAtLength(Math.min(current.len, strokeElapsed));
          const ctm = current.el.getCTM();
          const rootCtm = root.getCTM();
          let sx = localPt.x;
          let sy = localPt.y;
          if (ctm && rootCtm) {
            const rel = rootCtm.inverse().multiply(ctm);
            sx = rel.a * localPt.x + rel.c * localPt.y + rel.e;
            sy = rel.b * localPt.x + rel.d * localPt.y + rel.f;
          }
          const vx = sx - prevPt.x;
          const tilt = Math.max(-14, Math.min(14, vx * 0.9));
          prevPt = { x: sx, y: sy };
          penEl.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${tilt.toFixed(1)})`);
        } catch {
          // Keep last pen position if element transform is unavailable
        }
      }

      if (idx >= queue.length) {
        finishDrawing();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startDrawDelayMs = flipNonce > 0 ? 360 : 0;
    let startTimer: ReturnType<typeof setTimeout> | null = null;

    const beginDrawing = () => {
      lastNow = performance.now();
      if (penEl) {
        penEl.style.opacity = '1';
      }
      rafId = requestAnimationFrame(tick);
    };

    if (startDrawDelayMs > 0) {
      if (penEl) penEl.style.opacity = '0';
      startTimer = setTimeout(beginDrawing, startDrawDelayMs);
    } else {
      beginDrawing();
    }

    return () => {
      if (startTimer) clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      restoreAll();
    };
  }, [chapterIdx, isNight, flipNonce, replayNonce]);

  // Unified 1-second tick driving BOTH the cute handwritten countdown AND 7s chapter/year pacing!
  const getPhaseTotalSeconds = useCallback((cIdx: number, night: boolean) => {
    if (cIdx === 0) return night ? 6 : 6; // 3 years x 2s each for Day (2017-19) and Night (2020-22)
    return 7;
  }, []);

  useEffect(() => {
    setCountdownSec(getPhaseTotalSeconds(chapterIdx, isNight));
  }, [chapterIdx, isNight, flipNonce, replayNonce, getPhaseTotalSeconds]);

  useEffect(() => {
    if (!isPlaying || phase !== 'alive' || !isInView) return;

    const timer = setTimeout(() => {
      const seq = STORY_CHAPTERS[chapterIdx].yearsSequence;

      if (countdownSec > 1) {
        const nextSec = countdownSec - 1;
        setCountdownSec(nextSec);

        // Sync calendar year leaf flips smoothly during the countdown
        if (chapterIdx === 0) {
          const baseIdx = isNight ? 3 : 0;
          const elapsed = 6 - nextSec;
          const targetYearIdx = Math.min(baseIdx + 2, baseIdx + Math.floor(elapsed / 2));
          if (targetYearIdx !== yearStepIdx) {
            triggerCalLeaf(seq[yearStepIdx], chapter.calendarLocation);
            setYearStepIdx(targetYearIdx);
          }
        } else if (seq.length > 1) {
          const elapsed = 7 - nextSec;
          const targetYearIdx = Math.min(
            seq.length - 1,
            Math.floor((elapsed / 7) * seq.length),
          );
          if (targetYearIdx !== yearStepIdx) {
            triggerCalLeaf(seq[yearStepIdx], chapter.calendarLocation);
            setYearStepIdx(targetYearIdx);
          }
        }
      } else {
        // Phase countdown reached 0!
        if (chapterIdx === 0 && !isNight && manualNight === null) {
          // Transition Page 01 Day (2017-19) -> Night (2020-22) with calendar leaf flip!
          triggerCalLeaf(seq[yearStepIdx], chapter.calendarLocation);
          setPhase('drawing');
          setYearStepIdx(3);
          return;
        }

        // Flip physical sketchbook page to next chapter!
        const nextChapter = (chapterIdx + 1) % STORY_CHAPTERS.length;
        triggerPageTurn(isNight);
        triggerCalLeaf(currentYear, chapter.calendarLocation);
        setPhase('drawing');
        setChapterIdx(nextChapter);
        setYearStepIdx(0);
        setManualNight(null);
        setFlipNonce((n) => n + 1);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [
    chapterIdx,
    yearStepIdx,
    isPlaying,
    phase,
    countdownSec,
    isNight,
    manualNight,
    currentYear,
    chapter.calendarLocation,
    triggerCalLeaf,
    triggerPageTurn,
    isInView,
  ]);

  const goToChapter = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;
      if (wrapped !== chapterIdx) {
        triggerPageTurn(isNight);
        triggerCalLeaf(currentYear, chapter.calendarLocation);
      }
      setPhase('drawing');
      setChapterIdx(wrapped);
      setYearStepIdx(0);
      setManualNight(null);
      setFlipNonce((n) => n + 1);
    },
    [chapterIdx, isNight, currentYear, chapter.calendarLocation, triggerPageTurn, triggerCalLeaf],
  );

  const toggleDayNight = () => {
    triggerCalLeaf(currentYear, chapter.calendarLocation);
    setPhase('drawing');
    setManualNight((prev) => (prev === null ? !isNight : !prev));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goToChapter(dx < 0 ? chapterIdx + 1 : chapterIdx - 1);
    }
  };

  const boilFilterId = `career-boil-${boilFrame}`;
  const activeCaption = isNight && chapter.nightCaption ? chapter.nightCaption : chapter.caption;
  const activePoint = TRAIL_POINTS[chapterIdx];

  return (
    <div ref={shellRef} className={styles.shell}>
      <div className={styles.bookFrame}>
        {/* Clean glue-bound tear-off drafting pad header bar */}
        <div className={styles.padBinding} aria-hidden="true" />
        {/* Top bar */}
        <div className={styles.spiralStrip}>
          <div className={styles.bookHeaderLeft}>
            <span className={styles.chapterTag}>
              Page {chapter.chapterNo} / 0{STORY_CHAPTERS.length}
            </span>
            <span className={styles.chapterTitle}>{chapter.title}</span>
          </div>

          <div className={styles.bookControls}>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => {
                setPhase('drawing');
                setReplayNonce((n) => n + 1);
              }}
              title="Redraw this page from scratch"
            >
              ↻ Redraw
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => goToChapter(chapterIdx - 1)}
              aria-label="Previous story page"
            >
              ← Prev
            </button>
            <button
              type="button"
              className={`${styles.navBtn} ${isPlaying ? styles.navBtnActive : ''}`}
              onClick={() => setIsPlaying((p) => !p)}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => goToChapter(chapterIdx + 1)}
              aria-label="Next story page"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Flipping white sketchbook page (visible outgoing paper curl + touch swipe!) */}
        <div
          className={`${styles.pageStage} ${isNight ? styles.pageNight : ''} ${
            phase === 'drawing' ? styles.isDrawing : styles.isAlive
          }`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Torn-off paper sheet ripping along top perforation & fluttering away down-right! */}
          {turningSheet && (
            <div
              key={turningSheet.key}
              className={`${styles.turningSheet} ${turningSheet.wasNight ? styles.turningSheetNight : ''}`}
              aria-hidden="true"
            >
              <div className={styles.tearEdge} />
            </div>
          )}

          {/* Tear-off flipping calendar with visible outgoing paper leaf */}
          <div className={styles.calendarBox} aria-label={`Year ${currentYear}`}>
            <div className={styles.calendarTop}>
              <span className={styles.calRing} />
              <span>YEAR</span>
              <span className={styles.calRing} />
            </div>
            <div className={styles.calendarBody}>
              <div className={styles.calendarYear}>{currentYear}</div>
              <div className={styles.calendarSub}>{chapter.calendarLocation}</div>
              {calOutgoing && (
                <div key={calOutgoing.key} className={styles.calOutgoingLeaf} aria-hidden="true">
                  <div className={styles.calendarYear}>{calOutgoing.year}</div>
                  <div className={styles.calendarSub}>{calOutgoing.sub}</div>
                </div>
              )}
            </div>
          </div>

          {/* Top-left controls & cute handwritten countdown */}
          <div className={styles.topLeftCluster}>
            {chapter.id === 'army' && (
              <button
                type="button"
                className={styles.phaseChip}
                onClick={toggleDayNight}
                title="Toggle Day (UH-60P IT) and Night (CS Study)"
              >
                {isNight ? 'Night · CS Study' : 'Day · UH-60P Duty'}
              </button>
            )}
            <span className={styles.statusBadge}>
              {phase === 'drawing' ? (
                'Sketching...'
              ) : !isPlaying ? (
                'Paused'
              ) : chapter.id === 'army' && !isNight && manualNight === null ? (
                <>
                  Night in <span className={styles.countNum}>{countdownSec}s</span>
                </>
              ) : (
                <>
                  Next in <span className={styles.countNum}>{countdownSec}s</span>
                </>
              )}
            </span>
          </div>

          <svg
            className={styles.sceneSvg}
            viewBox="0 0 920 410"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`${chapter.title}: ${activeCaption}`}
          >
            <SketchFilterDefs />
            <g ref={sceneRootRef}>
              {chapter.id === 'army' && (
                <ArmyAviationScene boilFilterId={boilFilterId} isNight={isNight} />
              )}
              {chapter.id === 'discharge42' && <DischargeAnd42Scene boilFilterId={boilFilterId} />}
              {chapter.id === 'projects42' && <Projects42Scene boilFilterId={boilFilterId} />}
              {chapter.id === 'seame' && <SeameGermanyScene boilFilterId={boilFilterId} />}
              {chapter.id === 'cloudcops' && <CloudCopsScene boilFilterId={boilFilterId} />}
              {chapter.id === 'dkv' && <DkvAstonScene boilFilterId={boilFilterId} />}
            </g>

            {/* Hand-drawn sketching pen nib overlay that tracks each ink stroke live */}
            <g ref={penGroupRef} className={styles.penLayer} style={{ opacity: 0 }}>
              <ellipse cx="14" cy="4" rx="10" ry="2.8" fill="rgba(20, 24, 36, 0.14)" />
              <g transform="rotate(-38)">
                <path d="M 0 0 L 11 -4.5 L 11 4.5 Z" fill="#141824" />
                <path d="M 11 -4.5 L 26 -6.5 L 26 6.5 L 11 4.5 Z" fill="#ffffff" stroke="#141824" strokeWidth="1.8" />
                <path d="M 26 -6.5 L 104 -7.5 L 104 7.5 L 26 6.5 Z" fill="#141824" stroke="#141824" strokeWidth="1.5" />
                <path d="M 38 -6.5 L 44 -6.5 L 44 6.5 L 38 6.5 Z" fill="#ffffff" />
                <path d="M 104 -7.5 L 112 -5.5 L 112 5.5 L 104 7.5 Z" fill="#6b4de6" />
              </g>
            </g>
          </svg>
        </div>

        {/* Diary caption */}
        <div className={styles.captionBar}>
          <p className={styles.storyLine}>{activeCaption}</p>
          <span className={styles.storyMeta}>{chapter.location}</span>
        </div>

        {/* Winding dotted journey road navigator */}
        <div className={styles.trailWrap}>
          <svg
            className={styles.trailSvg}
            viewBox="0 0 920 54"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Career journey timeline trail"
          >
            <path
              d="M 64 26 Q 143 6, 222 14 T 382 30 T 540 14 T 698 28 T 856 16"
              fill="none"
              stroke="#9aa6bc"
              strokeWidth={2}
              strokeDasharray="5 6"
              strokeLinecap="round"
            />

            {STORY_CHAPTERS.map((item, idx) => {
              const pt = TRAIL_POINTS[idx];
              const isAct = idx === chapterIdx;
              const isPast = idx < chapterIdx;
              return (
                <g
                  key={item.id}
                  className={styles.trailStop}
                  onClick={() => goToChapter(idx)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to ${item.shortLabel}: ${item.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      goToChapter(idx);
                    }
                  }}
                >
                  <rect x={pt.x - 42} y={0} width={84} height={54} fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isAct ? 7 : 5}
                    fill={isAct ? '#141824' : isPast ? '#6b7280' : '#ffffff'}
                    stroke="#141824"
                    strokeWidth={2}
                  />
                  <text
                    x={pt.x}
                    y={49}
                    textAnchor="middle"
                    fontFamily="var(--font-hand), cursive"
                    fontSize="12.5"
                    fontWeight={isAct ? 700 : 500}
                    fill={isAct ? '#141824' : '#647087'}
                  >
                    {item.shortLabel}
                  </text>
                </g>
              );
            })}

            <g transform={`translate(${activePoint.x}, ${activePoint.y - 16})`}>
              <circle cx="0" cy="-4" r="3" fill="#ffffff" stroke="#141824" strokeWidth="1.5" />
              <path d="M 0 -1 L 0 5 M -3 2 L 3 2 M -2 8 L 0 5 L 2 8" stroke="#141824" strokeWidth="1.5" fill="none" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
