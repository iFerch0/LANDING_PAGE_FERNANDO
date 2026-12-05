'use client';

import Script from 'next/script';

/** Project IDs are short lowercase alphanumerics; anything else is ignored. */
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();
export const isValidClarityId = (id: string | undefined): id is string =>
  id !== undefined && /^[a-z0-9]{6,20}$/i.test(id);

/**
 * Microsoft Clarity: heatmaps and session recordings, to see where visitors
 * stop reading or what they tap before writing on WhatsApp.
 *
 * Loaded when the browser is idle, so it never competes with the page. Clarity
 * masks the text typed into form fields by default: names and phone numbers
 * from the contact form are not recorded.
 * Without a project ID (local development) nothing loads.
 */
export function MicrosoftClarity() {
  if (!isValidClarityId(CLARITY_PROJECT_ID)) {
    return null;
  }

  return (
    <Script id="microsoft-clarity" strategy="lazyOnload">
      {`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
      `}
    </Script>
  );
}
