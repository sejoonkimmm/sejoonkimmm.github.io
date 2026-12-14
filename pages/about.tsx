import { VscCloudDownload } from 'react-icons/vsc';

import ExperienceCard from '@/components/ExperienceCard';
import { experiences } from '@/data/experiences';
import styles from '@/styles/AboutPage.module.css';

const AboutPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Sejoon Kim</h1>
        <div className={styles.subtitle}>
          Platform &amp; DevOps Engineer · M.Sc. Cybersecurity (Aston University)
        </div>

        <a
          href="/resume/sejoon-kim-devops-cv.pdf"
          className={styles.resumeLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <VscCloudDownload /> Download CV (PDF)
        </a>

        <div className={styles.aboutContent}>
          <section className={styles.section}>
            <p className={styles.paragraph}>
              Platform &amp; DevOps Engineer based in Germany, focused on zero-downtime Kubernetes
              operations, GitOps fleet standardization, cloud infrastructure automation, and
              zero-trust security engineering.
            </p>
            <p className={styles.paragraph}>
              Currently pursuing an <span className={styles.highlight}>M.Sc. in Cybersecurity</span>{' '}
              at <span className={styles.highlight}>Aston University, Birmingham</span> (January
              2026 — January 2028) with a focus on AI Security.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Current Role</h2>
            <p className={styles.paragraph}>
              Currently at <span className={styles.highlight}>DKV Mobility</span> as{' '}
              <span className={styles.highlight}>Platform &amp; DevOps Engineer</span> (September
              2026 — Present).
            </p>
            <p className={styles.paragraph}>
              Operating and hardening 56 microservices (170 ArgoCD applications) on AKS — driving
              zero-downtime rollout engineering, Terraform Private Endpoint network isolation, Key
              Vault External Secrets migration, and AI-assisted CVE remediation.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Engineering Journey</h2>
            <div className={styles.experiencesGrid}>
              {experiences.map((experience) => (
                <ExperienceCard key={experience.id} experience={experience} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: 'About' },
  };
}

export default AboutPage;
