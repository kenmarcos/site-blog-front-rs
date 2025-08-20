import { ReactNode } from "react";
import { Header } from "../header";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative flex min-h-screen flex-col dark">
      <Header />

      <main className="flex-1 flex flex-col mb-12">{children}</main>
    </div>
  );
};
