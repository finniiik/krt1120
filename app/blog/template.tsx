"use client";

import { useEffect, useState, type ReactNode } from "react";

interface BlogTemplateProps {
  children: ReactNode;
}

export default function BlogTemplate({ children }: BlogTemplateProps) {
  const [draft, setDraft] = useState("");
  useEffect(() => {
    console.log("BlogTemplate смонтирован заново");
  }, []);
  return (
    <>
      <div className="demo-cell">
        <span className="small-label">TEMPLATE · СБРОС СОСТОЯНИЯ</span>
        <label htmlFor="template-draft">Черновик для этой страницы</label>
        <input
          id="template-draft"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Введите текст и откройте пост"
        />
      </div>
      {children}
    </>
  );
}
