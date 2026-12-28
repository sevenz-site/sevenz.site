import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/config";
import { LegalLayout } from "@/components/legal/legal-layout";

export const metadata: Metadata = {
  title: "Política de Privacidad — Sevenz",
  description:
    "Política de Privacidad de Sevenz: qué datos personales recopilamos, cómo los usamos, con quién los compartimos y cómo ejercer tus derechos.",
  alternates: {
    canonical: "/politica-de-privacidad",
  },
  // `openGraph` propio, aunque repita el título y la descripción de arriba.
  //
  // Next hereda del layout raíz lo que una página no declare, así que hasta
  // hoy compartir este enlace por WhatsApp enseñaba el título de la PORTADA:
  // el enlace decía una cosa y la vista previa, otra. La imagen sí se hereda a
  // propósito — es la misma para todo el sitio.
  openGraph: {
    title: "Política de Privacidad — Sevenz",
    description:
      "Qué datos personales recopila Sevenz, cómo los usamos, con quién los compartimos y cómo ejercer tus derechos.",
    url: "/politica-de-privacidad",
    images: [OG_IMAGE],
  },
};

export default function PoliticaDePrivacidadPage() {
  return (
    <LegalLayout
      eyebrow="Fase de validación (beta)"
      title="Política de Privacidad de Sevenz"
      // The day this text is PUBLISHED, not the day it was written: owner's decision of
      // 2026-11-09, after the date sat on 2 November through four later changes. Changed for
      // dashboard v0.14.0 (the catalogue's WhatsApp button and extra link), written on
      // 2026-11-26 for a launch that night. It did not ship that day: moved to 27 November on
      // 2026-11-27, the planned launch day (owner: «ponlo en la política a la fecha del día
      // que salga»). It did not ship on the 27th either: moved to 28 November on 2026-11-28,
      // with the launch set for that night (owner: «Sí, esta noche»). If the release ships on
      // another day, change it again before publishing.
      // Dashboard v0.15.0 changes this text again («Eliminar mi cuenta» and the promotions), so
      // the date moves to 30 November 2026, the night planned for its launch. Same rule: if it
      // ships on another day, change it on the release branch before publishing.
      // DATE PENDING: dashboard v0.18.0 (the layaway, CT-186) changes this text again on
      // 2026-12-08. The date moves to the day v0.18.0 ships, on its release branch; no launch
      // day is set yet (CLAUDE.md, «Una página legal que cambia lleva la fecha del día en que se
      // PUBLICA»).
      // DATE PENDING again: the client's email (dashboard migration 263) changes the text on
      // 2026-12-12. Set to that day as a placeholder; the release branch moves it to the night
      // the release that carries 263 ships.
      // DATE PENDING once more: «Crear desde foto (AI)» and «Importar excel» (dashboard CT-195 and
      // CT-196) change the text on 2026-12-19. The release branch moves the date to the day the
      // release that carries them ships.
      // Dashboard v0.23.0 changes this text (what the app keeps on the device, and the list of
      // phone notices), so the date moves to 28 December 2026, the night planned for its launch.
      // Same rule: if it ships on another day, change it on the release branch before publishing.
      updated="28 diciembre 2026"
    >
      <blockquote>
        <strong>Nota de estado del proyecto:</strong> Sevenz se encuentra en fase de validación
        (piloto/beta), operado por su equipo fundador mientras se constituye la entidad legal
        definitiva. Esta política será actualizada con los datos de dicha entidad una vez
        formalizada. Este documento no sustituye asesoría legal — se recomienda revisión por un
        abogado en Colombia (Ley 1581 de 2012) antes de escalar el uso de datos, activar cobros o
        campañas de publicidad dirigida.
      </blockquote>

      <p>
        Esta Política de Privacidad explica qué datos personales recopila Sevenz
        (&ldquo;nosotros&rdquo;, &ldquo;la Plataforma&rdquo;), cómo los usamos, con quién los
        compartimos y cómo puede ejercer sus derechos sobre ellos. Aplica tanto a quienes crean una
        cuenta en Sevenz (&ldquo;Comercio&rdquo;) como a las personas cuyos datos un Comercio
        registra dentro de la Plataforma (&ldquo;Cliente Final&rdquo;) — esta segunda persona nunca
        aceptó directamente estos Términos, pero sus datos igual están protegidos por esta
        política.
      </p>

      <h2>1. Datos que recopilamos</h2>
      <p>
        <strong>Del Comercio (quien crea la cuenta):</strong>
      </p>
      <ul>
        <li>Nombre y apellido del titular de la cuenta</li>
        <li>Nombre del negocio y logo (opcional)</li>
        <li>País de operación (definido al registrarse; su cambio posterior requiere contactar a soporte)</li>
        {/* v0.14.0 (dashboard migration 225). The catalogue's «Contactar vía WhatsApp» had
            been removed on 2026-10-15 and comes back as the Comercio's choice, off by default,
            so «se muestra en el link de su catálogo» stopped being unconditional. The number
            still reaches the catalogue either way: the cart sends the order to it. */}
        <li>
          Número de WhatsApp del negocio —{" "}
          <strong>
            se usa para enviarle los avisos de Sevenz y se muestra en el link de saldo de sus
            clientes, de forma pública para quien tenga el link, como botón para escribirle al
            negocio. En el link de su catálogo se usa para enviarle los pedidos, y sale como
            botón para escribirle solo si el Comercio marca la casilla para mostrarlo
          </strong>
        </li>
        <li>Correo electrónico y contraseña</li>
        <li>Dirección del negocio (opcional)</li>
        {/* CT-170 (catalogue branding, phase 1), for the release that ships it. What the
            Comercio adds to brand his catalogue is published on the catalogue link, and the
            address only when he ticks «Mostrar mi dirección en el catálogo» (off by default,
            decided in SQL by get_shared_catalog). The cover lives in the logo's storage and
            the nightly cleanup treats it like the logo (migration 210). Revised 2026-11-15
            (frame 2163:955): the brand colour is stored and not shown, and the brand
            description (migration 211) is private to the Comercio. If the description is
            ever sent to an AI provider to write marketing content, as the owner plans, that
            is a new processor and this paragraph must say so before it ships.
            v0.14.0 (migration 225): plus one extra link to the Comercio's website or a social
            network, published in the catalogue's header. Only its kind goes to analytics,
            never the address. */}
        <li>
          La personalización de su catálogo (opcional): una imagen de portada, un mensaje de
          bienvenida y un enlace adicional a su sitio web, Instagram, Facebook o TikTok —{" "}
          <strong>
            se muestran en el link de catálogo, de forma pública para quien tenga el link. La
            dirección del negocio solo se muestra ahí si el Comercio marca la casilla para
            mostrarla
          </strong>
          . También el color de su marca y una descripción de su marca, que se guardan en su
          cuenta y no se muestran en el catálogo: la descripción solo la ve el Comercio. La portada se almacena del mismo modo que el logo: si se quita o se reemplaza, se
          borra al guardar el cambio, y una portada que se sube y no se llega a guardar se borra
          automáticamente cuando han pasado siete días.
        </li>
        {/* CT-184 (dashboard v0.15.0, migrations 228 to 232). A promotion is new data the
            Comercio writes and the catalogue link shows in public: its name, its dates, its
            percents and an optional banner image, which lives in the logo's storage and which
            the nightly cleanup keeps while a promotion names it (migration 228). Found missing
            by the v0.15.0 checklist, section 4b; sentence approved by the owner on 2026-11-30
            («Sí, las dos»). With the catalogue channels off, the customer sees none of it. */}
        <li>
          Las promociones (opcional): su nombre, sus fechas, sus porcentajes y una imagen de
          banner, que se muestran en el link de catálogo mientras la promoción está activa. El
          banner se almacena del mismo modo que el logo.
        </li>
        <li>RIF/NIT (opcional)</li>
        <li>
          Los métodos de pago que el Comercio anota (ej. número de cuenta o Nequi) —{" "}
          <strong>
            no se muestran en el link de saldo del cliente; el Comercio los copia para enviarlos
            él mismo
          </strong>
        </li>
        <li>Fotografías de libretas o registros físicos que decida subir para pasar sus cuentas a Sevenz</li>
        {/* CT-195 (migrations 268 and 272) and CT-197 (migration 285). Until CT-197 the photo of a
            receipt was read and kept nowhere. Since CT-197 it is kept, as it is, in the private
            `attachments` bucket under `<owner>/facturas/` (lib/suppliers/save-invoice.ts), next to
            what it says (supplier_records). Owner's decision of 2026-12-23, asked in the Release
            session: «¿Las fotos de facturas se guardan tal cual, avisándolo en la política?» —
            «Sí, tal cual». So nothing printed on the paper is masked, and the sentence says so: a
            receipt can carry the buyer's name, the cashier's name and the card digits, sometimes
            the whole number. The data keep only the card's last four digits.
            Deleting an invoice removes its row and its photo at once (app/(app)/proveedores/
            actions.ts): there is no Papelera for invoices, so the sentence does not promise one.
            Both go with the account (on delete cascade, and the account purge empties
            `<owner>/` in `attachments`). Who sees them is written so it stays true with or without
            team members: the owner, and only the people he lets see his suppliers.
            The supplier and the cashier are third persons who never accepted anything, so the
            sentence names what is kept and who sees it. */}
        <li>
          Las fotografías de facturas, notas de entrega, tickets o productos que decida subir para
          crear productos o sumar inventario (opcional).{" "}
          <strong>
            La foto de una factura, una nota de entrega o un ticket se guarda tal cual, junto con
            lo que dice
          </strong>
          : los productos con su cantidad y su costo; el número, la fecha, la moneda y el total del
          documento; cómo se pagó, el IVA, los descuentos, la garantía, el plazo para devoluciones
          y las políticas que traiga; el cajero y el cliente que compra; y los datos del proveedor
          (nombre, RIF o NIT, teléfono, correo, dirección, página web, redes sociales, vendedor,
          datos bancarios y condiciones de pago).{" "}
          <strong>
            La foto guarda todo lo que esté impreso en el papel, sin tapar nada: el nombre de quien
            compra, el del cajero y los números de la tarjeta con que se pagó, que algunos papeles
            imprimen completos
          </strong>
          . De la tarjeta, los datos guardan solo los cuatro últimos números. Estas fotos y sus
          datos los ve solo el Comercio, en su sección de Proveedores y en Reportes, y las personas
          de su equipo a quienes él dé permiso de ver sus proveedores; no se muestran en ningún
          link que se comparta. Se guardan en un espacio privado y se abren con un enlace que
          caduca. El Comercio puede corregir los datos y eliminar cualquier factura: al eliminarla,
          su foto y sus datos se borran en el acto y no pasan por la papelera. Todo se borra
          también con la cuenta, si el Comercio pide su eliminación. La foto de un producto sí se
          guarda, como la fotografía de ese producto, salvo que el Comercio la quite antes de
          crearlo
        </li>
        {/* CT-196. Checked the same day: read in memory by app/api/read-spreadsheet, stored nowhere,
            and never sent to the AI. */}
        <li>
          El archivo de Excel o CSV que decida subir para crear sus productos (opcional):{" "}
          <strong>se lee para mostrarle la lista y no se guarda</strong>. Quedan solo los productos
          que el Comercio crea o actualiza con él. Este archivo no se envía a ningún proveedor de
          inteligencia artificial
        </li>
        {/* v0.13.0 (CT-182). Checked in the dashboard on 2026-11-25: the reader runs in the
            browser (BarcodeDetector, or zxing-wasm served from Sevenz's own domain), no frame is
            uploaded or kept, and only the code read goes to the server to find the product. The
            analytics event carries where and whether it was found, never the code. */}
        <li>
          Si usa la cámara del teléfono para escanear códigos de barras,{" "}
          <strong>la imagen se lee en su propio teléfono y no se envía ni se guarda</strong>: a
          Sevenz solo llega el número del código leído, para buscar el producto que lo tiene. La
          cámara se abre únicamente cuando el Comercio pulsa un botón de escanear, y su teléfono
          le pide permiso la primera vez
        </li>
        {/* v0.6.0 (CT-171): a product holds up to five photos, not one. Owner's request of
            2026-11-14 («corrígelo»): the paragraph goes to the plural. The last sentence also
            names the photo on its own, because removing one photo takes it off the product,
            not the product off the catalogue.
            Cap of two since 2026-11-15, owner's request («limitemos la carga de fotos a los
            productos solo a 2»). A product saved while the cap was five keeps its photos,
            so the sentence names both numbers: «hasta dos» alone would be false for those. */}
        <li>
          {/* v0.13.0 (CT-182): a product can carry barcodes. None of the public pages returns
              one (checked 2026-11-25: nothing under app/c, app/s or components/public reads
              product_barcodes), so the sentence after the cost says they are not published. */}
          Los productos de su catálogo: nombre, unidad, descripción, categoría, precios, sus
          {/* v0.18.0: photos go by plan -- one, or up to five with Max. Photos a product already
              had over its cap stay stored (blurred for the owner, hidden from the customer), which
              is what «las conservan» covers. Sentence approved by the owner on 2026-12-10. */}
          códigos de barras si trabaja con ellos, y una fotografía por producto, o hasta cinco con
          el plan Max (los productos que ya tenían más las conservan) —{" "}
          <strong>
            el nombre, la unidad, la descripción, la categoría, el precio y las fotografías se
            muestran en el link de catálogo que el Comercio comparta, de forma pública para quien
            tenga el link
          </strong>
          . El costo que registre para calcular su margen{" "}
          <strong>no se publica nunca</strong>: se guarda únicamente para que la app le calcule
          los precios, y no sale en ningún link. Los códigos de barras tampoco se publican: solo
          sirven para que el Comercio encuentre sus productos al escanearlos. Las fotografías se almacenan en un espacio
          accesible mediante enlace directo, del mismo modo que el logo del Comercio, junto con
          una copia reducida de cada fotografía que la app usa en sus listados —{" "}
          {/* THIS SENTENCE SHIPS IN THE SAME STEP AS TWO THINGS, NEVER BEFORE EITHER
              (owner's decisions of 2026-11-15: «Encender limpieza nocturna» and option B).
              1. `enforce = true` on the nightly cleanup in production (DM-12). Until then
                 nothing is deleted, and it used to say «nada de eso borra el archivo»,
                 which was the truth.
              2. The dashboard release that stores the reduced copy (migration 209).
              Published before them it promises a deletion and a copy that do not exist.
              WHAT IT MAY PROMISE, and no more: the cleanup deletes a file only when no
              product names it (published, unpublished and trashed ones all count) and it
              is not the Comercio's logo, and never before 7 days from upload. */}
          <strong>
            mientras un producto exista, aunque no esté publicado o esté en la papelera, sus
            fotografías se conservan; la fotografía o el logo que ya no usa ningún producto ni
            el Comercio, porque se quitó o se reemplazó, se borra automáticamente junto con su
            copia reducida, no antes de siete días después de haberse subido
          </strong>
          .
        </li>
        <li>Configuración de tasa de cambio: automática (BCV) o personalizada por el negocio</li>
        <li>
          {/* v0.6.0, approved by the owner on 2026-11-12: names the new weekly message. Still
              true for whoever accepted the old one, since the exact text read is what is kept. */}
          Si aceptó recibir el resumen semanal de su negocio y los avisos de su cuenta por
          WhatsApp: la fecha en que lo aceptó,{" "}
          <strong>el texto exacto que leyó al aceptarlo</strong> y, si después lo desactivó, la
          fecha en que lo hizo. Guardamos el texto y no solo la fecha porque la redacción de esa
          pantalla puede cambiar con el tiempo, y lo que debe poder demostrarse es lo que esa
          persona leyó, no lo que diga la pantalla hoy
        </li>
        <li>
          Datos de su suscripción: plan contratado, precio acordado, periodicidad de cobro,
          fecha de fin del periodo de prueba, y el registro de cada pago con su monto, método
          y fecha
        </li>
        <li>
          Comprobantes y notas internas asociados a esa suscripción — por ejemplo el recibo de
          un pago que el Comercio nos envía, o la razón por la que su cuenta pasó a solo
          lectura.{" "}
          <strong>Las notas internas no se muestran al Comercio dentro de la Plataforma</strong>,
          pero puede solicitarlas ejerciendo los derechos de la Sección 8
        </li>
        <li>
          Datos de uso de la Plataforma (páginas visitadas, acciones realizadas, dispositivo,
          dirección IP aproximada) y, al iniciar sesión o al usar una sesión ya abierta, el tipo
          de aparato, el navegador y la ciudad aproximada desde la que entra, que conservamos para
          avisarle por WhatsApp
          cuando su cuenta se use desde un aparato que no conocíamos
        </li>
        <li>
          Si activa la verificación en dos pasos, los códigos de un solo uso que le enviamos por
          WhatsApp o por correo (guardados cifrados y válidos diez minutos), y un registro de los
          cambios de seguridad de su cuenta: cuándo activó o desactivó la verificación, cuándo
          cambió su contraseña, su número de WhatsApp o su correo, y quién lo hizo
        </li>
      </ul>
      <p>
        <strong>
          Del Cliente Final (normalmente registrado por el Comercio; en un pedido del catálogo,
          por sí mismo):
        </strong>
      </p>
      <ul>
        {/* Dashboard migration 263 (2026-12-12): an optional email on the client's ficha, typed
            by the Comercio or by the customer in the catalogue cart. Approved by the owner that
            day («Sí, añádelo»). Checked in the code before writing it: the email is not in the
            balance link's payload, nor in the catalogue, nor in any analytics event. */}
        <li>
          Nombre y número de WhatsApp, y su correo electrónico si se anota (es opcional). El
          correo solo lo ve el Comercio: no se muestra en el link de saldo ni en el catálogo.
        </li>
        <li>Montos de transacciones, abonos y saldos registrados por el Comercio</li>
        <li>Historial de esas transacciones</li>
        <li>
          El método con que pagó cada cobro o abono (por ejemplo, Pago móvil, Efectivo o Zelle) y,
          en una devolución, cómo se le devolvió el dinero, cuando el Comercio lo anota. Se le
          muestra al Cliente Final en su link de saldo, dentro de esa transacción.
        </li>
        <li>
          <strong>
            Qué artículos se llevó, cuando el Comercio registra la venta o el fiado desde su
            catálogo de productos
          </strong>
          : el nombre de cada producto, la cantidad, el precio por unidad y la moneda. Solo lo
          llevan las transacciones registradas de esa forma —un fiado que el Comercio apunta
          como un importe suelto no guarda ningún producto, y una venta sin producto guarda solo
          la descripción que el Comercio le escriba, que el Cliente Final también ve—.{" "}
          <strong>
            Desde el 21 de octubre de 2026 ese detalle también se le muestra al Cliente Final
          </strong>{" "}
          en su link de saldo, dentro de la transacción a la que pertenece y con el mismo
          desglose que ve el Comercio; antes el link solo mostraba el importe. Como el resto de
          lo que hay en ese link, quien lo reciba reenviado puede verlo, así que el Comercio
          debería tenerlo en cuenta al compartirlo.
        </li>
        <li>
          <strong>
            La fotografía que el Comercio adjunte a una transacción, si adjunta alguna
          </strong>
          . Es opcional y la mayoría de las transacciones no la llevan. El Comercio la usa como
          respaldo de lo acordado, y lo más habitual es que sea el comprobante de un pago.{" "}
          <strong>
            Desde el 19 de octubre de 2026 esa fotografía también se le muestra al Cliente Final
          </strong>{" "}
          en el detalle de esa transacción, dentro de su link de saldo; antes solo la veía el
          Comercio. El archivo se guarda en un espacio privado y no tiene dirección pública: para
          mostrarlo, Sevenz genera una dirección temporal que caduca a los pocos minutos. Aun así,{" "}
          <strong>quien tenga el link de saldo puede ver esa fotografía</strong>, y un link
          compartido puede acabar reenviado, así que el Comercio no debería adjuntar nada que no
          quiera que su cliente —o quien reciba el enlace— llegue a ver, como la cédula o
          documentos de otra persona.
        </li>
        <li>
          Cédula —{" "}
          <strong>
            si el Comercio no lo registró, se le solicita directamente al Cliente Final al abrir
            el link de saldo compartido
          </strong>
          , mediante un formulario obligatorio para poder ver el saldo. Este dato, una vez
          ingresado, nunca se vuelve a solicitar.
        </li>
        <li>
          <strong>Si hace un pedido desde el link de catálogo del Comercio</strong>: su nombre y
          apellido, su documento de identidad, su número de WhatsApp y, si quiere, su correo
          electrónico —{" "}
          <strong>tecleados por la propia persona</strong>, no por el Comercio—, junto con el
          pedido en sí: qué productos pidió, en qué cantidad, a qué precio y en qué moneda, y los
          comentarios que haya escrito. El Comercio necesita esos datos para poder responderle y
          preparar el pedido.{" "}
          <strong>
            Es el único caso en el que alguien que puede no ser todavía cliente de ese negocio
            entrega sus datos a Sevenz
          </strong>
          : llegó por un enlace, no tiene cuenta en Sevenz y nadie lo registró antes. El pedido se
          guarda aunque no llegue a enviarse el mensaje de WhatsApp que lo acompaña.
        </li>
        <li>
          Fotografía del Cliente Final, si el Comercio decide agregarla a su ficha —{" "}
          <strong>
            se almacena en un espacio accesible mediante enlace directo, del mismo modo que el
            logo del Comercio
          </strong>
          . Es opcional: la ficha funciona igual sin ella, y el Comercio puede eliminarla en
          cualquier momento, lo que borra el archivo.
        </li>
        <li>
          Las respuestas que el Cliente Final nos escribió desde el link de saldo mientras le
          preguntamos ahí qué le gustaría poder hacer en Sevenz.{" "}
          <strong>Esa pregunta ya no se hace</strong>, pero conservamos las respuestas que
          recibimos: el texto que escribió, asociado a su ficha. Las usamos únicamente para decidir
          qué construir: no se publican, no se muestran al Comercio y no se usan para contactar a
          nadie.
        </li>
        <li>
          Si aceptó recibir avisos de su saldo por WhatsApp: la fecha en que lo aceptó,{" "}
          <strong>el texto exacto que leyó al aceptarlo</strong> y, si después lo desactivó, la
          fecha en que lo hizo. Guardamos el texto y no solo la fecha por la misma razón que lo
          hacemos con el Comercio: la redacción de esa pantalla puede cambiar, y lo que debe poder
          demostrarse es lo que esa persona leyó. Cada aceptación y cada baja quedan como
          constancias separadas, de modo que la ficha cuenta la historia completa y no solo el
          estado de hoy.
        </li>
        <li>
          <strong>
            Una valoración de cómo va su cuenta, calculada por Sevenz a partir de lo que el
            Comercio registró
          </strong>{" "}
          — no es un dato que nadie teclee, sino una conclusión: «Dentro del plazo», «Plazo
          vencido», «Sin plazo» o «Crítico», con el número de fiados vencidos al lado. Sale de
          comparar cada fiado abierto con la fecha que se le puso y de cuántos días lleva esa
          persona sin abonar nada.{" "}
          <strong>
            Desde el 23 de octubre de 2026 esa valoración también se le muestra al Cliente Final
          </strong>{" "}
          en su link de saldo, con las mismas palabras que ve el Comercio; antes el link solo
          mostraba las cifras. Se hizo así a propósito, para que las dos personas lean lo mismo
          sobre la misma cuenta.
          <br />
          <strong>
            Esa valoración vale solo dentro del negocio que la originó
          </strong>
          : no se comparte con otros Comercios, no se agrega a ningún registro común y no sale de
          la Plataforma. Y, como el resto de lo que hay en ese link, quien lo reciba reenviado
          puede verla, así que el Comercio debería tenerlo en cuenta al compartirlo.
        </li>
        <li>
          Ese permiso{" "}
          <strong>se guarda asociado al número de WhatsApp, no a un negocio concreto</strong>, y
          por eso vale para todos los negocios en los que esa persona tenga cuenta en Sevenz,
          presentes y futuros. El motivo es que quien envía el mensaje es Sevenz, desde su propio
          número, y no la bodega. Si el negocio corrige o cambia el número guardado, el permiso
          deja de aplicar y se vuelve a preguntar.
        </li>
      </ul>
      <p>
        El Comercio es quien decide qué información de sus clientes ingresa a la Plataforma, y es
        responsable de haber obtenido el consentimiento del Cliente Final para ingresarla. Esto
        aplica de forma particular a la fotografía: Sevenz no la solicita, no la exige y no la usa
        para identificar a nadie — solo la muestra en la ficha que el Comercio ve. Sevenz
        solo recopila datos directamente del Cliente Final en cuatro casos: cuando visita el link
        de saldo que el Comercio le comparte (aplican los puntos de analítica descritos abajo),
        cuando ese link le solicita su cédula por no estar aún registrado, cuando acepta o
        desactiva los avisos de su saldo por WhatsApp, y{" "}
        <strong>cuando hace un pedido desde el link de catálogo</strong> y escribe él mismo su
        nombre, su documento y su WhatsApp — los cuatro, como se describe arriba.
      </p>

      <h2>2. Cómo recopilamos los datos</h2>
      <ul>
        <li>Directamente del Comercio: formulario de registro, formularios de la app, fotos que sube.</li>
        <li>
          Directamente del Cliente Final: su cédula, mediante el formulario que aparece al abrir
          el link de saldo si el Comercio no lo registró de antemano; y,{" "}
          <strong>si hace un pedido desde el link de catálogo</strong>, el nombre, el documento y
          el WhatsApp que escriba en ese formulario junto con su pedido.
        </li>
        <li>
          De forma automática: mediante herramientas de analítica cuando cualquier Usuario
          (Comercio o Cliente Final) navega la Plataforma — ver Sección 6.
        </li>
      </ul>

      <h2>3. Para qué usamos los datos</h2>
      <ul>
        <li>
          Operar la Plataforma: crear cuentas, procesar fotos de libretas mediante inteligencia
          artificial para extraer transacciones, procesar fotos de facturas, notas de entrega,
          tickets y productos del mismo modo para crear productos y sumar inventario, leer el archivo
          de Excel o CSV con el que el Comercio carga sus productos, calcular saldos y tasas de cambio, generar el link
          de saldo del cliente, mostrar en ese link la fotografía que el Comercio haya adjuntado a
          una transacción, y mostrar la fotografía del cliente en su ficha cuando el Comercio la
          haya agregado.
        </li>
        <li>
          Comunicarnos con el Comercio (ver Sección 7 de los Términos y Condiciones):
          notificaciones operativas, de producto y comerciales. Incluye el{" "}
          {/* v0.6.0: the weekly message became the business summary plus account notices.
              Sentence approved by the owner on 2026-11-12 («Sí, apruébalas»). */}
          <strong>resumen semanal de su negocio por WhatsApp</strong> —cobros, ventas,
          productos y pedidos— y los avisos de su cuenta, que solo se envían si el Comercio lo
          aceptó y que puede desactivar en cualquier momento desde <em>Mi negocio</em>.
        </li>
        {/* 2026-11-17, MS-53: the inactivity nudges. Sentence approved by the owner that day
            («aprobada política»). */}
        <li>
          <strong>Consejos de Sevenz</strong>: si durante su periodo de prueba el Comercio pasa
          15 días sin registrar ventas, fiados ni abonos, cada 3 semanas le enviamos a su correo,
          y por WhatsApp si aceptó los avisos, ideas para sacarle provecho a la Plataforma. Puede
          desactivarlos desde <em>Mi negocio</em>, en Notificaciones, o con el enlace de baja que
          trae cada correo, sin perder el resumen semanal ni los avisos de su cuenta.
        </li>
        {/* Dashboard MS-5, push notifications to the owner's devices. Sentence approved by the
            owner on 2026-12-12 («Sí, apruébalos»). Widened on 2026-12-18 for dashboard v0.20.0,
            which adds the morning summary and the day, week and month closes to the two notices
            the sentence listed; the new wording was put to the owner and approved that day
            («Sí, apruébala»). No new data is stored for them. Widened again on 2026-12-27 for
            dashboard v0.23.0 (MS-5, migrations 291 and 295): out of stock and running low,
            orders still to attend at 3 p.m., and the Monday and Thursday summary that used to
            go only by WhatsApp. Written by the Release session at the owner's order of that day
            («Avisos de inventario al teléfono también entra»); wording approved by him that same
            day («Sí, apruebo el texto de la Política de privacidad»). What is stored for them is
            the business's own data (which product crossed its number) and a per-device switch,
            nothing about a person. */}
        <li>
          <strong>Avisos en este teléfono</strong>: si el Comercio los activa, le avisamos en su
          teléfono o computadora, aunque no tenga Sevenz abierto, de un pedido nuevo de su
          catálogo y de los que le quedan por atender, de un producto que se agotó o está por
          agotarse, de un aviso de WhatsApp que no le llegó a un cliente, de lo que tiene por
          cobrar cada mañana, del resumen de su negocio de los lunes y jueves y del cierre de
          sus ventas del día, la semana y el mes. Para eso
          guardamos una dirección técnica de cada aparato donde los activó, sin nombre ni número
          de teléfono.
          Cada aparato se activa por separado, y puede apagarlos desde <em>Mi negocio</em>, en
          Notificaciones.
        </li>
        <li>
          Comunicarnos con el Cliente Final por WhatsApp, <strong>solo si dio su permiso</strong>.
          Hoy le enviamos tres cosas: un <strong>aviso antes de la fecha de cada cuota</strong> que
          acordó con el negocio (o de su único pago, si no hay cuotas); un{" "}
          <strong>recordatorio a los 7 y a los 15 días de una cuota vencida</strong>, que advierte
          que el negocio puede marcarlo como mala paga y dejar de fiarle; y un{" "}
          <strong>comprobante cuando registra un abono</strong>, con el saldo que le queda.{" "}
          {/* Dashboard v0.18.0 (CT-186): the three layaway templates. Sentence approved by the
              owner on 2026-12-08 («Sí, aplícalas»). The weekly cap is shared by the fiado's and
              the layaway's installment notices (migration 243). */}
          Si el negocio le apartó productos y tiene esos avisos encendidos, también recibe{" "}
          <strong>
            el resumen del apartado con lo que pasa si cancela, un aviso antes de cada cuota y
            otro cuando completa el pago
          </strong>
          . De los avisos de cuota, del fiado y del apartado juntos, recibe uno por semana como
          mucho. Más adelante podremos avisarle también
          el día que vence, o recordarle su saldo pendiente si no hay fecha acordada.{" "}
          {/* Dashboard MS-56, the client notices in the owner's bell. Sentence approved by the
              owner on 2026-12-12 («Sí, apruébalos»). */}
          De cada aviso guardamos la cifra que le comunicamos y, si toca el botón del mensaje, el
          momento en que abrió su saldo desde él, para que el Comercio lo vea en sus
          notificaciones.
        </li>
        <li>
          <strong>De dónde sale ese permiso</strong>, porque no hay un solo camino: el Cliente Final
          puede darlo él mismo desde su link de saldo{" "}
          <strong>o al hacer un pedido desde el link de catálogo</strong>, marcando la casilla del
          formulario del pedido; y el Comercio puede declararlo por él cuando se lo pide en persona
          —al registrarle una transacción, al subir su libreta, o desde su ficha—. En esos tres
          últimos casos el Comercio afirma que se lo preguntó y que el Cliente Final dijo que sí.
          Guardamos de cuál de esos caminos vino, con su fecha y el texto exacto que se mostró en
          pantalla, y esa constancia es parte de esta finalidad: sin poder demostrarla no
          podríamos enviarle nada.
        </li>
        <li>
          <strong>Cómo se deja de recibir</strong>: el Cliente Final puede apagarlo desde su propio
          link de saldo, y también puede pedírselo al Comercio, que lo apaga desde su ficha. Como el
          permiso va asociado al número de teléfono, apagarlo{" "}
          <strong>vale para todos los negocios</strong> donde esa persona tenga cuenta en Sevenz, no
          solo para el que lo apagó.
        </li>
        <li>Mejorar el producto: entender patrones de uso agregados, identificar errores, priorizar funcionalidades.</li>
        <li>
          Administrar la suscripción del Comercio: aplicar el plan que tiene contratado,
          registrar los pagos recibidos y dejar constancia de por qué una cuenta pasó a solo
          lectura o volvió a estar activa.
        </li>
        <li>Prevenir fraude y cumplir obligaciones legales.</li>
        <li>A futuro: mostrar publicidad relevante de Sevenz en canales digitales (ver Sección 6).</li>
      </ul>

      <h2>4. Con quién compartimos los datos</h2>
      <p>
        Usamos proveedores externos para operar la Plataforma, quienes procesan datos por nuestra
        instrucción, no por cuenta propia:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Proveedor</th>
              <th>Función</th>
              <th>Datos que procesa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Supabase</td>
              <td>Base de datos y autenticación</td>
              <td>Todos los datos de cuenta, transacciones y clientes</td>
            </tr>
            <tr>
              <td>Resend</td>
              <td>Envío de correos de la cuenta (confirmación de registro, recuperación de
                contraseña, códigos de verificación y avisos de cambios en la cuenta) y de los
                consejos de Sevenz</td>
              <td>Dirección de correo del Comercio y el contenido de esos correos, que Resend
                conserva durante 30 días</td>
            </tr>
            {/* DOS FILAS Y NO UNA, aunque el proveedor sea el mismo.
                La tabla describe PROPÓSITOS, no empresas: un lector que
                quiera saber qué se hace con sus fotos no tiene por qué
                deducir, de una fila que menciona dos cosas, cuál de las dos
                le aplica. Y son dos tratamientos distintos — uno lee una
                imagen que el Comercio sube a propósito, el otro manda cifras
                que el Comercio no está enviando conscientemente. */}
            <tr>
              <td>Proveedor de IA (vía OpenRouter/Gemini)</td>
              <td>Extracción de datos desde fotos de libretas, y desde fotos de facturas, notas de
                entrega, tickets y productos</td>
              <td>Contenido de las fotos subidas por el Comercio, incluidos los datos del proveedor
                que aparezcan en una factura</td>
            </tr>
            <tr>
              <td>Proveedor de IA (Google Gemini)</td>
              <td>Resumen automático de la sección de Reportes</td>
              <td>
                Cifras agregadas del negocio (saldos por cobrar, ventas, abonos,
                fiados, cantidad de clientes por estado de pago, existencias y
                márgenes). <strong>No se envían nombres</strong> de clientes,
                productos, proveedores ni del propio Comercio, ni teléfonos,
                documentos de identidad ni identificadores de cuenta
              </td>
            </tr>
            <tr>
              <td>Vercel</td>
              <td>Alojamiento de la aplicación web</td>
              <td>Datos técnicos de navegación</td>
            </tr>
            <tr>
              <td>Kapso</td>
              <td>Envío de los mensajes de WhatsApp de Sevenz al Comercio</td>
              {/* The owner approved this sentence on 2026-11-12 («Sí, apruébala»), for v0.5.1:
                  the two security alerts it turns on send the sign-in's time, device and city,
                  or the new number or email masked, and the row only named the summary. */}
              <td>
                Número de WhatsApp del Comercio, su nombre y lo que dice cada mensaje: las cifras
                del resumen (monto por cobrar y cantidad de clientes con plazo vencido) y, en los
                avisos de seguridad, la fecha y hora, el tipo de aparato y la ciudad aproximada de
                un inicio de sesión, o el número o correo nuevos, enmascarados; y, en el resumen y
                los avisos de la cuenta, el nombre del negocio, las ventas de la semana, los
                productos agotados o por agotarse, los pedidos sin atender y la fecha en que
                termina su periodo de prueba; en los consejos de Sevenz, solo su nombre
              </td>
            </tr>
            <tr>
              <td>WhatsApp / Meta</td>
              <td>Entrega del mensaje al teléfono del Comercio</td>
              <td>Los mismos datos que Kapso le transmite para poder entregarlos</td>
            </tr>
            <tr>
              <td>Kapso</td>
              <td>Envío de los avisos de WhatsApp de Sevenz al Cliente Final</td>
              <td>
                Número de WhatsApp del Cliente Final, su nombre, el nombre del negocio y su dueño,
                el monto que debe, la cuota y su fecha de pago acordada, los días de atraso, en
                el comprobante de un abono, el monto que acaba de pagar y, en un apartado, los
                productos apartados, lo abonado, lo que falta y lo que pasa si cancela
              </td>
            </tr>
            <tr>
              <td>WhatsApp / Meta</td>
              <td>Entrega del mensaje al teléfono del Cliente Final</td>
              <td>Los mismos datos que Kapso le transmite para poder entregarlos</td>
            </tr>
            {/* Dashboard MS-5 (push). Row approved by the owner on 2026-12-12 («Sí, apruébalos»). */}
            <tr>
              <td>
                El servicio de avisos del teléfono o del navegador (Google, Apple, Mozilla o
                Microsoft, según el aparato)
              </td>
              <td>Entrega de los avisos en el teléfono o la computadora del Comercio</td>
              <td>
                La dirección técnica del aparato y el aviso, que viaja cifrado: el servicio lo
                entrega sin poder leer su contenido
              </td>
            </tr>
            <tr>
              <td>Mixpanel</td>
              <td>Analítica de producto</td>
              <td>
                Datos de uso y comportamiento dentro de la app, con importes de las transacciones e
                identificadores internos. Sin nombres, documentos, teléfonos ni correos
              </td>
            </tr>
            <tr>
              <td>Microsoft Clarity</td>
              <td>Analítica de comportamiento (mapas de calor, grabación de sesión)</td>
              <td>Interacciones en pantalla — ver nota de seguridad abajo</td>
            </tr>
            <tr>
              <td>Meta Pixel y otras herramientas de publicidad (a futuro)</td>
              <td>Medición y segmentación de anuncios</td>
              <td>Datos de navegación para fines publicitarios</td>
            </tr>
          </tbody>
        </table>
      </div>
      {/* The sentence the owner approved on 2026-11-07 for the KAMs of migration 198: they
          are people, not providers, so the table above does not cover them. */}
      <p>
        Personas que trabajan con Sevenz en la atención comercial pueden ver los datos de contacto
        y de la cuenta del Comercio que atienden.
      </p>
      <p>
        Sevenz no vende datos personales a terceros. No compartimos datos de Clientes Finales con
        fines publicitarios.
      </p>
      <p>
        <strong>Nota de seguridad sobre grabación de sesión:</strong> Microsoft Clarity puede
        grabar visualmente la interacción en pantalla. Los campos que muestran nombres de clientes
        y montos de saldo están configurados con enmascaramiento estricto, por lo que esta
        herramienta no captura ni transmite datos financieros reales de terceros al proveedor
        externo de analítica.
      </p>

      <h2>5. Transferencia internacional de datos</h2>
      <p>
        Los datos se almacenan en servidores de Supabase ubicados en Estados Unidos. Esto implica
        una transferencia internacional de datos personales fuera de Colombia y Venezuela. Al usar
        la Plataforma, el Usuario acepta esta transferencia, necesaria para la operación del
        servicio. Sevenz exige a sus proveedores medidas de seguridad razonables para proteger la
        información durante este tratamiento.
      </p>

      <h2>6. Cookies y tecnologías de rastreo</h2>
      <p>
        Usamos Mixpanel y Microsoft Clarity para entender cómo se usa la Plataforma, tanto en el
        sitio web público (sevenz.site) como dentro de la aplicación (app.sevenz.site). A futuro,
        incorporaremos Meta Pixel y herramientas similares para medir y dirigir publicidad en
        canales digitales.
      </p>
      <ul>
        <li>
          <strong>En el sitio web público (sevenz.site):</strong> usamos Microsoft Clarity para
          analizar cómo los visitantes navegan el sitio (mapas de calor, grabación de sesión),
          incluida la página de la Calculadora de Dólar BCV (
          <code>/calculadora-dolar-bcv</code>). Antes de activar Meta Pixel u otras herramientas de
          publicidad, se incorporará un banner de consentimiento que permita a los visitantes
          aceptar o rechazar cookies no esenciales antes de que estas herramientas se activen.
        </li>
        <li>
          <strong>Dentro de la aplicación (app.sevenz.site):</strong> el uso de Mixpanel y Clarity
          queda informado en esta política, aceptada al crear la cuenta. Mixpanel recibe qué
          pasó y por cuánto: por ejemplo, que se registró una venta, un abono o una devolución,
          con su importe, su moneda y la forma de pago. Esos eventos llevan el identificador
          interno del Comercio y, cuando la acción es sobre un cliente, el identificador interno
          de ese Cliente Final, que es un código sin significado fuera de Sevenz.{" "}
          <strong>
            No se envía el nombre, el documento, el teléfono ni el correo de nadie, ni el nombre
            de los productos, ni lo que se escribe en un buscador
          </strong>
          .
        </li>
        <li>
          <strong>
            En las páginas públicas del Cliente Final (el link de saldo y el link de catálogo):
          </strong>{" "}
          estas páginas se abren sin cuenta y sin haber aceptado nada, así que esta Política es el
          aviso. En ellas están activas las mismas herramientas: Clarity puede registrar la
          navegación, y Mixpanel registra acciones puntuales — por ejemplo, que alguien tocó el
          botón de WhatsApp o abrió el catálogo desde el link de saldo.{" "}
          <strong>
            Esos eventos se archivan a nombre del Comercio y llevan solo el identificador interno
            del Cliente Final
          </strong>
          , un código sin significado fuera de Sevenz: no se envía su nombre, ni su documento, ni
          su teléfono, ni el código de su link. Sevenz usa esos eventos para entender cómo se usa
          el producto; no son una lista de personas, y el Comercio no los ve.
        </li>
        {/* Added 2026-12-09 with the login screen's calculator, usable with no account
            (dashboard: lib/analytics/login-calculator.ts). The owner chose to follow its
            use until signup, which needs this cookie, so the policy has to say so. */}
        <li>
          <strong>En la calculadora de la pantalla de entrada (app.sevenz.site/login):</strong>{" "}
          se puede usar sin cuenta. Para saber si quien la usa crea después una cuenta, la
          primera vez que se usa guardamos en ese navegador una cookie con un{" "}
          <strong>código al azar</strong>, que no contiene nombre, correo, teléfono ni ningún
          otro dato de la persona. Mixpanel registra con ese código que la calculadora se abrió
          o se compartió. Si desde ese mismo navegador se crea una cuenta, el código se une al
          registro de esa cuenta y la cookie se borra. Si no, la cookie caduca a los 180 días
          del último uso. Se puede borrar en cualquier momento desde la configuración del
          navegador; la calculadora funciona igual sin ella.
        </li>
        {/* Added 2026-12-27 at the owner's order («Añade el párrafo a la política de
            privacidad»), for dashboard v0.23.0. Three things the app keeps in the browser:
            the sale's copy of the catalogue (lib/products/sale-catalog.ts, live since v0.22.0
            and not named here until now), today's note of the Reportes assistant
            (lib/reports/assistant/note-cache.ts) and the `sz_origin` cookie (lib/live/origin.ts,
            Max-Age one year, SameSite=Strict). Checked in the code that day: the two copies
            are deleted on sign-out (logout-dialog.tsx), and the cookie's value is not stored
            in any table (migration 294 only passes it along in the «changed» broadcast) nor
            sent to Mixpanel or Clarity. If any of the three changes, this paragraph changes.
            Wording approved by the owner on 2026-12-27 («Sí, apruebo el texto de la Política de
            privacidad»). */}
        <li>
          <strong>
            Lo que la aplicación guarda en su teléfono o computadora para abrir más rápido:
          </strong>{" "}
          para que sus pantallas no esperen cada vez al servidor, Sevenz guarda en el aparato
          del Comercio una copia de sus productos con sus precios y la nota del día del
          asistente de Reportes. Esa copia se queda en ese aparato, no se comparte con nadie y
          se borra al cerrar sesión. Además, guardamos en ese navegador una cookie con un{" "}
          <strong>código al azar</strong>, que no contiene nombre, correo, teléfono ni ningún
          otro dato de la persona ni de la cuenta. Sirve para que, cuando el Comercio usa Sevenz
          en más de un aparato, cada uno sepa si un cambio lo hizo él mismo u otro, y ponga al
          día solo las pantallas que hace falta. Ese código no se guarda en nuestra base de
          datos ni se envía a las herramientas de medición. La cookie caduca al año y se puede
          borrar en cualquier momento desde la configuración del navegador; la aplicación
          funciona igual sin ella.
        </li>
      </ul>

      <h2>7. Conservación de los datos</h2>
      <p>
        Conservamos los datos mientras la cuenta del Comercio esté activa, y también cuando deja de
        estarlo. Si un Comercio termina su periodo de prueba sin contratar, o deja de pagar su
        suscripción (cinco días después de su vencimiento), su cuenta pasa automáticamente a{" "}
        <strong>solo lectura</strong>: puede seguir consultando sus saldos y su historial, pero no
        registrar nuevas transacciones. Los datos no se borran por
        ese motivo.
      </p>
      <p>
        La razón es que el historial de fiados y abonos es el registro del dinero que al Comercio le
        deben sus clientes. Borrarlo porque dejó de pagar una suscripción le quitaría algo que es
        suyo y que puede necesitar mucho después. Por eso lo conservamos de forma indefinida, salvo
        que el Comercio pida expresamente su eliminación.
      </p>
      <p>
        Los datos de la suscripción —pagos, comprobantes y el motivo de un cambio de estado—
        se conservan como constancia de lo cobrado y de lo acordado, por si más adelante hay que
        responder por ello. Se rigen por la misma solicitud de eliminación descrita a
        continuación.
      </p>
      <p>
        Las respuestas que un Cliente Final nos escribió voluntariamente sobre qué le gustaría
        poder hacer en Sevenz se conservan aunque su ficha desaparezca, pero{" "}
        <strong>desasociadas de ella</strong>: si el Comercio borra al cliente, el texto deja de
        estar vinculado a ninguna persona y queda solo como una idea suelta. La razón es que esas
        respuestas orientan qué construimos, y perderlas porque un Comercio depuró sus clientes
        borraría el motivo de decisiones ya tomadas. Si prefiere que se elimine por completo,
        puede pedirlo igual que cualquier otro dato.
      </p>
      <p>
        El registro del consentimiento para recibir mensajes por WhatsApp —la fecha y el texto
        leído— <strong>se conserva aunque después se desactive</strong>, y esto vale tanto para el
        Comercio como para el Cliente Final. La razón es que ese registro es precisamente la
        constancia de que el permiso existió ese día; borrarlo al desactivar eliminaría la única
        prueba de que se pidió, y es la que ampara los mensajes que ya se enviaron. La
        desactivación se anota junto a él, con su propia fecha, en vez de reemplazarlo.
      </p>
      <p>
        El Comercio puede solicitar en cualquier momento que se borre su cuenta y sus datos: desde
        la app, en Mi negocio, con <strong>«Eliminar mi cuenta»</strong>; sin la app, en{" "}
        <a href="/eliminar-cuenta">sevenz.site/eliminar-cuenta</a>; o escribiendo a{" "}
        <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>. En los dos primeros casos se
        confirma con un código que enviamos a su correo. La cuenta se elimina{" "}
        <strong>30 días después</strong> de la solicitud, y hasta entonces puede cancelarla desde Mi
        negocio. Al eliminarla se borran su acceso, sus clientes, su historial, sus productos, su
        catálogo, sus pedidos, sus fotos y sus archivos. Conservamos, para la contabilidad de
        Sevenz y el historial de la cuenta, los datos de la cuenta (nombre del negocio, correo, teléfono,
        país y fechas), el historial de su plan y de sus pagos con sus comprobantes, el registro de
        seguridad de la cuenta, el registro del consentimiento de WhatsApp descrito arriba y una
        constancia de que la cuenta se eliminó y en qué fecha. Si existiera otra obligación legal de
        conservar algún dato concreto, se lo diremos, con cuál y por cuánto tiempo.
      </p>

      <h2>8. Derechos de los titulares</h2>
      <p>Tanto el Comercio como el Cliente Final pueden solicitar:</p>
      <ul>
        <li>
          <strong>Acceso</strong>: saber qué datos suyos tenemos.
        </li>
        <li>
          <strong>Corrección</strong>: actualizar datos inexactos.
        </li>
        <li>
          <strong>Eliminación</strong>: solicitar que se borren sus datos, sujeto a obligaciones
          legales de conservación.
        </li>
        <li>
          <strong>Revocatoria</strong>: retirar su autorización para el tratamiento, cuando sea
          aplicable.
        </li>
      </ul>
      <p>
        <strong>Para el Cliente Final:</strong> dado que sus datos fueron registrados por el
        Comercio, la vía más directa es solicitarlo al Comercio mismo. Hay una excepción, los
        avisos por WhatsApp:{" "}
        <strong>se desactivan sin pedírselo a nadie, desde el propio link de saldo</strong>, en
        el menú de la esquina. Al desactivarlos dejan de enviarse en todos los negocios, por lo
        mismo que el permiso vale para todos.
        Sevenz también puede recibir estas solicitudes directamente en{" "}
        <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>, indicando nombre, medio de
        contacto, el Comercio involucrado y una descripción de la solicitud.
      </p>
      <p>
        <strong>Para el Comercio:</strong> puede corregir sus datos y pedir que se elimine su
        cuenta desde Mi negocio, en la app. La eliminación también puede pedirse sin la app en{" "}
        <a href="/eliminar-cuenta">sevenz.site/eliminar-cuenta</a>. Para lo demás, o si lo
        prefiere, puede escribir a <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>.
      </p>
      <p>
        En Colombia, la Superintendencia de Industria y Comercio es la autoridad de vigilancia en
        materia de protección de datos personales.
      </p>

      <h2>9. Seguridad de la información</h2>
      <p>
        Aplicamos medidas técnicas y organizativas razonables para proteger los datos (control de
        acceso, cifrado en tránsito, separación de datos por cuenta mediante seguridad a nivel de
        fila en la base de datos). Ningún sistema es completamente invulnerable; en caso de
        incidente de seguridad relevante, notificaremos conforme a la legislación aplicable.
      </p>
      {/* Migration 180 of the dashboard (2026-11-02): `ledger_rule_hits` keeps,
          per business, the writes the money rules blocked or would have
          blocked, pruned after 90 days. Added at the owner's request the same
          day. */}
      <p>
        Registramos durante 90 días los intentos de modificar transacciones que nuestras reglas de
        seguridad bloquean.
      </p>

      <h2>10. Menores de edad</h2>
      <p>
        La Plataforma no está dirigida a menores de edad. El Comercio no debe registrar datos de
        menores como Clientes Finales salvo excepción legal justificada y con las autorizaciones
        correspondientes.
      </p>

      <h2>11. Cambios a esta política</h2>
      <p>
        Podremos actualizar esta política cuando cambien nuestras prácticas de datos, nuestros
        proveedores o la legislación aplicable. Los cambios sustanciales se informarán mediante la
        Plataforma o por correo electrónico antes de su entrada en vigor.
      </p>

      <h2>12. Contacto</h2>
      <p>Para ejercer sus derechos o resolver dudas sobre esta política:</p>
      <ul>
        <li>
          Correo electrónico: <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>
        </li>
      </ul>

      <p className="mt-10! text-sm italic">
        Este documento no constituye asesoría legal y no sustituye la revisión de un abogado,
        especialmente antes de activar publicidad dirigida (Meta Pixel) o formalizar la entidad
        operadora.
      </p>
    </LegalLayout>
  );
}
