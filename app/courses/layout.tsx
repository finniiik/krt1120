import type { ReactNode } from "react";

interface CoursesLayoutProps {
  children: ReactNode;
}

export default function CoursesLayout({ children }: CoursesLayoutProps) {
  return (
    <section className="section-shell">
      <div className="section-heading">
        <span className="eyebrow">ОБЩАЯ ОБЁРТКА</span>
        <h2>Раздел «Курсы»</h2>
        <p>
          От основ к уверенной разработке. Этот layout общий для списка и
          каждого курса.
        </p>
      </div>
      {children}
    </section>
  );
}
