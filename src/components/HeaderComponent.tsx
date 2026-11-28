import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { Notch } from "./NotchComponent";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X } from "lucide-react";
import { LanguageComponent } from "./LanguageComponent";

const NAV_LINKS = [
  { to: "/", key: "header.home" },
  { to: "/projects", key: "header.projects" },
  { to: "/articles", key: "header.articles" },
  { to: "/books", key: "header.books" },
];

export function Header() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setMenuOpen(false);

  // close the mobile menu on a tap outside it or on Escape
  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm">
      <div className="w-full flex items-center gap-5 pt-2 px-4 md:px-10 min-h-14">
        <div className="flex-1" />

        <div className="flex-1 flex justify-center">
          <Notch text={t("notch.text")} isActive={false} />
        </div>

        <div className="flex-1 flex justify-end items-center gap-1">
          <nav className="hidden md:flex items-center">
            <Link to="/" className="px-2 py-1 rounded hover:bg-muted">
              {t("header.home")}
            </Link>
            <Link to="/projects" className="px-2 py-1 rounded hover:bg-muted">
              {t("header.projects")}
            </Link>
            <Link to="/articles" className="px-2 py-1 rounded hover:bg-muted">
              {t("header.articles")}
            </Link>
            <Link to="/books" className="px-2 py-1 rounded hover:bg-muted">
              {t("header.books")}
            </Link>
            <LanguageComponent />
            <ThemeToggle />
          </nav>

          <div ref={menuRef} className="relative md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="p-2 rounded-lg hover:bg-muted cursor-pointer inline-flex"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <div
              id="mobile-menu"
              className={`absolute right-0 top-full mt-2 z-50 w-56 origin-top
                         rounded-xl border border-border bg-popover/95 backdrop-blur
                         shadow-lg transition-all duration-150
                         ${menuOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-1 pointer-events-none invisible"}`}
            >
              <nav className="py-2 text-popover-foreground">
                {NAV_LINKS.map(({ to, key }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={closeMenu}
                    className="block px-3 py-2 rounded hover:bg-muted"
                  >
                    {t(key)}
                  </Link>
                ))}
                <div className="flex flex-row items-center gap-2 px-1 pt-1">
                  <LanguageComponent />
                  <ThemeToggle />
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
