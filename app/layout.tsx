import type { Metadata } from "next";
import { Merriweather, Source_Sans_3 } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
// Import css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.scss";
import "./slider.scss";


const merriweather = Merriweather({
  variable: "--font-merriweather-sans",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

// export function generateMetadata(): Metadata {
//   return {
//     title: process.env.Title,
//     description: process.env.Description,
//     keywords: process.env.keywords,
//     alternates: {
//       canonical: process.env.URL,
//     },
//     other: {
//       "Facebook:title": process.env.Description ?? "",
//       "Facebook:description": process.env.Description ?? "",
//       "Facebook:images": process.env.Image ?? "",
//     },
//     openGraph: {
//       title: process.env.Title,
//       description: process.env.Description,
//       images: process.env.Image ? [{ url: process.env.Image }] : undefined,
//     },
//   };
// }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        
        <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.0.0/jquery.min.js"></script>
        <script
          type="text/javascript"
          src="https://prod.imkloud.com/imli/imli.cta2.min.js"
        ></script>
        <link
          rel="stylesheet"
          href="https://prod.imkloud.com/imli/imli.cta2.min.css"
        ></link>
      </head>
      <body className={`${merriweather.variable} ${sourceSans3.variable}`}>
       {children}
      </body>
    </html>
  );
}
