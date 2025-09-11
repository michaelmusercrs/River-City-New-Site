
import { Suspense } from 'react';
import LoginClient from './LoginClient';

// This page is now a Server Component that will render the client-side logic.
// The dynamic export ensures the page is not statically prerendered,
// which is important for a login page that might depend on dynamic search params.
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginClient />
    </Suspense>
  );
}
