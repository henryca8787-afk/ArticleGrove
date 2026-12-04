import "./globals.css";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { siteConfig } from "@/lib/site";

const GA_MEASUREMENT_ID = "G-JF0P1WN4C4";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ArticleGrove — Ideas, Guides & Stories Worth Reading",
    template: "%s | ArticleGrove"
  },
  description:
    "Explore practical guides, thoughtful insights and fresh perspectives on technology, business, lifestyle, money and more.",
  applicationName: "ArticleGrove",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "ArticleGrove",
    title: "ArticleGrove — Ideas, Guides & Stories Worth Reading",
    description:
      "Useful articles, practical guides and fresh perspectives for curious readers.",
    url: siteConfig.url,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "ArticleGrove"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "ArticleGrove — Ideas, Guides & Stories Worth Reading",
    description:
      "Useful articles, practical guides and fresh perspectives for curious readers.",
    images: ["/og-image.svg"]
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script
          id="adsterra-advertising"
          src="https://abscloud.org/1/a2a723489a84ce358008c64f724992e4"
          strategy="afterInteractive"
          data-cfasync="false"
        />
        <Script
          id="adsterra-ad-unit"
          src="https://bauval.org/21/99c54f17dcd2cdf1c16fc29e9b32eabe"
          strategy="afterInteractive"
          async
          fetchPriority="high"
          data-cfasync="false"
        />
        <Script
          id="adsterra-ad-unit-3"
          src="https://bauval.org/14/b8ee7c53e9f1c74586308ffaf8bbca4c"
          strategy="afterInteractive"
          data-cfasync="false"
        />
        <Script
          id="monetag-zone-318854"
          src="https://quge5.com/88/tag.min.js"
          strategy="afterInteractive"
          data-zone="318854"
          async
          data-cfasync="false"
        />
        <Script
          id="monetag-zone-318855"
          src="https://quge5.com/88/tag.min.js"
          strategy="afterInteractive"
          data-zone="318855"
          async
          data-cfasync="false"
        />

        <Script id="nap5k-zone-12258346" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12258346',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        <Script id="nap5k-zone-12258345" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12258345',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        <Script id="nap5k-zone-12258344" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12258344',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        <Script id="nap5k-zone-12258341" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12258341',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        <SiteHeader />
        <main>{children}</main>
        <div id="container-99c54f17dcd2cdf1c16fc29e9b32eabe" />
        <SiteFooter />
      </body>
    </html>
  );
}
