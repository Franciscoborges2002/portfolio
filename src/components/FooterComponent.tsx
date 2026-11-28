import { Github } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="flex flex-row flex-wrap justify-center items-center gap-3 px-5 pb-5">
      <p>
        {t("footer.madeWith")}{" "}
        <a
          href="https://github.com/Franciscoborges2002"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Francisco Borges
        </a>
        .
      </p>
      <a
        href="https://github.com/Franciscoborges2002/portfolio"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Source code on GitHub"
      >
        <Github className="h-5 w-5 hover:scale-110 transition-all duration-300" />
      </a>
    </footer>
  );
}
