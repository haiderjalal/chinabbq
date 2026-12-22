import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'China BBQ · 东方红烧烤 · Islamabad',
  description:
    'China BBQ (东方红烧烤): smoky Chinese BBQ skewers, beef noodles and wok classics in Islamabad. Explore the menu and view it in AR on your table.',
  icons: { icon: '/logo/china-bbq-logo.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
