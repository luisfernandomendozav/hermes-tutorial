// Contenido del manual de Hermes Agent (Nous Research)
// Basado en la documentación oficial: https://hermes-agent.nousresearch.com/docs/

export type PersonaId = "secretaria" | "bienesraices" | "artistas" | "freelancer";

export interface Persona {
  id: PersonaId;
  label: string;
  shortLabel: string;
  emoji: string;
  description: string;
}

export const personas: Persona[] = [
  {
    id: "secretaria",
    label: "Asistente / Secretaria ejecutiva",
    shortLabel: "Asistente",
    emoji: "🗂️",
    description:
      "Manejas la agenda, correos y pendientes de una persona muy ocupada. Hermes se convierte en tu segundo par de manos.",
  },
  {
    id: "bienesraices",
    label: "Agente de bienes raíces",
    shortLabel: "Bienes raíces",
    emoji: "🏠",
    description:
      "Vendes y rentas propiedades. Hermes te ayuda con fichas, seguimiento de clientes, comparativas de mercado y publicaciones.",
  },
  {
    id: "artistas",
    label: "Manager de artistas",
    shortLabel: "Mgr. artistas",
    emoji: "🎤",
    description:
      "Coordinas fechas, riders, prensa y redes de uno o varios artistas. Hermes organiza el caos de la gira.",
  },
  {
    id: "freelancer",
    label: "Freelancer independiente",
    shortLabel: "Freelancer",
    emoji: "💼",
    description:
      "Diseñas, escribes, programas o consultas por tu cuenta. Hermes es tu asistente administrativo que no cobra por hora.",
  },
];

// ---------------------------------------------------------------------------
// Ejemplos de prompts por perfil
// ---------------------------------------------------------------------------

export interface PromptExample {
  title: string;
  prompt: string;
  note?: string;
}

export interface PromptCategory {
  category: string;
  icon: string;
  examples: Record<PersonaId, PromptExample>;
}

export const promptCategories: PromptCategory[] = [
  {
    category: "Redactar y responder",
    icon: "✍️",
    examples: {
      secretaria: {
        title: "Responder un correo delicado",
        prompt:
          "Redacta una respuesta amable pero firme a este correo. El licenciado no puede asistir a la reunión del jueves; propón el martes o miércoles de la próxima semana entre 10 y 12. Tono formal, en español, máximo 6 líneas: [pega aquí el correo]",
        note: "Pega el correo original después de los dos puntos. Hermes conserva el tono que le pidas.",
      },
      bienesraices: {
        title: "Ficha de propiedad lista para publicar",
        prompt:
          "Escribe una descripción atractiva para publicar este departamento: 2 recámaras, 2 baños, 85 m², piso 7 con vista, colonia Del Valle, $4.2 millones, estacionamiento y roof garden. Dame 3 versiones: una para portal inmobiliario, una para Instagram y una corta para WhatsApp.",
        note: "Pide siempre varias versiones: cada canal tiene su estilo.",
      },
      artistas: {
        title: "Comunicado de prensa",
        prompt:
          "Redacta un comunicado de prensa anunciando que 'Luna Roja' lanza su nuevo sencillo el 15 de agosto y arranca gira por 5 ciudades en septiembre. Tono profesional pero con energía, incluye un párrafo de biografía corta y datos de contacto de prensa al final.",
      },
      freelancer: {
        title: "Propuesta para un cliente nuevo",
        prompt:
          "Ayúdame a escribir una propuesta para un cliente que necesita rediseñar su sitio web. Presupuesto estimado: $25,000, entrega en 6 semanas, 3 rondas de revisión. Estructura: entendimiento del proyecto, alcance, entregables, tiempos, precio y condiciones de pago (50% anticipo).",
      },
    },
  },
  {
    category: "Organizar información",
    icon: "📋",
    examples: {
      secretaria: {
        title: "Minuta de reunión en segundos",
        prompt:
          "Convierte estas notas desordenadas en una minuta formal con: asistentes, temas tratados, acuerdos y responsables con fechas límite. Al final, dame la lista de pendientes en formato de tabla: [pega tus notas]",
      },
      bienesraices: {
        title: "Comparativa de propiedades",
        prompt:
          "Tengo estas 4 propiedades para mostrarle a un cliente que busca casa en el sur de la ciudad con presupuesto de $6 millones. Haz una tabla comparativa con precio, m², recámaras, antigüedad y precio por m², y dime cuál recomendarías y por qué: [pega los datos]",
      },
      artistas: {
        title: "Itinerario de gira (day sheet)",
        prompt:
          "Organiza esta información en un itinerario día por día para la banda: vuelos, hoteles, horarios de prueba de sonido y show, contactos de cada venue. Formato claro para compartir por WhatsApp con todo el equipo: [pega los datos de la gira]",
      },
      freelancer: {
        title: "Resumen de requerimientos",
        prompt:
          "Este cliente me mandó 14 mensajes de voz transcritos con ideas sueltas. Extrae los requerimientos concretos, agrúpalos por tema, marca cuáles se contradicen entre sí y dame una lista de preguntas que debo hacerle antes de cotizar: [pega la transcripción]",
      },
    },
  },
  {
    category: "Investigar en la web",
    icon: "🔎",
    examples: {
      secretaria: {
        title: "Logística de un viaje",
        prompt:
          "Busca vuelos directos de Ciudad de México a Monterrey para el martes 14 en la mañana, y 3 opciones de hotel cerca del centro de convenciones Cintermex con buena calificación. Preséntame las opciones en una tabla con precios aproximados.",
        note: "Hermes navega la web por ti y trae la información ya organizada.",
      },
      bienesraices: {
        title: "Estudio de mercado exprés",
        prompt:
          "Investiga en portales inmobiliarios cuánto cuestan los departamentos de 2 recámaras en la colonia Roma Norte. Dame el rango de precios, el promedio por m² y 5 ejemplos con sus ligas. Lo necesito para justificar el precio de venta con mi cliente.",
      },
      artistas: {
        title: "Investigar un promotor",
        prompt:
          "Investiga al promotor 'XYZ Producciones' que nos ofreció una fecha en Guadalajara: qué eventos ha hecho, reseñas, si hay quejas de artistas o incumplimientos. Dame un resumen con fuentes antes de que firmemos.",
      },
      freelancer: {
        title: "Precios de la competencia",
        prompt:
          "Investiga cuánto cobran los diseñadores freelance de logotipos e identidad de marca en México y en plataformas como Workana o Behance. Dame rangos por nivel de experiencia para saber si mis precios están bien posicionados.",
      },
    },
  },
  {
    category: "Agenda y seguimiento",
    icon: "📅",
    examples: {
      secretaria: {
        title: "Priorizar el día",
        prompt:
          "Estos son los pendientes del director para hoy: [lista]. Ordénalos por urgencia e importancia, dime cuáles puedo resolver yo directamente, cuáles necesitan su firma y arma un plan de la jornada bloque por bloque.",
      },
      bienesraices: {
        title: "Seguimiento de prospectos",
        prompt:
          "Lleva mi lista de prospectos: la familia Herrera vio la casa de Coyoacán el sábado y quedó de avisar; el Sr. Domínguez pidió opciones de renta bajo $18,000. Recuérdame mañana a las 10 dar seguimiento a los Herrera y prepárame un mensaje de WhatsApp cordial para reactivar la conversación.",
      },
      artistas: {
        title: "Control de fechas y deadlines",
        prompt:
          "Registra estas fechas confirmadas de la gira y sus deadlines: contrato de Puebla se firma antes del viernes, el rider técnico de Querétaro se entrega el 20, y el anticipo de Monterrey debe llegar el 25. Avísame un día antes de cada fecha límite.",
      },
      freelancer: {
        title: "Control de entregas y cobros",
        prompt:
          "Tengo 3 proyectos activos: logo para Café Norte (entrega viernes, ya pagó anticipo), sitio web de la Dra. Ríos (entrega en 2 semanas, falta el 50%), y newsletter mensual de TiendaVerde (se envía el día 1). Llévame el control: recuérdame las entregas con 2 días de anticipación y los cobros pendientes cada lunes.",
      },
    },
  },
  {
    category: "Documentos y archivos",
    icon: "📄",
    examples: {
      secretaria: {
        title: "Resumir un documento largo",
        prompt:
          "Lee el archivo @contrato_proveedor.pdf y dame un resumen de una página: partes, montos, fechas clave, obligaciones y cualquier cláusula que convenga revisar con el abogado antes de firmar.",
        note: "Con @ le indicas a Hermes qué archivo de tu computadora leer.",
      },
      bienesraices: {
        title: "Revisar un contrato de arrendamiento",
        prompt:
          "Lee @contrato_arrendamiento_depto5.pdf y verifica: monto de renta y depósito, vigencia, penalizaciones por terminación anticipada, quién paga mantenimiento, y si falta alguna cláusula típica de protección para el propietario. Resúmelo en lenguaje sencillo.",
      },
      artistas: {
        title: "Revisar una oferta de show",
        prompt:
          "Lee @oferta_festival.pdf y dime: caché ofrecido, forma de pago, qué cubre el promotor (vuelos, hotel, backline), exclusividad de radio, y compárala con las condiciones que aceptamos en el festival del año pasado que están en @condiciones_2025.md.",
      },
      freelancer: {
        title: "Generar factura y control",
        prompt:
          "Con los datos de @clientes.csv genera el texto de la factura para TiendaVerde por $8,500 de la newsletter de julio, y agrégala a mi archivo de control @ingresos_2026.csv con fecha de hoy y estatus 'por cobrar'.",
      },
    },
  },
  {
    category: "Redes sociales y marketing",
    icon: "📣",
    examples: {
      secretaria: {
        title: "Publicación corporativa",
        prompt:
          "Redacta un post de LinkedIn anunciando que la empresa fue reconocida como Mejor Proveedor 2026 por la cámara de comercio. Tono institucional pero humano, con 3 hashtags. Dame también una versión más relajada para el grupo interno de la empresa.",
      },
      bienesraices: {
        title: "Calendario de contenido inmobiliario",
        prompt:
          "Crea un calendario de contenido de 2 semanas para mi Instagram de bienes raíces: mezcla propiedades destacadas, tips para compradores primerizos y datos del mercado local. Dame el texto de cada post con su idea visual.",
      },
      artistas: {
        title: "Campaña de lanzamiento",
        prompt:
          "Arma el plan de contenido para las 2 semanas previas al lanzamiento del sencillo de Luna Roja: teasers, countdown, behind the scenes y post de estreno. Incluye textos para Instagram y TikTok, y los mejores horarios para publicar.",
      },
      freelancer: {
        title: "Promocionar mis servicios",
        prompt:
          "Escribe 5 posts para promocionar mis servicios de diseño en Instagram sin sonar desesperado: casos de éxito, proceso de trabajo, antes/después, testimonial y llamada a la acción. Con mi tono: cercano, directo y sin tecnicismos.",
      },
    },
  },
];

// ---------------------------------------------------------------------------
// Automatizaciones (cron) por perfil
// ---------------------------------------------------------------------------

export interface CronExample {
  title: string;
  schedule: string;
  prompt: string;
  delivery: string;
}

export const cronExamples: Record<PersonaId, CronExample[]> = {
  secretaria: [
    {
      title: "Briefing matutino del jefe",
      schedule: "Todos los días a las 7:30",
      prompt:
        "Todos los días a las 7:30 revisa el clima, las noticias principales del sector y recuérdame los compromisos del día del director. Mándame el resumen por Telegram antes de que llegue a la oficina.",
      delivery: "Telegram",
    },
    {
      title: "Recordatorio de pendientes",
      schedule: "Lunes a viernes a las 16:00",
      prompt:
        "De lunes a viernes a las 4 de la tarde revisa mi lista de pendientes del día y mándame los que siguen abiertos, para cerrarlos antes de irme.",
      delivery: "Telegram",
    },
    {
      title: "Resumen semanal de la agenda",
      schedule: "Domingos a las 19:00",
      prompt:
        "Cada domingo a las 7 de la noche prepárame el panorama de la semana: reuniones agendadas, viajes, cumpleaños de clientes importantes y fechas límite.",
      delivery: "WhatsApp",
    },
  ],
  bienesraices: [
    {
      title: "Monitor de propiedades nuevas",
      schedule: "Cada 6 horas",
      prompt:
        "Cada 6 horas revisa los portales inmobiliarios y avísame si aparecen casas de 3 recámaras en Coyoacán por menos de $7 millones. Solo mándame mensaje si hay algo nuevo.",
      delivery: "Telegram",
    },
    {
      title: "Seguimiento automático de prospectos",
      schedule: "Todos los días a las 9:00",
      prompt:
        "Cada mañana a las 9 revisa mi lista de prospectos y dime a quién le toca seguimiento hoy, con un borrador de mensaje personalizado para cada uno.",
      delivery: "WhatsApp",
    },
    {
      title: "Reporte de mercado semanal",
      schedule: "Viernes a las 8:00",
      prompt:
        "Cada viernes a las 8 investiga los movimientos de precios en mis zonas (Del Valle, Nápoles, Roma) y prepárame un mini reporte que pueda reenviar a mis clientes.",
      delivery: "Telegram",
    },
  ],
  artistas: [
    {
      title: "Monitoreo de menciones",
      schedule: "Todos los días a las 8:00",
      prompt:
        "Todos los días a las 8 busca menciones de 'Luna Roja' en noticias y redes: reseñas, playlists nuevas, notas de prensa. Resúmeme lo relevante y avísame de inmediato si hay algo negativo.",
      delivery: "Telegram",
    },
    {
      title: "Recordatorio de deadlines de gira",
      schedule: "Todos los días a las 9:30",
      prompt:
        "Cada mañana revisa el calendario de la gira y avísame de todo lo que vence en las próximas 48 horas: firmas de contrato, entregas de rider, anticipos pendientes y ventanas de prensa.",
      delivery: "WhatsApp",
    },
    {
      title: "Reporte de venta de boletos",
      schedule: "Lunes, miércoles y viernes a las 10:00",
      prompt:
        "Lunes, miércoles y viernes a las 10 revisa las páginas de boletos de las próximas fechas y dime cómo van las ventas contra la semana pasada, ciudad por ciudad.",
      delivery: "Telegram",
    },
  ],
  freelancer: [
    {
      title: "Radar de proyectos nuevos",
      schedule: "Cada 4 horas",
      prompt:
        "Cada 4 horas revisa las plataformas de trabajo freelance y mándame los proyectos nuevos de diseño web con presupuesto mayor a $10,000. Solo avísame si hay algo que valga la pena.",
      delivery: "Telegram",
    },
    {
      title: "Recordatorio de cobros",
      schedule: "Lunes a las 9:00",
      prompt:
        "Cada lunes a las 9 revisa mi archivo de ingresos y dime qué facturas siguen sin pagarse, cuántos días llevan vencidas y redáctame el recordatorio de cobro para cada cliente.",
      delivery: "WhatsApp",
    },
    {
      title: "Cierre de semana",
      schedule: "Viernes a las 18:00",
      prompt:
        "Cada viernes a las 6 haz mi cierre de semana: qué entregué, qué quedó pendiente, cuánto facturé y qué toca la próxima semana. Guárdalo en mi bitácora y mándame el resumen.",
      delivery: "Telegram",
    },
  ],
};

// ---------------------------------------------------------------------------
// Demo de chat por perfil
// ---------------------------------------------------------------------------

export interface ChatMessage {
  role: "user" | "hermes";
  text: string;
}

export const chatDemos: Record<PersonaId, { title: string; messages: ChatMessage[] }> = {
  secretaria: {
    title: "Un martes cualquiera, por Telegram",
    messages: [
      { role: "user", text: "Hermes, el licenciado tiene comida con el cliente de Grupo Andrade el jueves. Resérvale en un restaurante formal por Polanco, 2:30 pm, 4 personas." },
      { role: "hermes", text: "Encontré 3 opciones con disponibilidad el jueves 2:30 pm: Puerta 27 (cocina mexicana contemporánea), Astrid & Gastón y La Buena Barra. Por el perfil del cliente, sugiero La Buena Barra: privados disponibles y estacionamiento con valet. ¿Llamo… es decir, te preparo el mensaje de reservación y lo agrego a su agenda?" },
      { role: "user", text: "Sí, La Buena Barra. Y recuérdame el miércoles confirmar." },
      { role: "hermes", text: "Listo ✅ Agendado: comida Grupo Andrade, jueves 2:30 pm, La Buena Barra (4 personas). Te preparé el texto de reservación y creé un recordatorio para el miércoles 10:00 am: “Confirmar reservación y avisar al chofer”. También lo anoté en la memoria: los clientes de Grupo Andrade prefieren comida mexicana." },
      { role: "user", text: "Perfecto. ¿Qué tiene el resto del jueves?" },
      { role: "hermes", text: "Jueves: 9:00 firma con notaría (llevar identificación), 11:00 llamada con auditores, 2:30 comida Grupo Andrade, y le pedí que dejara libre de 5 a 6 porque el viernes viaja temprano a Monterrey. ¿Quieres que le mande su itinerario resumido como todas las noches?" },
    ],
  },
  bienesraices: {
    title: "Cerrando una venta, por WhatsApp",
    messages: [
      { role: "user", text: "Hermes, los Herrera ya quieren hacer oferta por la casa de Coyoacán pero piden bajar de 6.8 a 6.3. Dame argumentos para defender el precio." },
      { role: "hermes", text: "Preparé tu defensa 💪: (1) El promedio en esa zona de Coyoacán está en $38,500/m² — la casa está en $37,700, ya abajo del mercado. (2) De las 6 comparables activas, es la única con jardín de más de 80 m². (3) Las últimas 3 ventas de la zona cerraron en promedio solo 3.2% abajo del precio de lista. Contraoferta sugerida: $6.65 con los muebles de la cocina incluidos." },
      { role: "user", text: "Buenísimo. Mándame eso en un mensaje formal para reenviarles." },
      { role: "hermes", text: "Aquí está el mensaje, tono cordial y con los datos como respaldo, listo para reenviar. También actualicé la ficha de los Herrera: etapa 'negociación', oferta inicial $6.3M. ¿Te recuerdo darles seguimiento el jueves si no responden?" },
      { role: "user", text: "Sí, y prepárame el borrador de la promesa de compraventa por si aceptan." },
      { role: "hermes", text: "Hecho ✅ Recordatorio: jueves 10 am. Ya tengo el borrador de la promesa con los datos de la propiedad y de tu carpeta @expediente_coyoacan; solo faltará el monto final acordado. Cuando cierres, dime y genero el checklist del proceso: apartado, avalúo, notaría y entrega." },
    ],
  },
  artistas: {
    title: "Semana de lanzamiento, por Telegram",
    messages: [
      { role: "user", text: "Hermes, ¿cómo amanecemos hoy con lo de Luna Roja?" },
      { role: "hermes", text: "Buen día 🌅 Resumen: el sencillo entró a 2 playlists editoriales nuevas (+34% de streams vs. ayer), la entrevista de radio de mañana se movió a las 10:30, y el venue de Puebla mandó el contrato — lo revisé y ojo: piden exclusividad de 90 km por 60 días, más de lo normal. Boletos de CDMX: 71% vendido." },
      { role: "user", text: "Negocia bajar la exclusividad a 30 días. Bueno, redáctame el correo para negociarlo." },
      { role: "hermes", text: "Listo, te dejé el borrador: propone 30 días / 60 km, citando que hay festival confirmado en Tlaxcala en octubre. Tono firme pero de buena relación. También marqué las otras 2 cláusulas que difieren del contrato tipo que usamos siempre." },
      { role: "user", text: "Mándame recordatorio para el rider de Querétaro y arma el post del countdown de 3 días." },
      { role: "hermes", text: "✅ Recordatorio creado: rider técnico de Querétaro vence el 20, te aviso el 18. Y aquí van 2 opciones de post para el countdown con su texto y hora sugerida (7 pm, cuando tu audiencia está más activa según los últimos 30 días). ¿Publico el de la foto del ensayo o prefieres el teaser del video?" },
    ],
  },
  freelancer: {
    title: "Lunes de freelancer, por Telegram",
    messages: [
      { role: "user", text: "Hermes, ¿cómo pinta mi semana?" },
      { role: "hermes", text: "Buenos días ☕ Tu semana: entrega del logo de Café Norte el viernes (falta la propuesta de color 3), la Dra. Ríos aún no paga el 50% restante — lleva 12 días — y el proyecto de TiendaVerde arranca el miércoles. Además, anoche apareció en Workana un proyecto de identidad de marca por $35,000 que encaja con tu perfil. ¿Te preparo la postulación?" },
      { role: "user", text: "Sí, postúlame. Y mándame el recordatorio de cobro para la Dra. Ríos, pero suavecito." },
      { role: "hermes", text: "Postulación lista para tu revisión: usé tu portafolio de marcas de salud y propuse $32,000 para ser competitivo. Y aquí está el recordatorio para la Dra. Ríos, versión diplomática: menciona la factura, el plazo acordado y ofrece liga de pago. ¿Lo mando por correo o se lo escribes tú por WhatsApp?" },
      { role: "user", text: "Yo se lo mando. Oye, ¿cuánto llevo facturado este año?" },
      { role: "hermes", text: "Según tu @ingresos_2026.csv: $214,500 facturados, $186,000 cobrados y $28,500 por cobrar. Vas 18% arriba del año pasado a estas alturas 📈. Si cierras lo de Workana, superarías tu meta semestral. ¿Te armo la gráfica mensual?" },
    ],
  },
};

// ---------------------------------------------------------------------------
// Capacidades / características
// ---------------------------------------------------------------------------

export interface Feature {
  icon: string;
  title: string;
  summary: string;
  detail: string;
  example?: string;
}

export const featureGroups: { group: string; features: Feature[] }[] = [
  {
    group: "Lo esencial",
    features: [
      {
        icon: "💬",
        title: "Conversación con herramientas reales",
        summary: "No solo responde: actúa. Busca en la web, lee y escribe archivos, ejecuta tareas.",
        detail:
          "Hermes tiene más de 60 herramientas integradas: búsqueda web, navegación de páginas, lectura y edición de archivos, terminal, y más. Cuando le pides algo, decide qué herramientas usar y te muestra el resultado final.",
        example: "“Busca el teléfono de la notaría 45 de la CDMX y agrégalo a mi archivo de contactos.”",
      },
      {
        icon: "🧠",
        title: "Memoria persistente",
        summary: "Recuerda quién eres, tus preferencias y tus proyectos entre sesiones.",
        detail:
          "Guarda dos archivos: MEMORY.md (notas del agente: hechos, convenciones, lecciones) y USER.md (tu perfil: preferencias, estilo, expectativas). Se cargan al inicio de cada sesión. Puedes decirle explícitamente “recuerda esto para la próxima” y revisar/aprobar lo que guarda.",
        example: "“Recuerda que las fichas de propiedades siempre las quiero en 3 versiones: portal, Instagram y WhatsApp.”",
      },
      {
        icon: "🎓",
        title: "Skills: aprende procedimientos",
        summary: "Convierte tareas repetitivas en “recetas” que ejecuta igual de bien cada vez.",
        detail:
          "Una skill es un documento de conocimiento que Hermes carga cuando lo necesita. Las crea solo después de tareas complejas, o tú le pides “guarda lo que acabas de hacer como skill”. También puedes instalar skills ya hechas desde catálogos oficiales con /skills.",
        example: "“Guarda como skill el formato exacto en que armamos el itinerario de gira.”",
      },
      {
        icon: "🔍",
        title: "Búsqueda en conversaciones pasadas",
        summary: "“¿Qué acordamos con ese cliente hace 3 semanas?” — Hermes lo encuentra.",
        detail:
          "Todas las sesiones se guardan y son buscables. Hermes puede consultar conversaciones de semanas atrás sin que tengas que repetirle nada.",
        example: "“Busca en nuestras conversaciones qué condiciones acordamos con el promotor de Guadalajara.”",
      },
    ],
  },
  {
    group: "Multimedia y web",
    features: [
      {
        icon: "🌐",
        title: "Navegación web completa",
        summary: "Entra a páginas, extrae información, llena datos y compara opciones.",
        detail:
          "Hermes controla un navegador real (Chrome local o en la nube). Puede visitar portales inmobiliarios, plataformas de trabajo, páginas de boletos, y traerte la información organizada.",
        example: "“Entra a los 3 portales inmobiliarios y dime el precio promedio por m² en la Nápoles.”",
      },
      {
        icon: "👁️",
        title: "Visión: entiende imágenes",
        summary: "Pégale una foto, captura o documento escaneado y lo interpreta.",
        detail:
          "Puedes mandarle fotos por Telegram/WhatsApp o pegarlas en la terminal (Ctrl+V). Lee capturas de pantalla, planos, documentos escaneados, recibos.",
        example: "“Te mando la foto del recibo — extrae el monto, la fecha y agrégalo a mis gastos del proyecto.”",
      },
      {
        icon: "🎨",
        title: "Generación de imágenes",
        summary: "Crea imágenes para posts, flyers y presentaciones con modelos como FLUX.",
        detail:
          "Integra generadores de imagen (FLUX, GPT-Image, Ideogram, Recraft y más vía FAL.ai). Pídele la imagen y ajusta con instrucciones de seguimiento.",
        example: "“Genera una imagen para el post del countdown: escenario con luces rojas y luna llena, estilo cinematográfico.”",
      },
      {
        icon: "🎙️",
        title: "Modo de voz",
        summary: "Habla con Hermes y escucha sus respuestas — en la terminal, Telegram o Discord.",
        detail:
          "Conversaciones de voz en tiempo real. Además, los mensajes de voz que le mandes por Telegram/WhatsApp se transcriben automáticamente, y puede responderte con audio (texto a voz con 10 proveedores).",
        example: "Mándale un audio: “Recuérdame llamar a la notaría saliendo de la comida” — y listo.",
      },
    ],
  },
  {
    group: "Automatización",
    features: [
      {
        icon: "⏰",
        title: "Tareas programadas (cron)",
        summary: "“Todos los días a las 8 mándame…” — y lo hace, aunque no estés conectado.",
        detail:
          "Programa tareas con lenguaje natural: recordatorios, reportes, monitoreos. Los resultados te llegan por Telegram, WhatsApp, Discord o donde elijas. Se gestionan con /cron o conversando.",
        example: "“Cada viernes a las 8 prepárame el reporte de la semana y mándamelo por Telegram.”",
      },
      {
        icon: "👥",
        title: "Delegación a subagentes",
        summary: "Divide trabajos grandes en varios agentes trabajando en paralelo.",
        detail:
          "Para tareas grandes (investigar 10 propiedades, revisar 5 contratos), Hermes lanza agentes hijos que trabajan al mismo tiempo y luego integra los resultados.",
        example: "“Investiga estas 8 propiedades en paralelo y hazme una tabla comparativa.”",
      },
      {
        icon: "🎯",
        title: "Metas persistentes",
        summary: "Objetivos que siguen activos turno tras turno hasta completarse.",
        detail:
          "Con /goal defines una meta de fondo (“mantener actualizada la lista de prospectos”) que Hermes tiene presente en cada conversación hasta que la des por cumplida.",
        example: "/goal Mantener el archivo de seguimiento de clientes siempre al día",
      },
      {
        icon: "🪝",
        title: "Webhooks y disparadores",
        summary: "Hermes reacciona a eventos externos: un formulario, un correo, una alerta.",
        detail:
          "Puede activarse cuando pasa algo fuera: llega un correo, alguien llena un formulario, un sistema manda una alerta. Ideal para flujos tipo “cuando llegue X, haz Y”.",
        example: "“Cuando llegue un correo de un portal inmobiliario con un lead nuevo, extrae los datos y avísame.”",
      },
    ],
  },
  {
    group: "Seguridad y control",
    features: [
      {
        icon: "✅",
        title: "Aprobación de acciones",
        summary: "Las acciones delicadas te piden confirmación antes de ejecutarse.",
        detail:
          "Los comandos peligrosos requieren tu aprobación. Puedes exigir aprobación también para escrituras de memoria y skills (write_approval), y revisar todo con /memory pending y /skills pending.",
      },
      {
        icon: "⏪",
        title: "Puntos de restauración",
        summary: "Si algo sale mal con tus archivos, puedes regresar atrás.",
        detail:
          "Hermes toma snapshots automáticos del directorio de trabajo (checkpoints con un repositorio git sombra) y permite deshacer cambios con /undo.",
      },
      {
        icon: "🔐",
        title: "Control de acceso por plataforma",
        summary: "Solo las personas que tú autorices pueden hablar con tu bot.",
        detail:
          "En Telegram/WhatsApp/etc. defines listas de usuarios permitidos. Los administradores tienen todos los comandos; los demás, solo los que tú decidas. Nunca actives el acceso abierto a todos.",
      },
      {
        icon: "📦",
        title: "Aislamiento con Docker",
        summary: "Para tareas riesgosas, Hermes puede trabajar dentro de un contenedor aislado.",
        detail:
          "Configurando el backend de terminal a Docker, todo lo que ejecute queda contenido y no toca tu sistema directamente.",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Plataformas de mensajería
// ---------------------------------------------------------------------------

export interface Platform {
  name: string;
  icon: string;
  note: string;
}

export const platforms: Platform[] = [
  { name: "Telegram", icon: "✈️", note: "La más popular: bots en minutos, audios transcritos, temas paralelos." },
  { name: "WhatsApp", icon: "🟢", note: "Vía puente Baileys: habla con Hermes donde hablas con tus clientes." },
  { name: "Discord", icon: "🎮", note: "Ideal para equipos y comunidades; canales de voz incluidos." },
  { name: "Slack", icon: "💼", note: "Para oficinas: configuración por Socket Mode." },
  { name: "Signal", icon: "🔵", note: "Máxima privacidad, vía signal-cli." },
  { name: "Correo (Email)", icon: "📧", note: "Asistente de correo vía IMAP/SMTP: lee y responde emails." },
  { name: "SMS", icon: "📱", note: "Mensajes de texto tradicionales vía Twilio." },
  { name: "Matrix / Mattermost", icon: "🔗", note: "Protocolos abiertos y chat de equipos autoalojado." },
  { name: "Home Assistant", icon: "🏡", note: "Conéctalo a tu casa inteligente." },
  { name: "Webhooks", icon: "🪝", note: "Dispara a Hermes desde cualquier sistema externo." },
];

// ---------------------------------------------------------------------------
// Comandos de referencia
// ---------------------------------------------------------------------------

export interface CommandRef {
  command: string;
  where: "CLI" | "Chat" | "Ambos";
  description: string;
  category: string;
}

export const commands: CommandRef[] = [
  // Básicos
  { command: "hermes", where: "CLI", description: "Abre la conversación clásica en la terminal.", category: "Básicos" },
  { command: "hermes --tui", where: "CLI", description: "Abre la interfaz moderna de terminal (recomendada), con mouse y paneles.", category: "Básicos" },
  { command: "hermes -c", where: "CLI", description: "Continúa tu última conversación donde la dejaste.", category: "Básicos" },
  { command: "hermes setup --portal", where: "CLI", description: "Configuración inicial más sencilla: inicia sesión con Nous Portal, sin claves API.", category: "Básicos" },
  { command: "hermes model", where: "CLI", description: "Elige o cambia el modelo de IA que usa Hermes.", category: "Básicos" },
  { command: "hermes doctor", where: "CLI", description: "Diagnostica problemas si algo no funciona.", category: "Básicos" },
  { command: "/help", where: "Ambos", description: "Muestra todos los comandos disponibles.", category: "Básicos" },
  { command: "/new", where: "Ambos", description: "Empieza una conversación nueva desde cero.", category: "Básicos" },
  { command: "/undo", where: "Chat", description: "Deshace los últimos cambios a archivos (usa los checkpoints).", category: "Básicos" },
  // Sesiones
  { command: "hermes sessions list", where: "CLI", description: "Lista tus conversaciones guardadas.", category: "Sesiones" },
  { command: "/history", where: "Chat", description: "Navega el historial de la sesión.", category: "Sesiones" },
  { command: "/compress", where: "Chat", description: "Comprime la conversación cuando se hace muy larga (ahorra costos).", category: "Sesiones" },
  { command: "/usage", where: "Chat", description: "Muestra cuántos tokens has consumido.", category: "Sesiones" },
  // Memoria
  { command: "/memory pending", where: "Chat", description: "Revisa lo que Hermes quiere guardar en su memoria.", category: "Memoria" },
  { command: "/memory approve <id>", where: "Chat", description: "Aprueba una entrada de memoria pendiente.", category: "Memoria" },
  { command: "/memory reject <id>", where: "Chat", description: "Rechaza una entrada de memoria pendiente.", category: "Memoria" },
  { command: "/goal", where: "Chat", description: "Define una meta persistente que Hermes mantiene entre turnos.", category: "Memoria" },
  // Skills
  { command: "/skills list", where: "Chat", description: "Lista las skills instaladas.", category: "Skills" },
  { command: "/skills browse", where: "Chat", description: "Explora catálogos de skills para instalar.", category: "Skills" },
  { command: "/skills install <nombre>", where: "Chat", description: "Instala una skill desde un catálogo (p. ej. official/…).", category: "Skills" },
  { command: "/learn", where: "Chat", description: "Hermes crea una skill a partir de un procedimiento o documento que le des.", category: "Skills" },
  // Automatización
  { command: "/cron add \"every 2h\" \"…\"", where: "Chat", description: "Crea una tarea programada desde el chat.", category: "Automatización" },
  { command: "hermes cron list", where: "CLI", description: "Lista todas tus tareas programadas.", category: "Automatización" },
  { command: "hermes cron pause <id>", where: "CLI", description: "Pausa una tarea programada sin borrarla.", category: "Automatización" },
  { command: "hermes cron run <id>", where: "CLI", description: "Ejecuta una tarea programada ahora mismo, para probarla.", category: "Automatización" },
  { command: "hermes cron remove <id>", where: "CLI", description: "Elimina una tarea programada.", category: "Automatización" },
  // Mensajería
  { command: "hermes gateway setup", where: "CLI", description: "Asistente para conectar Telegram, WhatsApp, Discord y más.", category: "Mensajería" },
  { command: "hermes gateway", where: "CLI", description: "Enciende el puente de mensajería (déjalo corriendo).", category: "Mensajería" },
  { command: "/sethome", where: "Chat", description: "Define este chat como destino de los resultados de tareas programadas.", category: "Mensajería" },
  { command: "/whoami", where: "Chat", description: "Muestra tu identidad y permisos en la plataforma.", category: "Mensajería" },
  // Personalización
  { command: "/model", where: "Chat", description: "Cambia el modelo de IA en plena conversación.", category: "Personalización" },
  { command: "/personality <nombre>", where: "Chat", description: "Cambia la personalidad de Hermes (prueba /personality pirate).", category: "Personalización" },
  { command: "/tools", where: "Chat", description: "Ve y administra las herramientas disponibles.", category: "Personalización" },
  { command: "/skin", where: "Chat", description: "Cambia los colores y el tema visual de la terminal.", category: "Personalización" },
  { command: "hermes config set <clave> <valor>", where: "CLI", description: "Ajusta la configuración (modelo, backend de terminal, etc.).", category: "Personalización" },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: "¿Necesito saber programar para usar Hermes?",
    a: "No. La instalación es copiar y pegar un comando (o descargar el instalador de escritorio), y a partir de ahí todo es conversación en español normal. Los comandos con / son opcionales: casi todo se puede pedir con palabras (“recuérdame…”, “todos los días a las 8…”).",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "Hermes es gratuito y de código abierto. Lo que se paga es el modelo de IA que usa por debajo: puedes usar Nous Portal (lo más sencillo, con inicio de sesión), OpenRouter, OpenAI u otros proveedores. El costo depende de cuánto lo uses; los comandos /usage y /compress te ayudan a controlarlo.",
  },
  {
    q: "¿En qué se diferencia de ChatGPT?",
    a: "ChatGPT conversa; Hermes actúa. Vive en tu computadora (o en un servidor), usa herramientas reales (web, archivos, terminal), te habla por Telegram o WhatsApp, ejecuta tareas programadas aunque no estés conectado, y aprende de ti con memoria y skills que mejoran con el tiempo.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Hermes corre donde tú decidas: tu computadora, tu servidor o un contenedor aislado. Tú controlas qué usuarios pueden hablarle por mensajería (listas de autorizados), las acciones delicadas piden aprobación, y puedes revisar todo lo que guarda en memoria. Regla de oro: nunca actives el acceso abierto a todos los usuarios.",
  },
  {
    q: "¿Tiene que estar prendida mi computadora para que funcionen las automatizaciones?",
    a: "Sí — Hermes corre donde lo instales. Por eso muchos usuarios lo ponen en un servidor pequeño (un VPS de ~$5 USD/mes) que nunca se apaga, y le hablan por Telegram desde el celular. También puede correr en Docker o infraestructura serverless.",
  },
  {
    q: "¿Puedo usarlo en mi celular?",
    a: "Sí, de dos formas: la práctica es conectarlo a Telegram/WhatsApp y hablarle desde cualquier lado (Hermes corre en tu compu o servidor). La avanzada es instalarlo directamente en Android con Termux.",
  },
  {
    q: "¿Qué modelo de IA me conviene?",
    a: "Empieza con hermes setup --portal (Nous Portal), que configura todo automáticamente. El requisito mínimo es un modelo con 64,000 tokens de contexto o más. Puedes cambiar de modelo cuando quieras con /model — sin cambiar nada más.",
  },
  {
    q: "¿Qué pago si lo dejo con tareas programadas todo el día?",
    a: "Solo pagas las ejecuciones del modelo. Hay trucos para gastar poco: tareas “solo script” que no despiertan a la IA si no hay cambios, la etiqueta [SILENT] para que solo te avise cuando hay algo importante, y monitoreos que comparan contra el estado anterior.",
  },
  {
    q: "¿Puede equivocarse?",
    a: "Sí, como cualquier asistente (humano o IA). Por eso: revisa lo importante antes de enviarlo, usa la aprobación de acciones para operaciones delicadas, verifica los datos críticos (montos, fechas, cláusulas legales) y usa /undo si modificó archivos que no querías. Hermes es un gran borrador y un gran investigador; la decisión final es tuya.",
  },
  {
    q: "¿Varios miembros de mi equipo pueden usar el mismo Hermes?",
    a: "Sí. En Telegram/Slack/Discord puedes autorizar a varias personas, con permisos distintos para administradores y usuarios. Hay una guía oficial para montar un asistente de equipo en Telegram.",
  },
];

// ---------------------------------------------------------------------------
// Pasos del quickstart (checklist interactiva)
// ---------------------------------------------------------------------------

export interface QuickstartStep {
  title: string;
  detail: string;
  code?: string;
}

export const quickstartSteps: QuickstartStep[] = [
  {
    title: "Instala Hermes",
    detail:
      "En Mac o Windows lo más fácil es el instalador de escritorio desde la página oficial. En Linux, Mac o WSL2, copia y pega este comando en la terminal:",
    code: "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash",
  },
  {
    title: "Conéctalo a un modelo de IA",
    detail:
      "El camino sin complicaciones: Nous Portal, con inicio de sesión y sin claves API. Esto configura el modelo y las herramientas automáticamente.",
    code: "hermes setup --portal",
  },
  {
    title: "Tu primera conversación",
    detail:
      "Abre la interfaz moderna y salúdalo. Prueba algo verificable: “¿cuáles son las 5 carpetas más grandes de mi computadora?” — verás cómo usa herramientas reales para responder.",
    code: "hermes --tui",
  },
  {
    title: "Comprueba que recuerda",
    detail:
      "Cierra la conversación y vuelve con el historial intacto. Esto es clave: Hermes no empieza de cero cada vez.",
    code: "hermes -c",
  },
  {
    title: "Preséntate",
    detail:
      "Dile quién eres y a qué te dedicas: “Soy asistente del director de una constructora; me vas a ayudar con agenda, correos y minutas. Prefiero respuestas cortas y en español.” Lo guardará en su memoria y adaptará todo a partir de ahí.",
  },
  {
    title: "Conéctalo a Telegram (opcional pero recomendado)",
    detail:
      "Para hablarle desde el celular como a cualquier contacto. El asistente te guía paso a paso.",
    code: "hermes gateway setup",
  },
];

export const officialLinks = [
  { label: "Sitio oficial", url: "https://hermes-agent.nousresearch.com/" },
  { label: "Documentación completa (inglés)", url: "https://hermes-agent.nousresearch.com/docs/" },
  { label: "Código fuente en GitHub", url: "https://github.com/NousResearch/hermes-agent" },
  { label: "Nous Research", url: "https://nousresearch.com/" },
];
