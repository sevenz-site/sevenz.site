// Los temas de la guía, escritos una sola vez.
//
// El índice y la página de cada tema salen de aquí, así que no pueden
// separarse: si mañana cambia un paso, cambia en los dos sitios a la vez.
//
// En los textos, `[[Agregar fiado]]` marca un botón o un campo tal como se lee
// en pantalla. Se guarda así, y no como JSX, para que este archivo siga siendo
// datos: se puede recorrer, buscar y contar sin renderizar nada.
//
// Rewritten against the app as it is on 2026-11-03 (owner's request: «no veo
// la sección de catálogo ni reportes»). Every label below was READ off the dev
// app, step by step, with the demo business — not carried over from the old
// guide, which still described the payment form before it became its own
// screen, and the share button as «Mensaje copiado», which is only the desktop
// fallback. Slugs of the old topics are kept so links already indexed by
// Google keep working, even where the title changed.
//
// v0.20.0 (2026-12-18): the sale's product step is a list whose rows add to the cart at a tap,
// «Fiado o venta» is «Venta», the ways of paying start with none chosen, a client's buttons are
// «Abonar» and «Vender», and topic 26 (push notices) is
// new. Every label changed that day was read off the release's dev server with the demo
// business; what could not be seen there says so in a comment beside it.
//
// `imagen` is a capture in `public/ayuda/<slug>/<n>.webp`, taken by
// `dashboard/scripts/ayuda/temas/*.mjs` on a 375px phone with a ring on the control
// the step talks about. A step without one is a step that could not be
// captured, and says why in a comment next to it.

export type Grupo = "diario" | "ocasional" | "una-vez";

export const GRUPOS: { id: Grupo; label: string }[] = [
  { id: "diario", label: "Todos los días" },
  { id: "ocasional", label: "De vez en cuando" },
  { id: "una-vez", label: "Una vez, o casi" },
];

export type Paso = { texto: string; pista?: string; imagen?: string };
export type Nota = { titulo: string; texto: string; cuidado?: boolean };

export type Tema = {
  slug: string;
  numero: number;
  grupo: Grupo;
  titulo: string;
  resumen: string;
  // Search-results description, only where `resumen` is too short to say what
  // the page is: under ~70 characters Google usually rewrites the snippet with
  // whatever text it picks from the page. Never shown on the page itself, so
  // it can name Sevenz and the search terms without reading oddly. Every claim
  // in it must be in the topic's own steps. Falls back to `resumen`.
  descripcion?: string;
  pasos: Paso[];
  cierre?: string[];
  notas: Nota[];
};

export const TEMAS: Tema[] = [
  {
    // Slug of the old «Registrar un fiado», kept for its inbound links.
    slug: "registrar-un-fiado",
    numero: 1,
    grupo: "diario",
    titulo: "Registrar una venta o un fiado",
    resumen:
      "Una venta de contado y un fiado se registran igual: eliges lo que se lleva, dices cuánto te paga ahora y, al final, de quién es. Si el cliente es nuevo, lo creas en ese último paso.",
    pasos: [
      { texto: "Pulsa [[Registrar]], el botón oscuro de abajo a la derecha.", imagen: "registrar-un-fiado/1" },
      {
        // «Fiado o venta» until v0.20.0 (owner's request of 2026-12-17).
        texto: "Elige [[Venta]].",
        pista: "[[Nuevo cliente]] es para darlo de alta sin venderle nada, y [[Abono]] para anotar un pago de lo que ya debe.",
        imagen: "registrar-un-fiado/2",
      },
      {
        // v0.20.0: the product step is a list of rows under a header with the back arrow,
        // «Buscar producto» and «Crear». Tapping a row ADDS it and lands on the cart: the
        // quantity sheet with «Agregar», the «Ver carrito» step and «Agregar más productos» are
        // gone from this walk, and «Omitir» became «Continuar sin producto», at the bottom.
        // v0.7.0 (CT-175): the step pages by ten and filters by category.
        texto: "En [[1/4 Producto]], toca lo que se lleva: con ese toque entra al carrito.",
        pista: "Arriba tienes [[Buscar producto]] y, debajo, tus categorías: con un toque ves solo esos productos. Salen de 10 en 10; abajo pasas de página con [[Siguiente]]. Si el producto no está en tu catálogo, pulsa [[Crear]], arriba a la derecha, y lo creas ahí mismo. Y si no quieres crearlo, pulsa [[Continuar sin producto]], abajo, y escribe solo el monto.",
        imagen: "registrar-un-fiado/3",
      },
      {
        // The stepper's buttons carry no visible word (their names are for screen readers), so
        // the step describes them. The line's menu was opened on the release server: «Ver
        // producto», «Editar producto», «Eliminar de carrito».
        texto: "En [[2/4 Carrito]], cambia la cantidad con los botones de más y de menos, o escríbela en el número.",
        pista: "Con una sola unidad, el botón de menos es una papelera: quita el producto del carrito. En los tres puntos de cada producto tienes [[Ver producto]], [[Editar producto]] y [[Eliminar de carrito]].",
        imagen: "registrar-un-fiado/4",
      },
      {
        // The header's search works from the cart. Typed on the release server: «arros»,
        // «blanco arroz» and «arroces» all found «Arroz blanco 1 kg» (dashboard
        // lib/search/forgiving.ts).
        texto: "Para sumar otro producto, escríbelo arriba, en [[Buscar producto]], y tócalo.",
        pista: "No hace falta volver atrás: el buscador funciona desde el carrito. Lo encuentra aunque lo escribas con un error, en plural o con las palabras en otro orden: «arros» encuentra el arroz.",
        imagen: "registrar-un-fiado/5",
      },
      {
        texto: "Revisa el total, abajo, y pulsa [[Ir a pago]].",
        imagen: "registrar-un-fiado/6",
      },
      {
        // v0.19.0 (2026-12-13): the payment step is a PAGE. A sale in one currency has no card
        // with «Pagar» and no sheet any more: «3/4 Registrar pago» is the form itself and ends
        // in «Continuar», and the screen that summed up what was left owing is gone. The topic
        // went from 19 steps to 18. Every label below was read off the release's screens that
        // day; the cards with «Pagar» survive only when the sale mixes currencies (see the notes).
        // v0.20.0 (owner's rule of 2026-12-17): the three ways of paying start with NONE chosen
        // and one is required. The total moved to the foot, beside «Continuar». Pressed with
        // nothing chosen on the release server: «Selecciona cómo paga.».
        texto: "En [[3/4 Registrar pago]], elige en [[¿Cómo paga?]] cómo te paga. Si te paga todo ahora, elige [[De contado]]: el monto ya viene escrito.",
        pista: "Ninguna opción viene marcada: si no eliges una, la app te dice [[Selecciona cómo paga.]] y no te deja seguir. El monto está en bolívares. Si te paga en otra moneda, toca [[Bolívares]], al lado del monto, y cámbiala; debajo, en [[Equivalencia]], ves lo que va a quedar guardado.",
        imagen: "registrar-un-fiado/7",
      },
      {
        // v0.10.0 (migration 214). It only shows when something is paid now. Since v0.14.0 it
        // opens empty on «Seleccionar opción» and is required, and «Otro» closes both lists
        // (owner's request of 2026-11-26, dashboard lib/payments/methods.ts). v0.13.0 added
        // «Biopago» to the Venezuelan list. v0.19.0: the list is alphabetical, with «Otro»
        // still last, and has «Cashea».
        texto: "En [[Método de pago]] elige cómo te pagó.",
        pista: "Es obligatorio: si no eliges uno, la app te lo pide y no te deja seguir. Por ejemplo [[Pago móvil]], [[Efectivo]], [[Punto]], [[Biopago]] o [[Cashea]]. Van en orden alfabético; si el tuyo no está, elige [[Otro]], que es el último.",
        imagen: "registrar-un-fiado/8",
      },
      {
        texto: "Si se lo lleva fiado, elige [[Fiado o crédito]].",
        // v0.16.0 (CT-186): the third chip. Its flow is topic 23.
        pista: "La tercera opción, [[Apartado]], es para guardarle los productos hasta que termine de pagar. Tiene su propio tema en esta guía.",
        imagen: "registrar-un-fiado/9",
      },
      {
        // v0.23.0 (dashboard 9f48573d, owner's request of 2026-12-27): with «Fiado o crédito»
        // chosen the field reads «Abono»; it said «Monto» until then. Typing the whole total
        // lights «De contado» and the label goes back to «Monto»: both read off the dev screen on
        // 2026-12-27. Pictures 9 to 11 re-taken that day.
        texto: "En [[Abono]] escribe lo que te entrega ahora. Si no te entrega nada, déjalo en blanco.",
        pista: "Lo que no pague ahora es lo que queda fiado. Si te entrega algo, debajo sale [[Método de pago]] para que digas cómo te lo dio. Si escribes el total completo, la venta pasa a [[De contado]].",
        imagen: "registrar-un-fiado/10",
      },
      {
        texto: "Elige el [[Plazo de pago]] que acordaron y, si va por partes, las [[Cuotas]].",
        pista: "Si acordaron unos días que no están en la lista, elige [[Otro plazo…]] y escríbelos.",
        imagen: "registrar-un-fiado/11",
      },
      {
        // v0.19.0 (owner's request of 2026-12-11): the table of cuotas has a date input per
        // cuota. It shows with two cuotas or more and a term. The picture moves no date.
        texto: "Si va por cuotas, debajo sale una tabla con el monto de cada una y, en [[Vence]], su fecha. Si acordaron otro día, toca la fecha y cámbiala.",
        pista: "Si mueves la última, la app te dice en cuántos días queda el plazo. Con [[Restablecer fechas]] vuelven las que calculó la app.",
        imagen: "registrar-un-fiado/12",
      },
      {
        texto: "Si quieres, adjunta una [[Foto (opcional)]] y una [[Descripción (opcional)]]. Pulsa [[Continuar]].",
        imagen: "registrar-un-fiado/13",
      },
      {
        // v0.19.0: «Correo (opcional)» is new among the fields of a client created here.
        texto: "En [[4/4 Información del cliente]], escribe su nombre o su cédula en [[Buscar cliente]].",
        // v0.20.0: «Buscar cliente» is in the header, beside the arrow. «Finalizar sin cliente»
        // was read on a sale paid in full with no client chosen.
        pista: "Si no existe todavía, llena ahí mismo [[Nombre del cliente]] y [[Documento]]. El [[WhatsApp (opcional)]] vale la pena: es por donde le vas a mandar su saldo. También puedes anotar su [[Correo (opcional)]] y su [[Dirección (opcional)]]. Si la venta es de contado y no quieres anotar de quién es, pulsa [[Finalizar sin cliente]].",
        imagen: "registrar-un-fiado/14",
      },
      { texto: "Tócalo cuando aparezca.", imagen: "registrar-un-fiado/15" },
      {
        texto:
          "Marca la casilla de que acepta recibir avisos de su saldo por WhatsApp solo si se lo preguntaste y te dijo que sí.",
        pista:
          "Si ya te dio permiso antes, la casilla no sale. Y si quieres quitárselos, es en su ficha, en el menú de los tres puntos › [[Notificaciones]].",
        imagen: "registrar-un-fiado/16",
      },
      { texto: "Pulsa [[Finalizar]], que lleva el nombre de tu cliente.", imagen: "registrar-un-fiado/17" },
      {
        texto: "Listo. Con [[Compartir]] le mandas el resumen de la compra como imagen.",
        imagen: "registrar-un-fiado/18",
      },
    ],
    notas: [
      {
        // v0.19.0 (owner's requests of 2026-12-11). Read again on the v0.20.0 release server
        // (2026-12-18): the browser's back went from «Registrar pago» to the cart with the cart
        // intact; the arrow went from the cart to the list, which then shows «Ver carrito»;
        // «Cancelar» shows on the payment and client steps (the cart's header holds the search
        // and «Crear» instead). No picture: it is a behaviour of every step.
        titulo: "Volver un paso, o cancelar la venta",
        texto:
          "La flecha de arriba y el botón de atrás de tu teléfono te devuelven un paso, sin perder el carrito. Si vuelves a la lista de productos, abajo sale [[Ver carrito]] para regresar a él. Para salir del todo, pulsa [[Cancelar]], arriba a la derecha, que sale desde el paso del pago en adelante. La app pregunta [[¿Cancelar esta venta?]]: con [[Cancelar venta]] se pierden los productos del carrito y los pagos que anotaste, y con [[Seguir con la venta]] vuelves a donde estabas.",
      },
      {
        // v0.19.0: the cards with «Pagar» are only for a cart in two currencies, which gets a
        // fifth step. Read again on 2026-12-18 (Arroz in dollars, Aceite de oliva in euros):
        // «3/5 Pago», one card per currency, then «4/5 Registrar pago · Pago 1 de 2».
        // No picture: the steps above walk a sale in one currency.
        titulo: "Si la venta mezcla dólares y euros",
        texto:
          "La venta pasa a tener cinco pasos. En [[3/5 Pago]] sale una tarjeta por moneda: pulsa [[Pagar]] en cada una y registra su pago, de contado o fiado. Cada moneda lleva el suyo y nunca se suman entre ellas.",
      },
      {
        // v0.20.0. Read on 2026-12-18 on a demo product priced in both currencies: the sheet
        // opens with dollars chosen, and the cart line's menu gains «Cambiar moneda». No picture:
        // it only comes up for a product with two prices.
        titulo: "Si un producto tiene precio en dólares y en euros",
        texto:
          "Al tocarlo, la app pregunta [[Selecciona moneda]]: elige [[Paga en USD]] o [[Paga en EURO]] y pulsa [[Continuar]]. Si te equivocaste, en el carrito abre los tres puntos de ese producto y elige [[Cambiar moneda]].",
      },
      {
        // v0.20.1 (owner's request of 2026-12-18, dashboard migration 278): each business chooses
        // two or three decimals, two from the start. It replaces «three for everybody», which
        // lasted one day. Bolívares four (2026-11-17); pesos two.
        titulo: "Dos o tres decimales en dólares y en euros",
        texto:
          "Los montos van con dos decimales, como $13,12. Si vendes cosas de centavos, en [[Mi negocio]], en [[Tasa y decimales]], puedes elegir tres, como $13,120. Se aplica a toda la app y también a lo que ve tu cliente. Los bolívares llevan cuatro y los pesos, dos.",
      },
      {
        titulo: "El plazo no es un adorno",
        texto:
          "Es de donde sale el puntaje del cliente. Sin plazo, la app no tiene cómo saber si te pagó tarde o a tiempo.",
      },
      {
        titulo: "Escribir en bolívares no guarda la deuda en bolívares",
        texto:
          "Los bolívares son una forma de escribir el monto, no una cuenta aparte. La deuda queda en la moneda del producto, que es lo que no se devalúa. Los bolívares que escribiste quedan anotados tal cual, y los ves en el detalle.",
      },
      {
        titulo: "Lo que te paga ahora no es un fiado aparte",
        texto:
          "Si te entrega algo en el momento, la app lo anota como cobrado y deja a deber solo el resto. Una compra de 8.000 con 3.000 entregados deja una deuda de 5.000, no de 8.000.",
      },
      {
        // v0.10.0 (migration 214): the method is shown on the detail of the sale and of each
        // abono, and feeds the «Métodos de pago» block of Reportes. Read off the dev app.
        titulo: "El método de pago queda anotado",
        texto:
          "Lo ves después en el detalle de la venta y de cada abono, en [[Método de pago]]. Con eso, Reportes te dice cuánto cobraste con cada uno.",
      },
      {
        // Step 2 of «Nuevo cliente», labels read off the dev app on 2026-11-17 (v0.10.0 put
        // «Continuar con venta» first and the bolívar equivalent under the field). A note and
        // not steps: no topic walks that screen.
        titulo: "Si el cliente ya te debía antes de usar Sevenz",
        texto:
          "Créalo con [[Registrar]] › [[Nuevo cliente]]. En [[Información de deuda]] escribes su [[Deuda antigua]], y debajo ves cuánto es en bolívares. [[Continuar con venta]] la guarda y abre una venta para ese cliente. [[Registrar y finalizar]] la guarda y te lleva a su ficha.",
      },
      {
        // No picture: it is a rule, not a control. Until 2026-12-11 this note explained the
        // «Aplicar tasa BCV prevista» checkbox, which the owner had removed that day.
        titulo: "La tasa con la que se hace la cuenta",
        texto:
          "La app usa siempre la última tasa que el BCV publicó. Cuando el BCV publica la del día siguiente (el viernes, la del lunes), el equivalente en bolívares pasa a calcularse con esa. No tienes que marcar nada.",
      },
    ],
  },
  {
    // v0.20.0 (2026-12-18): «Omitir» is «Continuar sin producto», at the bottom of the product
    // step, and the ways of paying start with none chosen. Pictures re-taken that day.
    // v0.13.0 (CT-183, «Omitir»). Captures by `dashboard/scripts/ayuda/temas/venta-sin-producto.mjs`,
    // read only: it stops on the payment step. The first two steps reuse the pictures of
    // «Registrar una venta o un fiado», which show the same two taps. Labels read off the dev
    // app on 2026-11-25; the last step again on 2026-12-13 (v0.19.0), when the payment step
    // became a page with no «Pagar» card in front of it.
    slug: "vender-sin-producto",
    numero: 2,
    grupo: "diario",
    titulo: "Vender sin elegir producto",
    resumen:
      "Para vender algo que no tienes en tu catálogo: una recarga, un servicio, algo suelto. Escribes el monto y, si quieres, qué fue.",
    descripcion:
      "Cómo registrar en Sevenz una venta sin elegir un producto del catálogo: el botón Continuar sin producto, el monto en dólares o en euros y una descripción opcional.",
    pasos: [
      { texto: "Pulsa [[Registrar]], el botón oscuro de abajo a la derecha.", imagen: "registrar-un-fiado/1" },
      { texto: "Elige [[Venta]].", imagen: "registrar-un-fiado/2" },
      {
        texto: "En [[1/4 Producto]], pulsa [[Continuar sin producto]], abajo.",
        pista: "Sale mientras no hayas agregado ningún producto.",
        imagen: "vender-sin-producto/1",
      },
      {
        texto: "En [[2/4 Monto]], escribe en [[Monto de la venta]] cuánto es, y elige la moneda al lado.",
        pista: "Dólares o euros; en Colombia, pesos. Debajo ves cuánto es en bolívares con la tasa de hoy.",
        imagen: "vender-sin-producto/2",
      },
      {
        texto: "Si una parte es en dólares y otra en euros, pulsa [[Agregar monto en Euro]] y escribe la otra.",
        pista: "Si empezaste en euros, el botón dice [[Agregar monto en Dólar]]. Las dos no se suman: cada moneda se cobra o se fía por separado.",
        imagen: "vender-sin-producto/3",
      },
      {
        texto: "Si quieres, escribe en [[Descripción (opcional)]] qué vendiste, y pulsa [[Continuar]].",
        pista: "Es el nombre con el que la venta sale en tu historial y en lo que ve tu cliente. Si la dejas en blanco, dice «Venta sin producto registrado».",
        imagen: "vender-sin-producto/4",
      },
      {
        texto: "En [[3/4 Registrar pago]] sigue como en cualquier venta: elige [[De contado]] o [[Fiado o crédito]], pulsa [[Continuar]] y, al final, di de quién es.",
        pista: "Ninguna de las dos viene marcada: elige una para seguir. En una venta sin producto no sale [[Apartado]].",
        imagen: "vender-sin-producto/5",
      },
    ],
    notas: [
      {
        titulo: "No toca tu inventario",
        texto: "Como no hay producto, no baja ninguna existencia, y en Reportes no entra en la ganancia: no hay costo que restar.",
      },
      {
        titulo: "Si es fiado, se cobra igual",
        texto: "Queda como cualquier fiado, en la moneda del monto, y tu cliente lo ve en su enlace con la descripción que escribiste.",
      },
    ],
  },
  {
    // v0.13.0 (CT-182). Captures by `dashboard/scripts/ayuda/temas/escaner.mjs`, which turns the
    // demo's switch on, puts one code on a product, and undoes both. The camera in step 4 is a
    // drawing made by the script (headless Chrome has no camera); the reads come from the gun's
    // path, a burst of keys ending in Enter. Labels read off the dev app on 2026-11-25.
    slug: "escanear-codigos-de-barras",
    numero: 3,
    grupo: "diario",
    titulo: "Escanear códigos de barras",
    resumen:
      "Con la cámara del teléfono o con una pistola lectora, para encontrar y vender tus productos sin buscarlos por su nombre.",
    descripcion:
      "Cómo activar los códigos de barras en Sevenz, poner el código a tus productos, escanear con la cámara del teléfono o con una pistola lectora y vender escaneando.",
    pasos: [
      {
        // On by default since v0.13.1 (migration 221, owner's request of 2026-11-26); until then it
        // came off and this step said to turn it on. Picture re-taken with it on.
        texto: "En [[Mi negocio]], toca [[Códigos de barras]]: [[Trabajar con códigos de barras]] viene activado.",
        pista: "Si no trabajas con códigos, apágalo: se van el botón de escanear y el campo del código, y la app sigue como siempre.",
        imagen: "escanear-codigos-de-barras/1",
      },
      {
        texto: "Ponle su código a cada producto: al crearlo o editarlo, en [[Código de barras (opcional)]], pulsa [[Escanear]] o escríbelo.",
        pista: "Con [[+ Agregar otro código]] un producto lleva varios: el mismo producto de dos marcas, o importado de dos países. Un código solo puede ser de un producto.",
        imagen: "escanear-codigos-de-barras/4",
      },
      {
        texto: "Para escanear, pulsa el botón redondo que sale encima de [[Registrar]].",
        pista: "Está en las pantallas donde está [[Registrar]].",
        imagen: "escanear-codigos-de-barras/2",
      },
      {
        texto: "Apunta al código, con el teléfono a un palmo.",
        pista: "Si está oscuro, enciende la linterna con el botón de arriba a la derecha. Si el código no se lee, pulsa [[Escribir el código]] y tecléalo.",
        imagen: "escanear-codigos-de-barras/3",
      },
      {
        texto: "Si el producto ya tiene ese código, elige qué hacer: [[Vender]], [[Editar producto]] o [[Ver ficha]].",
        imagen: "escanear-codigos-de-barras/5",
      },
      {
        // v0.20.0 (owner's request of 2026-12-17, dashboard components/barcode/scanner-provider.tsx):
        // outside Catálogo the sheet offers two doors. Both were pressed on the release server
        // on 2026-12-18: «Vender» opened the short sheet ending in «Guardar y vender», and
        // «Crear producto» the full flow with the code already in its field. From Catálogo
        // (v0.15.0) there is only «Crear producto»; that screen was not scanned on this run.
        // v0.23.0 (dashboard d7122c11): the sheet opens with the code, the name and the price, and
        // «Ver más» unfolds the rest. Seen by the owner on his phone in DEV on 2026-12-27: «Sale
        // corta con Ver más». The picture shows the choice of door, not the sheet, so it stays.
        texto: "Si ningún producto tiene ese código, elige [[Vender]] o [[Crear producto]].",
        pista: "[[Vender]] abre una hoja corta para crearlo y venderlo de una vez, con [[Guardar y vender]]: trae el código, el nombre y el precio, y el resto está en [[Ver más]]. [[Crear producto]] abre el producto completo, con todos sus pasos y el código ya puesto. Si escaneas desde [[Catálogo]], solo sale [[Crear producto]].",
        imagen: "escanear-codigos-de-barras/6",
      },
      {
        texto: "Dentro de una venta, cada vez que escaneas un producto se suma uno al carrito.",
        pista: "Escaneas dos veces, llevas dos. Si el código es nuevo, lo creas ahí y vuelves al carrito.",
        imagen: "escanear-codigos-de-barras/7",
      },
    ],
    notas: [
      {
        titulo: "Con una pistola lectora",
        texto:
          "Conéctala y escanea en cualquier pantalla donde esté [[Registrar]]: hace lo mismo que la cámara. En la computadora no hay botón de cámara, se escanea con la pistola.",
      },
      {
        titulo: "Tus montos están protegidos",
        texto: "Si la pistola lee un código mientras estás escribiendo un monto, ese número no se mete en el monto.",
      },
      {
        titulo: "Si lo apagas, tus códigos se guardan",
        texto: "Se esconden el botón y el campo, pero los códigos no se borran: vuelven cuando lo enciendes otra vez.",
      },
    ],
  },
  {
    slug: "registrar-un-abono",
    numero: 4,
    grupo: "diario",
    titulo: "Registrar un abono",
    resumen: "Cuando te pagan, sea todo o una parte.",
    descripcion:
      "Cómo anotar en Sevenz el pago de un cliente, todo o una parte, también en bolívares, y cómo se reparte entre sus fiados, empezando por el más viejo.",
    pasos: [
      {
        // «Agregar abono» until v0.20.0 (owner's request of 2026-12-17). The button beside it,
        // «Vender», was pressed on the release server: it opened a sale for that client.
        texto: "Entra al cliente y pulsa [[Abonar]].",
        pista: "También llegas desde [[Registrar]] › [[Abono]], eligiendo al cliente de la lista. Al lado, [[Vender]] abre una venta para ese cliente.",
        imagen: "registrar-un-abono/1",
      },
      {
        texto: "Escribe cuánto te pagó en [[¿Cuánto abona?]].",
        pista: "Debajo dice cuánto te debe en esa moneda. La app no te deja poner más: si te dio de más, es otra cuenta, no un abono.",
        imagen: "registrar-un-abono/2",
      },
      {
        texto: "Si te pagó en bolívares, toca la moneda y elige [[Bolívares]]: escribes los bolívares que te dio y la app los pasa a lo que te debe.",
        pista: "Si te debe en dólares y en euros, en ese mismo menú eliges de cuál de las dos cuentas te está pagando.",
        imagen: "registrar-un-abono/3",
      },
      {
        texto: "Mira [[Así se reparte el pago]]: cada fiado y cuánto le toca.",
        pista: "El dinero va primero al fiado más viejo.",
        imagen: "registrar-un-abono/4",
      },
      {
        // v0.10.0 (migration 214). Asked once for the whole payment, also when it is split
        // across several fiados. Since v0.14.0 it opens empty and is required, with «Otro» at
        // the end of the list (owner's request of 2026-11-26). It displaced «Pago móvil» by
        // default, which v0.13.0 had set on 2026-11-25.
        texto: "En [[Método de pago]] elige cómo te pagó.",
        pista: "Es obligatorio: si no eliges uno, la app no te deja guardar el abono. Si no está en la lista, elige [[Otro]]. Vale para el abono entero, aunque se reparta entre varios fiados.",
        imagen: "registrar-un-abono/5",
      },
      {
        // v0.12.0: the split abono got its description and photo (owner's request of 2026-11-22).
        // Its picture is number 10 so the ones after it keep their numbers.
        texto: "Si quieres, escribe una [[Descripción (opcional)]] y adjunta una [[Foto (opcional)]].",
        pista: "Valen para el abono entero: quedan anotadas en cada fiado que paga.",
        imagen: "registrar-un-abono/10",
      },
      {
        texto: "Si quieres repartirlo tú, pulsa [[Repartir manualmente]] y elige con [[Pagar]] el fiado que te está pagando.",
        imagen: "registrar-un-abono/6",
      },
      {
        texto: "Marca la casilla de los avisos por WhatsApp solo si tu cliente te dijo que sí.",
        pista: "Con su permiso, le llega el recibo de este abono.",
        imagen: "registrar-un-abono/7",
      },
      { texto: "Pulsa [[Pagar y finalizar]], que lleva el monto.", imagen: "registrar-un-abono/8" },
      { texto: "Listo. Con [[Compartir]] le mandas el comprobante.", imagen: "registrar-un-abono/9" },
    ],
    notas: [
      {
        titulo: "El saldo baja al instante",
        texto: "Para ti y para tu cliente, en el mismo segundo. No tienes que avisarle.",
      },
      {
        titulo: "Un abono siempre paga un fiado concreto",
        texto:
          "No cae en un saldo genérico: queda anotado contra el fiado al que fue. Por eso el detalle de cada fiado te dice cuánto le han abonado y cuánto le queda.",
      },
    ],
  },
  {
    slug: "atender-un-pedido",
    numero: 5,
    grupo: "diario",
    titulo: "Atender un pedido del catálogo",
    resumen:
      "Cuando un cliente te pide desde tu catálogo, el pedido te llega a la app. Lo revisas y lo registras como venta, de contado o fiado, o como apartado, sin escribir nada de nuevo.",
    pasos: [
      {
        texto: "En [[Inicio]], la tarjeta [[Pedidos]] te dice cuántos tienes sin atender. Tócala.",
        pista: "También te llega un aviso en [[Notificaciones]] cada vez que entra uno. Y si activaste los avisos en tu teléfono, te llega ahí al momento, aunque no tengas Sevenz abierto.",
        imagen: "atender-un-pedido/1",
      },
      { texto: "Toca el pedido.", imagen: "atender-un-pedido/2" },
      {
        texto: "Revisa quién lo pidió y qué. Si tienes dudas, [[Contactar vía WhatsApp]] le abre la conversación.",
        imagen: "atender-un-pedido/3",
      },
      { texto: "Pulsa [[Registrar pedido]].", imagen: "atender-un-pedido/4" },
      {
        texto: "En [[1/3 Confirmar pedido]] puedes ajustar la cantidad de cada producto.",
        pista: "Cada producto te dice cuántos tienes disponibles.",
        imagen: "atender-un-pedido/5",
      },
      {
        // v0.11.0 (CT-181): products the customer did not order join the sale here. Its picture
        // is number 14 so the ones after it keep their numbers; 13 is the success screen.
        texto: "Si tu cliente se lleva algo más, pulsa [[Agregar producto]] y elígelo de tu catálogo, o créalo ahí mismo.",
        pista: "Entra en la moneda del pedido y solo se suma a la venta: el pedido que ve tu cliente no cambia. Si eliges uno que ya estaba, suma a su cantidad.",
        imagen: "atender-un-pedido/14",
      },
      { texto: "Pulsa [[Confirmar y continuar]].", imagen: "atender-un-pedido/6" },
      {
        // v0.18.0 (CT-186): the payment of an order offers «Apartado» too.
        // v0.20.0: none of the three starts chosen, as in a sale (picture of 2026-12-18).
        texto: "En [[2/3 Pago]], en [[¿Cómo paga?]], elige [[De contado]], [[Fiado o crédito]] o [[Apartado]], igual que en una venta.",
        pista: "Ninguna viene marcada: tienes que elegir una para seguir.",
        imagen: "atender-un-pedido/7",
      },
      {
        // v0.10.0 (migration 214): the same field as in a sale.
        texto: "En [[Método de pago]] elige cómo te pagó.",
        // Since v0.14.0 empty and required, as in a sale (2026-11-26).
        pista: "Sale cuando te paga algo ahora, y es obligatorio. Si no está en la lista, elige [[Otro]].",
        imagen: "atender-un-pedido/8",
      },
      { texto: "Pulsa [[Pagar]].", imagen: "atender-un-pedido/9" },
      {
        texto: "En [[3/3 Información del cliente]], los datos ya vienen del pedido. Revísalos.",
        pista: "Si no lo encuentra entre tus clientes, Sevenz te lo dice, y lo crea con esos datos al terminar.",
        imagen: "atender-un-pedido/10",
      },
      {
        texto: "Marca la casilla de las notificaciones por WhatsApp solo si tu cliente te dijo que sí.",
        imagen: "atender-un-pedido/11",
      },
      { texto: "Pulsa [[Registrar y finalizar]].", imagen: "atender-un-pedido/12" },
      { texto: "Listo. El pedido queda registrado como venta. Si elegiste [[Apartado]], queda como apartado.", imagen: "atender-un-pedido/13" },
    ],
    notas: [],
  },
  {
    slug: "compartir-el-link-del-cliente",
    numero: 6,
    grupo: "diario",
    titulo: "Compartir el enlace del cliente",
    resumen:
      "El enlace es la mitad de Sevenz: tu cliente ve el mismo número que tú, sin instalar nada y sin crear cuenta.",
    pasos: [
      {
        texto: "Entra al cliente y pulsa [[Compartir saldo vía WhatsApp]].",
        pista: "Se abre WhatsApp con su número y el mensaje ya escrito: su saldo y su enlace. Solo te queda enviarlo. Si no tiene WhatsApp guardado, la app te lo pide antes.",
        imagen: "compartir-el-link-del-cliente/1",
      },
      {
        texto: "Para mandarlo por otro lado, abre el menú de los tres puntos y elige [[Compartir enlace]].",
        pista: "Se abren las opciones de compartir de tu teléfono, con el mismo mensaje. El enlace se crea la primera vez y después es siempre el mismo.",
        imagen: "compartir-el-link-del-cliente/2",
      },
      {
        texto: "Esto es lo que ve tu cliente al abrirlo: lo que debe en cada moneda, cada fiado y cada abono.",
        // v0.11.0 (CT-180): the calculator under the balances. Venezuelan businesses only.
        pista: "Si tu negocio está en Venezuela, debajo de su saldo tiene una [[Calculadora]]: con [[Calcular]] ve cuántos bolívares son sus dólares o euros a la tasa del día, y también en USDT.",
        imagen: "compartir-el-link-del-cliente/3",
      },
      {
        texto: "Cuando lo abre, te llega un aviso en [[Notificaciones]].",
        imagen: "compartir-el-link-del-cliente/4",
      },
      {
        texto: "También lo mandas desde cualquier transacción: tócala en el historial y pulsa [[Compartir]].",
        pista: "Es el mismo enlace de tu cliente, pero abre directo en esa transacción. No se crea uno nuevo.",
        imagen: "compartir-el-link-del-cliente/5",
      },
    ],
    cierre: [
      "Tu cliente solo ve lo suyo: no ve tus otros clientes, ni tus cuentas, ni cuánto vendes.",
    ],
    notas: [
      {
        // v0.16.0 (CT-186): `dashboard/components/public/tus-apartados.tsx`.
        titulo: "Si le apartaste algo",
        texto:
          "En su enlace también ve [[Tus apartados]]: cada uno con lo que abonó y lo que le falta para retirar. En Colombia se llaman planes separe.",
      },
      {
        titulo: "Mándaselo solo a él",
        texto:
          "Quien tenga el enlace puede abrirlo, sin clave. Adivinarlo no se puede — son 32 caracteres al azar — pero si se reenvía, quien lo reciba ve ese saldo. Hoy un enlace no se puede apagar.",
      },
    ],
  },
  {
    // Migration 185 (2026-11-03). What is offered follows the table at the top
    // of `dashboard/lib/returns/options.ts`: keep the two in step.
    slug: "registrar-una-devolucion",
    numero: 7,
    grupo: "ocasional",
    titulo: "Registrar una devolución",
    resumen: "Cuando te devuelven un producto, fiado o de contado.",
    descripcion:
      "Cómo registrar en Sevenz la devolución de un producto vendido fiado o de contado: eliges cuántas unidades te devuelven y ves cómo queda lo que te deben.",
    pasos: [
      {
        texto: "Abre el fiado o la venta de contado y toca los tres puntos del producto que te devolvieron.",
        pista: "Llegas desde el historial del cliente.",
        imagen: "registrar-una-devolucion/1",
      },
      { texto: "Pulsa [[Registrar devolución]].", imagen: "registrar-una-devolucion/2" },
      {
        texto: "Elige cuántas unidades te devuelve y revisa lo que va a pasar, incluido cómo queda lo que te deben.",
        pista: "Las líneas y los botones cambian solos si mueves las unidades.",
        imagen: "registrar-una-devolucion/3",
      },
      {
        // v0.10.0 (migration 214). Shown only when one of the buttons hands money back; it
        // opens on the one method the sale was paid with, or on «Efectivo» when there is none.
        texto: "Si le vas a devolver dinero, elige en [[¿Cómo le devolviste el dinero?]] por dónde se lo diste.",
        pista: "Solo sale cuando alguna de las opciones devuelve dinero. Viene con el método con que te pagó esa venta; si no te pagó nada al comprar, viene en [[Efectivo]].",
        imagen: "registrar-una-devolucion/4",
      },
      {
        texto: "Pulsa el botón de lo que vas a hacer.",
        pista: "Nada se guarda hasta que lo pulsas. Con la X cierras sin registrar.",
        imagen: "registrar-una-devolucion/5",
      },
      {
        texto: "Ahí ves en qué quedó todo.",
        // v0.10.0: the cash line names the method. Cash keeps «Efectivo devuelto».
        pista: "Si devolviste dinero, dice por dónde: por ejemplo, [[Devuelto por Pago móvil]].",
        imagen: "registrar-una-devolucion/6",
      },
      {
        texto: "En el fiado, el producto queda marcado y [[Total]] baja.",
        imagen: "registrar-una-devolucion/7",
      },
      {
        texto: "En el historial sale una fila [[Devolución]], que tu cliente también ve.",
        imagen: "registrar-una-devolucion/8",
      },
    ],
    notas: [
      {
        titulo: "No cuenta como dinero que entró",
        texto:
          "Una devolución no es un abono. Baja lo que te deben y vuelve el producto a tu inventario, pero no suma a tus cobros. En Reportes sale aparte, en Devoluciones.",
      },
      {
        titulo: "Qué hacer con el dinero que sobra",
        texto:
          "En un fiado, lo devuelto baja primero ese fiado y luego los otros de esa moneda, del más antiguo al más nuevo. Sobra dinero cuando lo devuelto es más que la deuda: si debe $10 y devuelve $15, sobran $5. Con eso eliges [[Registrar saldo a favor]] o [[Devolver]]. Lo que sobra nunca pasa de lo que el cliente te pagó: si no te había pagado nada, no sobra nada. En Reportes, [[Abonos]] baja si devuelves el dinero. Si no sobra nada, el botón dice [[Descontar]]: baja la deuda y no le entregas dinero.",
      },
      {
        titulo: "Si la venta fue de contado",
        texto:
          "Como ya estaba pagada, puedes devolver todo el dinero aunque te deba. Si debe $5 y devuelve $10, eliges entre abonar $5 y devolver $5, abonar $5 y dejar $5 a favor, o devolver los $10. Si debe $25, eliges entre abonar los $10 a su deuda o devolverlos. En Reportes, [[Ventas de contado]] solo baja si devuelves el dinero. En una venta sin cliente solo puedes devolver el dinero: si se lleva otro producto, registra después una venta nueva.",
      },
      {
        titulo: "Si se lleva otro producto a cambio",
        texto:
          "Registra el dinero como saldo a favor y luego la venta nueva. Si la fías, el saldo se descuenta solo. Si la cobras, marca [[Usar saldo a favor]] en el paso de pago y cobras la diferencia. Si te debía algo, lo devuelto baja primero esa deuda, y a favor le queda lo que sobre.",
      },
      {
        titulo: "Si fue un error",
        texto:
          "Abre la devolución y elimínala desde los tres puntos de arriba: la deuda vuelve y las unidades salen otra vez del inventario. Se restaura desde Notificaciones. Si su saldo a favor ya se usó, primero elimina la venta que lo gastó: la app te lleva a ella.",
      },
      {
        titulo: "Un fiado con devolución no se elimina",
        texto: "Primero elimina la devolución, y después el fiado o la venta.",
        cuidado: true,
      },
    ],
  },
  {
    slug: "marcar-una-mala-paga",
    numero: 8,
    grupo: "ocasional",
    titulo: "Marcar una mala paga",
    resumen: "Para acordarte de a quién ya no le vas a fiar. Se puede quitar cuando quieras.",
    pasos: [
      { texto: "Entra al cliente y activa [[Marcar como mala paga]].", imagen: "marcar-una-mala-paga/1" },
      {
        texto: "Escribe el [[Motivo]]: «¿Por qué ya no le vas a fiar?».",
        pista: "Es para ti: dentro de tres meses no te vas a acordar.",
        imagen: "marcar-una-mala-paga/2",
      },
      { texto: "Confirma con [[Marcar como mala paga]].", imagen: "marcar-una-mala-paga/3" },
      {
        texto: "Queda en [[Malas pagas]], en el menú, aparte de tu lista normal.",
        pista: "Si le vuelves a fiar, la app te pide confirmarlo cada vez.",
        imagen: "marcar-una-mala-paga/4",
      },
      { texto: "Para quitarla, entra al cliente y desactiva [[Desmarcar como mala paga]].", imagen: "marcar-una-mala-paga/5" },
      {
        texto: "Confirma con [[Desmarcar]].",
        pista: "El motivo que escribiste se queda en su historial.",
        imagen: "marcar-una-mala-paga/6",
      },
    ],
    notas: [
      {
        titulo: "Tu cliente no se entera",
        texto: "La marca es tuya. No aparece en el enlace que él ve.",
      },
    ],
  },
  {
    slug: "ver-el-puntaje-del-cliente",
    numero: 9,
    grupo: "ocasional",
    titulo: "Ver el puntaje del cliente",
    resumen:
      "Sevenz le pone una nota a cada cliente según cómo te ha pagado. No la calculas tú: sale sola de su historial.",
    pasos: [
      {
        texto: "Entra al cliente y baja hasta [[Puntaje de crédito]].",
        pista: "Ves un número sobre 1000, una rueda de color y, debajo, de dónde sale: si paga a tiempo, cómo va ahora, cómo ha ido en los últimos meses y desde cuándo es tu cliente.",
        imagen: "ver-el-puntaje-del-cliente/1",
      },
    ],
    cierre: [
      "En [[Reportes]], la lista [[Mejores pagadores]] te ordena a tus clientes por puntaje.",
    ],
    notas: [
      {
        titulo: "Un cliente nuevo no tiene puntaje",
        texto:
          "Dice «Sin historial», y eso no es malo: es que todavía no hay con qué juzgarlo. Aparece cuando empieza a pagar (o a no pagar).",
      },
    ],
  },
  {
    // Owner's request of 2026-11-04. Only the owner has «Fecha»: the client's link
    // carries the last 50 movements, so a date there could answer «no hay» wrongly.
    slug: "filtrar-el-historial",
    numero: 10,
    grupo: "ocasional",
    titulo: "Filtrar el historial por fecha",
    resumen: "Para ver solo lo que pasó con un cliente en unos días concretos.",
    descripcion:
      "Cómo filtrar por fecha el historial de un cliente en Sevenz, con un atajo como «Últimos 7 días» o marcando los días en el calendario.",
    pasos: [
      {
        texto: "Abre la ficha del cliente y baja a [[Historial de transacciones]].",
        pista: "Los filtros están debajo del buscador. En el teléfono, la fila se desliza de lado.",
        imagen: "filtrar-el-historial/1",
      },
      { texto: "Toca [[Fecha]].", imagen: "filtrar-el-historial/2" },
      {
        texto: "Elige un atajo, como [[Últimos 7 días]], o marca los días en el calendario y pulsa [[Aplicar]].",
        pista: "Un atajo se aplica solo. Si marcas un solo día, se filtra ese día.",
        imagen: "filtrar-el-historial/3",
      },
      {
        texto: "Ahí ves solo las transacciones de esos días.",
        pista: "El chip dice el rango que elegiste.",
        imagen: "filtrar-el-historial/4",
      },
      {
        texto: "Para verlas todas otra vez, toca el chip y pulsa [[Quitar fecha]].",
        imagen: "filtrar-el-historial/5",
      },
    ],
    notas: [
      {
        titulo: "Los filtros se suman",
        texto: "La fecha funciona junto con el tipo, [[Estado]] y [[Moneda]]: solo salen las transacciones que pasan todos.",
      },
      {
        titulo: "Si esos días no hubo nada",
        texto: "La lista lo dice, por ejemplo «No hay transacciones el 2 nov». No es un error.",
      },
      {
        titulo: "Tu cliente no tiene este filtro",
        texto: "Es solo tuyo. En su enlace, tu cliente ve el resto de los filtros.",
      },
    ],
  },
  {
    slug: "calculadora-de-tasa",
    numero: 11,
    grupo: "ocasional",
    titulo: "La calculadora de tasa",
    resumen:
      "Para pasar de dólares, euros o USDT a bolívares con la tasa del día, sin buscarla en otro lado.",
    pasos: [
      { texto: "En [[Inicio]], toca la tarjeta [[Calculadora]].", imagen: "calculadora-de-tasa/1" },
      {
        // v0.20.1: the mask has the decimals the business chose, two from the start.
        texto: "Elige la moneda arriba y escribe el monto en [[Tú pones]].",
        pista: "El monto se llena desde los decimales: si escribes 2000, queda $20,00. Para dos mil, escribe 200000. Si en Mi negocio elegiste 3 decimales, agrega un cero más.",
        imagen: "calculadora-de-tasa/2",
      },
      { texto: "Debajo, en [[Tú cobras]], sale en bolívares.", imagen: "calculadora-de-tasa/3" },
      {
        texto: "Con [[Invertir]] la cuenta va al revés: escribes bolívares y te dice cuánto es en la otra moneda.",
        // v0.10.0 (migration 216): bolívares carry 4 decimals everywhere. Typed on the dev
        // calculator on 2026-11-17: 12345678 fills the field as «Bs. 1.234,5678».
        pista: "Los bolívares llevan 4 decimales, como la tasa del BCV: si escribes 12345678, queda Bs. 1.234,5678.",
        imagen: "calculadora-de-tasa/4",
      },
      {
        texto: "Con [[Compartir]] la mandas por WhatsApp.",
        pista:
          "Sale como una imagen con el logo de Sevenz, la cuenta y de cuándo es la tasa. No lleva ningún enlace dentro, a propósito: un mensaje reenviado con un enlace es lo que copian los estafadores.",
        imagen: "calculadora-de-tasa/5",
      },
      {
        texto: "Más abajo está la tasa BCV de los últimos 90 días. Con [[Filtrar por fecha]] buscas un día concreto.",
        imagen: "calculadora-de-tasa/6",
      },
    ],
    notas: [
      {
        titulo: "Los fines de semana y feriados",
        texto:
          "El BCV no publica sábados, domingos ni festivos. Esos días verás la última tasa publicada, y la app te lo dice.",
      },
      {
        // No picture: a rule, not a control. It replaced the note on the «Aplicar tasa BCV
        // prevista» checkbox, removed by the owner on 2026-12-11.
        titulo: "Cuando el BCV publica la tasa del día siguiente",
        texto:
          "El BCV publica por la tarde la tasa del día siguiente, y el viernes la del lunes. Desde ese momento la calculadora usa esa. Debajo del resultado dice de qué día es la tasa.",
      },
    ],
  },
  {
    slug: "ver-tus-reportes",
    numero: 12,
    grupo: "ocasional",
    titulo: "Ver tus reportes",
    resumen:
      "Cuánto te deben, cuánto vendiste, qué se está agotando y cuánto ganas con cada proveedor. Todo en una pantalla, sin hacer cuentas.",
    pasos: [
      { texto: "Toca [[Reportes]] en la barra de abajo.", imagen: "ver-tus-reportes/1" },
      {
        texto: "Arriba hay tres pestañas: [[Facturación]], [[Inventario]] y [[Proveedores]].",
        imagen: "ver-tus-reportes/2",
      },
      {
        // v0.16.0: Reportes opens with no date, on everything since the business started (owner's
        // decision of 2026-12-08). Until then it opened on the last 30 days.
        texto: "Al entrar ves todo desde que empezaste. Para mirar solo unos días, toca [[Fecha]].",
        imagen: "ver-tus-reportes/3",
      },
      {
        // The screen WITH a date chosen is not captured: on the dev branch it errored until
        // migration 240 was applied there (2026-12-08). «Quitar fecha» is read from
        // dashboard components/dashboard/fecha-sheet.tsx; it only shows once a date is chosen.
        texto: "Elige un atajo, como [[Últimos 7 días]], o marca los días en el calendario y pulsa [[Aplicar]].",
        pista: "Un atajo se aplica solo. Para volver a ver todo, abre otra vez la fecha y toca [[Quitar fecha]].",
        imagen: "ver-tus-reportes/4",
      },
      {
        texto: "El [[Asistente]] te resume la semana y te da hasta tres recomendaciones.",
        // v0.10.0 (migration 215): each recommendation ends in a link that opens what it
        // names (dashboard lib/reports/assistant/links.ts). «Ver clientes» was pressed on dev
        // on 2026-11-17 and opened the «Críticos» list.
        pista: "Se escribe una vez al día con las cifras de tu app. Cada recomendación trae un enlace, como [[Ver clientes]], [[Ver productos]] o [[Ver pedidos]], que te lleva a esa lista. Con [[Poco]] o [[Mucho]] nos dices si te sirvió.",
        imagen: "ver-tus-reportes/5",
      },
      {
        // v0.10.0: «Cierre del día» opens Facturación, under the assistant.
        // v0.16.0: the three closes were accordions, the day's open.
        // v0.18.0: three cards under a «Cierres» title that carries the eye; each opens a sheet
        // (owner's request of 2026-12-09, frame 2560:21828). A card shows what was sold in each
        // currency and how many sales, or «Sin ventas» / «Sin movimientos». «Ver todo», «Ver
        // días» and «Ver semanas» are gone: the card opens the same lists.
        texto: "Debajo están los [[Cierres]]: el del día, el de la semana y el del mes en curso. Cada uno te dice cuánto vendiste y cuántas ventas fueron.",
        pista: "El ojo al lado de [[Cierres]] oculta los montos de toda la pestaña.",
        imagen: "ver-tus-reportes/6",
      },
      {
        // The day's sheet (dashboard components/dashboard/reportes-cierres-sheet.tsx, level
        // «hoy»): the figures on top, then «Transacciones» with «Buscar cliente».
        texto: "Toca [[Cierre del día]]. Arriba ves lo que vendiste hoy, de contado y fiado, los abonos, las devoluciones y tu ganancia estimada.",
        pista: "Debajo está cada venta, abono, fiado y devolución de hoy, y puedes buscar por cliente.",
        imagen: "ver-tus-reportes/7",
      },
      {
        texto: "[[Cierre de la semana]] te enseña lo mismo de esta semana, y debajo sus días.",
        pista: "Toca un día para ver cada transacción. Con la flecha de arriba vuelves un paso atrás.",
        imagen: "ver-tus-reportes/8",
      },
      {
        // Its title carries the month, so the labels are examples and say so. Since v0.18.0 the
        // month selector is inside the sheet, and the card always shows the month in course.
        // v0.11.0: the card lost its own «Descargar» (owner's request of 2026-11-19).
        texto: "El del mes en curso, por ejemplo [[Cierre de diciembre]], te enseña ese mes y debajo sus semanas. Ya descuenta las devoluciones.",
        pista: "Para ver otro mes, toca el mes de arriba, como [[Diciembre 2026]], y elígelo de la lista.",
        imagen: "ver-tus-reportes/9",
      },
      {
        // v0.16.0: the drill-down. Each transaction is a link to its own detail; the button at
        // the top goes back a level.
        texto: "Toca una semana para ver sus días, y un día para ver cada venta, abono, fiado y devolución.",
        pista: "Tocando una transacción abres su detalle. Con la flecha de arriba vuelves un paso atrás.",
        imagen: "ver-tus-reportes/10",
      },
      {
        // The blocks of the tab, in the order of the screen on 2026-12-09. Until v0.10.0 this
        // step had no picture and the first block was called «Cartera». v0.16.0 removed the
        // «De contado y fiados por catálogo» cards from «Transacciones»; the hint named them.
        // v0.17.0: «Métodos de pago» moved up, right after «Ventas de contado» (owner's request
        // of 2026-12-09). It sat after «Pedidos» until then.
        texto:
          "Más abajo ves [[Por cobrar]], [[Ventas de contado]], [[Métodos de pago]], [[Transacciones]], [[Abonos]], [[Fiados]], [[Devoluciones]], [[Pedidos]], [[Plazos de pago]] y [[Mejores pagadores]]. Si tu negocio tiene apartados, también sale [[Abonos a apartados]].",
        imagen: "ver-tus-reportes/11",
      },
      {
        // v0.10.0 (migration 214). «Sin registrar» is every payment with no method: the ones
        // from before the field existed, and the paths that do not ask for it.
        texto: "En [[Métodos de pago]] ves cuánto cobraste con cada método, de mayor a menor.",
        pista: "Sale de lo que eliges en [[Método de pago]] al cobrar, y ya descuenta lo que devolviste por cada uno. Lo que cobraste sin método sale como [[Sin registrar]].",
        imagen: "ver-tus-reportes/12",
      },
      {
        // v0.17.0: «Dinero en inventario» opens the tab (owner's request of 2026-12-09). Read off
        // the release server: the card says «Lo que te costó la mercancía que tienes hoy.» and
        // its sheet lists each product as units × cost = amount, with «Ganancia estimada».
        texto: "En [[Inventario]] ves primero [[Dinero en inventario]]: lo que te costó la mercancía que tienes hoy. Debajo, cuántos productos tienes, cuáles están por agotarse y cuáles se agotaron.",
        // v0.10.0: the «Cierre de …» card left this tab for Facturación; the hint named it.
        pista: "Toca [[Dinero en inventario]] para ver cada producto con lo que te costó y su ganancia estimada. Más abajo están el margen de cada producto, lo que más se vende y lo que más te devuelven.",
        imagen: "ver-tus-reportes/13",
      },
      {
        // Until 2026-11-03 this said only «cuenta como por agotarse», on
        // purpose: no notice existed. CT-162 (migration 183) made it true:
        // the bell warns once a day while a product stays at or under it,
        // and separately when it hits 0. A threshold of 0 turns them off.
        texto: "Con [[Avísame cuando queden]] decides desde cuántas unidades te avisa Sevenz de que un producto se está agotando.",
        pista: "La campana te avisa una vez al día mientras siga así, y aparte cuando se agota. Si activaste los avisos en tu teléfono, ahí te llega cada vez que baja. Si pones 0, no te avisa.",
        imagen: "ver-tus-reportes/14",
      },
      {
        texto: "En [[Proveedores]] ves, de cada proveedor, cuántos productos le compras y cuánto ganas con ellos.",
        // 2026-12-19 (dashboard migration 272): the supplier's data read from an invoice, on top of
        // the sheet its name opens. No block for a supplier without a photographed invoice.
        pista: "Sale de lo que pones en [[Proveedor]] al crear cada producto. Toca un proveedor para ver sus productos y, si leíste una factura suya con [[Crear desde foto (AI)]], también sus datos: teléfono, dirección o cómo pagarle.",
        imagen: "ver-tus-reportes/15",
      },
      {
        texto: "Con [[Descargar]] te llevas cada pestaña en un archivo.",
        // v0.10.0: the menu also offers «Descargar cierre del día» and «Descargar cierre de <mes>».
        // The month is the last CLOSED one («Descargar cierre de noviembre» on 2026-12-08), not
        // the one in course that the card opens on since v0.16.0. No week download.
        // The three tab files carry the range on screen; the two closes do not (reportes-descargar.tsx).
        pista: "Cada pestaña sale con el periodo que estés mirando. También están el cierre del día y el del mes pasado.",
        imagen: "ver-tus-reportes/16",
      },
    ],
    notas: [
      {
        // v0.16.0 (migration 240). Read from dashboard components/dashboard/reportes-facturacion.tsx:
        // with no date these four read today's state; with one, each block's subtitle says what
        // it counts. The three closes never follow the date.
        titulo: "Qué cambia al elegir una fecha",
        texto:
          "Casi todo se corta a esos días. [[Por cobrar]] pasa a ser lo que te debían al terminar el periodo, con la deuda de antes incluida. [[Pedidos]] cuenta los que llegaron esos días y aún no atiendes, [[Plazos de pago]] solo los fiados que hiciste esos días, y [[Mejores pagadores]] solo los fiados que se cerraron en ellos. Los cierres del día, de la semana y del mes no cambian con la fecha.",
      },
      {
        // v0.13.0: owner's request of 2026-11-25. Gone once the day's analysis is on screen.
        titulo: "El punto rojo en Reportes",
        texto:
          "Cuando el asistente tiene el análisis del día y todavía no lo has visto, sale un punto rojo en [[Reportes]]. Se quita al entrar y ver el análisis.",
      },
      {
        titulo: "Las monedas no se suman",
        texto:
          "Dólares y euros salen siempre por separado. Sumarlos daría una cifra que no corresponde a nada.",
      },
      {
        titulo: "El margen necesita el costo",
        texto:
          "Un producto sin costo no tiene margen. Si en Inventario o en Proveedores ves cifras raras, revisa que tus productos tengan su [[Costo unitario]].",
      },
      // v0.9.0, owner's rule of 2026-11-16: the margin is measured in the cost's currency.
      {
        titulo: "El margen se calcula en la moneda del costo",
        texto:
          "Es la moneda en la que inviertes. Si compras un producto en dólares y lo vendes en euros, su margen se calcula en dólares.",
      },
    ],
  },
  {
    slug: "crear-un-producto",
    numero: 13,
    grupo: "ocasional",
    titulo: "Crear un producto",
    resumen:
      "Cada producto lleva su precio, cuántos tienes y a quién se lo compras. Con eso Sevenz lleva tu inventario solo y te dice cuánto ganas.",
    pasos: [
      { texto: "En [[Catálogo]], pulsa [[Crear producto]].", imagen: "crear-un-producto/1" },
      {
        // 2026-12-19 (dashboard CT-195 and CT-196): the button opens three ways instead of the form.
        texto: "Elige [[Crear producto manual]].",
        pista: "Si tienes la factura de lo que compraste, o tu lista en Excel, no hace falta escribirlos uno por uno: usa [[Crear desde foto (AI)]] o [[Importar excel]]. Cada uno tiene su tema en esta ayuda.",
        imagen: "crear-un-producto/17",
      },
      { texto: "En [[1/4 Información del producto]], escribe el [[Nombre del producto]].", imagen: "crear-un-producto/2" },
      {
        // «Disponible en inventario» until 2026-12-11, when the owner had the field renamed.
        texto: "En [[Cantidad en inventario]] pon cuántos tienes.",
        pista: "Baja sola con cada venta. Cuando repongas, lo actualizas en la ficha del producto.",
        imagen: "crear-un-producto/3",
      },
      {
        texto: "En [[Proveedor (opcional)]] escribe dónde lo compras.",
        pista: "Con esto, Reportes te dice cuánto ganas con cada proveedor.",
        imagen: "crear-un-producto/4",
      },
      {
        // Migration 184 (2026-11-03): categories are created, renamed and
        // deleted from this same sheet.
        texto: "Toca [[Categoría (opcional)]] para ponerle una categoría.",
        imagen: "crear-un-producto/5",
      },
      {
        texto:
          "Elige una de la lista. Si no la tienes, pulsa [[Crear categoría]], escribe el nombre, pulsa [[Crear]] y luego [[Cerrar]]. Después pulsa [[Continuar]].",
        pista:
          "Con los tres puntos de cada categoría puedes editarla o eliminarla. Si la eliminas, sus productos no se borran: se quedan sin categoría.",
        imagen: "crear-un-producto/6",
      },
      {
        texto: "En [[2/4 Precio]], escribe el [[Costo unitario (opcional)]] y su moneda: lo que te costó a ti.",
        // v0.15.0 (owner's request of 2026-11-28): «Bs. … hoy» under the cost, with today's
        // rate of the chosen currency. Not shown in bolívares, with «Otra» or in Colombia.
        pista: "Debajo del costo sale cuánto es en bolívares con la tasa de hoy.",
        imagen: "crear-un-producto/7",
      },
      {
        texto: "En [[Margen al detal]] elige cuánto quieres ganar. Sevenz calcula el precio.",
        pista: "Si prefieres escribir el precio tú, elige [[Otro (escribe el precio)]].",
        imagen: "crear-un-producto/8",
      },
      { texto: "Debajo te dice cuánto ganas de verdad a ese precio.", imagen: "crear-un-producto/9" },
      {
        texto: "Con [[Agregar]] le pones también precio en otra moneda.",
        // v0.9.0: the chain icon is gone. It said «toca el icono del vínculo para soltarlo de
        // la tasa». Typing in the field pins the price; leaving it empty follows the rate again.
        pista: "Se calcula con la tasa del día. Si quieres fijarlo a mano, escríbelo en su campo. Si después lo borras, vuelve a calcularse con la tasa.",
        imagen: "crear-un-producto/10",
      },
      {
        // «deja activa» until 2026-12-11: a new product now starts with this switch off.
        texto: "Si también lo vendes al mayor, activa [[Venta al mayor]], pon su precio y elige desde cuántas unidades aplica. Pulsa [[Continuar]].",
        // v0.15.0 (CT-184): the campaign's checkbox sits at the end of this step, only while a
        // promotion is running or scheduled. The demo has none, so the picture does not show it.
        pista: "Si tienes una promoción activa o programada, en este paso sale una casilla con su nombre: marcada, el producto entra en la promoción.",
        imagen: "crear-un-producto/11",
      },
      {
        texto: "En [[3/4 Detalles]], [[Publicar producto en catálogo]] decide si sale en tu catálogo, y con qué precios.",
        imagen: "crear-un-producto/12",
      },
      {
        // v0.6.0 (CT-171): up to 5 photos, the first one is the cover. It used to say «Adjunta
        // una foto», which was true while a product held one.
        // v0.7.0 (CT-174): «Foto» takes one with the camera, next to «Agregar». Phones only.
        // Cap of two since 2026-11-15 (owner's request); it said «Hasta 5». Capture retaken
        // that day: the counter reads «0/2».
        // v0.18.0 (migration 235): the cap depends on the plan, 1 photo, or 5 with Max
        // (owner's decision of 2026-12-02). It said «Hasta 2». A product that already had more
        // keeps them, and since 2026-12-09 the ones over the cap are blurred for the owner and
        // hidden from the customer (`isPhotoHiddenFromCustomer`).
        texto: "En [[Fotos (opcional)]] toca [[Agregar]] para elegirla de tu galería, o [[Foto]] para tomarla con la cámara. Va una foto por producto, que es la portada. Con el plan Max, hasta 5.",
        pista: "Con foto se vende mejor desde el catálogo. Con el plan Max, la primera es la portada: para cambiarla, quita la primera y la siguiente pasa a serlo. Si un producto ya tenía más fotos de las que permite tu plan, las conserva: tú las ves borrosas y tu cliente solo ve las que entran en tu plan. [[Foto]] sale en el teléfono, no en la computadora.",
        imagen: "crear-un-producto/13",
      },
      {
        // v0.6.0 (CT-171): the description takes bold, italics and bullets, up to 500 characters.
        texto: "Si quieres, escribe la [[Descripción (opcional)]], hasta 500 caracteres. Pulsa [[Continuar]].",
        pista: "Selecciona texto y toca B, I o • para ponerlo en negrita, cursiva o viñetas. Debajo ves [[Así lo verá tu cliente]].",
        imagen: "crear-un-producto/14",
      },
      {
        texto: "En [[4/4 Verifica]] revísalo todo y pulsa [[Crear producto]].",
        // v0.6.0: «Editar» moved from the bottom of this step to its header.
        pista: "Si algo quedó mal, [[Editar]] está arriba a la derecha.",
        imagen: "crear-un-producto/15",
      },
      { texto: "Listo. Ya aparece en tu catálogo.", imagen: "crear-un-producto/16" },
    ],
    notas: [
      {
        titulo: "Las categorías ordenan tu catálogo",
        texto:
          "En tu catálogo salen en [[Categorías]], debajo de [[Pedidos]], cada una con cuántos productos tiene: con un toque ves solo esos. Desde [[Editar]] las creas, les cambias el nombre o las eliminas. A tu cliente solo le salen las que tienen algún producto publicado, y cuentan solo los publicados.",
      },
      {
        // v0.20.0 (dashboard 9389d712): «Cancelar» on the four steps. Pressed on the release
        // server on 2026-12-18; both answers of the window were tried. The phone's back button
        // going one step is from the same change and was NOT tried on this run.
        titulo: "Si quieres dejarlo a medias",
        texto:
          "Pulsa [[Cancelar]], arriba a la derecha, en cualquiera de los cuatro pasos. La app pregunta [[¿Cancelar este producto?]]: con [[Cancelar producto]] se pierde lo que escribiste y el producto no se guarda, y con [[Seguir creando]] vuelves a donde estabas.",
      },
      {
        // v0.20.0: «Agregar producto» became «Crear», in the header of the product step, and
        // the cart line's «Editar» moved into its three-dot menu as «Editar producto». Both
        // opened on the release server on 2026-12-18 («Registrar producto» and «Editar producto»).
        // v0.23.0 (dashboard d7122c11, owner's request of 2026-12-27): the sheet opens short, with
        // the name and the sale price only, and «Ver más» at its bottom unfolds the rest. A folded
        // field that blocks the save is named over the button («Revisa … en Ver más.»). Read off
        // the dev screen on 2026-12-27; editing opens folded too. A note, so no picture.
        titulo: "Puedes crearlo a mitad de una venta",
        texto:
          "Si el cliente se lleva algo que no tenías cargado, en la venta pulsa [[Crear]], arriba a la derecha, y lo creas ahí mismo. La hoja trae solo el nombre y el precio; el costo, las unidades, el inventario, la foto y la descripción están abajo, en [[Ver más]]. Si algo de ahí impide guardarlo, la app te lo dice sobre el botón. Si te equivocaste en el nombre o en el precio, en el carrito abre los tres puntos de ese producto, elige [[Editar producto]] y lo corriges.",
      },
      {
        // v0.14.0 (owner's request of 2026-11-26): «Editar» on any product, from the cart line and
        // from the product's detail in the sale. The quick sheet changes the basics; what it
        // cannot change without losing data shows locked (dashboard `editarProductoDesdeVenta`).
        titulo: "También puedes editar un producto desde la venta",
        texto:
          // v0.20.0: on the cart line it is «Editar producto», inside the three-dot menu; the
          // product's sheet («Ver producto», or a tap on the line) still has «Editar».
          "En la venta, en el carrito, abre los tres puntos de un producto y elige [[Editar producto]]. También está [[Editar]] en la ficha del producto, que se abre con [[Ver producto]]. Ahí cambias lo básico: nombre, costo, precio, foto, descripción y si se publica. El nombre y el precio salen a la vista; lo demás, en [[Ver más]]. El inventario, el precio al mayor y el resto se editan en [[Catálogo]].",
      },
      // The duplicate-name warning (CT-178, v0.8.0). A note and not a step: it only comes
      // up when the name is already in the catalogue. No picture for the same reason.
      {
        titulo: "Si ya tienes un producto con ese nombre",
        texto:
          "Al crearlo, Sevenz te avisa. Con [[Cambiar nombre]] vuelves al nombre para corregirlo; con [[Crear igual]] lo creas de todos modos, por si son dos productos distintos.",
      },
    ],
  },
  {
    slug: "compartir-tu-catalogo",
    numero: 14,
    grupo: "una-vez",
    titulo: "Compartir tu catálogo",
    resumen:
      "Tu catálogo es una página con tus productos y sus precios. Tus clientes la abren con un enlace y te hacen pedidos desde su teléfono.",
    pasos: [
      { texto: "Toca [[Catálogo]] en la barra de abajo.", imagen: "compartir-tu-catalogo/1" },
      {
        // The per-product «Publicar» switch left the catalogue rows on 2026-12-22 (owner's
        // request): publishing lives in the product's menu, opened from its ⋮ or by a long press,
        // and since 2026-12-23 that option carries a «Publicado» / «Oculto» chip.
        texto: "En cada producto que quieras mostrar, toca los tres puntos y elige [[Publicar en catálogo]].",
        pista: "El chip de esa opción dice cómo está: «Publicado» si tu cliente lo ve, «Oculto» si no. Tócala para cambiarlo. Los ocultos siguen en tu app para vender.",
        imagen: "compartir-tu-catalogo/2",
      },
      {
        texto: "Pulsa [[Compartir]].",
        pista: "Se abren las opciones de compartir de tu teléfono, con el mensaje y el enlace ya escritos.",
        imagen: "compartir-tu-catalogo/3",
      },
      {
        texto: "Para ver cómo lo ve tu cliente, abre el menú de los tres puntos y elige [[Vista previa]].",
        imagen: "compartir-tu-catalogo/4",
      },
      {
        texto: "Esto es lo que ve tu cliente. Arma su pedido y te llega a [[Pedidos]].",
        // v0.7.0 (CT-175): the catalogue the customer opens pages by ten too.
        pista: "Bajo el buscador salen tus categorías: con un toque ve solo esos productos. Solo le salen las que tienen algo publicado. Los productos le salen de 10 en 10, con las páginas al final.",
        imagen: "compartir-tu-catalogo/5",
      },
    ],
    notas: [
      {
        titulo: "Los precios en bolívares se actualizan solos",
        texto:
          "Tu cliente ve el precio en tu moneda y su equivalente en bolívares con la tasa del BCV de hoy, y el catálogo se lo dice. No tienes que cambiar nada cuando se mueve la tasa.",
      },
      {
        // v0.13.0: the preview card is drawn from the logo, and the link carries `?v=` so a new
        // logo is a new link that WhatsApp reads again (dashboard lib/catalog/link-version.ts).
        titulo: "Tu logo en WhatsApp",
        texto:
          // v0.14.0: the client's balance link draws the same card (owner's request of 2026-11-26).
          "Si subiste tu logo en [[Mi negocio]], al compartir el catálogo por WhatsApp sale tu logo. También sale al compartir el saldo de un cliente. Si lo cambias, compártelo de nuevo desde [[Compartir]]: el enlace cambia con el logo para que no salga el viejo.",
      },
      {
        titulo: "Un producto también se comparte solo",
        texto: "Cada producto tiene su propio botón de compartir, para mandar solo ese.",
      },
    ],
  },
  {
    // v0.8.0 (CT-170, phase 1). Captures by `dashboard/scripts/ayuda/temas/personalizar.mjs
    // --finalizar`: the cover in them is drawn by the script, not a real shop, and the demo's
    // branding is put back afterwards. Labels read off the dev app on 2026-11-15.
    // 2026-11-18: the address box moved to Mi negocio (owner's request), so its step left this
    // topic and the address is told in a note; the screen is entered from Mi negocio too.
    // v0.14.0 (dashboard migration 225, 2026-11-26): steps 6 and 7, the WhatsApp box and the
    // extra link, so the pictures after them moved two numbers on (all re-taken that day).
    slug: "personalizar-tu-catalogo",
    numero: 15,
    grupo: "una-vez",
    titulo: "Personalizar tu catálogo",
    resumen:
      "Ponle a tu catálogo una foto de portada, un saludo, un botón para que te escriban por WhatsApp y un enlace a tu página o tu red social. Lo ven todos los que abren tu enlace. Además guardas el color y la descripción de tu marca.",
    descripcion:
      "Cómo poner una portada, un mensaje de bienvenida, el botón de WhatsApp y un enlace adicional en el catálogo que compartes con Sevenz, y guardar el color y la descripción de tu marca.",
    pasos: [
      {
        texto: "En [[Catálogo]], abre el menú de los tres puntos y elige [[Personalizar catálogo]].",
        pista: "También entras desde [[Mi negocio]], con [[Personalizar catálogo]].",
        imagen: "personalizar-tu-catalogo/1",
      },
      {
        texto: "En [[Color de tu marca]], toca el cuadro de color para elegirlo o escribe su código.",
        pista: "Lo guardamos como el color de tu marca. Por ahora no cambia cómo se ve tu catálogo.",
        imagen: "personalizar-tu-catalogo/2",
      },
      {
        texto: "En [[Descripción de tu marca]], cuenta qué vendes, a quién y qué hace distinto a tu negocio.",
        pista: "Hasta 500 letras, con saltos de línea y sin enlaces. Solo la ves tú: tus clientes no la ven.",
        // v0.8.0 revision (migration 211): taken with the rest by temas/personalizar.mjs.
        imagen: "personalizar-tu-catalogo/3",
      },
      {
        texto: "Pulsa [[Subir portada]] y elige una foto de tu negocio.",
        pista:
          "Mejor una foto horizontal, de 1200 × 400 px o más. Sale arriba del todo, recortada a lo ancho. Con [[Cambiar portada]] o [[Quitar portada]] la cambias cuando quieras.",
        imagen: "personalizar-tu-catalogo/4",
      },
      {
        texto: "Escribe tu [[Mensaje de bienvenida]].",
        pista: "Hasta 140 letras y sin enlaces. Sale debajo del nombre de tu negocio.",
        imagen: "personalizar-tu-catalogo/5",
      },
      {
        // The section's title and not the box's own label: «Mostrar «Contactar vía WhatsApp»
        // en mi catálogo» is one unbreakable chip, 411px wide at 375 (measured 2026-11-26),
        // and pushed the page sideways on a phone.
        texto: "En [[Botón de WhatsApp]], marca la casilla para que tus clientes te escriban desde tu catálogo.",
        pista:
          "Les abre WhatsApp con el número de [[Mi negocio]] y un saludo ya escrito, que pueden cambiar antes de enviarlo. Viene sin marcar, y sin un número en Mi negocio no se puede marcar.",
        imagen: "personalizar-tu-catalogo/6",
      },
      {
        texto: "En [[Enlace adicional]], elige qué es —[[Sitio web]], [[Instagram]], [[Facebook]] o [[TikTok]]— y pega el enlace.",
        pista:
          "Tiene que empezar con https:// y ser de lo que elegiste: el de Instagram, de instagram.com. No se aceptan enlaces acortados. Sale como un botón con ese nombre y su icono. Para quitarlo, borra el enlace y guarda.",
        imagen: "personalizar-tu-catalogo/7",
      },
      {
        texto: "Pulsa [[Ver cómo queda]] para mirarlo antes de guardar.",
        imagen: "personalizar-tu-catalogo/8",
      },
      {
        texto: "Así lo verán tus clientes. Todavía no está guardado.",
        imagen: "personalizar-tu-catalogo/9",
      },
      {
        texto: "Pulsa [[Guardar cambios]].",
        pista: "Desde ese momento, todos los que abran tu enlace ven el catálogo con tu marca.",
        imagen: "personalizar-tu-catalogo/10",
      },
      {
        texto: "Esto es lo que ve tu cliente al abrir tu enlace.",
        imagen: "personalizar-tu-catalogo/11",
      },
    ],
    notas: [
      {
        titulo: "Todo es opcional",
        texto:
          "Puedes poner solo la portada, solo el saludo o lo que quieras. Si no guardas nada, tu catálogo se ve como siempre. En cuanto guardas un color, una portada o un saludo, o muestras tu dirección, la cabecera pasa a blanca, y si no subiste portada lleva una franja gris. El botón de WhatsApp y el enlace no la cambian: salen también en la cabecera oscura.",
      },
      {
        titulo: "El logo, el nombre y la dirección salen de Mi negocio",
        texto:
          "Se cambian en [[Mi negocio]], en [[Datos del negocio]], y el catálogo los toma de ahí. La dirección solo sale si marcas [[Mostrar mi dirección en el catálogo]], debajo de la dirección.",
      },
    ],
  },
  {
    slug: "importar-tu-libreta",
    numero: 16,
    grupo: "una-vez",
    titulo: "Subir tu libreta con una foto",
    resumen:
      "Le tomas una foto a tu libreta como está hoy y Sevenz la pasa a digital. No reescribes nada.",
    pasos: [
      {
        texto: "En [[Inicio]], pulsa [[Subir libreta]].",
        pista: "También está en el menú.",
        imagen: "importar-tu-libreta/1",
      },
      { texto: "Toma o sube las fotos. Hasta 6 por tanda.", imagen: "importar-tu-libreta/2" },
      // From here on the flow needs real notebook photos and the AI read, so
      // these steps have no capture. Their text is the previous guide's,
      // unchanged.
      { texto: "Espera. Vas a ver [[En cola…]], luego [[Leyendo con IA…]] y al final [[Listo]]." },
      {
        texto: "Pulsa [[Ver resultados]].",
        pista: "Puedes seguir usando el resto de la app mientras lee. El progreso sigue ahí.",
      },
      {
        texto:
          "Si tu negocio maneja dólares y euros, elige la moneda: [[Todo en dólares]], [[Todo en euros]] o [[Están mezclados]].",
        pista: "Con «Están mezclados» eliges la moneda cliente por cliente, y puedes cambiar filas sueltas después.",
      },
      {
        texto: "Abre cada cliente y revisa lo suyo.",
        pista: "Hay una tarjeta por persona. Dentro están sus transacciones, su cédula y su WhatsApp.",
      },
      {
        texto: "Escribe la cédula de los clientes nuevos. Sin ella no se puede subir.",
        pista: "Se pide una vez por persona, no por renglón.",
      },
      {
        texto:
          "Si ese cliente ya lo tienes, Sevenz te lo dice y te pregunta de cuál es. Mientras no respondas, ese cliente no se sube.",
        pista:
          "Te enseña la ficha de cada uno con su cédula y lo que debe, para que puedas distinguirlos. Si de verdad es otra cuenta de la misma persona —la del negocio y la personal, por ejemplo— eliges [[Es una cuenta separada]] y entra aparte.",
      },
      {
        texto: "Sube con [[Subir este cliente]], o todos de una con [[Confirmar y subir]].",
        pista: "No hace falta tener la cartera entera lista: sube a los que ya están y sigue con el resto.",
      },
    ],
    cierre: [
      "Cada tarjeta dice cómo va: [[Faltan datos]] si le falta algo, [[Todo cuadra]] si está lista, y [[Subido]] cuando ya entró.",
      "Si cierras la pantalla sin querer, al volver te ofrece seguir donde lo dejaste. Las fotos no vuelven, pero sí tus correcciones.",
    ],
    notas: [
      {
        titulo: "Las fotos no tienen tope",
        texto: "Sube la libreta entera si quieres. No hay cuota mensual que gastar.",
      },
      {
        titulo: "Si una línea no dice de quién es",
        texto:
          "Una página que empieza a media cuenta trae renglones sin nombre, porque el nombre está en la hoja anterior. Salen arriba, en [[líneas sin cliente]], con un menú para decir de quién son — o para quitarlas. No se sube nada hasta que las resuelvas, y así no se pierde ninguna deuda.",
      },
      {
        titulo: "Si la cuenta no le da igual que a ti",
        texto:
          "Cuando el total que escribiste a mano no coincide con la suma de los montos, Sevenz te lo dice y te deja elegir: [[Mi libreta subida]] o [[La suma de Sevenz]]. Si eliges tu libreta, agrega una transacción de ajuste por la diferencia para que la cuenta cierre en tu número.",
        cuidado: true,
      },
      {
        titulo: "Si la página viene de otra hoja",
        texto:
          "Cuando fotografías una página que no es la primera, esa cuenta ya traía un saldo de antes y Sevenz no lo sabe: todas las líneas salen marcadas por la misma cantidad. Si eso pasa, te lo dice y te propone añadirlo como [[Saldo anterior]]. Antes de aceptar, mira la foto: te enseña al lado el primer apunte de la página, porque si ese monto se leyó mal, lo que falla es él y no el saldo anterior. Y si no te lo propone pero sabes que la página continúa otra, lo escribes tú con [[¿Esta página viene de otra?]].",
        cuidado: true,
      },
      {
        titulo: "Varias transacciones a la vez, y volver atrás",
        texto:
          "Dentro de un cliente, mantén pulsada una transacción para marcarla. Desde ahí marcas los que quieras y les cambias la moneda o los eliminas de una vez. Y si te equivocas en cualquier paso de la revisión, el botón de deshacer de arriba vuelve atrás hasta veinte veces.",
      },
      {
        titulo: "Revisa los montos aunque todo se vea bien",
        texto:
          "La lectura con IA acierta casi siempre, pero un 2 emborronado puede leerse como 7. Las líneas que no cuadran con el saldo escrito salen marcadas; el resto lo miras tú.",
        cuidado: true,
      },
    ],
  },
  {
    slug: "la-papelera",
    numero: 17,
    grupo: "una-vez",
    titulo: "La papelera",
    resumen:
      "Para sacar de la vista a un cliente que ya no te interesa seguir, sin perder su historial.",
    pasos: [
      {
        texto: "Entra al cliente, abre el menú de los tres puntos y elige [[Mover a papelera]].",
        imagen: "la-papelera/1",
      },
      {
        texto: "Confirma con [[Mover a papelera]]. Desaparece de [[Inicio]] y de [[Clientes]].",
        imagen: "la-papelera/2",
      },
      {
        texto: "Cuando lo quieras de vuelta, entra a [[Papelera]], en el menú, y pulsa [[Restaurar]].",
        imagen: "la-papelera/3",
      },
      {
        // The import path: no capture, it needs a real notebook photo.
        texto:
          "También vuelve solo si subes una libreta con su cédula: Sevenz lo reconoce, te avisa de cuánto debe y te deja recuperarlo ahí mismo.",
        pista: "Su saldo vuelve a contar en tus totales en cuanto lo recuperas, así que te lo dice con la cifra delante.",
      },
    ],
    cierre: [
      "Mover a la papelera no borra nada: sus fiados, sus abonos y su enlace siguen ahí. Mientras esté en la papelera, no suma a lo que tienes por cobrar.",
    ],
    notas: [
      {
        titulo: "Sus transacciones eliminadas esperan a que vuelva",
        texto:
          "Mientras un cliente esté en la papelera, no puedes restaurar lo que le eliminaste. Restáuralo primero a él.",
      },
      {
        // v0.16.0 (CT-186): its own section in /papelera, `papelera-apartados.tsx`.
        titulo: "Los apartados tienen su propia sección",
        texto:
          "Un apartado que eliminas va a [[Papelera]], en la sección [[Apartados]], y vuelve con [[Restaurar]]. Solo se puede eliminar uno sin abonos o ya cancelado.",
      },
      {
        titulo: "Ocultar definitivamente lo saca de todas partes",
        texto:
          "Dentro de la papelera hay [[Ocultar definitivamente]]. Eso lo saca también de la papelera, así que desde ahí ya no lo encuentras. Su historial y su enlace siguen intactos. La única forma de traerlo de vuelta es subir una libreta con su cédula: Sevenz lo reconoce y te ofrece recuperarlo. Úsalo solo si estás seguro.",
        cuidado: true,
      },
    ],
  },
  {
    // Rewritten for dashboard commits fa582a26 and 3c15ac67 (2026-12-28): Mi negocio became a menu
    // of rows, each opening its own screen, at the owner's request («Menú que abre pantallas»).
    // Every label below was read off the dev screens that day. Pictures by
    // `dashboard/scripts/ayuda/temas/negocio.mjs`, read only.
    slug: "mi-negocio",
    numero: 18,
    grupo: "una-vez",
    titulo: "Mi negocio: tus datos",
    resumen:
      "Lo llenas una vez. Cada opción abre su propia pantalla, y parte de esto lo ve tu cliente en su enlace, así que vale el minuto.",
    pasos: [
      { texto: "Abre el menú y entra a [[Mi negocio]].", imagen: "mi-negocio/1" },
      {
        texto: "Cada opción es una fila: tócala para abrir su pantalla. Para volver, toca la flecha de arriba.",
        pista: "Están en tres grupos: [[Tu negocio]], [[Ajustes]] y [[Tu cuenta]]. Debajo de cada una ves cómo está, por ejemplo cuántos métodos de pago tienes.",
        imagen: "mi-negocio/2",
      },
      {
        texto: "Toca [[Datos del negocio]] y sube tu logo con [[Subir logo]].",
        pista: "El logo nuevo, o quitarlo, se aplica al pulsar [[Guardar cambios]]. Si sales sin guardar, se queda el de antes.",
        imagen: "mi-negocio/3",
      },
      {
        // Since dashboard fa582a26 the account's WhatsApp is not shown here at all: it lives only
        // in «Seguridad de la cuenta», where it is changed with the password and a code.
        texto:
          "Revisa [[Nombre del negocio]], [[Nombres del dueño]] y [[Apellidos del dueño]], y completa [[RIF/NIT (opcional)]] y [[Dirección de negocio (opcional)]] si aplican.",
        pista: "El WhatsApp de tu cuenta no está aquí: se cambia en [[Seguridad de la cuenta]], con tu contraseña y un código al número nuevo.",
        imagen: "mi-negocio/4",
      },
      {
        // 2026-11-18: the box moved here from «Personalizar catálogo», at the owner's request.
        texto: "Si quieres que tus clientes vean tu dirección en el catálogo, marca [[Mostrar mi dirección en el catálogo]].",
        pista: "Solo se puede marcar con la dirección escrita.",
        imagen: "mi-negocio/5",
      },
      {
        texto: "Pulsa [[Guardar cambios]].",
        pista: "Si tocas la flecha con cambios sin guardar, te preguntamos antes de salir.",
        imagen: "mi-negocio/6",
      },
      {
        texto: "Con [[Personalizar catálogo]] le pones portada y saludo a tu catálogo.",
        pista: "Tiene su propio tema en esta guía.",
        imagen: "mi-negocio/7",
      },
      {
        // Since 2026-11-02 payment methods are a list, each saved on its own from its dialog.
        // Clients do NOT see them in their link (decision of 2026-09-07, kept 2026-11-02): the
        // owner copies one into WhatsApp. With one saved, the button reads «Agregar».
        texto:
          "Toca [[Métodos de pago]] y luego [[Agregar método de pago]]. Escribe uno, por ejemplo tu Pago Móvil. Puedes tener varios.",
        pista: "Tu cliente no los ve en su enlace. Toca el ícono de copiar y pégalo en WhatsApp cuando te pregunte a dónde pagarte. Cada uno se guarda en cuanto lo agregas.",
        imagen: "mi-negocio/8",
      },
      {
        // v0.20.1 (owner's request of 2026-12-18). Only a Venezuelan business has this row: in
        // Colombia the app works in pesos.
        texto: "En [[Tasa y decimales]] ves la tasa que usa Sevenz: la del BCV, que se actualiza sola.",
        pista: "Esta opción solo sale en un negocio de Venezuela. En Colombia trabajas en pesos.",
        imagen: "mi-negocio/9",
      },
      {
        texto: "Ahí mismo, en [[Decimales en dólares y euros]], elige [[2 decimales]] o [[3 decimales]] y pulsa [[Guardar cambios]].",
        pista: "Tu cuenta empieza con 2. Tu cliente ve los mismos decimales, y las ventas que ya registraste no cambian.",
        imagen: "mi-negocio/10",
      },
      {
        // v0.19.0. The picture is topic 26's: the same switch, on the screen of its own.
        texto: "Toca [[Notificaciones]]. Lo primero es [[Avisos en este teléfono]]: te avisa en el teléfono aunque no tengas Sevenz abierto.",
        pista: "Cada teléfono o computadora se activa por separado. Tiene su propio tema en esta guía.",
        imagen: "avisos-en-tu-telefono/3",
      },
      {
        // v0.6.0: the switch's sentence is «el resumen semanal de tu negocio y los avisos de tu
        // cuenta» (dashboard lib/whatsapp-opt-in.ts, version 2). Approved by the owner on
        // 2026-11-12. The hint says only WHEN it arrives, never what it holds.
        texto: "Con [[Avisos por WhatsApp]] decides si recibes por WhatsApp el resumen semanal de tu negocio y los avisos de tu cuenta.",
        pista: "Llega los lunes y, si hay algo que atender, también los jueves. Si activaste los avisos en tu teléfono, te llega ahí en lugar de por WhatsApp.",
        imagen: "mi-negocio/11",
      },
      {
        // v0.10.0 (migration 217). It covers WhatsApp and email at once, and turning it off keeps
        // the weekly summary.
        texto: "Con [[Consejos de Sevenz]] decides si te enviamos ideas para sacarle provecho a Sevenz.",
        pista: "Solo llegan durante tu prueba y si llevas días sin registrar ventas: cada 3 semanas, por WhatsApp y por correo. Apagarlos no apaga el resumen semanal.",
        imagen: "mi-negocio/12",
      },
      {
        // v0.16.0 (CT-186, migration 244). Max plan or trial only; without the plan it opens the
        // Max notice instead.
        texto: "Con [[Notificaciones de apartado]] decides si Sevenz les avisa por WhatsApp a tus clientes de sus apartados.",
        pista: "Les llega el resumen al apartar, un aviso antes de cada cuota y otro al completar el pago, solo a los que aceptaron recibir avisos. Vienen con el plan Max y durante tu prueba.",
        imagen: "mi-negocio/13",
      },
      {
        // v0.13.0 (CT-182), on by default since v0.13.1 (migration 221). Saved on the switch.
        texto: "En [[Códigos de barras]], [[Trabajar con códigos de barras]] viene activado. Apágalo si no trabajas con códigos.",
        pista: "Se guarda al instante. Cómo se usa está en «Escanear códigos de barras».",
        imagen: "mi-negocio/14",
      },
      {
        texto: "Toca [[Seguridad de la cuenta]]. Con [[Cambiar contraseña]] la cambias cuando quieras.",
        pista: "Al cambiarla se cierra la sesión en tus otros dispositivos. Si tienes la verificación en dos pasos, antes te pedimos un código.",
        imagen: "mi-negocio/15",
      },
      {
        texto:
          "Ahí mismo cambias el [[WhatsApp de la cuenta]] con [[Cambiar]] y enciendes la [[Verificación en dos pasos]] con [[Activar]].",
        pista: "La verificación tiene su propio tema en esta guía: un código además de tu contraseña cuando entras desde un teléfono nuevo.",
        imagen: "mi-negocio/16",
      },
    ],
    notas: [
      {
        titulo: "El país y el correo no se cambian desde aquí",
        texto:
          "El país se elige al crear la cuenta y queda fijo, porque de él dependen la moneda y las reglas. El correo es con el que entras. Si necesitas cambiar cualquiera de los dos, escríbenos.",
      },
      {
        // Phase 3 of the console hardening, 2026-11-02. Both behaviours are
        // measured by `qa:sesiones` in the dashboard repo.
        titulo: "Si crees que alguien entró a tu cuenta",
        texto:
          "Cambia tu contraseña con [[Cambiar contraseña]]: eso cierra la sesión en tus otros dispositivos. Si perdiste un teléfono, también puedes ir a [[Cerrar sesión]] y elegir [[En todos mis dispositivos]].",
        cuidado: true,
      },
    ],
  },
  {
    slug: "instalar-la-app-en-tu-telefono",
    numero: 19,
    grupo: "una-vez",
    titulo: "Instalar la app en tu teléfono",
    resumen:
      "Sevenz se puede poner en la pantalla de inicio, con su icono, y abre sin la barra del navegador. No hay que descargarla de ninguna tienda.",
    // No captures: every step happens in the phone browser's own menus, which
    // a screenshot of the app cannot show.
    pasos: [
      { texto: "Entra a app.sevenz.site desde el navegador de tu teléfono." },
      {
        texto:
          "En Android: hazlo desde [[Chrome]]. Toca [[Instalar]] cuando la app te lo ofrezca, o abre el menú de Chrome —los tres puntos de arriba a la derecha— y elige [[Instalar aplicación]].",
        pista: "Si ya cerraste el aviso, lo vuelves a encontrar en el menú de Sevenz, en [[Instalar app]].",
      },
      {
        texto:
          "En iPhone: toca el botón de compartir en la barra de Safari, baja en la lista y elige [[Añadir a pantalla de inicio]].",
        pista: "Safari no ofrece hacerlo solo. Hay que buscarlo, y por eso casi nadie lo sabe.",
      },
      { texto: "Confirma. El icono de Sevenz queda en tu pantalla de inicio." },
    ],
    cierre: [
      "Desde ahí se abre como cualquier otra app: pantalla completa, sin barra de direcciones.",
    ],
    notas: [
      {
        titulo: "No es otra Sevenz",
        texto:
          "Es la misma cuenta y los mismos datos. Puedes seguir entrando desde el navegador cuando quieras; tener las dos no duplica nada.",
      },
      {
        titulo: "En Samsung Internet no la instales",
        texto:
          "El navegador que viene de fábrica en los teléfonos Samsung no logra instalarla en las versiones nuevas de Android: sale una alerta de Google diciendo que la app no es segura. No tiene que ver con Sevenz — es ese navegador al empaquetarla. Desde Chrome funciona sin problema.",
        cuidado: true,
      },
      {
        titulo: "Sigue necesitando internet",
        texto:
          "Instalarla no la vuelve una app que funcione sin señal. Tus cuentas viven en el servidor, así que para registrar una venta hace falta conexión.",
        cuidado: true,
      },
    ],
  },
  {
    // C1 of PL-22, v0.4.0. Optional per owner. Every label below was read off the dev
    // screens on 2026-11-06 by temas/seguridad.mjs, which also takes the pictures.
    slug: "verificacion-en-dos-pasos",
    numero: 20,
    grupo: "una-vez",
    titulo: "Verificación en dos pasos",
    resumen:
      "Un código de 6 dígitos además de tu contraseña cuando entras desde un teléfono que Sevenz no conoce, o después de 3 días sin entrar. Si alguien se queda con tu contraseña, no le basta.",
    pasos: [
      { texto: "Abre el menú y entra a [[Mi negocio]].", imagen: "verificacion-en-dos-pasos/1" },
      {
        // Since dashboard fa582a26 (2026-12-28) security is a screen of its own, opened from a row.
        texto: "Toca [[Seguridad de la cuenta]].",
        imagen: "verificacion-en-dos-pasos/7",
      },
      {
        texto: "En [[Verificación en dos pasos]], toca [[Activar]].",
        imagen: "verificacion-en-dos-pasos/2",
      },
      {
        texto: "Toca [[Enviar código de prueba]].",
        pista: "Llega al WhatsApp de tu cuenta. Si no te llega, [[Reenviar código]] pide otro, y en los inicios de sesión lo enviamos a tu correo.",
        imagen: "verificacion-en-dos-pasos/3",
      },
      {
        texto: "Escribe el código en [[Código de 6 dígitos]] y toca [[Activar]].",
        pista: "Hasta que no lo escribas, no se activa nada.",
        imagen: "verificacion-en-dos-pasos/4",
      },
      { texto: "Listo: la tarjeta dice [[Activa]].", imagen: "verificacion-en-dos-pasos/5" },
      {
        texto:
          "La próxima vez que entres desde un teléfono o un navegador nuevo, después de tu contraseña verás [[Escribe el código]]. Escríbelo y toca [[Confirmar]].",
        pista: "Vale 10 minutos. Con [[Reenviar código]] pides otro, y si WhatsApp no te llega, puedes pedir que vaya al correo.",
        imagen: "verificacion-en-dos-pasos/6",
      },
    ],
    cierre: [
      "Al cambiar tu contraseña también te pediremos el código.",
      "Para apagarla, toca [[Desactivar]] en la misma tarjeta y escribe tu contraseña.",
    ],
    notas: [
      {
        // v0.16.1: the device is remembered for 72 hours without use, not 400 days
        // (owner's decision of 2026-12-08), so the same phone asks again after 3 idle days.
        titulo: "En aparatos nuevos, o tras 3 días sin entrar",
        texto:
          "En el teléfono donde ya entraste no te lo pide cada vez. Lo pide cuando entras desde otro aparato, si borraste los datos del navegador o si pasaste 3 días sin abrir Sevenz.",
      },
      {
        titulo: "Si tu cuenta no tiene WhatsApp",
        texto: "El código va a tu correo. Puedes agregar un número en Seguridad de la cuenta, con [[Agregar número]].",
      },
      {
        titulo: "Si no puedes recibir el código",
        texto:
          "Perdiste el teléfono y no entras al correo: escríbenos por el canal de soporte. Comprobamos que eres tú y te ayudamos a entrar.",
        cuidado: true,
      },
    ],
  },
  {
    // CT-184, v0.15.0. Every label below was read off the dev screens on 2026-11-30 by
    // `dashboard/scripts/ayuda/temas/promociones.mjs`, which also takes the pictures: it
    // activates one campaign on the demo business and deletes it at the end. Step 1 and
    // the pictures were re-taken on 2026-12-11, when the way in moved from the catalogue's
    // ⋮ menu to the purple «Promociones» card next to «Pedidos».
    slug: "hacer-una-promocion",
    numero: 21,
    grupo: "ocasional",
    titulo: "Hacer una promoción",
    resumen:
      "Rebajas tus precios por unos días, como en el Black Friday. Tus clientes ven el descuento en tu catálogo y, al vender, Sevenz lo cobra por ti.",
    pasos: [
      {
        texto: "En [[Catálogo]], toca la tarjeta [[Promociones]], al lado de [[Pedidos]].",
        pista: "La tarjeta te dice cuántas promociones tienes activas.",
        imagen: "hacer-una-promocion/1",
      },
      { texto: "Pulsa [[Crear promoción]].", imagen: "hacer-una-promocion/2" },
      {
        texto: "En [[1/3 Datos]], escribe el [[Nombre]] y elige la [[Fecha de inicio]] y la [[Fecha de cierre]].",
        pista: "El nombre lo ven tus clientes. Empieza a las 12:00 a. m. del día de inicio y termina a las 11:59 p. m. del día de cierre. Con [[Subir banner]] le pones una imagen horizontal, que sale arriba de tus productos.",
        imagen: "hacer-una-promocion/3",
      },
      {
        texto: "En [[¿Dónde aplica el descuento?]] deja marcado dónde vale: en los pedidos de tu catálogo y en tus ventas de contado, a fiado y en apartado. Pulsa [[Siguiente]].",
        pista: "En los pedidos del catálogo cuenta cómo lo registras tú: [[Registro de contado]], [[Registro fiado o crédito]] o [[Registro apartado]]. Un fiado con abono parcial cuenta como fiado.",
        imagen: "hacer-una-promocion/4",
      },
      {
        texto: "En [[2/3 Descuentos]], escribe el porcentaje. Con [[Todos los productos]] marcado, baja el precio de todos tus productos.",
        pista: "Con [[Excluir productos]] dejas algunos fuera. Con [[+ Agregar otro porcentaje]] haces otro grupo, con otro descuento y sus propios productos. Un producto solo puede estar en un grupo.",
        imagen: "hacer-una-promocion/5",
      },
      {
        texto: "En [[3/3 Resumen]] revísalo todo y pulsa [[Activar promoción]].",
        pista: "Si empieza otro día, el botón dice [[Programar promoción]]: queda guardada y arranca sola en su fecha.",
        imagen: "hacer-una-promocion/6",
      },
      {
        texto: "Esto es lo que ve tu cliente en tu catálogo: el descuento, el precio de siempre tachado y hasta cuándo dura.",
        pista: "Con [[Ver]] tu cliente ve solo los productos de la promoción y, si le subiste banner, la imagen completa arriba. Con la X vuelve a todo el catálogo.",
        imagen: "hacer-una-promocion/7",
      },
      {
        texto: "Para terminarla antes de su fecha, entra a la promoción y pulsa [[Finalizar promoción]].",
        pista: "Con [[Editar]] cambias las fechas, los porcentajes o los productos. Los cambios valen para los pedidos nuevos.",
        imagen: "hacer-una-promocion/8",
      },
    ],
    cierre: [
      "Al registrar una venta o un pedido, el descuento se aplica solo si la forma de pago es una de las que marcaste. Si no lo es, Sevenz te avisa del total antes de guardar.",
    ],
    notas: [
      {
        titulo: "Una promoción a la vez",
        texto:
          "Dos promociones no pueden coincidir en las mismas fechas. Si las fechas se cruzan con otra, Sevenz te dice con cuál para que elijas otras.",
      },
      {
        titulo: "Los pedidos que ya llegaron guardan su precio",
        texto:
          "Si cambias o finalizas la promoción, los pedidos que tus clientes ya enviaron se quedan con el precio que vieron ese día. Los nuevos van al precio de siempre.",
      },
      {
        titulo: "Si un precio queda por debajo del costo",
        texto: "El resumen te avisa antes de activar. Es solo un aviso: tú decides si la activas así.",
        cuidado: true,
      },
      {
        titulo: "Extender la promoción",
        texto:
          "En el primer paso, [[Extender la promoción]] le pone una segunda fecha. Al llegar el cierre, la promoción sigue hasta esa fecha y tu catálogo dice «¡Extendida!».",
      },
      {
        titulo: "Productos que creas durante una promoción",
        texto:
          "Al crear o editar un producto mientras hay una promoción activa o programada, sale una casilla con su nombre para decidir si ese producto entra.",
      },
    ],
  },
  {
    // PL-48 step 1.3, v0.15.0. Labels read off the dev screens on 2026-11-30 by
    // `dashboard/scripts/ayuda/temas/eliminar-cuenta.mjs`, on a throwaway account with the
    // demo's name (the code goes by email, and the demo's address is invented). The first
    // picture is the one of «Mi negocio»: the same menu.
    slug: "eliminar-tu-cuenta",
    numero: 22,
    grupo: "una-vez",
    titulo: "Eliminar tu cuenta",
    resumen:
      "Puedes pedir que borremos tu cuenta y los datos de tu negocio. Se elimina 30 días después, y hasta ese día puedes cancelarlo.",
    pasos: [
      { texto: "Abre el menú y entra a [[Mi negocio]].", imagen: "mi-negocio/1" },
      {
        // Since dashboard fa582a26 (2026-12-28) the card lives in «Seguridad de la cuenta». The
        // picture is topic 20's: the same row.
        texto: "Toca [[Seguridad de la cuenta]].",
        imagen: "verificacion-en-dos-pasos/7",
      },
      {
        texto: "Al final, en [[Eliminar mi cuenta]], toca [[Eliminar]].",
        imagen: "eliminar-tu-cuenta/1",
      },
      {
        texto: "Lee lo que se va a borrar y toca [[Enviar código]].",
        pista: "El código llega al correo de tu cuenta. Así comprobamos que eres tú.",
        imagen: "eliminar-tu-cuenta/2",
      },
      {
        texto: "Escribe el código de 6 dígitos y toca [[Eliminar mi cuenta]].",
        pista: "Vence en 10 minutos. Si no te llega, [[Reenviar código]] pide otro.",
        imagen: "eliminar-tu-cuenta/3",
      },
      {
        texto: "Listo: [[Seguridad de la cuenta]] dice la fecha en que se eliminará, y [[Mi negocio]] te la recuerda en rojo. Hasta ese día puedes seguir usando tu cuenta.",
        pista: "También te enviamos un correo con la fecha.",
        imagen: "eliminar-tu-cuenta/4",
      },
      {
        texto: "Si cambias de opinión, toca [[Cancelar eliminación]]. Está en [[Seguridad de la cuenta]] y arriba de [[Inicio]].",
        imagen: "eliminar-tu-cuenta/5",
      },
    ],
    notas: [
      {
        titulo: "Qué se borra",
        texto:
          "Tu negocio, tus clientes, tus productos y todo tu historial. Los enlaces de saldo que les mandaste a tus clientes y tu catálogo dejan de funcionar. Pasados los 30 días no se puede recuperar.",
        cuidado: true,
      },
      {
        titulo: "Sin la app",
        texto:
          "También puedes pedirlo en sevenz.site/eliminar-cuenta: escribes el correo de tu cuenta y el código que te llega. Los 30 días cuentan igual.",
      },
      {
        titulo: "Lo que conservamos",
        texto:
          "Los datos de la cuenta, el historial de tu plan y de tus pagos, y la constancia de que la cuenta se eliminó. El detalle está en la Política de privacidad.",
      },
      {
        titulo: "Si solo quieres dejar de usarla",
        texto:
          "No hace falta eliminarla. Una cuenta sin plan pasa a solo lectura: sigues viendo lo que te deben y tu historial, y nada se borra.",
      },
    ],
  },
  {
    // CT-186, v0.16.0. Labels read off the dev screens on 2026-12-08 by
    // `dashboard/scripts/ayuda/temas/apartado.mjs`, which also takes the pictures; with
    // `--finalizar` it creates the demo layaway that topic 24 walks through. In Colombia the app
    // says «Plan separe» (`dashboard/lib/layaways/naming.ts`): the steps are the same.
    //
    // v0.19.0 (2026-12-13): the payment step is a page. No «Pagar» card and no sheet: the
    // layaway's fields are on «3/4 Registrar pago», its button reads «Continuar» (it was
    // «Apartar») and the screen that summed up the first payment is gone, so the topic went
    // from 13 steps to 12. Labels read again off the release's screens that day.
    //
    // v0.23.0 (dashboard d7122c11 and 9f48573d, owner's requests of 2026-12-27): the layaway pays
    // like a cash sale or a fiado. The «Detalles de pago» heading and the «Total en …» cards are
    // gone, the footer carries «Total» and «Paga ahora» over «Continuar», and «Abono inicial
    // (opcional)» reads «Abono inicial». Pictures 2 to 9 re-taken on the dev screen that day.
    slug: "apartar-un-producto",
    numero: 23,
    grupo: "ocasional",
    titulo: "Apartar un producto",
    resumen:
      "Le guardas los productos a un cliente mientras te los paga por partes. Se los entregas cuando termine, o antes si tú quieres.",
    descripcion:
      "Cómo apartar productos en Sevenz: abono inicial, fecha límite, cuotas, qué pasa si el cliente cancela y los avisos por WhatsApp.",
    pasos: [
      {
        // «Fiado o venta» until v0.20.0.
        texto: "Arma la venta como siempre, con [[Registrar]] y [[Venta]]. En [[2/4 Carrito]], pulsa [[Ir a pago]].",
        imagen: "apartar-un-producto/1",
      },
      {
        // «¿Cuánto paga?» until v0.20.0, when the card took the same question as a sale's.
        texto: "En [[3/4 Registrar pago]], en [[¿Cómo paga?]], elige [[Apartado]].",
        pista: "Un apartado necesita un cliente: no se puede apartar a Mostrador.",
        imagen: "apartar-un-producto/2",
      },
      {
        texto: "Si te deja algo hoy, escríbelo en [[Abono inicial]] y elige la moneda en que te lo da.",
        pista: "Si no abona hoy, déjalo vacío. Si abona, elige también el [[Método de pago]]. Debajo, en [[Equivalencia]], ves lo que queda guardado y qué parte del total es; abajo, en [[Paga ahora]], lo mismo junto al total.",
        imagen: "apartar-un-producto/3",
      },
      {
        texto: "En [[Fecha límite]] elige hasta cuándo tiene para pagarlo.",
        pista: "Vienen 30 días. Si llega la fecha sin completar el pago, el apartado sale como «Vencido». La app no lo cancela sola.",
        imagen: "apartar-un-producto/4",
      },
      {
        texto: "En [[Cuotas]] elige si lo paga de una vez o por partes.",
        pista: "Lo que falta se reparte en cuotas iguales hasta la fecha límite.",
        imagen: "apartar-un-producto/5",
      },
      {
        texto: "En [[Si el cliente cancela]] elige qué pasa con lo abonado si se arrepiente.",
        // «Otro monto» until 2026-12-11, when the owner had it changed to a typed percentage.
        // The picture was re-taken with the new label on 2026-12-13 (v0.19.0).
        pista: "Puedes devolverle todo, quedarte con un porcentaje del total o escribir el tuyo en [[Otro porcentaje]].",
        imagen: "apartar-un-producto/6",
      },
      {
        texto: "Debajo ves cuánto retendrías si cancela, en dinero y en porcentaje.",
        imagen: "apartar-un-producto/7",
      },
      {
        // The box (1d-1g) depends on the plan and on the Mi negocio switch: with it on, a green
        // notice stands in its place; without Max or trial, ticking it opens the Max notice.
        texto: "Si quieres que Sevenz le avise a tu cliente por WhatsApp, marca [[Activar notificaciones de sistema de apartado vía WhatsApp]].",
        pista: "Le llega el resumen al apartar, el aviso antes de cada cuota y el aviso cuando termina de pagar. Si ya los tienes activos, en su lugar ves un aviso verde que lo dice. Vienen con el plan Max y durante tu prueba.",
        imagen: "apartar-un-producto/8",
      },
      {
        // «Apartar» until v0.19.0. Nothing is saved here: the layaway is written by «Finalizar».
        texto: "Si quieres, adjunta una [[Foto (opcional)]] y una [[Descripción (opcional)]]. Pulsa [[Continuar]].",
        pista: "Todavía no se guarda nada: el apartado queda registrado al final, con [[Finalizar]]. Desde ese momento los productos salen del disponible de tu catálogo hasta que los entregues o se cancele el apartado.",
        imagen: "apartar-un-producto/9",
      },
      {
        texto: "En [[4/4 Información del cliente]], escribe su nombre o su cédula en [[Buscar cliente]], y tócalo cuando aparezca.",
        pista: "Si no existe todavía, lo creas ahí mismo, como en una venta fiada. Debajo de su nombre ves lo que le falta para retirar.",
        imagen: "apartar-un-producto/10",
      },
      {
        texto: "Pulsa [[Finalizar]], que lleva el nombre de tu cliente.",
        imagen: "apartar-un-producto/11",
      },
      {
        texto: "Listo. Con [[Compartir]] le mandas el detalle del apartado, y con [[Ver apartado]] lo abres.",
        pista: "Si Sevenz le mandó el resumen por WhatsApp, la pantalla te lo dice.",
        imagen: "apartar-un-producto/12",
      },
    ],
    notas: [
      {
        // `dashboard/components/dashboard/order-currency-payment-form.tsx` mounts the same fields.
        titulo: "También desde un pedido",
        texto:
          "Al registrar un pedido de tu catálogo, la forma de pago ofrece [[Apartado]] con los mismos campos.",
      },
      {
        titulo: "Cada moneda por su lado",
        texto:
          "Si apartas productos en dólares y en euros, cada moneda lleva su propio abono y lo que falta. Nunca se suman entre ellas.",
      },
      {
        titulo: "En Colombia se llama plan separe",
        texto: "Si tu negocio está en Colombia, la app dice «Plan separe» donde aquí dice «Apartado». Los pasos son los mismos.",
      },
    ],
  },
  {
    // CT-186, v0.16.0. Read only: `dashboard/scripts/ayuda/temas/apartado-gestion.mjs <id>`
    // opens every sheet of the demo layaway and closes it without saving.
    slug: "abonar-entregar-o-cancelar-un-apartado",
    numero: 24,
    grupo: "ocasional",
    titulo: "Abonar, entregar o cancelar un apartado",
    resumen:
      "Todo lo que pasa después de apartar: los abonos, la entrega, darle más tiempo o cancelarlo.",
    descripcion:
      "Cómo registrar abonos a un apartado en Sevenz, entregar los productos, cambiar la fecha límite o cancelarlo con su retención.",
    pasos: [
      {
        texto: "En [[Inicio]], toca la tarjeta [[Apartados]].",
        pista: "El número en rojo son los que ya están pagados y esperan que los entregues.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/1",
      },
      {
        texto: "Toca el apartado que quieres ver.",
        pista: "Primero salen los pagados por entregar, luego los vencidos, y el resto por fecha límite.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/2",
      },
      {
        texto: "En el detalle ves lo abonado, lo que falta y las cuotas. Cuando te traiga dinero, pulsa [[Abonar]].",
        pista: "También llegas aquí desde la ficha del cliente.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/3",
      },
      {
        texto: "Escribe el [[Monto]], elige la moneda y el [[Método de pago]], y pulsa [[Abonar]].",
        pista: "Arriba te dice cuánto falta para retirar, también en bolívares.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/4",
      },
      {
        texto: "Cuando venga a buscarlo, pulsa [[Entregar]] y marca lo que se lleva.",
        pista: "Solo se entrega lo que ya está cubierto por lo abonado en su moneda. Puede llevarse una parte hoy y el resto otro día.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/5",
      },
      {
        // «Entregar … sin completar el pago» until 2026-12-11: the owner had the label shortened.
        // With several uncovered products each button still carries its product's name.
        texto: "Si se lleva un producto sin terminar de pagarlo, toca [[Entregar sin completar pago]] en ese producto.",
        // The picture has two uncovered products, so its buttons read «Entregar Harina de maíz
        // 1 kg sin completar pago»: the hint says so, or the label above would not match it.
        pista: "Lo que le falta de ese producto queda como fiado, con el plazo de pago que elijas. Si faltan varios productos por pagar, cada botón lleva el nombre del suyo.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/6",
      },
      {
        texto: "Para darle más tiempo o cancelarlo, abre el menú de los tres puntos.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/7",
      },
      {
        texto: "Con [[Cambiar fecha límite]] eliges la [[Nueva fecha límite]] y las cuotas de lo que falta.",
        pista: "Las cuotas pagadas no cambian. Debajo ves cómo quedan las nuevas antes de guardar.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/8",
      },
      {
        texto: "Con [[Cancelar apartado]], primero dices quién cancela.",
        pista: "Si el negocio no puede entregarlo, no se aplica la retención.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/9",
      },
      {
        texto: "Después eliges qué pasa con lo abonado y pulsas [[Cancelar apartado]].",
        pista: "Puedes devolverlo todo, devolverlo menos la retención acordada, dejarlo a favor del cliente o pasarlo a otro producto. Si el cliente te debe fiados, también sale [[Abonar a sus fiados]]. Los productos vuelven al disponible de tu catálogo.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/10",
      },
      {
        // The last button of the detail until 2026-12-11, when the owner had «Compartir» moved
        // into the three-dot menu, first of the list. Read off the release's screen and the
        // picture re-taken on 2026-12-13 (v0.19.0).
        texto: "Para mandarle a tu cliente el detalle del apartado, abre el menú de los tres puntos y pulsa [[Compartir]].",
        pista: "Le llega su enlace de siempre, abierto en este apartado.",
        imagen: "abonar-entregar-o-cancelar-un-apartado/11",
      },
    ],
    notas: [
      {
        titulo: "Cada entrega es una venta",
        texto:
          "Lo que entregas sale en el historial del cliente como «Apartado entregado» y cuenta en tus Reportes como venta.",
      },
      {
        titulo: "Un apartado vencido no se cancela solo",
        texto:
          "Si pasa la fecha límite sin completar el pago, sale como «Vencido». Tú decides si le das más tiempo o lo cancelas.",
      },
      {
        titulo: "Los avisos por WhatsApp",
        texto:
          "Con el plan Max, o durante tu prueba, Sevenz le avisa a tu cliente antes de cada cuota y cuando termina de pagar. Se encienden y se apagan en [[Mi negocio]], en [[Notificaciones]], con [[Notificaciones de apartado]].",
      },
      {
        titulo: "Eliminar un apartado",
        texto:
          "En el menú de los tres puntos está [[Eliminar]]. Si tiene abonos, primero hay que cancelarlo para decidir qué pasa con el dinero. Si ya entregó productos, no se puede eliminar.",
        cuidado: true,
      },
    ],
  },
  {
    // 2026-12-12, the long-press menus (dashboard 6ca66e3), asked for by the owner that day: «Un
    // tema nuevo». Read only: `dashboard/scripts/ayuda/temas/atajos.mjs` opens each menu with
    // the right click's event and chooses nothing. A real finger is not what it photographs.
    slug: "atajos-al-mantener-presionado",
    numero: 25,
    grupo: "diario",
    titulo: "Atajos: mantener presionado",
    resumen:
      "Mantén presionado un cliente, un producto o una promoción y haz lo más común sin entrar a su ficha.",
    descripcion:
      "Cómo usar los atajos de Sevenz: mantén presionado un cliente para registrarle un fiado o un abono, compartir su saldo o editarlo, y un producto o una promoción para editarlos o eliminarlos.",
    pasos: [
      {
        texto: "En [[Clientes]] o en [[Inicio]], mantén presionado un cliente.",
        pista: "En la computadora, haz clic derecho sobre él. Si mueves el dedo mientras lo presionas, Sevenz entiende que quieres bajar por la lista y no abre el menú.",
        imagen: "atajos-al-mantener-presionado/1",
      },
      {
        texto: "Elige qué hacer: [[Compartir saldo]], [[Editar]], [[Notificaciones]], [[Registrar fiado]], [[Registrar abono]] o [[Mover a papelera]].",
        pista: "[[Compartir saldo]] abre WhatsApp con el mensaje de su saldo; si el cliente no tiene número guardado, Sevenz te lo pide primero. [[Mover a papelera]] te pide confirmarlo antes.",
        imagen: "atajos-al-mantener-presionado/2",
      },
      {
        texto: "En [[Catálogo]], mantén presionado un producto, o toca sus tres puntos, y elige [[Compartir]], [[Publicar en catálogo]], [[Editar]] o [[Eliminar]].",
        pista: "El chip de [[Publicar en catálogo]] dice si tus clientes lo ven en tu catálogo («Publicado») o no («Oculto»): tócala para cambiarlo. [[Eliminar]] lo manda a la papelera, después de pedirte confirmarlo.",
        imagen: "atajos-al-mantener-presionado/3",
      },
      {
        texto: "En [[Catálogo]], toca la tarjeta [[Promociones]] y luego los tres puntos de una promoción.",
        pista: "También se abre manteniendo presionada la promoción.",
        imagen: "atajos-al-mantener-presionado/4",
      },
      {
        texto: "Elige [[Editar]], [[Finalizar promoción]] o [[Eliminar promoción]].",
        pista: "Una promoción que ya se usó en una venta o en un pedido no se puede eliminar: finalízala.",
        imagen: "atajos-al-mantener-presionado/5",
      },
    ],
    notas: [
      {
        titulo: "Al terminar, vuelves a donde estabas",
        texto:
          "Si registras un fiado o un abono desde el menú, al terminar o al volver atrás regresas a la lista desde la que lo abriste.",
      },
    ],
  },
  {
    // v0.20.0 (MS-5, push notices), new topic. Captures by
    // `dashboard/scripts/ayuda/temas/avisos.mjs`, read only: the window is closed with «Ahora
    // no» and nothing is switched. Seen on the release's dev server on 2026-12-18: the window on
    // Inicio and the switch in Mi negocio. NOT seen there, and written from the code instead
    // (dashboard components/dashboard/push-prompt-dialog.tsx, push-settings.tsx, lib/push/*.ts):
    // the phone's own question, the two confirmations, the blocked and iPhone texts, and every
    // notice with its hour. A headless browser cannot grant the permission, and no notice was
    // sent on this run.
    slug: "avisos-en-tu-telefono",
    numero: 26,
    grupo: "una-vez",
    titulo: "Avisos en tu teléfono",
    resumen:
      "Sevenz te avisa en el teléfono aunque no tengas la app abierta: cuando entra un pedido, cuando un producto se está agotando, cada mañana lo que tienes por cobrar y, por la tarde, cómo cerró tu día.",
    descripcion:
      "Cómo activar en Sevenz los avisos en tu teléfono: pedidos nuevos, productos por agotarse, resumen de la mañana y cierre del día, de la semana y del mes. Qué hacer si están bloqueados o si usas iPhone.",
    pasos: [
      {
        texto: "Al abrir Sevenz, en [[Inicio]], sale [[Recibe avisos en este teléfono]]. Pulsa [[Activar]].",
        pista: "Si no los quieres ahora, pulsa [[Ahora no]]: la app te lo vuelve a ofrecer la próxima vez que la abras, hasta que los actives.",
        imagen: "avisos-en-tu-telefono/1",
      },
      {
        // No picture: the question is the phone's own, drawn by the browser or the system, and
        // the capture browser cannot show it. Its wording changes with each phone.
        texto: "Tu teléfono te pregunta si le das permiso a Sevenz para mandarte avisos. Acéptalo.",
        pista: "Al aceptar, la app te confirma: «Listo, te llegarán avisos en este teléfono.».",
      },
      {
        texto: "Para apagarlos o volver a encenderlos, abre el menú, entra a [[Mi negocio]] y toca [[Notificaciones]].",
        imagen: "avisos-en-tu-telefono/2",
      },
      {
        texto: "Usa el interruptor [[Avisos en este teléfono]].",
        pista: "Vale solo para el aparato que tienes en la mano: cada teléfono o computadora se activa por separado. Si lo apagas, a ese aparato no le llega ninguno.",
        imagen: "avisos-en-tu-telefono/3",
      },
      {
        // Dashboard migrations 291 and 295 (MS-5): the stock notices and their own switch, drawn
        // only while the device's switch is on. Picture taken on dev.sevenz.site on 2026-12-27
        // by `dashboard/scripts/ayuda/raw/avisos-inventario-1227-capturas.mjs ayuda`.
        texto: "Debajo sale [[Avisos de inventario]]. Con él decides si ese teléfono te avisa de los productos que se están agotando.",
        pista: "Viene encendido y solo sale con [[Avisos en este teléfono]] activado. Si lo apagas, los demás avisos te siguen llegando.",
        imagen: "avisos-en-tu-telefono/4",
      },
      {
        texto: "Para elegir desde cuántas unidades te avisa, entra a [[Reportes]], toca [[Inventario]] y cambia [[Avísame cuando queden]].",
        pista: "Si pones 5, te avisa cuando quedan 5 y cada vez que baja más, hasta que se agota. Si pones 0, no te llega ningún aviso de inventario.",
        imagen: "ver-tus-reportes/14",
      },
    ],
    notas: [
      {
        // dashboard lib/push/notices.ts, morning-summary.ts and closes.ts. The hours are the
        // business's own clock.
        titulo: "Qué avisos llegan, y cuándo",
        texto:
          "Un pedido nuevo de tu catálogo, al momento. Un producto que se está agotando o que se agotó, también al momento: uno por producto, cada vez que baja. A las 3 de la tarde, los pedidos que siguen sin atender. El resumen de la mañana, entre las 7 y las 9, con lo que tienes por cobrar, los clientes con el plazo vencido y los pedidos por atender. Y por la tarde, uno solo: el cierre del día a las 5, el viernes el cierre de la semana a las 5:30, y el último día del mes el cierre del mes a las 7 de la noche. Además te avisa cuando un recibo o un aviso de WhatsApp no le llegó a tu cliente.",
      },
      {
        titulo: "Al tocar un aviso, se abre lo que nombra",
        texto:
          "El del pedido abre ese pedido, y el de los pedidos sin atender, la lista. El de un producto abre su ficha. El resumen de la mañana abre [[Inicio]], y el de los lunes y los jueves abre [[Reportes]] cuando habla de lo que te deben, de tus ventas o de tus productos. Los cierres abren su tarjeta en [[Reportes]]. El de un aviso que no llegó abre [[Notificaciones]]. Y [[Hoy no registraste ventas]] abre una venta nueva.",
      },
      {
        // morning-summary.ts and closes.ts: nothing is sent with every figure at zero, the
        // summary gets rarer after 7 days without registering, and Monday to Wednesday a day
        // with no sale sends «Hoy no registraste ventas» instead of the close.
        titulo: "No todos los días llegan todos",
        texto:
          "Si no tienes nada por cobrar ni pedidos por atender, esa mañana no llega el resumen. Los lunes y los jueves, si ese día te tocaba el resumen por WhatsApp, te llega en el teléfono en su lugar, con las mismas cifras. Y si llevas más de una semana sin registrar nada, llegan menos avisos. De lunes a miércoles, si a las 5 no has registrado ventas, el aviso es [[Hoy no registraste ventas]], para que no se te pase anotarlas.",
      },
      {
        // push-settings.tsx and push-prompt-dialog.tsx, the two texts for a blocked permission.
        titulo: "Si dice que los avisos están bloqueados",
        texto:
          "Es que alguna vez le dijiste a tu teléfono que no. Sevenz no puede cambiarlo por ti. En el navegador, toca el candado junto a la dirección › Permisos › Notificaciones › Permitir. Si tienes Sevenz instalada, mantén presionado su ícono › Información de la app › Notificaciones › Permitir.",
        cuidado: true,
      },
      {
        titulo: "En iPhone, primero agrega Sevenz a tu pantalla de inicio",
        texto:
          "En iPhone los avisos solo llegan si agregaste Sevenz a tu pantalla de inicio: abre Compartir › Agregar a inicio. Mientras no lo hagas, la app no te los ofrece. Cómo se hace está en «Instalar la app en tu teléfono».",
      },
      {
        titulo: "No son los avisos de WhatsApp",
        texto:
          "El resumen semanal por WhatsApp se enciende y se apaga aparte, en [[Avisos por WhatsApp]], ahí mismo en [[Notificaciones]]. Si tienes los dos encendidos, lo de los lunes y los jueves te llega al teléfono, no por WhatsApp. El cierre del mes y los avisos de tu cuenta te siguen llegando por WhatsApp.",
      },
    ],
  },
  {
    // New on 2026-12-19 (dashboard CT-195). Captures by `dashboard/scripts/ayuda/temas/producto-foto.mjs`
    // with an invented invoice read by the real AI, in a test business of dev. Labels read off that
    // screen. The warning for an invoice added before, and the «Revisar» line, were seen the same day.
    // Steps 5 and 6 (currency and packs) and all ten captures are from 2026-12-27 (dashboard CT-198).
    slug: "crear-productos-con-una-foto",
    numero: 27,
    grupo: "ocasional",
    titulo: "Crear productos con una foto",
    resumen:
      "Le tomas una foto a la factura de tu proveedor y Sevenz lee los productos, las cantidades y los costos. Tú revisas y guardas.",
    descripcion:
      "Cómo cargar tu inventario en Sevenz con la foto de una factura, una nota de entrega, un ticket o la etiqueta de un producto, sin escribir los productos uno por uno.",
    pasos: [
      { texto: "En [[Catálogo]], pulsa [[Crear producto]].", imagen: "crear-productos-con-una-foto/1" },
      { texto: "Elige [[Crear desde foto (AI)]].", imagen: "crear-productos-con-una-foto/2" },
      {
        texto: "Toca el recuadro para elegir las fotos de tu galería, o [[Tomar foto]] para usar la cámara.",
        pista: "Sirven la factura, la nota de entrega, el ticket o el producto con su etiqueta. Van hasta 10 fotos a la vez. [[Tomar foto]] sale en el teléfono, no en la computadora.",
        imagen: "crear-productos-con-una-foto/3",
      },
      {
        texto: "Espera a que diga [[Listo]] y pulsa [[Ver resultados]].",
        pista: "Puedes seguir usando la app mientras lee.",
        imagen: "crear-productos-con-una-foto/4",
      },
      {
        texto: "Si es una factura, elige arriba en qué moneda guardas sus costos: [[Bolívares]], [[Dólares]] o [[Euros]].",
        pista: "Debajo dice el cambio que se usa. Si la factura trae su total en bolívares y en dólares, sale de ahí. Si no, es la tasa BCV del día de la factura. En Colombia no sale: los costos van en pesos.",
        imagen: "crear-productos-con-una-foto/5",
      },
      {
        texto: "Si un producto vino en bulto, elige [[Por unidad]] o [[Por bulto]]. Si vino en saco, [[Por saco]] o [[Por kilo]].",
        pista: "Debajo dice cuánto entra y a qué costo, por ejemplo 24 unidades a $1,10 cada una. Si el bulto no trae esa cantidad, corrígela en [[Unidades por bulto]].",
        imagen: "crear-productos-con-una-foto/6",
      },
      {
        texto: "Si el producto es nuevo, dice [[Por crear]]. Pulsa [[Crear este producto]].",
        imagen: "crear-productos-con-una-foto/7",
      },
      {
        texto: "Se abre el producto con lo que se leyó. Revísalo, sigue con [[Continuar]] y al final pulsa [[Crear producto]].",
        pista: "El precio ya viene calculado con 30 % de ganancia sobre el costo. Si quieres otro, cámbialo en el paso [[2/4 Precio]].",
        imagen: "crear-productos-con-una-foto/8",
      },
      {
        texto: "Si ya lo tienes, dice [[¿Ya lo tienes?]]. Pulsa el botón de sumar, por ejemplo [[Sumar 40 al inventario]], y lo que entra se suma a lo que había.",
        pista: "Encima del botón ves cómo quedan el costo y el precio. Si en realidad es otro, pulsa [[Es otro producto: crearlo]].",
        imagen: "crear-productos-con-una-foto/9",
      },
      {
        texto: "Los que terminas quedan en verde. Sigue con el resto.",
        pista: "Si quieres corregir uno que ya creaste o sumaste, pulsa [[Editar producto]]. Al terminar vuelves a esta lista.",
        imagen: "crear-productos-con-una-foto/10",
      },
      {
        texto: "Cuando termines, pulsa [[Finalizar]]: vuelves al Catálogo con tus productos.",
        pista: "Si te falta alguno por crear o sumar, te pregunta antes de salir. Los que no creaste ni sumaste no entran en tu catálogo ni en tu inventario.",
        imagen: "crear-productos-con-una-foto/11",
      },
    ],
    notas: [
      {
        titulo: "Revisa siempre lo que se leyó",
        texto:
          "La lectura con IA acierta casi siempre, pero una foto borrosa o una letra a mano pueden confundirla. Lo que no se lee queda vacío, y los productos con dudas dicen [[Revisar]]. No se guarda nada hasta que tú lo tocas.",
        cuidado: true,
      },
      {
        titulo: "Si te avisa de la tasa BCV",
        texto:
          "Sale cuando el cambio de la factura está lejos de la tasa BCV de ese día. Puede ser que tu proveedor cobre a otra tasa, o que un número se haya leído mal. Compara el total con el papel antes de seguir.",
      },
      {
        titulo: "Si subes la misma factura dos veces",
        texto:
          "La app te avisa qué día ya sumaste ese inventario, y el botón pasa a decir «de todos modos». Si lo pulsas, se cuenta dos veces.",
        cuidado: true,
      },
      {
        // Until 2026-12-27 it said the cost did not change (dashboard CT-194, migration 299).
        titulo: "Al sumar, el producto toma el costo de la factura",
        texto:
          "Si el costo subió y el producto tiene un margen guardado, el precio sube con ese margen. Por ejemplo, un café que costaba $5 y ahora cuesta $6, con 30 % de margen, pasa de $6,50 a $7,80. Si el costo bajó, el precio se queda igual. También se queda igual el precio que escribiste a mano: la app te lo dice, y te avisa si queda por debajo del costo. Una factura anterior a tu última compra no cambia ni el costo ni el precio.",
        cuidado: true,
      },
      {
        titulo: "Termina antes de cerrar la página",
        texto:
          "Si recargas la página, la lista se pierde y hay que subir la foto otra vez. Lo que ya creaste o sumaste queda guardado.",
      },
      {
        // Until CT-197 the photo was not kept and the supplier data lived only in Reportes.
        titulo: "Tu factura queda guardada",
        texto:
          "La factura queda guardada con su foto y todo lo que dice: el proveedor, cómo pagaste, el IVA, la garantía y las devoluciones. La encuentras después en [[Proveedores]], en el menú. Mira «Ver las facturas de tus proveedores».",
      },
    ],
  },
  {
    // New on 2026-12-19 (dashboard CT-196). Captures by `dashboard/scripts/ayuda/temas/producto-excel.mjs`
    // with an invented file, in a test business of dev. Labels read off that screen.
    slug: "importar-productos-desde-excel",
    numero: 28,
    grupo: "una-vez",
    titulo: "Subir tus productos desde un Excel",
    resumen:
      "Si ya llevas tu lista de productos en Excel, súbela como la tienes. Sevenz reconoce las columnas y los crea todos juntos.",
    descripcion:
      "Cómo pasar tu lista de productos de Excel o CSV a Sevenz: subir el archivo, revisar las columnas, poner un margen para todos y crear los productos de una vez.",
    pasos: [
      { texto: "En [[Catálogo]], pulsa [[Crear producto]] y elige [[Importar excel]].", imagen: "importar-productos-desde-excel/1" },
      {
        texto: "Toca el recuadro y elige tu archivo.",
        pista: "Sirve un Excel (.xlsx) o un .csv, de hasta 4 MB y 2.000 filas, con las columnas en cualquier orden.",
        imagen: "importar-productos-desde-excel/2",
      },
      {
        texto: "En [[Revisa las columnas]], mira qué entendió Sevenz de cada una. Si una es otra cosa, cámbiala.",
        pista: "Debajo de cada título hay tres ejemplos de tu archivo. Si una columna no te sirve, elige [[No importar]].",
        imagen: "importar-productos-desde-excel/3",
      },
      {
        texto: "Confirma en qué moneda están los precios y los costos, y pulsa [[Continuar]].",
        pista: "Los precios se guardan en dólares o en euros. Si tu archivo los trae en bolívares, la app te lo dice.",
        imagen: "importar-productos-desde-excel/4",
      },
      {
        texto: "Si hay productos con costo y sin precio, escribe tu margen y pulsa el botón de al lado, por ejemplo [[Poner precio a 2]].",
        pista: "Con 30 %, un aceite que te cuesta $2,80 queda en $3,64. Los precios que ya trae tu archivo no se tocan.",
        imagen: "importar-productos-desde-excel/5",
      },
      {
        texto: "Si ya tienes un producto, la app te enseña qué cambiaría. Elige [[Actualizar precio y cantidad]] o [[Dejar como está]].",
        pista: "Aquí la cantidad del archivo reemplaza la que tienes, no se suma.",
        imagen: "importar-productos-desde-excel/6",
      },
      {
        texto: "Los que dicen [[Revisar]] tienen algo raro, como un precio por debajo del costo. Si está bien, pulsa [[Está bien así]].",
        imagen: "importar-productos-desde-excel/7",
      },
      {
        texto: "Pulsa el botón de abajo, por ejemplo [[Crear 5 productos]]. Antes de crearlos, la app te pide confirmar.",
        pista: "Si prefieres ir uno por uno, pulsa [[Abrir y crear]] en cada producto.",
        imagen: "importar-productos-desde-excel/8",
      },
      { texto: "Confirma con [[Crear]].", imagen: "importar-productos-desde-excel/9" },
      { texto: "Listo. Con [[Ver mi catálogo]] los ves todos.", imagen: "importar-productos-desde-excel/10" },
    ],
    notas: [
      {
        titulo: "Decide si tus clientes los ven",
        texto:
          "[[Mostrar en tu catálogo]] viene encendido: al crearlos, salen en el enlace que compartes. Apágalo antes de crear si todavía no quieres publicarlos.",
        cuidado: true,
      },
      {
        titulo: "Si tu Excel es antiguo",
        texto:
          "Un archivo que termina en .xls, o uno con contraseña, no se puede leer. Ábrelo en Excel y guárdalo con «Guardar como», en el tipo «Libro de Excel (.xlsx)».",
      },
      {
        titulo: "Las categorías se crean solas",
        texto:
          "Si tu archivo trae una columna de categoría, las que no tengas se crean con los productos. La app te dice cuáles antes de confirmar.",
      },
      {
        titulo: "Termina antes de cerrar la página",
        texto:
          "Si recargas la página, hay que subir el archivo otra vez. Lo que ya creaste queda guardado.",
      },
    ],
  },
  {
    // New on 2026-12-23 (dashboard CT-197), owner's decision in the Release session: «Sí, hazlo».
    // Captures by `dashboard/scripts/ayuda/temas/proveedores.mjs` with an invented invoice read by
    // the real AI, in a throwaway business of dev, at 375 px. Labels read off that screen. Step 9
    // was confirmed: the invoice and its photo were deleted, and the app went back to «Proveedores»
    // saying «Factura eliminada.».
    slug: "ver-las-facturas-de-tus-proveedores",
    numero: 29,
    grupo: "ocasional",
    titulo: "Ver las facturas de tus proveedores",
    resumen:
      "Cada factura que lees con una foto queda guardada con su foto: el proveedor, cómo pagaste, el IVA, la garantía y las devoluciones. Para reclamar o comparar precios.",
    descripcion:
      "Cómo ver, corregir y eliminar las facturas de tus proveedores en Sevenz: dónde están, qué datos guardan y cómo usarlas para reclamar una garantía.",
    pasos: [
      {
        texto: "Abre [[Menú]] y elige [[Proveedores]].",
        pista: "En la computadora, [[Proveedores]] está en el menú de la izquierda. También llegas desde [[Reportes]], pestaña [[Proveedores]], al tocar el nombre de uno: abajo salen sus facturas.",
        imagen: "ver-las-facturas-de-tus-proveedores/1",
      },
      {
        texto: "Toca el proveedor.",
        pista: "Debajo del nombre ves cuántas facturas tiene. Si tienes muchos, búscalo en [[Buscar proveedor]].",
        imagen: "ver-las-facturas-de-tus-proveedores/2",
      },
      {
        texto: "Arriba están sus datos: RIF o NIT, teléfono, dirección. En [[Costos de sus productos]], toca un producto para ver a cuánto te lo vendió en cada factura.",
        pista: "En rojo sale cuánto subió desde la compra anterior, y en verde cuánto bajó. Un producto aparece aquí cuando lo creas o lo sumas desde una factura.",
        imagen: "ver-las-facturas-de-tus-proveedores/10",
      },
      {
        texto: "Más abajo, en [[Facturas]], toca la que quieres ver.",
        imagen: "ver-las-facturas-de-tus-proveedores/3",
      },
      {
        texto: "Toca la foto para verla completa. Debajo están los datos de la compra, la garantía, las devoluciones, los productos y los datos del proveedor.",
        pista: "Los datos los leyó la IA de la foto. Compáralos con ella antes de reclamar. Si alguno está mal, pulsa [[Corregir datos]].",
        imagen: "ver-las-facturas-de-tus-proveedores/4",
      },
      {
        texto: "Cambia lo que esté mal. Por ejemplo, en [[Garantía]].",
        pista: "Si algo no aparece en la factura, déjalo vacío.",
        imagen: "ver-las-facturas-de-tus-proveedores/5",
      },
      {
        texto: "Pulsa [[Guardar]], abajo.",
        pista: "Si sales sin guardar, la app pregunta antes. Con [[Salir sin guardar]] pierdes los cambios.",
        imagen: "ver-las-facturas-de-tus-proveedores/6",
      },
      {
        texto: "Lo que corregiste dice [[Corregido por ti]].",
        pista: "Así distingues lo que leyó la IA de lo que escribiste tú. Si vuelves a subir la misma foto, tu corrección se queda.",
        imagen: "ver-las-facturas-de-tus-proveedores/7",
      },
      {
        texto: "Para eliminar la factura, pulsa [[Eliminar factura]], al final.",
        imagen: "ver-las-facturas-de-tus-proveedores/8",
      },
      {
        texto: "Confirma con [[Eliminar]].",
        pista: "Se borran la foto y los datos, y no se pueden recuperar: no pasan por la papelera. Tus productos y tu inventario no cambian.",
        imagen: "ver-las-facturas-de-tus-proveedores/9",
      },
    ],
    notas: [
      {
        titulo: "Cómo llega una factura aquí",
        texto:
          "Al leer una factura en [[Crear desde foto (AI)]], se guarda sola, aunque no crees ningún producto. Si subes otra foto de la misma factura, se une a ella. Mira «Crear productos con una foto».",
      },
      {
        titulo: "La foto se guarda como está",
        texto:
          "Se guarda todo lo que tiene impreso, también el nombre de quien compra y los números de la tarjeta, si el papel los trae. Solo la ves tú, y quien de tu equipo tenga permiso de ver tus proveedores: no sale en ningún enlace que compartas.",
        cuidado: true,
      },
      {
        titulo: "También en cada producto",
        texto:
          "En la ficha del producto, [[Compras]] enseña todas las facturas con las que lo compraste, de cualquier proveedor: la fecha, la cantidad, el costo y cuánto cambió. Toca una para abrir la factura. Una compra que se sumó sin costo no aparece.",
      },
      {
        titulo: "Para reclamar una garantía",
        texto:
          "Abre la factura y enséñale al proveedor la foto. La fecha de la compra, la garantía y el plazo para devoluciones están justo debajo.",
      },
    ],
  },
];

export function temaPorSlug(slug: string): Tema | undefined {
  return TEMAS.find((t) => t.slug === slug);
}

export function etiquetaDeGrupo(grupo: Grupo): string {
  return GRUPOS.find((g) => g.id === grupo)?.label ?? grupo;
}

// Todo el texto de un tema en una sola cadena, sin los corchetes, para que el
// buscador encuentre también por el nombre de un botón o por una pista.
export function textoBuscable(tema: Tema): string {
  const partes = [
    tema.titulo,
    tema.resumen,
    etiquetaDeGrupo(tema.grupo),
    ...tema.pasos.flatMap((p) => [p.texto, p.pista ?? ""]),
    ...(tema.cierre ?? []),
    ...tema.notas.flatMap((n) => [n.titulo, n.texto]),
  ];
  return partes.join(" ").replace(/\[\[|\]\]/g, "").toLowerCase();
}
