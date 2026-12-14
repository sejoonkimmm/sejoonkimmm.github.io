import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import type { DiagramKey } from '@/components/sketchbook/diagrams';
import { getExperiences } from '@/data/experiences';
import { getAllArticles } from '@/lib/articles';
import { getCertifications } from '@/lib/certifications';
import { Article, Certification, Experience } from '@/types';

import styles from '@/styles/HomePage.module.css';

const SketchbookStage = dynamic(
  () => import('@/components/sketchbook/SketchbookStage'),
  {
    ssr: false,
    loading: () => (
      <div className={styles.stageSkeleton} aria-label="Loading interactive 3D sketchbook">
        <span>Preparing drafting paper &amp; 3D pen...</span>
      </div>
    ),
  },
);

interface HomePageProps {
  articles: Article[];
  totalArticleCount: number;
  certifications: Certification[];
  experiences: Experience[];
}

interface KpiRow {
  metric: string;
  tone: 'mint' | 'lavender' | 'amber' | 'cobalt';
  scope: string;
  summary: string;
  href: string;
  sketch?: DiagramKey;
}

const KPI_LEDGER: KpiRow[] = [
  {
    metric: '15s → 0s',
    tone: 'mint',
    scope: 'DKV Mobility · Rollout Reliability',
    summary: 'Zero-downtime ConfigMap rollouts & -89% ArgoCD release wait (~279 hrs/yr returned)',
    href: '/experiences/dkv-mobility-platform-devops',
    sketch: 'dkv',
  },
  {
    metric: '-100% Crit',
    tone: 'lavender',
    scope: 'DKV Mobility · Supply-Chain & Zero-Trust',
    summary: 'AI-assisted CVE patching (-89.5% High), Key Vault ESO, Terraform Private Endpoints',
    href: '/experiences/dkv-mobility-platform-devops',
    sketch: 'dkv',
  },
  {
    metric: '-82% spend',
    tone: 'mint',
    scope: 'CloudCops · Travel Platform K8s',
    summary: 'Azure AKS → self-managed Hetzner HA (kubeadm, Cilium, Traefik Gateway API, ~5m PG cutover)',
    href: '/projects/travel-platform',
    sketch: 'travel',
  },
  {
    metric: '-98% CVEs',
    tone: 'cobalt',
    scope: 'CloudCops · FinTech DevSecOps',
    summary: 'Active cluster CVEs cut 150+ → <5 via Trivy Operator + self-hosted observability (-90% cost)',
    href: '/projects/fintech-platform',
    sketch: 'fintech',
  },
  {
    metric: '-85% time',
    tone: 'amber',
    scope: 'CloudCops · Azure IaC Automation',
    summary: 'Entra ID App Registrations 30m → <5m via Terraform + Python SDK + Key Vault + Helm modules',
    href: '/projects/azure-automation',
    sketch: 'azure',
  },
  {
    metric: '1–2d → 1h',
    tone: 'amber',
    scope: 'Volkswagen SEA:ME · ARM64 CI/CD',
    summary: 'Containerized ARM64 cross-compilation (Buildx + QEMU) cutting build time 70% for PiRacer bench',
    href: '/experiences/seame-devops-engineer',
    sketch: 'seame',
  },
];

const EXP_SKETCH_MAP: Record<string, { key: DiagramKey; label: string }> = {
  'dkv-mobility-platform-devops': { key: 'dkv', label: 'Sketch 01 ↑' },
  'cloudcops-devops-engineer': { key: 'travel', label: 'Sketch 02 ↑' },
  'seame-devops-engineer': { key: 'seame', label: 'Sketch 05 ↑' },
  '42seoul-student-council-president': { key: 'transcendence', label: 'Sketch 06 ↑' },
};

function getVerifyLabel(cert: Certification): string {
  if (!cert.verificationUrl) return 'Details →';
  if (cert.verificationUrl.includes('credly.com')) return 'Credly ↗';
  if (cert.verificationUrl.includes('learn.microsoft.com')) return 'Microsoft Learn ↗';
  return 'Verify ↗';
}

export default function HomePage({
  articles,
  totalArticleCount,
  certifications,
  experiences,
}: HomePageProps) {
  const [activeDiagram, setActiveDiagram] = useState<DiagramKey>('dkv');

  const jumpToSketch = (key: DiagramKey) => {
    setActiveDiagram(key);
    const el = document.getElementById('sketches');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={styles.page}>
      {/* COMPACT IDENTITY STRIP */}
      <section className={styles.heroStrip} id="sketches">
        <div className={styles.heroId}>
          <h1 className={styles.heroName}>Sejoon Kim</h1>
          <span className={styles.heroRole}>
            Platform &amp; DevOps Engineer · M.Sc. Cybersecurity (AI Security)
          </span>
        </div>
        <div className={styles.heroMetrics}>
          <span className={`${styles.mChip} ${styles.chipMint}`}>
            <b>-82%</b> K8s spend
          </span>
          <span className={`${styles.mChip} ${styles.chipLav}`}>
            <b>-100%</b> Crit CVEs
          </span>
          <span className={`${styles.mChip} ${styles.chipAmb}`}>
            <b>15s → 0s</b> rollout
          </span>
        </div>
      </section>

      {/* LIVE 3D PBR PEN + RAZOR-SHARP VECTOR ARCHITECTURE SKETCHBOOK */}
      <section className={styles.sketchSection} aria-label="Interactive architecture sketchbook">
        <SketchbookStage activeKey={activeDiagram} onSelectKey={setActiveDiagram} />
      </section>

      {/* MEASURED IMPACT & KPI LEDGER */}
      <section className={styles.block} id="impact">
        <div className={styles.secHead}>
          <h2 className={styles.secTitle}>Shipped KPIs</h2>
          <span className={styles.secSub}>baseline → after production outcomes</span>
        </div>

        <div className={styles.numbersGrid}>
          <div className={styles.numSlip}>
            <div className={`${styles.numBig} ${styles.toneMint}`}>-82%</div>
            <div className={styles.numTitle}>Monthly K8s infra cost</div>
            <div className={styles.numNote}>Azure AKS → Hetzner kubeadm HA · ~5m PG cutover</div>
          </div>
          <div className={styles.numSlip}>
            <div className={`${styles.numBig} ${styles.toneLavender}`}>-100%</div>
            <div className={styles.numTitle}>Critical CVEs &amp; public storage</div>
            <div className={styles.numNote}>AI patching (-89.5% High) · Private Endpoints</div>
          </div>
          <div className={styles.numSlip}>
            <div className={`${styles.numBig} ${styles.toneAmber}`}>15s → 0s</div>
            <div className={styles.numTitle}>Zero-downtime rollouts</div>
            <div className={styles.numNote}>-83% manual ArgoCD gates · ~279 hrs/yr saved</div>
          </div>
          <div className={styles.numSlip}>
            <div className={`${styles.numBig} ${styles.toneCobalt}`}>-98%</div>
            <div className={styles.numTitle}>Active banking CVEs</div>
            <div className={styles.numNote}>150+ → &lt;5 via Trivy · -90% monitoring spend</div>
          </div>
        </div>

        <div className={styles.kpiLedger}>
          {KPI_LEDGER.map((row) => (
            <div key={row.scope} className={styles.kpiRow}>
              <div
                className={`${styles.kpiMetric} ${
                  row.tone === 'mint'
                    ? styles.toneMint
                    : row.tone === 'lavender'
                      ? styles.toneLavender
                      : row.tone === 'amber'
                        ? styles.toneAmber
                        : styles.toneCobalt
                }`}
              >
                {row.metric}
              </div>
              <div className={styles.kpiScope}>{row.scope}</div>
              <div className={styles.kpiSummary}>{row.summary}</div>
              <div className={styles.rowActions}>
                {row.sketch && (
                  <button
                    type="button"
                    className={styles.sketchPill}
                    onClick={() => jumpToSketch(row.sketch!)}
                  >
                    Sketch ↑
                  </button>
                )}
                <Link href={row.href} className={styles.detailPill}>
                  Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ENGINEERING JOURNEY (Links directly to full per-role KPI pages!) */}
      <section className={styles.block} id="journey">
        <div className={styles.secHead}>
          <h2 className={styles.secTitle}>Journey</h2>
          <span className={styles.secSub}>
            Korea → Wolfsburg → Bielefeld → Düsseldorf · click any role for full KPIs
          </span>
        </div>

        <div className={styles.ledger}>
          {experiences.map((exp) => {
            const sketchInfo = EXP_SKETCH_MAP[exp.id];
            return (
              <div key={exp.id} className={styles.ledgerRow}>
                <div className={styles.lTime}>
                  {exp.period}
                  <span className={styles.lLoc}>{exp.location}</span>
                </div>
                <div>
                  <Link href={`/experiences/${exp.id}`} className={styles.lOrg}>
                    {exp.organization}
                  </Link>
                  <div className={styles.lRole}>{exp.role}</div>
                </div>
                <div className={styles.lShip}>{exp.description}</div>
                <div className={styles.rowActions}>
                  {sketchInfo && (
                    <button
                      type="button"
                      className={styles.sketchPill}
                      onClick={() => jumpToSketch(sketchInfo.key)}
                    >
                      {sketchInfo.label}
                    </button>
                  )}
                  <Link href={`/experiences/${exp.id}`} className={styles.detailPill}>
                    KPIs →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CREDENTIALS & M.SC. */}
      <section className={styles.block} id="credentials">
        <div className={styles.secHead}>
          <h2 className={styles.secTitle}>Credentials</h2>
          <Link href="/certifications" className={styles.secMore}>
            All credentials &amp; notes →
          </Link>
        </div>

        <div className={styles.credStrip}>
          <div className={`${styles.credBox} ${styles.credMsc}`}>
            <div>
              <div className={styles.cKicker}>Aston University · Jan 2026 – Jan 2028</div>
              <div className={styles.cTitle}>M.Sc. Cybersecurity (AI Security)</div>
            </div>
            <div className={`${styles.cFoot} ${styles.toneLavender}`}>
              Birmingham · thesis brewing
            </div>
          </div>

          {certifications.map((cert) =>
            cert.verificationUrl ? (
              <a
                key={cert.id}
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.credBox}
              >
                <div>
                  <div className={styles.cKicker}>{cert.credentialId || cert.provider}</div>
                  <div className={styles.cTitle}>{cert.name}</div>
                </div>
                <div className={styles.cFoot}>{getVerifyLabel(cert)}</div>
              </a>
            ) : (
              <Link key={cert.id} href={`/certifications/${cert.id}`} className={styles.credBox}>
                <div>
                  <div className={styles.cKicker}>{cert.provider}</div>
                  <div className={styles.cTitle}>{cert.name}</div>
                </div>
                <div className={styles.cFoot}>Notes →</div>
              </Link>
            ),
          )}
        </div>
      </section>

      {/* ENGINEERING ARTICLES (23) */}
      <section className={styles.block} id="writing">
        <div className={styles.secHead}>
          <h2 className={styles.secTitle}>Articles ({totalArticleCount})</h2>
          <Link href="/articles" className={styles.secMore}>
            Read all {totalArticleCount} articles →
          </Link>
        </div>

        <div className={styles.articleList}>
          {articles.map((article) => (
            <Link key={article.slug} href={`/articles/${article.slug}`} className={styles.articleRow}>
              <span className={styles.articleTitle}>{article.title}</span>
              <span className={styles.articleMeta}>
                {article.tags[0] || 'Engineering'} · {article.readTime} ↗
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* COMPACT CONTACT STRIP */}
      <section className={styles.block} id="contact">
        <div className={styles.contactRow}>
          <pre className={styles.contactYaml}>
            <span className={styles.yk}>role:</span>     <span className={styles.yv}>Platform &amp; DevOps Engineer</span>
            {'\n'}
            <span className={styles.yk}>status:</span>   <span className={styles.yv}>DKV Mobility</span>
            {'\n'}
            <span className={styles.yk}>location:</span> <span className={styles.yv}>Düsseldorf, Germany</span>
            {'\n'}
            <span className={styles.yk}>study:</span>    <span className={styles.yv}>M.Sc. Cybersecurity @ Aston University</span>
          </pre>

          <div className={styles.contactBtns}>
            <a
              className={`${styles.cBtn} ${styles.cBtnDark}`}
              href="https://github.com/sejoonkimmm"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className={styles.cBtn}
              href="https://linkedin.com/in/sejokimde"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a className={styles.cBtn} href="mailto:skim.devops@gmail.com">
              skim.devops@gmail.com
            </a>
            <Link className={styles.cBtn} href="/contact">
              Contact page →
            </Link>
          </div>
        </div>
      </section>
    </div>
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
