import Script from "next/script";

const DEFAULT_GTM_ID = "GTM-PNMPTCBR";
const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i;
const GA_MEASUREMENT_ID_PATTERN = /^(G|GT|AW|DC)-[A-Z0-9-]+$/i;

export function GoogleAnalytics() {
  const gtmId = (process.env.NEXT_PUBLIC_GTM_ID || DEFAULT_GTM_ID).trim();
  const gaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();

  const validGtmId = gtmId && GTM_ID_PATTERN.test(gtmId) ? gtmId : "";
  const validGaId = gaId && GA_MEASUREMENT_ID_PATTERN.test(gaId) ? gaId : "";

  if (!validGtmId && !validGaId) {
    return null;
  }

  return (
    <>
      {validGtmId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(validGtmId)}`}
            strategy="afterInteractive"
          />
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
          </Script>
        </>
      ) : null}
      {validGaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(validGaId)}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(validGaId)});`}
          </Script>
        </>
      ) : null}
    </>
  );
}
