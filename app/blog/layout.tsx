import type { ReactNode } from "react";
import LayoutCounter from "../components/LayoutCounter";

interface BlogLayoutProps {
  children: ReactNode;
}

export default function BlogLayout({ children }: BlogLayoutProps) {
  return (
    <section className="section-shell">
      <div className="section-heading">
        <span className="eyebrow">ОБЩАЯ ОБЁРТКА</span>
        <h2>Раздел «Блог»</h2>
        <p>
          Перейдите между постами: счётчик сохранится, а черновик очистится.
        </p>
      </div>
      <LayoutCounter />
      {children}
    </section>
  );
}
