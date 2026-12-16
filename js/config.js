/* Datos editables del sitio: precios y contacto. La contratación se coordina por WhatsApp. */
window.SITE = {
  marca: "Lanzate",
  email: "rosariogebala@gmail.com",
  whatsapp: "5491166035111",
  /* Medición: pegá acá los IDs cuando los tengas. Mientras estén vacíos no se carga nada.
     ga4: el "ID de medición" de Google Analytics (G-XXXXXXX).
     metaPixel: el número del Píxel de Meta (Administrador de eventos de Meta). */
  medicion: {
    ga4: "G-H6GGJ7DP2W",
    metaPixel: ""
  },
  /* Datos fiscales: se muestran en el pie y en las páginas legales cuando están completos.
     dataFiscal es el link del QR de "Data Fiscal" que da ARCA. */
  legal: {
    razonSocial: "",
    cuit: "",
    domicilio: "",
    dataFiscal: ""
  },
  promo: {
    activa: false,
    texto: "Precio de lanzamiento para los primeros clientes",
    hasta: "30 de noviembre"
  },
  /* Los planes se muestran solo en planes.html, que se manda cuando alguien pregunta. */
  planes: [
    {
      id: "express",
      nombre: "Express",
      para: "Para salir online ya, con lo esencial para que te contacten.",
      inicial: 99000,
      entrega: "Entrega rápida",
      incluye: [
        "Hasta 4 secciones de contenido",
        "Diseño con tu marca, adaptado a celular, tablet y compu",
        "Menú, botón de WhatsApp, ubicación y pie, sin consumir secciones",
        "Títulos y descripción listos para Google",
        "Publicación en tu hosting",
        "1 ronda de ajustes"
      ]
    },
    {
      id: "negocio",
      nombre: "Negocio",
      para: "Para que te encuentren en Google y te elijan frente a la competencia.",
      inicial: 179000,
      entrega: "Entrega rápida",
      destacado: true,
      incluye: [
        "Todo lo de Express",
        "Hasta 7 secciones de contenido",
        "Conexión de tu dominio",
        "Formulario de contacto a tu mail",
        "Horarios y reseñas de Google",
        "Ayuda para configurar tu ficha de Google, sujeta a verificación de Google",
        "2 rondas de ajustes"
      ]
    },
    {
      id: "pro",
      nombre: "Pro",
      para: "Para mostrar más y medir qué funciona.",
      inicial: 299000,
      entrega: "Entrega prioritaria",
      incluye: [
        "Todo lo de Negocio",
        "Hasta 10 secciones de contenido",
        "Galerías de fotos y videos",
        "Google Analytics, Tag Manager y Píxel de Meta, con tus cuentas",
        "3 rondas de ajustes"
      ]
    }
  ],
  comparar: [
    ["Secciones de contenido", "Hasta 4", "Hasta 7", "Hasta 10"],
    ["Rondas de ajustes", "1", "2", "3"],
    ["Menú, WhatsApp, ubicación y pie", true, true, true],
    ["Publicación en tu hosting", true, true, true],
    ["Conexión de tu dominio", false, true, true],
    ["Formulario de contacto", false, true, true],
    ["Reseñas de Google", false, true, true],
    ["Galerías de fotos y videos", false, false, true],
    ["Google Analytics, Tag Manager y Píxel de Meta", false, false, true],
    ["Entrega", "A coordinar", "A coordinar", "Prioritaria"]
  ]
};
