import { Fragment } from "react";

// Convierte `[[Agregar fiado]]` en un chip que se lee como el botón real.
//
// Vive aparte porque lo usan el índice y la página de cada tema, y porque así
// lib/soporte.ts se queda siendo datos planos en vez de JSX.

// Longest label that still fits a 375 px screen on one line with room to spare: the next one
// down today is «Mostrar mi dirección en el catálogo», 35 characters, which fits.
const LONG_LABEL = 40;

export function Texto({ children }: { children: string }) {
  const trozos = children.split(/(\[\[[^\]]+\]\])/g);
  return (
    <>
      {trozos.map((trozo, i) =>
        trozo.startsWith("[[") && trozo.endsWith("]]") ? (
          // A chip never breaks, so it reads like the real button -- except a label too long to
          // fit a phone. «Activar notificaciones de sistema de apartado vía WhatsApp» (58
          // characters) made «Apartar un producto» 478 px wide on a 375 px screen, in production
          // since v0.18.0 and found by the v0.19.0 checklist on 2026-12-13. From LONG_LABEL on,
          // the chip may wrap, and each line keeps its own border and padding.
          <kbd
            key={i}
            className={
              "rounded-sm border bg-secondary px-1.5 py-0.5 font-sans text-[0.875em] font-medium text-foreground " +
              (trozo.length - 4 > LONG_LABEL ? "box-decoration-clone whitespace-normal" : "whitespace-nowrap")
            }
          >
            {trozo.slice(2, -2)}
          </kbd>
        ) : (
          <Fragment key={i}>{trozo}</Fragment>
        ),
      )}
    </>
  );
}
