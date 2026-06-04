// c:\Users\alsye\OneDrive\Desktop\TECHVIBEZ CAREER\Tech\Tech\app\layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';
import { siteConfig } from '@/lib/siteData';

// Import your global components
import { Navbar } from '@/components/Navbar'; 
import { Footer } from '@/components/Footer'; 
import { WhatsAppWidget } from '@/components/WhatsAppWidget'; 
import { ClientEffects } from '@/components/ClientEffects'; 
import { SmoothScroll } from '@/components/SmoothScroll'; 
import { PageTransition } from '@/components/PageTransition'; 

const inter = Inter({ subsets: ['latin'] }); // Initialize your font

export const metadata: Metadata = {
  title: 'TECHYVIBEZ CAREER | India\'s Trusted Recruitment, Staffing & Workforce Solutions Partner',
  description: 'India\'s Trusted Recruitment, Staffing & Workforce Solutions Partner. We help businesses build exceptional teams and empower professionals to discover rewarding career opportunities through end-to-end recruitment and staffing solutions.',
  icons: {
    icon: [
      { url: siteConfig.favicon, type: 'image/png', sizes: '512x512' },
    ],
    shortcut: siteConfig.favicon,
    apple: siteConfig.favicon,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white selection:bg-white selection:text-black antialiased">
        {/* SmoothScroll wraps the entire content for smooth scrolling effects */}
        <SmoothScroll>
          <div className="relative z-0 min-h-screen">
            {/* Fixed background elements */}
            <div className="fixed inset-0 -z-20 h-full w-full bg-[#050505] bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,rgba(29,78,216,0.05),transparent)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_0%_800px,rgba(139,92,246,0.05),transparent)]"></div>
            </div>

            {/* Header component */}
            <Navbar />

            {/* Fixed three.js canvas div and overlay - handled by ClientEffects */}
            <ClientEffects />

            {/* This div wraps the main content and likely handles opacity/transform animations */}
            {/* The HomePage component (children) will render its content inside <main> */}
            <PageTransition>
              <main className="pt-20">
                {children}
              </main>
            </PageTransition>

            {/* Footer component */}
            <Footer />
            {/* WhatsApp widget component */}
            <WhatsAppWidget />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}