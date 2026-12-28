import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ScrollUp() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 650);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      type="button"
      aria-label={t('ui.scroll_top')}
      className="site nuit fixed bottom-[calc(var(--tab,0px)+20px)] right-5 z-50 grid size-12 place-items-center rounded ring-1 ring-white/30 transition-transform hover:-translate-y-0.5 focus-ring"
    >
      <ArrowUp size={18} />
    </button>
  );
}
