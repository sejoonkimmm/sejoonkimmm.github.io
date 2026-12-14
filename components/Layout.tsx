import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';

import styles from '@/styles/Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

const navLinks = [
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
      <header className={`${styles.topbar} ${isHome ? styles.topbarHome : ''}`}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandDot} id="global-brand-dot" />
          <span>Sejoon Kim</span>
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
          <a
            href="/resume/sejoon-kim-devops-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ghostPill}
          >
            Download CV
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
      </header>

      {menuOpen && (
        <nav className={styles.mobileDrawer} aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className={styles.mobileLink}>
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

      <main className={isHome ? styles.homeMain : styles.subpageMain}>
        {children}
      </main>

      {!isHome && (
        <footer className={styles.footer}>
          <span>Sejoon Kim · Platform &amp; DevOps Engineer · Germany</span>
          <div className={styles.footerLinks}>
            <Link href="/about">About</Link>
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
      )}
    </div>
  );
};

export default Layout;
