import Script from "next/script";
import type { Metadata, Viewport } from "next"; // Viewport import mein add karein
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import NextTopLoader from "nextjs-toploader";
import WhatsAppWidget from "@/components/ui/WhatsAppWidget";
import BottomNav from "@/components/BottomNav";
import PwaBanner from "@/components/PwaBanner";

export const metadata: Metadata = {
  title: "Gul's Collection | Premium Fragrances",
  description: "Discover the art of perfumery with Gul's Collection.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Gul's",
  },
  other: {
    "facebook-domain-verification": "5f718tuw1s1lh307qch19z6b8sx031",
  },
};

// PWA ke mobile status bar color ke liye yeh add karein
export const viewport: Viewport = {
  themeColor: "#183629",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Background and text colors are now perfectly handled by globals.css */}
      <body className="flex flex-col min-h-screen w-full relative antialiased">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1736048918027186');
    fbq('track', 'PageView');
  `}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1736048918027186&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <PwaBanner />
        <NextTopLoader
          color="#C9A66B" // Loader color ko maine gold kar diya hai taake dark green bg par nazar aaye (optional)
          initialPosition={0.08}
          crawlSpeed={200}
          height={2}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #C9A66B,0 0 5px #C9A66B"
        />
        <StoreProvider>
          {/* Main content wrapper */}
          <div className="flex-grow w-full flex flex-col">
            {children}
            <BottomNav />
            <div className="h-16 md:hidden w-full"></div>
            <WhatsAppWidget />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
