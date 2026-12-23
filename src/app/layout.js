import './globals.css';
import { Bebas_Neue, Inter } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { SpeedInsights } from '@vercel/speed-insights/next';
import ScrollProgress from '../components/ScrollProgress';
import IntroLoader from '../components/IntroLoader';

const display = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'China BBQ · 东方红烧烤 · Islamabad',
  description:
    'China BBQ (东方红烧烤): smoky Chinese BBQ skewers, beef noodles and wok classics in Islamabad. Book a table and view the menu in AR on your own table.',
  icons: { icon: '/logo/china-bbq-logo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable}`}>
      <body>
        <IntroLoader />
        <ScrollProgress />
        <Header />
        {children}
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
