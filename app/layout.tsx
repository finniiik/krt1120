import type { ReactNode } from "react";
import type { Metadata } from "next";
import NavBar from "./components/NavBar";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Практикум", template: "%s | Практикум" },
  description: "Учебный сайт о маршрутизации, статьях и курсах.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        <NavBar />
        <main className="main-content">{children}</main>
        <footer className="site-footer">
          <span>практикум. Учимся через практику.</span>
          <span>Next.js · App Router · TypeScript</span>
        </footer>
      </body>
    </html>
  );
}
