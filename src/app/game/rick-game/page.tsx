
import dynamic from 'next/dynamic';

export const dynamicS = 'force-dynamic';

const RickGameClient = dynamic(() => import('./RickGameClient'), { ssr: false });

export default function RickGamePage() {
  return <RickGameClient />;
}
