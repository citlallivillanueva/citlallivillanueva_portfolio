import { useEffect } from "react";

const SITE = "Citlalli Villanueva";

/** Sets document.title as "<page> — Citlalli Villanueva", or the site name alone. */
const usePageTitle = (page?: string) => {
  useEffect(() => {
    document.title = page ? `${page} — ${SITE}` : `${SITE} — Portfolio`;
  }, [page]);
};

export default usePageTitle;
