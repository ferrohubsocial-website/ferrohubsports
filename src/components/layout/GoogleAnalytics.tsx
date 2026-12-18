"use client";
import Script from "next/script";
import { useEffect } from "react";

// Google tag ID for the GA4 property "ferrohubsports.com" (stream "FerroHub Website").
// Leave empty to turn tracking off.
export const GA_ID = "GTM-MJ9QBZMR";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function GoogleAnalytics() {
  // Page views and clicks on links to other sites (WhatsApp, booking pages)
  // are tracked by GA4's enhanced measurement. Phone and email taps are not,
  // so report those as their own events.
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) window.gtag?.("event", "phone_call_click", { link_url: href });
      else if (href.startsWith("mailto:")) window.gtag?.("event", "email_click", { link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
