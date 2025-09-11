
import dynamic from 'next/dynamic';

export const dynamicS = 'force-dynamic';

const GregGameClient = dynamic(() => import('./GregGameClient'), { ssr: false });

export default function GregGamePage() {
  return <GregGameClient />;
}
