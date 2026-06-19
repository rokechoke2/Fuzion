import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://fuzion.com.ar",
    defaultLocale: "es",
  },
  business: {
    name: "Fuzion",
    legalName: "Fuzion — Healthy vs Classic",
    logoText: "FUZION",
    phone: "+54 223 555-1234",
    whatsapp: "5492235551234",
    address: "Alem 3317, Mar del Plata, Argentina (7600)",
    mapUrl: "https://maps.google.com/?q=Alem+3317+Mar+del+Plata",
    instagram: "fuzion.pg",
    hours: {
      es: "Todos los días de 8 a 00 hs",
      en: "Every day, 8am to 12am",
    },
  },
  brand: {
    headingFont: "Bricolage Grotesque",
    bodyFont: "DM Sans",
  },
  sections: ["hero", "offerings", "experience", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Healthy vs Classic",
      en: "Healthy vs Classic",
    },
    title: {
      es: "Comé como querés, sin resignar sabor",
      en: "Eat your way, without giving up flavor",
    },
    subtitle: {
      es: "Desayunos, almuerzos, meriendas y cenas en Mar del Plata. Vos elegís: healthy o classic.",
      en: "Breakfast, lunch, snacks and dinner in Mar del Plata. You choose: healthy or classic.",
    },
    ctaText: {
      es: "Reservá tu mesa",
      en: "Book your table",
    },
    backgroundImage: "/hero.jpg",
  },
  offerings: {
    kind: "services",
    title: {
      es: "Para cada momento del día",
      en: "For every moment of the day",
    },
    subtitle: {
      es: "Cuatro momentos, dos formas de disfrutarlos. Healthy o classic, vos elegís.",
      en: "Four moments, two ways to enjoy them. Healthy or classic, you choose.",
    },
    items: [
      {
        name: { es: "Desayunos", en: "Breakfast" },
        description: {
          es: "Café de especialidad, tostados y bowls para arrancar el día con energía.",
          en: "Specialty coffee, toasts and bowls to start the day with energy.",
        },
      },
      {
        name: { es: "Almuerzos", en: "Lunch" },
        description: {
          es: "Platos frescos y abundantes: elegí la opción healthy o el clásico de siempre.",
          en: "Fresh, hearty plates: pick the healthy option or the all-time classic.",
        },
      },
      {
        name: { es: "Meriendas", en: "Afternoon" },
        description: {
          es: "La merienda perfecta: dulces caseros, jugos naturales y la mejor compañía.",
          en: "The perfect afternoon break: homemade treats, fresh juices and great company.",
        },
      },
      {
        name: { es: "Cenas", en: "Dinner" },
        description: {
          es: "Cerramos el día rico: tablas, bowls y platos para compartir hasta la medianoche.",
          en: "End the day right: boards, bowls and plates to share until midnight.",
        },
      },
    ],
  },
  experience: {
    eyebrow: {
      es: "El ambiente",
      en: "The vibe",
    },
    title: {
      es: "Así se vive Fuzion",
      en: "This is Fuzion",
    },
    body: {
      es: "Plantas, tablas de surf y madera cálida. Un rincón de Mar del Plata pensado para que te quedes un rato largo.",
      en: "Plants, surfboards and warm wood. A corner of Mar del Plata made for you to stay a while.",
    },
    video: "/promo-video.mp4",
    poster: "/promo.png",
  },
  about: {
    eyebrow: {
      es: "Nuestra historia",
      en: "Our story",
    },
    title: {
      es: "Un lugar para comer bien y quedarte",
      en: "A place to eat well and stay",
    },
    body: {
      es: [
        "Fuzion nació en Mar del Plata con una idea simple: comer rico y comer bien no tienen por qué estar peleados. Por eso cada plato viene en dos versiones, healthy o classic, para que elijas según tu día.",
        "Entre tablas de surf, plantas y madera, armamos un espacio cálido para desayunar tranquilo, almorzar con amigos o cerrar la noche con una buena cena. Abierto todos los días, de 8 a 00.",
      ],
      en: [
        "Fuzion was born in Mar del Plata with a simple idea: eating well and eating delicious shouldn't be at odds. That's why every dish comes in two versions, healthy or classic, so you choose based on your day.",
        "Among surfboards, plants and warm wood, we built a cozy space to enjoy a calm breakfast, lunch with friends or close the night with a good dinner. Open every day, 8 to 00.",
      ],
    },
    highlights: [
      { value: "8–00", label: { es: "Abierto todos los días", en: "Open every day" } },
      { value: "2", label: { es: "Versiones de cada plato", en: "Versions of every dish" } },
      { value: "MDP", label: { es: "Corazón de Mar del Plata", en: "Heart of Mar del Plata" } },
    ],
    image: "/nosotros.jpg",
  },
  contact: {
    title: {
      es: "Vení a Fuzion",
      en: "Come to Fuzion",
    },
    subtitle: {
      es: "Reservá tu mesa o escribinos por WhatsApp. Te esperamos todos los días de 8 a 00.",
      en: "Book a table or message us on WhatsApp. We're here every day, 8 to 00.",
    },
    whatsappMessage: {
      es: "¡Hola Fuzion! Quiero reservar una mesa.",
      en: "Hi Fuzion! I'd like to book a table.",
    },
  },
  seo: {
    title: {
      es: "Fuzion — Café saludable en Mar del Plata | Healthy vs Classic",
      en: "Fuzion — Healthy café in Mar del Plata | Healthy vs Classic",
    },
    description: {
      es: "Café de comida saludable en Mar del Plata. Desayunos, almuerzos, meriendas y cenas en versión healthy o classic. Abierto todos los días de 8 a 00 en Alem 3317.",
      en: "Healthy food café in Mar del Plata. Breakfast, lunch, snacks and dinner in healthy or classic versions. Open every day, 8 to 00, at Alem 3317.",
    },
    keywords: [
      "café saludable",
      "comida healthy",
      "Mar del Plata",
      "desayunos",
      "brunch",
      "Fuzion",
    ],
  },
};
