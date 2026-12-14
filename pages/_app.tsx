import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { Inter, JetBrains_Mono, Instrument_Sans, Space_Grotesk } from 'next/font/google';

import Layout from '@/components/Layout';
import Head from '@/components/Head';
import { SITE_URL } from '@/lib/site';

import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/themes.css';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space', display: 'swap' });
const instrumentSans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const path = router.asPath.split(/[?#]/)[0];
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;

  return (
    <div
      className={`font-root ${spaceGrotesk.variable} ${instrumentSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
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
