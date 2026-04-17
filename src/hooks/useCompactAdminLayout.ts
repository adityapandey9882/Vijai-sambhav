"use client";

import { useEffect, useState } from "react";

const COMPACT_ADMIN_MEDIA_QUERY = "(max-width: 1023px)";

export function useCompactAdminLayout() {
  const [isCompactLayout, setIsCompactLayout] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_ADMIN_MEDIA_QUERY);
    const updateLayout = () => setIsCompactLayout(mediaQuery.matches);

    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);

    return () => {
      mediaQuery.removeEventListener("change", updateLayout);
    };
  }, []);

  return isCompactLayout;
}
