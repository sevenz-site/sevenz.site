import type { Metadata } from "next";
import { APP_URL } from "@/lib/config";
import { LegalLayout } from "@/components/legal/legal-layout";
import { Button } from "@/components/ui/button";

// «ELIMINAR TU CUENTA» (dashboard PL-48 step 1.3). Google Play requires a public web page
// where an account can be deleted without the app; this is the URL declared in Play Console.
//
// This site is a static export, so it cannot hold the code step. Owner's decision of
// 2026-11-28: confirm with a CODE to the account email, never a link. That step needs a
// server, so it lives on the app's host (app.sevenz.site/eliminar-cuenta, public) and this
// page explains both ways and sends there.
//
// Not indexed: nobody searches for this, and Play Console links to it directly.

export const metadata: Metadata = {
  title: "Eliminar tu cuenta — Sevenz",
  description: "Cómo pedir que borremos tu cuenta de Sevenz y todos sus datos, con o sin la app.",
  alternates: { canonical: "/eliminar-cuenta" },
  robots: { index: false, follow: true },
};

const ELIMINAR_URL = `${APP_URL}/eliminar-cuenta`;

export default function EliminarCuentaPage() {
  return (
    <LegalLayout eyebrow="Tu cuenta" title="Eliminar tu cuenta de Sevenz" updated="28 noviembre 2026">
      <p>
        Puedes pedir que borremos tu cuenta y los datos de tu negocio: tus clientes, tus productos y tu historial.
      </p>

      <h2>Desde la app</h2>
      <p>
        Entra a Sevenz, abre <strong>Mi negocio</strong> y toca <strong>«Eliminar mi cuenta»</strong>. Te enviamos un
        código a tu correo para confirmarlo.
      </p>

      <h2>Sin la app</h2>
      <p>
        Escribe el correo con el que entras y te enviamos un código para confirmarlo. Nunca te pediremos tu contraseña.
      </p>
      {/* A button and not a line of text: it is the one action of the page. The `!` classes
          win over the legal layout's `[&_a]:text-foreground [&_a]:underline`, which is meant
          for links inside the prose: without them the label came out black, underlined, on
          the button's #272727 (measured 2026-11-28, «lab(0 0 0)»). */}
      <div className="mt-6">
        <Button asChild>
          <a href={ELIMINAR_URL} className="text-primary-foreground! no-underline!">
            Pedir la eliminación de mi cuenta
          </a>
        </Button>
      </div>

      <h2>Qué pasa después</h2>
      <p>
        Tienes <strong>30 días para arrepentirte</strong>: entra a tu cuenta y cancélalo desde Mi negocio. Hasta ese día
        puedes seguir usándola con normalidad. Pasados los 30 días se borran tu acceso, tus clientes, tu historial, tus
        productos, tu catálogo y tus fotos, y no se pueden recuperar. Los enlaces de saldo y el catálogo que compartiste
        con tus clientes dejan de funcionar.
      </p>
      {/* What stays: owner's decision of 2026-11-28 (dashboard migration 229), the account record
          kept in Sevenz's admin «para trazar el historial», and payments with their receipts. */}
      <p>
        Conservamos los datos de tu cuenta (nombre del negocio, correo, teléfono y país), los pagos de tu plan con sus
        comprobantes, el registro de seguridad y tu permiso para recibir WhatsApp, para nuestra contabilidad y para el
        historial de la cuenta. Lo explica la <a href="/politica-de-privacidad">Política de Privacidad</a>.
      </p>
    </LegalLayout>
  );
}
