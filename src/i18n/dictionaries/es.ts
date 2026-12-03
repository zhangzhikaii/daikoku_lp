import type { Dictionary } from "./en";

/** Spanish copy (Latin America). Keys must match `en.ts`. */
const es: Dictionary = {
  meta: {
    comingSoon: "Próximamente",
    notFound: "Página no encontrada",
  },
  header: {
    about: "Sobre nosotros",
    offerings: "Nuestros tours",
    contact: "Contacto",
    language: "Idioma",
  },
  hero: {
    titleLines: {
      mobile: ["Tu próximo tour", "en auto por Tokio", "empieza aquí"],
      desktop: ["Tu próximo tour en auto", "por Tokio empieza aquí"],
    },
    bookNow: "Reservar",
  },
  about: {
    title: "Sobre nosotros",
    intro:
      "La cultura de las carreras callejeras de Tokio nació en la red de autopistas Shuto. Cuando la economía japonesa se disparó en los años 80 y la autopista se fue ampliando, se convirtió en el refugio de jóvenes aficionados atraídos por la velocidad y la modificación de autos.",
    more: "Más sobre la cultura de las carreras clandestinas en Tokio→",
    outro:
      "Hoy en día, aunque los tiempos de la velocidad temeraria han quedado atrás, el espíritu de esta cultura sigue vivo.",
  },
  offerings: {
    title: "Nuestros tours",
  },
  price: {
    from: "Desde",
  },
  activityPage: {
    route: "Ruta",
    options: "Opciones",
    selectOption:
      "Selecciona una opción para ver la disponibilidad y hacer tu reserva.",
  },
  pointTypes: {
    PassByPoint: "De paso",
    StopPoint: "Parada principal",
    StartPoint: "Punto de partida",
    DestinationPoint: "Regreso a",
    Onboard: "",
  },
  places: {
    shinjuku: "Shinjuku",
    car: "Auto",
    tokyoTower: "Torre de Tokio",
    rainbowBridge: "Rainbow Bridge",
    daikokuPA: "Daikoku PA",
    meijiJinguGaien: "Meiji Jingu Gaien",
  },
  notes: {
    meetGuide: "encuentro con tu guía y breve presentación del tour",
    goodbye: "despedida de tu guía",
    drive15min: "(15 min en auto)",
    drive30min: "(30 min en auto)",
    drive1h: "(1 hora en auto)",
    carMeet30min: "Parada de 30 minutos para vivir la reunión de autos",
    carMeet1h: "Parada de una hora para vivir la reunión de autos",
  },
  activities: {
    daikokuMorning: {
      title: "Daikoku PA (Mañana)",
      description:
        "En la calma de la mañana, lejos de las multitudes nocturnas, mira cómo los autos clásicos y de colección se reúnen en el prestigioso Meiji Jingu Gaien de Tokio antes de emprender un tranquilo paseo hacia Daikoku PA.",
      options: {
        noah: {
          title: "Daikoku PA (Mañana)",
          description: "Visita matutina a la reunión de autos de Daikoku PA",
        },
      },
    },
    daikokuNight: {
      title: "Daikoku PA (Noche)",
      description:
        "Cuando se encienden las luces de la ciudad, superautos, autos modificados e íconos de la calle se dan cita en uno de los puntos de encuentro más legendarios de Japón. El ambiente es eléctrico: los motores rugen, los flashes destellan y cada llegada atrae todas las miradas.",
      options: {
        noah: {
          title: "Daikoku PA (Noche)",
          description: "Visita a la reunión de autos de Daikoku PA",
        },
        gr86: {
          title: "Daikoku PA (Noche, con Toyota 86)",
          description:
            "Visita a la reunión de autos de Daikoku PA a bordo de un 86",
        },
        supra: {
          title: "Daikoku PA (Noche, con Toyota Supra)",
          description: "¡Viaja con estilo! Llega a Daikoku en un GR Supra.",
        },
        gtr35: {
          title: "Daikoku PA (Noche, con Nissan GTR-35)",
          description:
            "¡Nuestra opción premium! Llega a Daikoku en un auténtico GT-R35",
        },
      },
    },
    hakone: {
      title: "Hakone Touge (Próximamente)",
      description:
        "Deja atrás la ciudad y descubre la cuna de la cultura del drift en Japón. Recorre curvas sinuosas rodeado de bosque, aire puro y vistas impresionantes. Cada curva revela una nueva perspectiva; cada tramo, un momento para conectar con la carretera.",
      options: {},
    },
  },
  footer: {
    navigation: "Navegación",
    home: "Inicio",
    commerceDisclosure: "Aviso legal (en inglés)",
    rightsReserved: "Todos los derechos reservados.",
  },
  comingSoon: {
    title: "Próximamente",
    message: "¡Ya casi estamos listos para el lanzamiento!",
  },
  notFound: {
    message: "Página no encontrada, revisa la URL",
  },
};

export default es;
