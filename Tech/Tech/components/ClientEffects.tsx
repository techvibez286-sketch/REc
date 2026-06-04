'use client';

import dynamic from 'next/dynamic';

const NetworkBackground = dynamic(
  () => import('@/components/NetworkBackground').then((m) => m.NetworkBackground),
  { ssr: false }
);

const SpotlightCursor = dynamic(
  () => import('@/components/SpotlightCursor').then((m) => m.SpotlightCursor),
  { ssr: false }
);

export function ClientEffects() {
  return (
    <>
      <NetworkBackground />
      <SpotlightCursor />
    </>
  );
}
