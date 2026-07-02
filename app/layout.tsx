import type { Metadata } from "next";
import { Quicksand, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chanhie-ban-bong.vercel.app"),
  title: {
    default: "Chanhie – Chanhie bán bông | Hoa dâu, hoa trái cây Thủ Đức",
    template: "%s | Chanhie bán bông",
  },
  description:
    "Chanhie chuyên hoa dâu, hoa nho, hoa trái cây và hoa tươi handmade tại Thủ Đức, TP.HCM. Mix hoa theo yêu cầu riêng, tươi mới mỗi ngày. Đặt hoa qua Zalo 0392 874 104.",
  keywords: [
    "hoa dâu",
    "hoa dâu tây",
    "hoa nho",
    "hoa trái cây",
    "hoa tươi Thủ Đức",
    "shop hoa Thủ Đức",
    "hoa handmade TPHCM",
    "bó hoa dâu tây",
    "Chanhie bán bông",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://chanhie-ban-bong.vercel.app",
    siteName: "Chanhie – Chanhie bán bông",
    title: "Chanhie – Hoa dâu, hoa trái cây handmade tại Thủ Đức",
    description:
      "Hoa dâu, hoa nho, hoa trái cây ngọt ngào như chính cái tên Chanhie. Mix theo yêu cầu riêng của bạn, tươi mới mỗi ngày.",
    images: [
      {
        url: "/images/hoa-dau-lon.jpg",
        width: 820,
        height: 1450,
        alt: "Bó hoa dâu tây tươi của Chanhie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chanhie – Chanhie bán bông",
    description:
      "Hoa dâu, hoa nho, hoa trái cây handmade tại Thủ Đức, TP.HCM. Đặt hoa qua Zalo 0392 874 104.",
    images: ["/images/hoa-dau-lon.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Florist",
  name: "Chanhie – Chanhie bán bông",
  description:
    "Shop hoa dâu, hoa nho, hoa trái cây và hoa tươi handmade, mix theo yêu cầu tại Thủ Đức, TP. Hồ Chí Minh.",
  image: "https://chanhie-ban-bong.vercel.app/images/hoa-dau-lon.jpg",
  logo: "https://chanhie-ban-bong.vercel.app/images/logo.jpeg",
  telephone: "+84392874104",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Thủ Đức",
    addressRegion: "TP. Hồ Chí Minh",
    addressCountry: "VN",
  },
  sameAs: ["https://www.tiktok.com/@chanhibanbong"],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${quicksand.variable} ${beVietnam.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
