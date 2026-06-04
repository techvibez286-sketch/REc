import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | TECHYVIBEZ CAREER',
  description:
    'Learn about Techyvibez Career — India\'s trusted recruitment, staffing, payroll, and workforce solutions partner bridging talent and opportunity.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
