import '@fontsource-variable/inter/wght.css';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/allura/400.css';
import './globals.css';

export const metadata = {
  title: 'Jayarathinam J L, Python & Web Developer',
  description: 'Portfolio of Jayarathinam J L, a Python and web developer in Chennai working with Django and React.',
};

export const viewport = { themeColor: '#0d0b12' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: '.hero { visibility: visible !important; }' }} />
        </noscript>
        {children}
      </body>
    </html>
  );
}
