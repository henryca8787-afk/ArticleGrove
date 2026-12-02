"use client";

import { useEffect, useRef } from "react";

export default function AdsterraBanner() {
  const slotRef = useRef(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    // Adsterra 468x60 banner configuration supplied by the publisher.
    window.atOptions = {
      key: "2498dfa71bb1ddfd28de5d200952a6d7",
      format: "iframe",
      height: 60,
      width: 468,
      params: {}
    };

    const script = document.createElement("script");
    script.src =
      "https://bauval.org/22/2498dfa71bb1ddfd28de5d200952a6d7";
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    slot.appendChild(script);

    return () => {
      script.remove();
      slot.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={slotRef}
      aria-label="Advertisement"
      style={{
        width: "468px",
        maxWidth: "100%",
        minHeight: "60px",
        margin: "24px auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
      }}
    />
  );
}
