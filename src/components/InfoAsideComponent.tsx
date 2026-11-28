import { InformationComponent } from "./InformationComponent";
import { PanelLeftOpen, PanelLeftClose } from "lucide-react";
import { Button } from "./ui/button";
import { useTranslation } from "react-i18next";

export default function InfoAside() {
  const { t } = useTranslation();

  return (
    <div className="relative w-full">
      {/* Large screens */}
      <aside className="hidden lg:block w-full">
        <InformationComponent />
      </aside>

      {/* Hidden checkbox */}
      <input id="info-toggle" type="checkbox" className="peer sr-only" />

      {/* OPEN button */}
      <label
        htmlFor="info-toggle"
        className="lg:hidden fixed z-50 left-4
                   bottom-[calc(env(safe-area-inset-bottom)+1rem)]
                   peer-checked:hidden"
      >
        <Button
          asChild
          variant="outline"
          className="inline-flex items-center gap-2"
        >
          <span>
            <PanelLeftOpen className="h-5 w-5 inline-block" />
            <span className="text-sm ml-2">{t("aside.info")}</span>
          </span>
        </Button>
      </label>

      {/* Backdrop */}
      <label
        htmlFor="info-toggle"
        aria-hidden="true"
        className="lg:hidden fixed inset-0 z-40 bg-black/40 opacity-0 pointer-events-none
                   peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity duration-200"
      />

      {/* LEFT drawer */}
      <aside
        className="lg:hidden fixed top-0 left-0 z-50 h-svh w-[min(22rem,92vw)]
                   px-4 pt-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]
                   bg-background/95 backdrop-blur-md shadow-xl border-r border-border
                   -translate-x-full peer-checked:translate-x-0 transition-transform duration-300"
        role="dialog"
        aria-modal="true"
      >
        <div className="h-full overflow-y-auto scrollbar-none relative">
          {/* CLOSE button in the panel's top-right corner */}
          <label
            htmlFor="info-toggle"
            className="absolute z-10 top-2 right-2 md:top-3 md:right-3"
          >
            <Button
              asChild
              variant="outline"
              size="sm"
              className="inline-flex items-center gap-2"
            >
              <span>
                <PanelLeftClose className="h-5 w-5 inline-block" />
                <span className="text-sm ml-2">{t("aside.close")}</span>
              </span>
            </Button>
          </label>

          <InformationComponent />
        </div>
      </aside>
    </div>
  );
}
