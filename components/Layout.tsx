import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

import styles from '@/styles/Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { href: '/#sketches', label: 'Sketches', match: null },
  { href: '/#impact', label: 'Impact', match: null },
  { href: '/#journey', label: 'Journey', match: '/about' },
  { href: '/projects', label: 'Projects', match: '/projects' },
  { href: '/articles', label: 'Articles', match: '/articles' },
  { href: '/certifications', label: 'Credentials', match: '/certifications' },
  { href: '/contact', label: 'Contact', match: '/contact' },
];

const Layout = ({ children }: LayoutProps) => {
  const router = useRouter();
  const isHome = router.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    if (!router.asPath.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [router.asPath]);

  return (
    <div className={styles.app}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandSig}>sejoon.kim</span>
          </Link>

          <nav aria-label="Primary navigation">
            <ul className={styles.topNav}>
              {navLinks.map((item) => {
                const active =
                  item.match !== null &&
                  (router.pathname === item.match || router.pathname.startsWith(`${item.match}/`));
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={active ? styles.navActive : undefined}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.navRight}>
            <span className={styles.locChip}>
              <span className={styles.locDot} />
              <span>DKV Mobility · Düsseldorf</span>
            </span>
            <a
              href="/resume/sejoon-kim-devops-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cvBtn}
            >
              CV ↗
            </a>
            <button
              type="button"
              className={styles.menuBtn}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav className={styles.mobileDrawer} aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="/resume/sejoon-kim-devops-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mobileLink}
          >
            Download CV ↗
          </a>
        </nav>
      )}

      <main className={isHome ? styles.homeMain : styles.subpageMain}>{children}</main>

      <footer className={styles.footer}>
        <span className={styles.footerCopy}>
          Sejoon Kim · Platform &amp; DevOps Engineer · Düsseldorf, Germany
        </span>
        <div className={styles.footerLinks}>
          <Link href="/projects">Projects</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/certifications">Credentials</Link>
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
  );
};

export default Layout;
