import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { ReactNode } from "react";
import LineBreak from "@/components/LineBreak";
import AppThemeProvider from "@/styles/muiTheme/index";
import "@/styles/globals.css";
import constants from "@/constants";

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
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
      <body className={poppins.className}>
        <AppThemeProvider>
          {header}
          <LineBreak />
          <main
            className="flex flex-col min-h-screen"
            style={{ marginTop: "20px", marginBottom: "20px" }}
          >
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
