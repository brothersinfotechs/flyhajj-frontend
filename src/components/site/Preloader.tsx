import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import logoAsset from "@/assets/fly-hajj-logo-preloader.png.asset.json";

export function Preloader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-cream"
          aria-hidden="true"
        >
          <motion.img
            src={logoAsset.url}
            alt="Fly Hajj"
            className="h-24 w-auto md:h-28"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [0.85, 1, 0.95, 1], opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}