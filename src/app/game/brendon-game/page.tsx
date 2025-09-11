
import dynamic from 'next/dynamic';

export const dynamicS = 'force-dynamic';

const BrendonGameClient = dynamic(() => import('./BrendonGameClient'), { ssr: false });

export default function BrendonGamePage() {
  return <BrendonGameClient />;
}
