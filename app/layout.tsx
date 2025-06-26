import "./globals.css";
import "react-tooltip/dist/react-tooltip.css";
import { Archivo, Inter, Source_Code_Pro } from "next/font/google";
import { Providers } from "./providers";
// import favicon from "/public/favicon.ico";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/zoom";
import "swiper/css";
import ClientQueryProvider from "providers/QueryClientProvider";


const archivo = Archivo({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "block",
  variable: "--font-archivo",
});

const inter = Inter({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "block",
  variable: "--font-inter",
});

const sourceCodePro = Source_Code_Pro({
  weight: ["500"],
  subsets: ["latin"],
  display: "block",
  variable: "--font-source-code-pro",
});

export const metadata = {
  title: "Ason AI",
  description: "ASON - AI TOOL",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <html lang="en">
      <head>
        <meta
          name="description"
          content="ASON - AI TOOL"
        />
        <meta name="product-name" content="ASON - AI TOOL" />
        <link rel="shortcut icon" href="/favicon.png" type="image/x-icon" />
        {/* Twitter Card data */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@ui8" />
        <meta name="twitter:title" content="ASON " />
        <meta
          name="twitter:description"
          content="Real-Time AI"
        />
        <meta name="twitter:creator" content="@ui8" />
        <meta name="twitter:image" content="%PUBLIC_URL%/twitter-card.png" />
        {/* Open Graph data for Facebook */}
        <meta property="og:title" content="ASON " />
        <meta property="og:type" content="Article" />
        <meta
          property="og:url"
          content="https://ui8.net/ui8/products/ASON-ai-ui-kit"
        />
        <meta property="og:image" content="%PUBLIC_URL%/fb-og-image.png" />
        <meta
          property="og:description"
          content="Real-Time AI"
        />
        <meta property="og:site_name" content="ASON " />
        <meta property="fb:admins" content="132951670226590" />
        {/* Open Graph data for LinkedIn */}
        <meta property="og:title" content="ASON " />
        <meta
          property="og:url"
          content="https://ui8.net/ui8/products/ASON-ai-ui-kit"
        />
        <meta
          property="og:image"
          content="%PUBLIC_URL%/linkedin-og-image.png"
        />
        <meta
          property="og:description"
          content="Real-Time AI"
        />
        {/* Open Graph data for Pinterest */}
        <meta property="og:title" content="ASON " />
        <meta
          property="og:url"
          content="https://ui8.net/ui8/products/ASON-ai-ui-kit"
        />
        <meta
          property="og:image"
          content="%PUBLIC_URL%/pinterest-og-image.png"
        />
        <meta
          property="og:description"
          content="Real-Time AI"
        />
      </head>
      <body
        className={`${archivo.variable} ${inter.variable} ${sourceCodePro.variable} font-sans text-body-2 antialiased bg-n-2 text-n-7 dark:bg-n-8 dark:text-n-9`}
      >
        <ClientQueryProvider>
          <Providers>{children}</Providers>
        </ClientQueryProvider>
      </body>
    </html>
  );
}
