import './globals.css';
import { Share_Tech_Mono } from 'next/font/google';

const shareTechMono = Share_Tech_Mono({ weight: '400', subsets: ['latin'] });

export const metadata = {
  title: 'GlassBlog',
  description: 'A premium microblogging platform',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={shareTechMono.className}>
        <div className="min-h-screen">
          <header className="container mb-4 glass-panel p-6 flex justify-between items-center animate-fade-in mt-8">
            <h1>GlassBlog</h1>
            <nav className="flex gap-4">
              <a href="/" className="glass-button text-sm">Home</a>
              <a href="/photos" className="glass-button text-sm">Photos</a>
            </nav>
          </header>
          <main>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
