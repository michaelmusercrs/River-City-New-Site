
import dynamic from 'next/dynamic';

export const dynamicS = 'force-dynamic';

const ChrisGameClient = dynamic(() => import('./ChrisGameClient'), { ssr: false });

export default function ChrisGamePage() {
  return <ChrisGameClient />;
}
