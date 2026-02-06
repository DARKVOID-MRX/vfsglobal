import { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Banner } from "./Banner";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Banner />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
