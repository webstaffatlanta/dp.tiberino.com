"use client";

import { useEffect } from "react";

/* Il layout radice dichiara lang="it": qui allineiamo la lingua del documento. */
export default function HtmlLang({ lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
