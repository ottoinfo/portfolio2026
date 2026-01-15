import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import AppThemeProvider from "@/styles/muiTheme/index";
import "@/styles/globals.css";
import Section from "@/components/Section";
import { OnScreenProvider } from "@/components/Section/OnScreenProvider";
import constants from "@/constants";

const font = Inter({
  display: "swap",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-Inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = constants.seoMetadata;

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
      <body className={font.className}>
        <ul className="a11y-menu">
          <li>
            <a href="#main-content">Skip to main content</a>
          </li>
        </ul>

        <AppThemeProvider>
          <OnScreenProvider>
            <div className="layout">
              {header}
              <Section
                id="main-content"
                component="main"
                className="w-full flex flex-col min-h-screen"
              >
                {children}
                {footer}
              </Section>
            </div>
            {devTools}
          </OnScreenProvider>
        </AppThemeProvider>
      </body>
    </html>
  );
}
