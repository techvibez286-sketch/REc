import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteData';

const sizeMap = {
  sm: 40,
  md: 52,
  lg: 64,
} as const;

type LogoProps = {
  size?: keyof typeof sizeMap;
  showText?: boolean;
  className?: string;
  priority?: boolean;
};

export function Logo({ size = 'md', showText = true, className = '', priority = false }: LogoProps) {
  const px = sizeMap[size];

  return (
    <Link href="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${siteConfig.name} homepage`}>
      <Image
        src={siteConfig.logo}
        alt={`${siteConfig.name} logo`}
        width={px}
        height={px}
        className="h-auto w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
        priority={priority}
      />
      {showText && (
        <span className="text-xl font-bold tracking-tighter text-white">
          TECHYVIBEZ<span className="ml-1 font-medium text-slate-400">CAREER</span>
        </span>
      )}
    </Link>
  );
}
