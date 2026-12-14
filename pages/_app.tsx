import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { Architects_Daughter, DM_Sans, IBM_Plex_Mono, Newsreader } from 'next/font/google';

import Layout from '@/components/Layout';
import Head from '@/components/Head';
import { SITE_URL } from '@/lib/site';

import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/themes.css';

const architectsDaughter = Architects_Daughter({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-hand-face',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const path = router.asPath.split(/[?#]/)[0];
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;

  return (
    <div
      className={`font-root ${architectsDaughter.variable} ${newsreader.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <Head
        title={pageProps.title ? `Sejoon Kim | ${pageProps.title}` : 'Sejoon Kim — Platform & DevOps Engineer'}
        description={pageProps.description}
        image={pageProps.ogImage}
        type={pageProps.ogType}
        url={url}
      />
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}

export default MyApp;
