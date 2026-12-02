import { useEffect } from "react";
import { modelContext } from "@/agents/modelContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSiteNavigation } from "@/hooks/useSiteNavigation";

/**
 * Offers the site's WebMCP tools to in-browser agents, in the language being
 * shown. The tools are a separate chunk, loaded only in a browser that has
 * `document.modelContext`; everywhere else nothing is fetched.
 */
export function useAgentTools(): void {
  const { language } = useLanguage();
  const { goToSection } = useSiteNavigation();

  useEffect(() => {
    if (!modelContext()) return;
    let cancelled = false;
    let unregister: (() => void) | undefined;
    const base = import.meta.env.BASE_URL || "/";
    void import("@/agents/webmcp").then(({ registerAgentTools }) => {
      if (cancelled) return;
      unregister = registerAgentTools({
        language,
        siteUrl: `${window.location.origin}${base}`.replace(/\/+$/, ""),
        // From a project page this goes home first, then to the section.
        goToSection,
      });
    });
    return () => {
      cancelled = true;
      unregister?.();
    };
  }, [language, goToSection]);
}
