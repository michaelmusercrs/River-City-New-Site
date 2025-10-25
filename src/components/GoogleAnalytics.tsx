
'use client';

import Script from 'next/script';

// You can find your GA4 Measurement ID in the Google Analytics admin panel
// In a real-world app, this would be stored in an environment variable
const GA_MEASUREMENT_ID = 'G-Y8PB85BZC5'; // <-- REPLACE WITH YOUR V4 MEASUREMENT ID

export default function GoogleAnalytics() {
    // You can show this component conditionally based on cookie consent
    // For this example, we'll assume consent is granted
    
    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
            <Script
                id="google-analytics"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());

                    gtag('config', '${GA_MEASUREMENT_ID}', {
                        page_path: window.location.pathname,
                    });
                `,
                }}
            />
        </>
    );
}
