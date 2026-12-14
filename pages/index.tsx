import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import {
  AUTO_CYCLE_SECONDS,
  BUTTERFLY_PRESETS,
  ButterflyTuning,
  DEFAULT_TUNING,
} from '@/components/butterflies/config';
import { getExperiences } from '@/data/experiences';
import { getAllArticles } from '@/lib/articles';
import { getCertifications } from '@/lib/certifications';
import { Article, Certification, Experience } from '@/types';

import styles from '@/styles/HomePage.module.css';

const ButterflyStage = dynamic(
  () => import('@/components/butterflies/ButterflyStage'),
  { ssr: false },
);

interface HomePageProps {
  articles: Article[];
  totalArticleCount: number;
  certifications: Certification[];
  experiences: Experience[];
}

function getVerifyBadgeLabel(cert: Certification): string {
  const code = cert.credentialId ? `${cert.credentialId} · ` : '';
  if (!cert.verificationUrl) return cert.credentialId || cert.level;
  if (cert.verificationUrl.includes('credly.com')) return `${code}Credly ↗`;
  if (cert.verificationUrl.includes('learn.microsoft.com')) return `${code}Microsoft ↗`;
  return `${code}Verify ↗`;
}

export default function HomePage({
  articles,
  totalArticleCount,
  certifications,
  experiences,
}: HomePageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [displayedSlide, setDisplayedSlide] = useState(0);
  const [switching, setSwitching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tuningUI, setTuningUI] = useState<ButterflyTuning>(DEFAULT_TUNING);

  const tuningRef = useRef<ButterflyTuning>({ ...DEFAULT_TUNING });
  const slideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const swarmBtnRef = useRef<HTMLButtonElement | null>(null);

  const updateTuning = <K extends keyof ButterflyTuning>(key: K, value: ButterflyTuning[K]) => {
    tuningRef.current[key] = value;
    setTuningUI((prev) => ({ ...prev, [key]: value }));
  };

  const selectSlide = useCallback((nextIdx: number) => {
    const safeIdx = ((nextIdx % BUTTERFLY_PRESETS.length) + BUTTERFLY_PRESETS.length) % BUTTERFLY_PRESETS.length;
    setActiveSlide(safeIdx);
    setProgress(0);
    setSwitching(true);

    if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
    slideTimerRef.current = setTimeout(() => {
      setDisplayedSlide(safeIdx);
      setSwitching(false);
    }, 240);
  }, []);

  // Sync topbar brand dot accent cleanly with the active chapter mood
  useEffect(() => {
    const dot = document.getElementById('global-brand-dot');
    const accent = BUTTERFLY_PRESETS[activeSlide]?.accentCss;
    if (dot && accent) {
      dot.style.background = accent;
      dot.style.boxShadow = `0 0 11px ${accent}cc`;
    }
  }, [activeSlide]);

  // Smooth auto-advance timer
  useEffect(() => {
    if (!autoPlay) return;
    const tickMs = 60;
    const stepPct = (tickMs / (AUTO_CYCLE_SECONDS * 1000)) * 100;

    const id = setInterval(() => {
      setProgress((prev) => {
        const next = prev + stepPct;
        if (next >= 100) {
          selectSlide(activeSlide + 1);
          return 0;
        }
        return next;
      });
    }, tickMs);

    return () => clearInterval(id);
  }, [autoPlay, activeSlide, selectSlide]);

  // Keyboard arrow shortcuts + Escape to close Swarm controls drawer
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') selectSlide(activeSlide + 1);
      if (e.key === 'ArrowLeft') selectSlide(activeSlide - 1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeSlide, selectSlide, drawerOpen]);

  // Close Swarm controls drawer when clicking outside it
  useEffect(() => {
    if (!drawerOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (drawerRef.current?.contains(target)) return;
      if (swarmBtnRef.current?.contains(target)) return;
      setDrawerOpen(false);
    };
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [drawerOpen]);

  useEffect(() => {
    return () => {
      if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
    };
  }, []);

  const currentCopy = BUTTERFLY_PRESETS[displayedSlide] ?? BUTTERFLY_PRESETS[0];

  return (
    <>
      <ButterflyStage
        activePresetIndex={activeSlide}
        tuningRef={tuningRef}
        className={styles.stageWrap}
      />
      <div className={styles.heroScrim} />

      <div className={styles.contentRoot}>
        {/* FULL-VIEWPORT HERO */}
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={`${styles.chapterStage} ${switching ? styles.switching : ''}`}>
              <h1 className={styles.heroTitle}>{currentCopy.title}</h1>
              <p className={styles.heroDesc}>{currentCopy.desc}</p>
              <div className={styles.heroProof} style={{ color: currentCopy.accentCss }}>
                {currentCopy.proof}
              </div>
            </div>

            <div className={styles.heroActions}>
              <a href="#impact" className={styles.btnPrimary}>
                Explore Production Impact
              </a>
              <a href="#journey" className={styles.btnSecondary}>
                Engineering Journey
              </a>
            </div>

            <p className={styles.orbitHint}>
              Move cursor to summon swarm · Drag canvas to orbit
            </p>
          </div>

          <div className={styles.sequenceBar} role="tablist" aria-label="Featured engineering pillars">
            {BUTTERFLY_PRESETS.map((preset, idx) => {
              const isActive = idx === activeSlide;
              const widthPct = idx < activeSlide ? 100 : isActive ? progress : 0;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectSlide(idx)}
                  className={`${styles.seqItem} ${isActive ? styles.seqItemActive : ''}`}
                >
                  <div className={styles.seqTrack}>
                    <div
                      className={`${styles.seqFill} ${preset.isAmber ? styles.seqFillAmber : ''}`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <div className={styles.seqLabel}>
                    <span>{preset.label}</span>
                    <span className={styles.seqSub}>{preset.sublabel}</span>
                  </div>
                </button>
              );
            })}

            <div className={styles.seqControls}>
              <button
                ref={swarmBtnRef}
                type="button"
                className={styles.controlPill}
                onClick={() => setDrawerOpen((prev) => !prev)}
                aria-expanded={drawerOpen}
              >
                Swarm
              </button>
              <button
                type="button"
                className={styles.controlPill}
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label="Pause or resume chapter reel"
              >
                {autoPlay ? 'Pause' : 'Play'}
              </button>
            </div>
          </div>
        </section>

        {drawerOpen && (
          <aside
            ref={drawerRef}
            className={styles.studioDrawer}
            aria-label="Real-time butterfly swarm controls"
          >
            <div className={styles.drawerTitle}>
              <span>Three.js Butterflies</span>
              <button
                type="button"
                className={styles.drawerCloseBtn}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close swarm controls"
              >
                ×
              </button>
            </div>
            <div className={styles.ctrlRow}>
              <div className={styles.ctrlHead}>
                <label htmlFor="ctrl-speed">Flight Speed</label>
                <span className={styles.ctrlVal}>{tuningUI.flightSpeed.toFixed(2)}×</span>
              </div>
              <input
                id="ctrl-speed"
                type="range"
                min="0.25"
                max="1.80"
                step="0.05"
                value={tuningUI.flightSpeed}
                onChange={(e) => updateTuning('flightSpeed', Number(e.target.value))}
              />
            </div>
            <div className={styles.ctrlRow}>
              <div className={styles.ctrlHead}>
                <label htmlFor="ctrl-glow">Wing Luminance</label>
                <span className={styles.ctrlVal}>{tuningUI.glowIntensity.toFixed(2)}×</span>
              </div>
              <input
                id="ctrl-glow"
                type="range"
                min="0.50"
                max="1.60"
                step="0.05"
                value={tuningUI.glowIntensity}
                onChange={(e) => updateTuning('glowIntensity', Number(e.target.value))}
              />
            </div>
            <div className={styles.ctrlRow}>
              <div className={styles.ctrlHead}>
                <label htmlFor="ctrl-bloom">Soft Bloom</label>
                <span className={styles.ctrlVal}>{tuningUI.bloomStrength.toFixed(2)}</span>
              </div>
              <input
                id="ctrl-bloom"
                type="range"
                min="0.00"
                max="0.75"
                step="0.02"
                value={tuningUI.bloomStrength}
                onChange={(e) => updateTuning('bloomStrength', Number(e.target.value))}
              />
            </div>
            <div className={styles.ctrlRow}>
              <div className={styles.ctrlHead}>
                <label htmlFor="ctrl-attract">Cursor Attraction</label>
                <span className={styles.ctrlVal}>{tuningUI.cursorAttract.toFixed(1)}×</span>
              </div>
              <input
                id="ctrl-attract"
                type="range"
                min="0.0"
                max="1.8"
                step="0.1"
                value={tuningUI.cursorAttract}
                onChange={(e) => updateTuning('cursorAttract', Number(e.target.value))}
              />
            </div>
            <label className={styles.ctrlCheck} htmlFor="ctrl-orbit">
              <span>Auto-Orbit Camera</span>
              <input
                id="ctrl-orbit"
                type="checkbox"
                checked={tuningUI.autoOrbit}
                onChange={(e) => updateTuning('autoOrbit', e.target.checked)}
              />
            </label>
          </aside>
        )}

        {/* BELOW-THE-FOLD SENIOR PLATFORM & DEVOPS SECTIONS */}
        <div className={styles.belowFold}>
          {/* 1. MEASURED PRODUCTION IMPACT */}
          <section id="impact" className={styles.band}>
            <div className={styles.bandHead}>
              <h2>Measured Production Impact</h2>
              <p>
                Baseline-to-after reliability, velocity, security, and FinOps outcomes delivered
                across enterprise mobility, fintech, travel, and automotive platforms.
              </p>
            </div>

            <div className={styles.kpiStrip}>
              <div className={styles.kpiCell}>
                <div className={`${styles.kpiNum} ${styles.kpiAccent}`}>0s</div>
                <div className={styles.kpiLabel}>
                  ConfigMap rollout outage across production toll workloads (down from 15s)
                </div>
              </div>
              <div className={styles.kpiCell}>
                <div className={styles.kpiNum}>−89%</div>
                <div className={styles.kpiLabel}>
                  Release gate wait across pan-European toll &amp; mobility GitOps delivery
                </div>
              </div>
              <div className={styles.kpiCell}>
                <div className={`${styles.kpiNum} ${styles.kpiAmber}`}>−100%</div>
                <div className={styles.kpiLabel}>
                  Critical CVEs &amp; public storage exposure eliminated fleet-wide
                </div>
              </div>
              <div className={styles.kpiCell}>
                <div className={styles.kpiNum}>−82%</div>
                <div className={styles.kpiLabel}>
                  Monthly Kubernetes spend via self-managed GitOps migration
                </div>
              </div>
            </div>

            <div>
              <Link href="/experiences/dkv-mobility-platform-devops" className={styles.ledgerRow}>
                <div className={`${styles.ledgerVal} ${styles.ledgerLavender}`}>−89% wait</div>
                <div>
                  <h3>Pan-European Toll &amp; Mobility Platform · DKV Mobility</h3>
                  <p>
                    Operating high-traffic AKS infrastructure supporting DKV Mobility&apos;s
                    European toll &amp; mobility ecosystem (430,000+ active B2B customers across
                    50+ countries and 15+ toll domains). Cut manual release gates by 83% and wait
                    time by 89% (~279 wait-hrs/yr saved), eliminated 15s ConfigMap rollout outages,
                    closed 100% of public storage exposure via Terraform Private Endpoints, and
                    built an AI-assisted patching workflow clearing 100% of Critical CVEs.
                  </p>
                </div>
                <div className={styles.ledgerMeta}>
                  AKS · ArgoCD · Snyk
                  <br />
                  Terraform · Private Endpoints
                  <br />
                  Key Vault ESO · AI Automation
                </div>
              </Link>

              <Link href="/projects/fintech-platform" className={styles.ledgerRow}>
                <div className={`${styles.ledgerVal} ${styles.ledgerAmber}`}>−98% CVEs</div>
                <div>
                  <h3>Fintech DevSecOps &amp; Self-Hosted Observability · CloudCops</h3>
                  <p>
                    Engineered defense-in-depth Kubernetes security for a banking-sector B2C
                    platform using Trivy CI gates, Pod Security Standards, and CrowdSec WAF (−98%
                    active CVEs) while reducing observability spend by 90% via self-hosted
                    Prometheus, Grafana, and Loki.
                  </p>
                </div>
                <div className={styles.ledgerMeta}>
                  DevSecOps · Trivy · PSS
                  <br />
                  CrowdSec WAF
                  <br />
                  Prometheus · Grafana · Loki
                </div>
              </Link>

              <Link href="/projects/travel-platform" className={styles.ledgerRow}>
                <div className={styles.ledgerVal}>−82% cost</div>
                <div>
                  <h3>Self-Managed Kubernetes Cloud Migration · CloudCops</h3>
                  <p>
                    Migrated a B2B/B2C Dubai travel platform off managed AKS onto hardened
                    self-managed Kubernetes with ArgoCD GitOps, zero-downtime NGINX Ingress to
                    Traefik Gateway API cutover, and automated per-PR preview environments.
                  </p>
                </div>
                <div className={styles.ledgerMeta}>
                  Kubernetes · ArgoCD
                  <br />
                  Traefik Gateway API
                  <br />
                  FinOps · Ephemeral PRs
                </div>
              </Link>

              <Link href="/projects/azure-automation" className={styles.ledgerRow}>
                <div className={styles.ledgerVal}>1–2d → 1h</div>
                <div>
                  <h3>Automotive Embedded CI/CD &amp; Enterprise Azure IaC · SEA:ME &amp; CloudCops</h3>
                  <p>
                    Built containerized ARM cross-compilation pipelines for Volkswagen-sponsored
                    SEA:ME cutting first-build onboarding from 1–2 days to 1–2 hours; automated
                    Azure App Registrations with Terraform modules &amp; Jira workflows cutting
                    provisioning lead time by 85%.
                  </p>
                </div>
                <div className={styles.ledgerMeta}>
                  ARM Cross-Compile · Docker
                  <br />
                  Azure IaC · Terraform
                  <br />
                  GitHub Actions · Jira
                </div>
              </Link>
            </div>
          </section>

          {/* 2. ENGINEERING JOURNEY */}
          <section id="journey" className={styles.band}>
            <div className={styles.bandHead}>
              <h2>Engineering Journey</h2>
              <p>
                From 5 years of military IT &amp; security operations in Korea to École 42,
                Volkswagen automotive systems, and enterprise Kubernetes platforms in Germany.
              </p>
            </div>

            <div className={styles.journeyList}>
              {experiences.map((exp, idx) => (
                <article
                  key={exp.id}
                  className={`${styles.journeyItem} ${idx === 0 ? styles.journeyCurrent : ''}`}
                >
                  <span className={styles.journeyNode} aria-hidden="true" />
                  <div className={styles.journeyPeriod}>
                    {exp.period}
                    <span className={styles.journeyLoc}>{exp.location}</span>
                  </div>
                  <div>
                    <Link href={`/experiences/${exp.id}`} className={styles.journeyOrgLink}>
                      {exp.organization}
                    </Link>
                    <div className={styles.journeyRole}>{exp.role}</div>
                    <p className={styles.journeyDesc}>{exp.description}</p>
                  </div>
                  <div className={styles.journeyTags}>
                    {exp.tags.slice(0, 3).join(' · ')}
                    {exp.tags.length > 3 && (
                      <>
                        <br />
                        {exp.tags.slice(3, 6).join(' · ')}
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 3. PLATFORM ARCHITECTURE STACK */}
          <section className={`${styles.band} ${styles.bandCompactTop}`}>
            <div className={styles.bandHead}>
              <h2>Platform Architecture Stack</h2>
              <p>
                Production-proven tooling across cloud infrastructure, Kubernetes delivery,
                zero-trust security enforcement, and observability.
              </p>
            </div>

            <div className={styles.stackMatrix}>
              <div className={styles.stackRow}>
                <div className={styles.stackCat}>Orchestration &amp; GitOps</div>
                <div className={styles.stackItems}>
                  Kubernetes (AKS · Self-Managed · K3s) · ArgoCD · Helm · Traefik Gateway API ·
                  Zero-Downtime Rollouts
                </div>
              </div>
              <div className={styles.stackRow}>
                <div className={styles.stackCat}>Cloud &amp; Infrastructure as Code</div>
                <div className={styles.stackItems}>
                  Microsoft Azure · AWS · Terraform · Private Endpoints · GitHub Actions · Azure
                  DevOps · Docker / ARM
                </div>
              </div>
              <div className={styles.stackRow}>
                <div className={styles.stackCat}>Security &amp; Zero-Trust</div>
                <div className={styles.stackItems}>
                  Key Vault External Secrets (ESO) · Pod Security Standards · Snyk · Trivy ·
                  CrowdSec WAF · Supply Chain Security
                </div>
              </div>
              <div className={styles.stackRow}>
                <div className={styles.stackCat}>Observability &amp; AI Operations</div>
                <div className={styles.stackItems}>
                  Prometheus · Grafana · Loki · Grafana Alloy · CoreDNS Forensics · AI-Assisted
                  Fleet Remediation · AI Security
                </div>
              </div>
            </div>
          </section>

          {/* 4. CREDENTIALS (DIRECT CREDLY / MICROSOFT VERIFICATION) & TECHNICAL WRITING */}
          <section id="credentials" className={styles.band}>
            <div className={styles.bandHead}>
              <h2>Credentials &amp; Technical Writing</h2>
              <p>
                Verified cloud &amp; Kubernetes certifications, graduate cybersecurity studies at
                Aston University, and {totalArticleCount} published engineering guides.
              </p>
            </div>

            <div className={styles.split}>
              <div>
                <h3 className={styles.colHeading}>Certifications &amp; Education</h3>
                <p className={styles.colSub}>
                  Click any certification to verify directly on Credly or Microsoft Learn
                </p>
                <ul className={styles.cleanList}>
                  <li>
                    <div className={styles.listRow}>
                      <span>M.Sc. Cybersecurity — Aston University, Birmingham</span>
                      <span className={`${styles.listMeta} ${styles.metaAmber}`}>
                        Jan 2026 – Jan 2028
                      </span>
                    </div>
                  </li>
                  {certifications.map((cert, idx) => (
                    <li key={cert.id}>
                      {cert.verificationUrl ? (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.listRow}
                        >
                          <span>{cert.name}</span>
                          <span
                            className={`${styles.listMeta} ${
                              idx === 0
                                ? styles.metaLavender
                                : cert.id.includes('porsche')
                                  ? styles.metaAmber
                                  : ''
                            }`}
                          >
                            {getVerifyBadgeLabel(cert)}
                          </span>
                        </a>
                      ) : (
                        <Link href={`/certifications/${cert.id}`} className={styles.listRow}>
                          <span>{cert.name}</span>
                          <span className={styles.listMeta}>{cert.level}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                <Link href="/certifications" className={styles.sectionMoreLink}>
                  View credential notes &amp; details →
                </Link>
              </div>

              <div id="writing">
                <h3 className={styles.colHeading}>
                  Selected Engineering Articles ({totalArticleCount})
                </h3>
                <p className={styles.colSub}>
                  Deep-dive production postmortems, migrations &amp; hardening guides
                </p>
                <ul className={styles.cleanList}>
                  {articles.map((article) => (
                    <li key={article.slug}>
                      <Link href={`/articles/${article.slug}`} className={styles.listRow}>
                        <span>{article.title}</span>
                        <span className={styles.listMeta}>
                          {article.tags[0] || article.readTime} ↗
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/articles" className={styles.sectionMoreLink}>
                  Read all {totalArticleCount} articles →
                </Link>
              </div>
            </div>
          </section>

          <footer className={styles.homeFooter}>
            <span>Sejoon Kim · Platform &amp; DevOps Engineer · Germany</span>
            <div className={styles.homeFooterLinks}>
              <Link href="/projects">Projects</Link>
              <Link href="/articles">Articles</Link>
              <Link href="/github">GitHub</Link>
              <a href="https://github.com/sejoonkimmm" target="_blank" rel="noopener noreferrer">
                github.com/sejoonkimmm
              </a>
              <a href="https://linkedin.com/in/sejokimde" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="mailto:skim.devops@gmail.com">skim.devops@gmail.com</a>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export async function getStaticProps() {
  const allArticles = getAllArticles();
  const certifications = getCertifications();
  const experiences = getExperiences();

  return {
    props: {
      title: 'Platform & DevOps Engineer',
      articles: allArticles.slice(0, 6),
      totalArticleCount: allArticles.length,
      certifications,
      experiences,
    },
  };
}
