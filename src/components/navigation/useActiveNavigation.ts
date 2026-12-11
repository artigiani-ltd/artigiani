"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function useActiveNavigation() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    function syncHash() {
      setHash(window.location.hash);
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  function isActive(href: string) {
    const hashIndex = href.indexOf("#");
    const linkPath = hashIndex === -1 ? href : href.slice(0, hashIndex);
    const linkHash = hashIndex === -1 ? "" : href.slice(hashIndex);
    return pathname === linkPath && hash === linkHash;
  }

  function handleNavigation(href: string) {
    const hashIndex = href.indexOf("#");
    setHash(hashIndex === -1 ? "" : href.slice(hashIndex));
  }

  return { isActive, handleNavigation };
}
