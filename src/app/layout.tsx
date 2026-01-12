import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ReactNode } from "react";
import LineBreak from "@/components/LineBreak";
import AppThemeProvider from "@/styles/muiTheme/index";
import ThemeToggle from "@/components/ThemeToggle";
import "@/styles/globals.css";

const poppins = Poppins({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Otto+Info",
  description: "Portfolio application built with Next.js and TypeScript",
};

export default function RootLayout({
  children,
  header,
  footer,
  devTools,
}: {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  devTools?: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        <AppThemeProvider>
          <ThemeToggle />
          {header}
          <LineBreak />
          <main className="flex flex-col min-h-screen">
            {children}
          </main>
          <LineBreak />
          {footer}
          {devTools}
        </AppThemeProvider>
      </body>
    </html>
  );
}
