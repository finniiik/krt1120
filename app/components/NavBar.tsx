"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { isActivePath } from "../lib/navigation";

const links = [
  { href: "/", label: "Главная" },
  { href: "/about", label: "О нас" },
  { href: "/blog", label: "Блог" },
  { href: "/courses", label: "Курсы" },
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark">
          практикум<span>.</span>
        </Link>
        <nav aria-label="Основная навигация">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={isActivePath(pathname, href) ? "active" : ""}
              aria-current={isActivePath(pathname, href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button className="nav-button" onClick={() => router.push("/about")}>
          Перейти к «О нас» <span aria-hidden="true">↗</span>
        </button>
      </div>
    </header>
  );
}
