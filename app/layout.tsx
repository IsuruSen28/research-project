import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { TanstackProvider } from "@/components/providers/TanstackProvider";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";
import { Suspense } from "react";

const inter = localFont({
  src: "../public/fonts/inter/Inter-VariableFont_opsz,wght.ttf",
  variable: "--font-inter",
  weight: "400 900",
});

export const metadata: Metadata = {
  title: "WhereMe",
  description: "We sell cloths, women, men, discount, belihuloya",
};

// Session wrapper component to allow Suspense boundary
async function SessionWrapper({ children }: { children: React.ReactNode }) {
  const session = await auth();
  return <SessionProvider session={session}>{children}</SessionProvider>;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider session={null}>
          <Suspense fallback={<TanstackProvider>{children}</TanstackProvider>}>
            <SessionWrapper>
              <TanstackProvider>{children}</TanstackProvider>
            </SessionWrapper>
          </Suspense>
        </SessionProvider>
      </body>
    </html>
  );
}
