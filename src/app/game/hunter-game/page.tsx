
import dynamic from 'next/dynamic';

export const dynamicS = 'force-dynamic';

const HunterGameClient = dynamic(() => import('./HunterGameClient'), { ssr: false });

export default function HunterGamePage() {
  return <HunterGameClient />;
}
