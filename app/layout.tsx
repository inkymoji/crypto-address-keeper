import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ResponseLogger } from "@/components/response-logger";
import { cookies } from "next/headers";
import FarcasterWrapper from "@/components/FarcasterWrapper";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestId = cookies().get("x-request-id")?.value;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {requestId && <meta name="x-request-id" content={requestId} />}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <FarcasterWrapper>
            {children}
          </FarcasterWrapper>
          <Toaster />
        </ThemeProvider>
        <ResponseLogger />
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  title: "Crypto Address Keeper",
  description: "Effortlessly store and tag EVM and non-EVM wallet addresses as contacts. Enjoy a sleek, user-friendly interface for managing crypto addresses with personalized tags.",
  other: { "fc:frame": JSON.stringify({"version":"next","imageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/thumbnail_7a929e9c-4f2a-41e6-9e6c-c849d1e3fdb9-7wkNg1xkhWeupAyEEHOOd45mjsdkeW","button":{"title":"Open with Ohara","action":{"type":"launch_frame","name":"Crypto Address Keeper","url":"https://dog-recall-942.app.ohara.ai","splashImageUrl":"https://usdozf7pplhxfvrl.public.blob.vercel-storage.com/farcaster/splash_images/splash_image1.svg","splashBackgroundColor":"#ffffff"}}}
  ) }
};
