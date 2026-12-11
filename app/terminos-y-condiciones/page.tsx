import type { Metadata } from "next";
import Link from "next/link";
import { OG_IMAGE } from "@/lib/config";
import { LegalLayout } from "@/components/legal/legal-layout";
import { OFFER, formatUsd } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Términos y Condiciones — Sevenz",
  description:
    "Términos y Condiciones de uso de la plataforma Sevenz: objeto del servicio, responsabilidades del Comercio, uso de WhatsApp, planes y tratamiento de datos.",
  alternates: {
    canonical: "/terminos-y-condiciones",
  },
  // `openGraph` propio, aunque repita el título y la descripción de arriba.
  //
  // Next hereda del layout raíz lo que una página no declare, así que hasta
  // hoy compartir este enlace por WhatsApp enseñaba el título de la PORTADA:
  // el enlace decía una cosa y la vista previa, otra. La imagen sí se hereda a
  // propósito — es la misma para todo el sitio.
  openGraph: {
    title: "Términos y Condiciones — Sevenz",
    description:
      "Las condiciones de uso de Sevenz: qué puedes hacer con la plataforma, qué responsabilidades asumes y cuáles asumimos nosotros.",
    url: "/terminos-y-condiciones",
    images: [OG_IMAGE],
  },
};

export default function TerminosYCondicionesPage() {
  return (
    <LegalLayout
      eyebrow="Fase de validación (beta)"
      title="Términos y Condiciones de Uso de Sevenz"
      // The day this text is PUBLISHED, same rule as the Política de privacidad (owner's
      // decision of 2026-11-09). Section 5 bis changes with dashboard v0.14.0 (the catalogue's
      // extra link and WhatsApp button), written on 2026-11-26 for a launch that night. It did
      // not ship that day: moved to 27 November on 2026-11-27, the planned launch day. Nor on
      // the 27th: moved to 28 November on 2026-11-28, with the launch set for that night. If
      // the release goes out on another day, change it again before publishing.
      // DATE PENDING: dashboard v0.18.0 (the layaway, CT-186) changes sections 5 and 5 bis on
      // 2026-12-08. The date moves to the day v0.18.0 ships, on its release branch; no launch
      // day is set yet.
      updated="10 diciembre 2026"
    >
      <blockquote>
        <strong>Nota de estado del proyecto:</strong> Sevenz se encuentra actualmente en fase de
        validación (piloto/beta) y es operado por su equipo fundador mientras se constituye
        formalmente la entidad legal que asumirá la operación de la Plataforma. Esta sección de
        los Términos será actualizada con la razón social, identificación tributaria (NIT/RIF) y
        domicilio en cuanto dicha entidad quede constituida. Mientras tanto, este documento se
        ofrece como marco de referencia para el uso de la Plataforma durante esta etapa, y{" "}
        <strong>no sustituye la revisión de un abogado local</strong> — en particular antes de
        activar cobros, suscripciones, reportes crediticios o campañas masivas por WhatsApp.
      </blockquote>

      {/* WHAT CHANGED, ON THE PAGE ITSELF (2026-11-03). Section 17 promises
          notice BEFORE a substantial change takes effect. This version was
          judged NOT substantial and says why below: it names features that
          were already live and applies clauses already in force (4, 5, 13,
          14) to them — no new fee, no right taken away, no change in how
          data is handled. That is a judgement, not legal advice; the owner
          asked for it to be reviewed and settled («revisa y actualiza lo
          necesario»). A future version that DOES add a fee, cut a right or
          change data handling needs the prior notice of section 17, not just
          this box. */}
      <blockquote>
        <strong>Qué cambió el 3 de noviembre de 2026.</strong> Estos Términos ahora nombran las
        funciones que la Plataforma ya ofrecía: las ventas de contado, el Catálogo y los Pedidos
        de los Clientes Finales, el inventario y sus avisos, los reportes con su resumen redactado
        con inteligencia artificial, y las tasas de cambio (secciones 1, 2, 5 bis, 5 ter, 7, 13 y
        14). No se añadió ningún cobro ni se quitó ningún derecho, y el tratamiento de los datos no
        cambió: lo nuevo aplica a esas funciones lo que estos Términos ya decían sobre la
        responsabilidad del Comercio por lo que registra (sección 4), sobre quién toma las
        decisiones del negocio (sección 5) y sobre los límites de la Plataforma (secciones 13 y
        14).
      </blockquote>

      <p>
        Bienvenido/a a Sevenz. Estos Términos y Condiciones regulan el acceso y uso del sitio web,
        aplicación, funcionalidades, integraciones y servicios asociados a Sevenz (en conjunto, la
        &ldquo;Plataforma&rdquo;).
      </p>
      <p>
        Durante esta fase de validación, Sevenz es operada por su equipo fundador
        (&ldquo;Sevenz&rdquo;, &ldquo;nosotros&rdquo; o &ldquo;el Operador&rdquo;), en proceso de
        constitución de la entidad legal definitiva.
      </p>
      <p>
        Al crear una cuenta, acceder o utilizar la Plataforma, usted declara que ha leído,
        entendido y aceptado estos Términos y Condiciones, así como nuestra{" "}
        <Link href="/politica-de-privacidad">Política de Privacidad</Link>. Si no está de acuerdo,
        no deberá utilizar la Plataforma.
      </p>

      <h2>1. Objeto de Sevenz</h2>
      <p>
        Sevenz ofrece herramientas digitales para que negocios, comercios y emprendimientos
        registren, organicen, consulten y comuniquen información relacionada con saldos, fiados,
        pagos, clientes y cuentas por cobrar.
      </p>
      <p>La Plataforma puede permitir, entre otras funcionalidades:</p>
      <ul>
        {/* Reviewed against the product on 2026-11-03 (owner's request): the
            list only spoke of the fiado. Sales paid in full, the catalogue
            with orders from the Cliente Final, inventory, reports and the
            exchange rates were all live and unnamed here. */}
        <li>Crear y administrar perfiles de clientes.</li>
        <li>Registrar ventas de contado y a crédito, abonos, pagos, saldos y transacciones.</li>
        <li>Llevar un catálogo de productos con sus precios y su inventario.</li>
        <li>
          Publicar ese catálogo en un enlace para que los Clientes Finales le hagan pedidos al
          Comercio.
        </li>
        <li>Consultar el historial de una cuenta y reportes del negocio.</li>
        <li>
          Compartir con el cliente información sobre su saldo mediante WhatsApp u otros canales
          habilitados.
        </li>
        <li>
          Generar recordatorios, resúmenes, reportes o comunicaciones relacionadas con las cuentas
          registradas por el Comercio.
        </li>
        <li>Consultar tasas de cambio de referencia y convertir montos entre monedas.</li>
      </ul>
      <p>
        Sevenz facilita la gestión de información;{" "}
        <strong>
          no es una entidad financiera, banco, cooperativa, prestamista, casa de cobro, central de
          riesgo ni agencia de cobranza.
        </strong>
      </p>

      <h2>2. Definiciones</h2>
      <ul>
        <li>
          <strong>&ldquo;Comercio&rdquo;</strong>: la persona natural o jurídica que crea una
          cuenta para administrar su negocio mediante Sevenz.
        </li>
        <li>
          <strong>&ldquo;Usuario&rdquo;</strong>: cualquier persona que accede o utiliza la
          Plataforma, incluyendo Comercios, administradores, empleados autorizados y clientes
          finales.
        </li>
        <li>
          <strong>&ldquo;Cliente Final&rdquo;</strong>: la persona cuyos datos, saldos, transacciones
          o pagos son registrados por un Comercio en la Plataforma.
        </li>
        <li>
          <strong>&ldquo;Contenido del Comercio&rdquo;</strong>: toda información ingresada,
          cargada o generada por el Comercio, incluidos nombres, teléfonos, montos, fechas, notas,
          productos, transacciones, fotografías y comunicaciones.
        </li>
        <li>
          <strong>&ldquo;Catálogo&rdquo;</strong>: la página con los productos y precios que el
          Comercio decide publicar, a la que se accede con un enlace.
        </li>
        <li>
          <strong>&ldquo;Pedido&rdquo;</strong>: la solicitud de productos que un Cliente Final
          envía al Comercio desde el Catálogo.
        </li>
        <li>
          <strong>&ldquo;Saldo&rdquo;</strong>: el valor que el Comercio registra como pendiente de
          pago o a favor de un Cliente Final.
        </li>
        <li>
          <strong>&ldquo;Canales de Terceros&rdquo;</strong>: servicios externos, incluidos
          WhatsApp, Meta, proveedores de mensajería, pasarelas de pago, servicios de nube,
          analítica y autenticación.
        </li>
      </ul>

      <h2>3. Elegibilidad y creación de cuenta</h2>
      <p>Al usar Sevenz, usted declara que:</p>
      <ul>
        <li>
          Tiene al menos 18 años de edad o cuenta con capacidad legal suficiente para contratar
          conforme a la legislación aplicable.
        </li>
        <li>
          La información que proporciona es verdadera, exacta, completa y se mantiene actualizada.
        </li>
        <li>
          Si actúa en nombre de una empresa, tiene autorización suficiente para aceptar estos
          Términos en nombre de dicha organización.
        </li>
        <li>
          Utilizará la Plataforma únicamente con fines legítimos, comerciales o personales
          permitidos por la ley.
        </li>
        <li>
          No utilizará Sevenz para registrar, perseguir, acosar, amenazar, discriminar, engañar o
          afectar indebidamente a otras personas.
        </li>
      </ul>
      <p>
        Cada Comercio es responsable de mantener la confidencialidad de sus credenciales.
        Cualquier actividad realizada desde su cuenta se presumirá realizada por el titular o por
        una persona autorizada por este, salvo prueba en contrario.
      </p>

      <h2>4. Responsabilidad del Comercio sobre los datos registrados</h2>
      <p>El Comercio reconoce y acepta que es el único responsable de:</p>
      <ul>
        <li>La exactitud, integridad, actualidad y licitud de los datos que registre en Sevenz.</li>
        <li>
          La existencia, validez y exigibilidad de las ventas, créditos, fiados, saldos, deudas,
          abonos, acuerdos o transacciones que registre.
        </li>
        <li>
          Conservar los soportes que acrediten las transacciones (facturas, recibos, comprobantes,
          conversaciones, pedidos o autorizaciones).
        </li>
        <li>
          Corregir oportunamente cualquier error en el saldo, transacción, teléfono, identidad o
          historial de un Cliente Final.
        </li>
        <li>
          Obtener las autorizaciones o bases jurídicas aplicables para tratar datos personales de
          sus clientes y comunicarse con ellos.
        </li>
        <li>
          Atender reclamaciones de sus clientes relacionadas con ventas, precios, entregas,
          garantías, pagos, saldos o cobros.
        </li>
      </ul>
      <p>
        Sevenz no verifica de manera independiente si una venta ocurrió, si un saldo es correcto,
        si una deuda existe o si un pago fue realizado. La información mostrada refleja los datos
        registrados por el Comercio.
      </p>

      <h2>5. Sevenz no otorga crédito ni garantiza pagos</h2>
      <p>
        Sevenz no otorga, aprueba, negocia, compra, asegura ni garantiza créditos, préstamos,
        fiados, deudas o pagos entre el Comercio y sus Clientes Finales.
      </p>
      <p>
        La decisión de vender fiado, otorgar crédito, entregar bienes o servicios, aceptar abonos,
        cobrar un saldo o perdonar una deuda corresponde exclusivamente al Comercio. El uso de
        Sevenz no crea relación financiera, laboral, societaria, de mandato, representación,
        agencia, cobranza o intermediación crediticia entre Sevenz y ninguna de las partes.
      </p>
      <p>
        Sevenz tampoco garantiza que un Cliente Final pagará un saldo, que un mensaje será leído o
        entregado por WhatsApp, o que un dato registrado sea suficiente para exigir judicial o
        extrajudicialmente un pago.
      </p>
      {/* Dashboard v0.18.0 (CT-186, the layaway). Sentence approved by the owner on 2026-12-08
          («Sí, aplícalas»). */}
      <p>
        En un apartado, Sevenz no guarda ni devuelve dinero: la retención si el cliente cancela
        es un acuerdo entre el Comercio y el Cliente Final.
      </p>
      <p>
        <strong>
          El estado de la cuenta y el puntaje que la Plataforma muestra no son una calificación
          crediticia
        </strong>
        . Sevenz calcula y muestra, dentro de la cuenta de cada Comercio, una valoración de cómo
        va cada cliente suyo —«Dentro del plazo», «Plazo vencido», «Sin plazo», «Crítico»— y un
        puntaje de 0 a 1000. Las dos cosas se calculan <strong>únicamente</strong> con lo que ese
        Comercio registró en su propia cuenta: las fechas y los montos que él puso.
      </p>
      <p>
        En consecuencia: esa valoración <strong>no proviene de ningún buró de crédito</strong>, no
        consulta ninguna central de riesgo, no se comparte con otros Comercios de la Plataforma,
        no se agrega a ningún registro común y no se entrega a terceros. Un mismo Cliente Final
        puede aparecer con estados distintos en dos negocios, y eso es lo esperado: cada uno
        refleja su historia con ese negocio y con ningún otro. La decisión de fiar o de negarse
        sigue siendo del Comercio, como dice el párrafo anterior, y Sevenz no la toma ni la
        recomienda.
      </p>
      <p>
        <strong>
          Desde el 23 de octubre de 2026 esa valoración también se le muestra al Cliente Final
        </strong>{" "}
        en el link de saldo que el Comercio le compartió, con las mismas palabras que ve el
        Comercio. El propósito es que las dos partes lean lo mismo sobre la misma cuenta, que es
        el objeto de la Plataforma descrito en la sección 1.
      </p>

      {/* New on 2026-11-03. Numbered «bis» and «ter» so the sections other
          documents already cite by number (7 bis, 9, 10) keep their numbers. */}
      <h2>5 bis. Catálogo, pedidos e inventario</h2>
      <p>
        {/* CT-170: the Comercio can also brand his catalogue -- cover and welcome
            message (the colour is stored but not shown since 2026-11-15) -- and answers for that content like for the products. The welcome
            message takes no links, so it cannot point anyone elsewhere from Sevenz's
            domain. */}
        {/* v0.14.0 (dashboard migration 225): the catalogue's header can carry ONE extra
            link, labelled by the app as «Sitio web», «Instagram», «Facebook» or «TikTok», and
            a «Contactar vía WhatsApp» button. The app checks that a link labelled with a
            network goes to that network's domain and refuses shorteners; it does not check
            what the page says, so the Comercio answers for it like for the rest. */}
        El Comercio decide qué productos publica en su Catálogo, con qué precios, fotos y
        descripciones, y cómo lo presenta (la portada, el mensaje de bienvenida, que no admite
        enlaces, un enlace adicional a su sitio web o a una red social, y un botón para que le
        escriban por WhatsApp). Es el único responsable de esa información, de la licitud de lo
        que ofrece y del contenido de la página a la que lleva su enlace adicional, que Sevenz
        no revisa ni respalda.
      </p>
      <p>
        <strong>Un Pedido es una solicitud, no una venta.</strong> No obliga al Comercio a
        aceptarlo, y solo se convierte en venta cuando el Comercio lo registra en la Plataforma.
        Sevenz no cobra ni procesa pagos de Pedidos, no gestiona entregas y no garantiza que el
        Comercio atienda un Pedido.
      </p>
      <p>
        Para enviar un Pedido, el Cliente Final escribe su nombre y apellido, su documento, su
        WhatsApp o teléfono y, si quiere, su dirección. Esos datos le llegan al Comercio, que
        responde de ellos como de los demás datos de sus clientes (Sección 10). El Pedido guarda
        el precio que el Cliente Final vio al enviarlo. Los montos en bolívares que muestra el
        Catálogo son equivalentes calculados con la tasa del día y pueden cambiar.
      </p>
      <p>
        La cantidad disponible de cada producto es la que el Comercio registra, y la Plataforma la
        descuenta con cada venta registrada y la reserva mientras un apartado está en curso. Los
        avisos de productos por agotarse o agotados son
        orientativos: Sevenz no responde por diferencias entre esa cantidad y el inventario físico
        del Comercio.
      </p>

      <h2>5 ter. Reportes y asistente con inteligencia artificial</h2>
      <p>
        Los reportes se calculan únicamente con lo que el Comercio registró en su propia cuenta.
      </p>
      <p>
        La sección de Reportes incluye un resumen redactado una vez al día con inteligencia
        artificial, a partir de cifras que la Plataforma ya calculó. Ese resumen y sus
        recomendaciones son <strong>orientativos</strong>: no constituyen asesoría financiera,
        contable ni tributaria, pueden contener errores y, si difieren, prevalecen las cifras de
        los reportes. Las decisiones del negocio son del Comercio. Qué datos se usan para
        redactarlo, y cuáles no, se explica en la{" "}
        <Link href="/politica-de-privacidad">Política de Privacidad</Link>.
      </p>

      <h2>6. Uso de WhatsApp y comunicaciones</h2>
      <p>
        Esta sección regula los mensajes que <strong>envía el Comercio</strong> desde su propio
        WhatsApp usando las funciones de la Plataforma — por ejemplo el botón que abre una
        conversación con un cliente y deja el texto escrito. No regula los mensajes que envía
        Sevenz desde su propio número, que son los de las Secciones 7 y 7 bis.
      </p>
      <p>
        Cuando el Comercio utilice funciones de comunicación por WhatsApp u otros Canales de
        Terceros, acepta que:
      </p>
      <ul>
        <li>Debe contar con autorización o base jurídica válida para comunicarse con cada destinatario.</li>
        <li>Debe proporcionar información clara, respetuosa, veraz y no engañosa.</li>
        <li>
          No puede enviar comunicaciones masivas no solicitadas, contenido ilícito, amenazas,
          hostigamiento, contenido discriminatorio ni prácticas de cobranza abusiva.
        </li>
        <li>Debe respetar las políticas de WhatsApp, Meta y cualquier proveedor tercero aplicable.</li>
        <li>Es responsable por los textos, montos, enlaces y demás contenidos que envíe a sus clientes.</li>
      </ul>
      <p>
        Sevenz no controla las políticas, disponibilidad o decisiones de WhatsApp, Meta u otros
        Canales de Terceros; su suspensión o falla no genera responsabilidad para Sevenz.
      </p>

      <h2>7. Comunicaciones de Sevenz al Comercio</h2>
      <p>
        Al crear una cuenta, el Comercio acepta que Sevenz podrá enviarle comunicaciones
        relacionadas con el uso de la Plataforma, mediante correo electrónico, WhatsApp u otros
        canales que el Comercio haya proporcionado, incluyendo:
      </p>
      <ul>
        <li>
          <strong>Notificaciones operativas y transaccionales</strong>: alertas de saldo,
          transacciones registradas, abonos recibidos, pedidos recibidos, avisos de inventario,
          errores de sincronización, cambios de tasa de cambio y avisos de seguridad de la cuenta.
        </li>
        <li>
          <strong>Comunicaciones de producto</strong>: tutoriales, recomendaciones de uso,
          actualizaciones de funcionalidades y encuestas de satisfacción.
        </li>
        <li>
          <strong>Comunicaciones comerciales</strong>: promociones, invitaciones a nuevos planes o
          funciones, y contenido informativo sobre gestión de crédito y cobranza.
        </li>
      </ul>
      {/* v0.6.0: the weekly message became the business summary plus account notices.
          Paragraph approved by the owner on 2026-11-12 («Sí, apruébalas»). */}
      <p>
        El <strong>resumen semanal del negocio por WhatsApp</strong> —cobros pendientes, plazos
        vencidos y por vencer, ventas de la semana, y productos o pedidos que requieren atención—
        y los avisos de la cuenta son una excepción a lo anterior: aunque su contenido es
        operativo, solo se envían si el Comercio lo aceptó, y puede desactivarlos cuando quiera
        desde <em>Mi negocio</em>. Al desactivarlos deja de recibirlos y no se ve afectado ningún
        otro aspecto del servicio.
      </p>
      <p>
        Las demás comunicaciones operativas y transaccionales son necesarias para el
        funcionamiento del servicio y no pueden desactivarse mientras la cuenta esté activa. Las comunicaciones de
        producto y comerciales podrán desactivarse en cualquier momento desde la configuración de
        la cuenta o solicitándolo a{" "}
        <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>, sin que ello afecte el uso
        de las funcionalidades esenciales de la Plataforma.
      </p>
      <p>
        Cuando estas comunicaciones se envíen por WhatsApp, Sevenz observará adicionalmente las
        políticas de uso y opt-in para mensajería comercial de WhatsApp/Meta, independientemente de
        lo dispuesto en este documento.
      </p>

      <h2>7 bis. Comunicaciones de Sevenz al Cliente Final</h2>
      <p>
        Sevenz puede enviar avisos por WhatsApp al Cliente Final sobre su saldo con un Comercio.
        Estos mensajes <strong>los envía Sevenz desde su propio número</strong>, con plantillas
        propias aprobadas por WhatsApp/Meta, y no son mensajes del Comercio: el Comercio no escribe
        su texto, no decide a quién salen ni cuándo.
      </p>
      <ul>
        <li>
          <strong>Solo se envían con el permiso del Cliente Final.</strong> Puede darlo él mismo,
          desde el link de saldo que el Comercio le compartió o al hacer un pedido desde el link
          de catálogo; o puede declararlo el Comercio cuando se lo pide en persona —al registrarle
          una transacción, al subir su libreta o desde su ficha—. En ese caso el Comercio afirma
          que se lo preguntó y que el Cliente Final dijo que sí, y responde de que sea cierto. Que
          el Comercio haya registrado su número no equivale a ese permiso.
        </li>
        <li>
          El permiso queda asociado al número de WhatsApp,{" "}
          <strong>no a un Comercio concreto</strong>: vale para todos los negocios en los que esa
          persona tenga cuenta en Sevenz. Por la misma razón, desactivarlos los apaga en todos.
        </li>
        <li>
          El Cliente Final puede desactivarlos en cualquier momento desde su link de saldo, sin
          intervención del Comercio y sin dar explicaciones. También puede pedírselo al Comercio,
          que los apaga desde su ficha.
        </li>
        <li>
          Su contenido se limita a lo que el Comercio ya registró —el monto, la cuota y su fecha
          de pago acordada, y el nombre del negocio— y a un enlace para ver el saldo. Cuando una
          cuota lleva 7 o 15 días vencida, Sevenz puede enviar un recordatorio de pago que
          advierte que el Comercio puede marcar al cliente como mala paga y dejar de fiarle. No
          incluyen publicidad ni contenido redactado por el Comercio.
        </li>
        <li>
          Sevenz no solicita por este medio códigos, contraseñas ni pagos, y nunca lo hará. Todos
          sus mensajes lo advierten en el pie.
        </li>
      </ul>
      <p>
        El Comercio sigue siendo responsable de la exactitud de los saldos y las fechas que
        registra, que es lo que estos avisos comunican. Sevenz es responsable del texto de las
        plantillas, del canal y de respetar el permiso y su retiro.
      </p>

      <h2>8. Uso aceptable y prohibiciones</h2>
      <p>El Usuario se obliga a no utilizar Sevenz para:</p>
      <ul>
        <li>Registrar datos falsos, suplantar a terceros o atribuir deudas inexistentes.</li>
        <li>Acceder a cuentas, datos o sistemas sin autorización.</li>
        <li>Realizar actividades fraudulentas, ilegales o que vulneren derechos de terceros.</li>
        <li>Enviar mensajes de cobro ofensivos, amenazantes, intimidatorios o desproporcionados.</li>
        <li>
          Vulnerar la privacidad, el honor, la intimidad o los derechos de imagen o autor de
          terceros.
        </li>
        <li>
          Registrar datos sensibles innecesarios (salud, biométricos, orientación sexual, creencias
          religiosas, afiliación política, datos de menores) sin justificación legal y
          autorización válida.
        </li>
        <li>
          Usar la Plataforma para reportar personas en centrales de riesgo o listas de morosos sin
          cumplir la legislación aplicable.
        </li>
        <li>Interferir con la seguridad o funcionamiento de la Plataforma.</li>
        <li>Copiar, descompilar, revender o explotar comercialmente la Plataforma sin autorización escrita.</li>
        <li>Usar bots, scrapers o automatizaciones no autorizadas para extraer información.</li>
        <li>Eludir límites técnicos, controles de seguridad o mecanismos de autenticación.</li>
      </ul>
      <p>
        Sevenz podrá suspender, restringir o cancelar cuentas que incumplan estos Términos, sin
        perjuicio de las acciones legales que correspondan.
      </p>

      <h2>9. Planes, pagos, renovaciones y cancelación</h2>
      <p>
        Toda cuenta nueva empieza con un <strong>periodo de prueba gratuito de tres (3)
        meses</strong>, contado desde la fecha de registro y que termina al final de ese día en
        la hora del país del Comercio. Al terminar la prueba, el plan de pago cuesta{" "}
        <strong>{formatUsd(OFFER.monthlyPriceUsd)} USD al mes</strong>, el mismo precio para todos
        los Comercios. Cualquier cambio de ese precio será anunciado con anticipación, indicando
        precio, moneda, impuestos aplicables, periodicidad y condiciones de cancelación,{" "}
        <strong>antes</strong> de que el Usuario deba pagar.
      </p>
      <p>
        Sevenz puede, además, extender o acordar otro periodo de prueba con un Comercio
        concreto, indicándole desde el inicio el precio y la periodicidad que aplicarán cuando
        la prueba termine.
      </p>
      <p>
        Si el periodo de prueba termina sin que el Comercio haya contratado un plan, o pasan
        cinco (5) días desde el vencimiento de un periodo pagado sin que se haya registrado su
        pago, la cuenta pasa <strong>automáticamente a solo lectura</strong>: el Comercio puede
        seguir consultando sus saldos y su historial, y los enlaces que compartió con sus
        clientes siguen funcionando, pero no puede registrar ventas, fiados, abonos, clientes,
        productos ni pedidos. Los datos no se borran por ese motivo, y la cuenta vuelve a
        funcionar completa en cuanto se contrata el plan o se registra el pago.
      </p>
      <p>Si en el futuro se activan suscripciones pagas:</p>
      <ul>
        <li>Podrán renovarse automáticamente al final de cada período contratado, salvo indicación contraria.</li>
        <li>
          El Usuario podrá cancelar la renovación futura desde su cuenta o escribiendo a{" "}
          <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>.
        </li>
        <li>
          La cancelación evita cobros futuros, pero no genera necesariamente reembolso de períodos
          ya iniciados, salvo que la ley aplicable exija lo contrario.
        </li>
        <li>
          Ante la falta de pago, Sevenz podrá pasar la cuenta a{" "}
          <strong>solo lectura</strong>: el Comercio conserva el acceso a sus saldos y a su
          historial, y el link de saldo que compartió con sus clientes sigue funcionando, pero no
          podrá registrar nuevas transacciones hasta regularizar su situación.{" "}
          <strong>Los datos no se borran por este motivo</strong> (ver Sección 7 de la{" "}
          <Link href="/politica-de-privacidad">Política de Privacidad</Link>).
        </li>
        <li>
          Para consumidores en Colombia, Sevenz respetará los derechos irrenunciables de
          información, reclamación, retracto y protección al consumidor que resulten aplicables
          conforme al Estatuto del Consumidor.
        </li>
      </ul>

      <h2>10. Tratamiento de datos personales</h2>
      <p>
        Sevenz tratará los datos personales de los Usuarios conforme a su{" "}
        <Link href="/politica-de-privacidad">Política de Privacidad</Link>.
      </p>
      <ul>
        <li>
          El Comercio normalmente actúa como responsable de los datos personales de sus Clientes
          Finales, al decidir qué información recolecta y con qué finalidad.
        </li>
        <li>
          Sevenz puede actuar como encargado o proveedor tecnológico respecto de los datos que el
          Comercio cargue en la Plataforma.
        </li>
        <li>
          <strong>
            Hay una excepción, y es la de los avisos de la Sección 7 bis: ahí Sevenz actúa como
            responsable
          </strong>
          . La razón es la que distingue una figura de la otra. Un encargado trata datos siguiendo
          instrucciones de otro; en esos avisos es Sevenz quien decide la finalidad y los medios —
          escribe el texto, elige el canal, fija cuándo sale y guarda la constancia del permiso
          del Cliente Final—, sin que el Comercio se lo indique. El Comercio no decide nada de eso:
          solo puede declarar el permiso que el Cliente Final le dio en persona, y apagar los avisos
          cuando este se lo pide.
        </li>
        <li>
          Las dos cosas conviven sobre la misma persona y no se contradicen. El Comercio sigue
          siendo responsable de los datos que registró —quién es el cliente, cuánto debe, qué fecha
          acordaron—, y Sevenz es responsable de haber decidido escribirle, del texto que le
          escribe y de respetar su permiso y su retiro. Cada uno responde de lo que decidió.
        </li>
        <li>
          El Comercio autoriza a Sevenz a tratar los datos estrictamente necesarios para prestar,
          mantener, proteger y mejorar la Plataforma, prevenir fraude y cumplir obligaciones
          legales.
        </li>
        <li>
          Sevenz utiliza proveedores tecnológicos de terceros (infraestructura en la nube,
          procesamiento mediante inteligencia artificial, y servicios de mensajería)
          para operar la Plataforma. La lista de proveedores podrá actualizarse conforme evolucione
          el producto.
        </li>
      </ul>
      <p>
        En Colombia, la Ley 1581 de 2012 regula el tratamiento de datos personales; la
        Superintendencia de Industria y Comercio es la autoridad competente. En Venezuela no existe
        actualmente una ley general equivalente, aunque la Constitución reconoce el derecho de
        acceso, conocimiento y corrección de datos en registros públicos o privados.
      </p>
      <p>
        Nada en estos Términos autoriza al Comercio a recolectar o utilizar datos personales sin
        cumplir sus propias obligaciones legales frente a sus clientes.
      </p>

      <h2>11. Solicitudes de titulares y corrección de saldos</h2>
      <p>
        Los Clientes Finales podrán solicitar al Comercio la consulta, actualización, corrección o
        aclaración de la información registrada sobre ellos. El Comercio es el primer responsable
        de atender estas solicitudes.
      </p>
      <p>
        Sevenz podrá brindar herramientas técnicas para facilitar correcciones, pero no está
        obligado a resolver controversias comerciales entre un Comercio y su Cliente Final.
        Cualquier persona que considere que su información se usa indebidamente puede escribir a{" "}
        <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a> indicando su nombre, medio
        de contacto, Comercio involucrado, descripción de la solicitud y soportes disponibles.
      </p>

      <h2>12. Propiedad intelectual</h2>
      <p>
        La Plataforma, su software, interfaz, diseño, marca, logotipos, textos, bases de datos y
        funcionalidades están protegidos por normas de propiedad intelectual.
      </p>
      <p>
        Sevenz otorga al Usuario una licencia limitada, personal, revocable, no exclusiva e
        intransferible para utilizar la Plataforma únicamente durante la vigencia de su cuenta y
        conforme a estos Términos.
      </p>
      <p>
        El Comercio conserva los derechos sobre su Contenido del Comercio. Al cargarlo, otorga a
        Sevenz una autorización limitada para alojarlo, procesarlo y mostrarlo únicamente en la
        medida necesaria para operar la Plataforma.
      </p>

      <h2>13. Disponibilidad, seguridad y respaldo</h2>
      <p>
        Sevenz procurará mantener la Plataforma disponible mediante medidas técnicas razonables,
        pero no garantiza disponibilidad ininterrumpida, funcionamiento libre de errores, ni
        entrega efectiva de mensajes a través de servicios de terceros.
      </p>
      <p>
        El Comercio debe conservar sus propios soportes comerciales, contables y probatorios.
        Sevenz no reemplaza obligaciones legales, tributarias o contables del Comercio.
      </p>
      <p>
        Las tasas de cambio que muestra la Plataforma son de referencia: provienen de fuentes
        públicas (Banco Central de Venezuela, vía proveedores externos), salvo el precio del USDT,
        que es el del mercado P2P de Binance y no una tasa oficial. Sevenz no fija tasas ni está
        afiliado a ninguna entidad gubernamental.
      </p>

      <h2>14. Limitación de responsabilidad</h2>
      <p>En la máxima medida permitida por la ley, Sevenz no será responsable por:</p>
      <ul>
        <li>Saldos incorrectos, deudas inexistentes o errores de digitación ingresados por el Comercio.</li>
        <li>Conflictos entre un Comercio y sus Clientes Finales.</li>
        <li>Falta de pago, insolvencia o incumplimiento de Clientes Finales.</li>
        <li>Suspensiones o fallas de WhatsApp, Meta u otros Canales de Terceros.</li>
        <li>Daños por uso indebido de credenciales.</li>
        <li>Errores, retrasos o cambios en las tasas de cambio publicadas por terceros.</li>
        <li>Precios, existencias o Pedidos registrados o publicados por el Comercio.</li>
        <li>Decisiones tomadas a partir del resumen orientativo de la Sección 5 ter.</li>
        <li>Lucro cesante, pérdida de oportunidad o daños indirectos, salvo norma imperativa en contrario.</li>
      </ul>
      <p>
        Nada de esto limita derechos que no puedan limitarse legalmente, incluidos derechos de
        consumidores.
      </p>

      <h2>15. Indemnidad</h2>
      <p>
        El Comercio se obliga a defender e indemnizar a Sevenz frente a reclamaciones derivadas de:
        datos ingresados sin autorización o en violación de la ley; comunicaciones enviadas a sus
        Clientes Finales; cobros indebidos o disputas comerciales; incumplimiento de estos
        Términos; o uso fraudulento de la Plataforma.
      </p>

      <h2>16. Suspensión y terminación</h2>
      <p>
        El Usuario puede cancelar su cuenta en cualquier momento desde la Plataforma o escribiendo
        a <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>. Sevenz podrá suspender el
        acceso ante fraude, riesgo de seguridad, incumplimiento de estos Términos o requerimiento de
        autoridad competente. Además, la cuenta pasa a solo lectura de forma automática en los
        casos descritos en la sección 9.
      </p>
      <p>
        Tras la terminación, Sevenz podrá conservar cierta información por el tiempo necesario para
        cumplir obligaciones legales o resolver disputas. Antes de cancelar, el Comercio deberá
        exportar o solicitar copia de la información que requiera conservar.
      </p>

      <h2>17. Modificaciones</h2>
      <p>
        Sevenz podrá actualizar estos Términos cuando sea necesario. Cuando el cambio sea
        sustancial, se informará mediante la Plataforma o correo electrónico antes de su entrada en
        vigor. El uso continuado después de esa fecha constituye aceptación de los nuevos Términos.
      </p>

      <h2>18. Ley aplicable y resolución de controversias</h2>
      <p>
        Mientras se constituye la entidad legal definitiva, estos Términos se interpretarán de
        buena fe conforme a los principios generales de protección al consumidor y protección de
        datos aplicables en Colombia y Venezuela, según el país de residencia del Usuario. Esta
        cláusula será actualizada una vez formalizada la entidad operadora, indicando la ley
        aplicable definitiva.
      </p>
      <p>
        Las partes procurarán resolver cualquier controversia mediante comunicación directa a{" "}
        <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a> durante al menos quince (15)
        días hábiles antes de acudir a autoridades administrativas o judiciales competentes. Los
        consumidores conservan los derechos y mecanismos de reclamación que la ley les reconozca.
      </p>

      <h2>19. Contacto</h2>
      <p>Para preguntas, solicitudes o reclamos relacionados con Sevenz:</p>
      <ul>
        <li>
          Correo electrónico: <a href="mailto:sevenz.mvp@gmail.com">sevenz.mvp@gmail.com</a>
        </li>
        <li>+57 323 813 0265</li>
      </ul>

      <p className="mt-10! text-sm italic">
        Este documento no constituye asesoría legal. Antes de activar cobros, suscripciones,
        reportes crediticios o campañas masivas de mensajería, se recomienda revisión por un
        abogado en Colombia y, si Sevenz opera o factura en Venezuela, asesoría legal venezolana
        adicional.
      </p>
    </LegalLayout>
  );
}
