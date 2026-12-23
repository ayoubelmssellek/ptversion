"use client";

import Script from "next/script";
import { useEffect } from "react";
import ConsentNotice from "@/components/ConsentNotice";

const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").replace(/\D/g, "");

type PixelWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  __metaPixelMounted?: boolean;
};

/**
 * Meta pixel base plus its consent notice — render only on money pages (/precos, /checkout, /pack-*).
 * disablePushState stops the pixel from auto-tracking client navigations to other pages,
 * so PageView is sent by the snippet on first load and by the effect on later money-page mounts.
 */
export default function MetaPixel() {
  useEffect(() => {
    if (!PIXEL_ID) return;
    const w = window as PixelWindow;
    if (w.__metaPixelMounted) w.fbq?.("track", "PageView");
    w.__metaPixelMounted = true;
  }, []);

  if (!PIXEL_ID) return null;

  return (
    <>
      <ConsentNotice />
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState=true;
fbq('init','${PIXEL_ID}');
fbq('track','PageView');`}
      </Script>
    </>
  );
}
