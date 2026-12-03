/**
 * English copy. This file defines the shape every other language must follow
 * (see `Dictionary`), so add new keys here first.
 */
const en = {
  meta: {
    comingSoon: "Coming soon",
    notFound: "Not found",
  },
  header: {
    about: "About",
    offerings: "Our offerings",
    contact: "Contact",
    language: "Language",
  },
  hero: {
    /**
     * Hero title, one item per line. Lines never wrap on their own, so keep
     * each line short enough to fit (see TitleSection).
     */
    titleLines: {
      mobile: ["Start your next", "Tokyo car tour", "here"],
      desktop: ["Start your next Tokyo car tour here"],
    },
    bookNow: "Book now",
  },
  about: {
    title: "About",
    intro:
      "The street racing culture in Tokyo emerged on the network of the Shuto Expressway. As Japan's economy surged in the 1980s and the expressway expanded, it became a haven for young enthusiasts drawn to high-speed racing and custom car modifications.",
    more: "More about underground racing culture in Tokyo→",
    outro:
      "Today, while the days of reckless speeding have faded, the spirit of the culture still lives on.",
  },
  offerings: {
    title: "Our offerings",
  },
  price: {
    from: "From",
  },
  activityPage: {
    route: "Route",
    options: "Options",
    selectOption: "Select an option to view availability and make a booking.",
  },
  pointTypes: {
    PassByPoint: "Pass by",
    StopPoint: "Main stop",
    StartPoint: "Starting location",
    DestinationPoint: "Arrive back at",
    Onboard: "",
  },
  /** Names of route points. */
  places: {
    shinjuku: "Shinjuku",
    car: "Car",
    tokyoTower: "Tokyo Tower",
    rainbowBridge: "Rainbow Bridge",
    daikokuPA: "Daikoku PA",
    meijiJinguGaien: "Meiji Jingu Gaien",
  },
  /** Descriptions shown under route points. */
  notes: {
    meetGuide: "meet your guide, have a brief of the tour",
    goodbye: "say goodbye with your guide",
    drive15min: "(15 mins drive)",
    drive30min: "(30 mins drive)",
    drive1h: "(an hour drive)",
    carMeet30min: "Stay here to experience the car meet for 30 mins",
    carMeet1h: "Stay here to experience the car meet for an hour",
  },
  /** Activity copy. Option keys are vehicle ids from `src/db/pricing.ts`. */
  activities: {
    daikokuMorning: {
      title: "Daikoku PA (Morning)",
      description:
        "In the calm of the morning, away from the nighttime crowds, watch classic and collector cars gather in Tokyo’s prestigious Meiji Jingu Gaien before setting off on a relaxed cruise toward Daikoku PA.",
      options: {
        noah: {
          title: "Daikoku PA (Morning)",
          description: "Morning Daikoku PA Car Meet Visit",
        },
      },
    },
    daikokuNight: {
      title: "Daikoku PA (Night)",
      description:
        "As the city lights come alive, supercars, tuned machines, and street icons gather in one of Japan’s most legendary car meet spots. The atmosphere is electric — engines rev, cameras flash, and every arrival turns heads.",
      options: {
        noah: {
          title: "Daikoku PA (Night)",
          description: "Daikoku PA Car Meet Visit",
        },
        gr86: {
          title: "Daikoku PA (Night, with Toyota 86)",
          description: "Daikoku PA Car Meet Visit in a 86",
        },
        supra: {
          title: "Daikoku PA (Night, with Toyota Supra)",
          description: "Ride in style! Ride the GR Supra to Daikoku.",
        },
        gtr35: {
          title: "Daikoku PA (Night, with Nissan GTR-35)",
          description:
            "Our Premium Option! Authentic Ride the GT-R35 to Daikoku",
        },
      },
    },
    hakone: {
      title: "Hakone Touge (Coming soon)",
      description:
        "Leave the city behind and experience the birthplace of Japan’s drifting culture. flowing through winding curves, surrounded by forest, fresh air, and breathtaking views. Each turn reveals a new perspective, each stretch a moment to connect with the road.",
      options: {},
    },
  },
  footer: {
    navigation: "Navigation",
    home: "Home",
    commerceDisclosure: "Commerce Disclosure",
    rightsReserved: "All rights reserved.",
  },
  comingSoon: {
    title: "Coming soon",
    message: "We are almost ready to launch!",
  },
  notFound: {
    message: "Page not found, please check the URL",
  },
};

export type Dictionary = typeof en;

export default en;
