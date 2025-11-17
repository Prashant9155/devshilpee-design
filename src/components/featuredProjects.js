// src/data/featuredProjects.js

// One source of truth for both listing + detail pages
export const featuredProjects = [
  {
    id: "dexa-corp",
    title: "Ambitious Studio with a Successful Concept & Ideas",
    meta: "Delhi, NCR",

    // Listing / hero
    coverImage: "/assets/works/architecture/img1.png",
    brandLine: "DEV SHILPEE ARCHITECTS by Smriti Richa",
    subtitle:
      "At Dev Shilpee, we transform offices with meticulous attention to detail and a touch of elegance.",
    ctas: [
      { label: "Explore Work", href: "#works", variant: "solid" },
      { label: "About Smriti Richa", href: "#about", variant: "outline" },
    ],

    // Overview
    overview: {
      title: "We help to bring your dream workspace to reality",
      description:
        "A refined corporate environment designed to elevate focus and collaboration. Calm palettes, tactile finishes, and tailored lighting shape a welcoming office experience.",
      imageSrc: "/assets/featureProjects/Section.png",
      detailsLeft: [
        { label: "Location", value: "South Jakarta" },
        { label: "Service", value: "Interior Design" },
        { label: "Plot Area", value: "1960 sq. ft." },
        { label: "Facing", value: "North" },
        { label: "Vastu", value: "Yes" },
        { label: "No. of room", value: "06" },
        { label: "No. of Car Parking", value: "02" },
      ],
      detailsRight: [
        { label: "Build-up Area", value: "4500 sq. ft." },
        { label: "Start Year", value: "2025" },
        { label: "Completion Year", value: "2025" },
        { label: "Project Cost", value: "₹49,000/-" },
        { label: "Vastu", value: "Yes" },
        { label: "Photo Credit", value: "Lorem Art" },
        { label: "Video Credit", value: "Lorem Art" },
      ],
    },

    // Gallery (8 sections to match 8 icons)
    gallery: [
      {
        name: "Bedrooms",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Bedroom-1" },
          { url: "/assets/works/bedrooms/img2.png", label: "Bedroom-2" },
          { url: "/assets/works/bedrooms/img3.png", label: "Bedroom-3" },
          { url: "/assets/works/bedrooms/img4.png", label: "Bedroom-1" },
          { url: "/assets/works/bedrooms/img5.png", label: "Bedroom-2" },
          { url: "/assets/works/bedrooms/img6.png", label: "Bedroom-3" },
          { url: "/assets/works/bedrooms/img7.png", label: "Bedroom-1" },
          { url: "/assets/works/bedrooms/img8.png", label: "Bedroom-2" },
          { url: "/assets/works/bedrooms/img9.png", label: "Bedroom-3" },
        ],
      },
      {
        name: "Lobby Room",
        images: [
          { url: "/assets/works/lobby/img1.png", label: "Lobby-1" },
          { url: "/assets/works/lobby/img2.png", label: "Lobby-2" },
          { url: "/assets/works/lobby/img3.png", label: "Lobby-3" },
          { url: "/assets/works/lobby/img4.png", label: "Lobby-4" },
          { url: "/assets/works/lobby/img5.png", label: "Lobby-5" },
          { url: "/assets/works/lobby/img6.png", label: "Lobby-6" },
          { url: "/assets/works/lobby/img7.png", label: "Lobby-7" },
          { url: "/assets/works/lobby/img8.png", label: "Lobby-8" },
          { url: "/assets/works/lobby/img9.png", label: "Lobby-9" },
        ],
      },
      {
        name: "Dining Area",
          images: [
          { url: "/assets/works/kitchen/img1.png", label: "Lobby-1" },
          { url: "/assets/works/kitchen/img2.png", label: "Lobby-2" },
          { url: "/assets/works/kitchen/img3.png", label: "Lobby-3" },
          { url: "/assets/works/kitchen/img4.png", label: "Lobby-4" },
          { url: "/assets/works/kitchen/img5.png", label: "Lobby-5" },
          { url: "/assets/works/kitchen/img6.png", label: "Lobby-6" },
          { url: "/assets/works/kitchen/img7.png", label: "Lobby-7" },
          { url: "/assets/works/kitchen/img8.png", label: "Lobby-8" },
          { url: "/assets/works/kitchen/img9.png", label: "Lobby-9" },
        ],
      },
      {
        name: "Outdoor",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Patio View" },
          { url: "/assets/works/bedrooms/img1.png", label: "Deck Corner" },
        ],
      },
      {
        name: "Pool & Jacuzzi",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Pool Edge" },
          { url: "/assets/works/bedrooms/img1.png", label: "Jacuzzi Zone" },
        ],
      },
      {
        name: "Washrooms",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Vanity" },
          { url: "/assets/works/bedrooms/img1.png", label: "Shower Niche" },
        ],
      },
      {
        name: "Gardens",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Green Walkway" },
          { url: "/assets/works/bedrooms/img1.png", label: "Courtyard" },
        ],
      },
      {
        name: "Exterior",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Facade-1" },
          { url: "/assets/works/bedrooms/img1.png", label: "Facade-2" },
        ],
      },
    ],
  },

  {
    id: "mrYash3D",
    title: "Mr. Yash - 3D",
    meta: "Delhi, NCR",

    coverImage: "/assets/home/bg.png",
    brandLine: "DEV SHILPEE ARCHITECTS by Smriti Richa",
    subtitle:
      "A warm, minimalist café concept where natural textures meet soft daylight.",
    ctas: [
      { label: "Explore Work", href: "#works", variant: "solid" },
      { label: "About Smriti Richa", href: "#about", variant: "outline" },
    ],

    overview: {
      title: "Design that brews an unforgettable experience",
      description:
        "Blending artisanal charm with functional flow, this café balances seating comfort and operational clarity for an effortless guest journey.",
      imageSrc: "/assets/featureProjects/Section.png",
      detailsLeft: [
        { label: "Location", value: "North Jakarta" },
        { label: "Service", value: "Space Planning" },
        { label: "Plot Area", value: "1250 sq. ft." },
        { label: "Facing", value: "East" },
        { label: "Vastu", value: "Considered" },
        { label: "No. of room", value: "04" },
        { label: "No. of Car Parking", value: "03" },
      ],
      detailsRight: [
        { label: "Build-up Area", value: "2400 sq. ft." },
        { label: "Start Year", value: "2024" },
        { label: "Completion Year", value: "2024" },
        { label: "Project Cost", value: "₹36,00,000/-" },
        { label: "Vastu", value: "Considered" },
        { label: "Photo Credit", value: "Lorem Art" },
        { label: "Video Credit", value: "Lorem Art" },
      ],
    },

    gallery: [
      {
        name: "Bedrooms",
        images: [
          { url: "/assets/works/bedrooms/img1.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img2.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img3.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img4.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img5.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img6.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img7.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img8.png", label: "Guest Loft" },
          { url: "/assets/works/bedrooms/img9.png", label: "Guest Loft" },
        ],
      },
      {
        name: "Lobby Room",
        images: [
          { url: "/assets/works/lobby/img1.png", label: "Lounge" },
          { url: "/assets/works/lobby/img2.png", label: "Lounge" },
          { url: "/assets/works/lobby/img3.png", label: "Lounge" },
          { url: "/assets/works/lobby/img4.png", label: "Lounge" },
          { url: "/assets/works/lobby/img5.png", label: "Lounge" },
        ],
        images: [],
        images: [{ url: "/assets/works/lobby/img3.png", label: "Lounge" }],
        images: [{ url: "/assets/works/lobby/img4.png", label: "Lounge" }],
        images: [{ url: "/assets/works/lobby/img5.png", label: "Lounge" }],
        images: [{ url: "/assets/works/lobby/img6.png", label: "Lounge" }],
        images: [{ url: "/assets/works/lobby/img7.png", label: "Lounge" }],
      },
      {
        name: "Dining Area",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Community Table" },
        ],
      },
      {
        name: "Outdoor",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Terrace" }],
      },
      {
        name: "Pool & Jacuzzi",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Water Feature" },
        ],
      },
      {
        name: "Washrooms",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Restroom" }],
      },
      {
        name: "Gardens",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Planters" }],
      },
      {
        name: "Exterior",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Street Front" },
        ],
      },
    ],
  },

  {
    id: "raffi-ahmad-residence",
    title: "Raffi Ahmad Residence",
    meta: "Furniture Selection • South Jakarta",

    coverImage: "/assets/home/bg.png",
    brandLine: "DEV SHILPEE ARCHITECTS by Smriti Richa",
    subtitle:
      "A private home curated with timeless materials and custom furniture.",
    ctas: [
      { label: "Explore Work", href: "#works", variant: "solid" },
      { label: "About Smriti Richa", href: "#about", variant: "outline" },
    ],

    overview: {
      title: "Elegance crafted for everyday Lobby",
      description:
        "Textural balance and subtle luxury define the spaces — inviting, enduring, and uniquely personal.",
      imageSrc: "/assets/featureProjects/Section.png",
      detailsLeft: [
        { label: "Location", value: "South Jakarta" },
        { label: "Service", value: "Furniture Selection" },
        { label: "Plot Area", value: "2100 sq. ft." },
        { label: "Facing", value: "West" },
        { label: "Vastu", value: "Aligned" },
        { label: "No. of room", value: "08" },
        { label: "No. of Car Parking", value: "02" },
      ],
      detailsRight: [
        { label: "Build-up Area", value: "5200 sq. ft." },
        { label: "Start Year", value: "2023" },
        { label: "Completion Year", value: "2024" },
        { label: "Project Cost", value: "₹74,00,000/-" },
        { label: "Vastu", value: "Aligned" },
        { label: "Photo Credit", value: "Lorem Art" },
        { label: "Video Credit", value: "Lorem Art" },
      ],
    },

    gallery: [
      {
        name: "Bedrooms",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Suite" }],
      },
      {
        name: "Lobby Room",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Family Lounge" },
        ],
      },
      {
        name: "Dining Area",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Formal Dining" },
        ],
      },
      {
        name: "Outdoor",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Patio" }],
      },
      {
        name: "Pool & Jacuzzi",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Lap Pool" }],
      },
      {
        name: "Washrooms",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Ensuite" }],
      },
      {
        name: "Gardens",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Backyard" }],
      },
      {
        name: "Exterior",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Elevation" }],
      },
    ],
  },

  {
    id: "atrium-lounge",
    title: "Atrium Lounge",
    meta: "Renovation • Central Jakarta",

    coverImage: "/assets/home/bg.png",
    brandLine: "DEV SHILPEE ARCHITECTS by Smriti Richa",
    subtitle:
      "A bright lounge revived through careful renovation and acoustic layering.",
    ctas: [
      { label: "Explore Work", href: "#works", variant: "solid" },
      { label: "About Smriti Richa", href: "#about", variant: "outline" },
    ],

    overview: {
      title: "Renovation that respects the original spirit",
      description:
        "We refreshed the atrium with light, tactility, and better circulation — a welcoming heart for gatherings.",
      imageSrc: "/assets/featureProjects/Section.png",
      detailsLeft: [
        { label: "Location", value: "Central Jakarta" },
        { label: "Service", value: "Renovation" },
        { label: "Plot Area", value: "1800 sq. ft." },
        { label: "Facing", value: "South" },
        { label: "Vastu", value: "Considered" },
        { label: "No. of room", value: "05" },
        { label: "No. of Car Parking", value: "01" },
      ],
      detailsRight: [
        { label: "Build-up Area", value: "3000 sq. ft." },
        { label: "Start Year", value: "2024" },
        { label: "Completion Year", value: "2024" },
        { label: "Project Cost", value: "₹28,00,000/-" },
        { label: "Vastu", value: "Considered" },
        { label: "Photo Credit", value: "Lorem Art" },
        { label: "Video Credit", value: "Lorem Art" },
      ],
    },

    gallery: [
      {
        name: "Bedrooms",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Guest Suite" },
        ],
      },
      {
        name: "Lobby Room",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Atrium Seating" },
        ],
      },
      {
        name: "Dining Area",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Snack Bar" }],
      },
      {
        name: "Outdoor",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Lobby Step-out" },
        ],
      },
      {
        name: "Pool & Jacuzzi",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Spa Bay" }],
      },
      {
        name: "Washrooms",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Powder Room" },
        ],
      },
      {
        name: "Gardens",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Planter Court" },
        ],
      },
      {
        name: "Exterior",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Front Facade" },
        ],
      },
    ],
  },

  {
    id: "warm-minimal-kitchen",
    title: "Warm Minimal Kitchen",
    meta: "Interior Styling • North Jakarta",

    coverImage: "/assets/home/bg.png",
    brandLine: "DEV SHILPEE ARCHITECTS by Smriti Richa",
    subtitle:
      "A serene kitchen-scape with clean lines, oak undertones, and soft illumination.",
    ctas: [
      { label: "Explore Work", href: "#works", variant: "solid" },
      { label: "About Smriti Richa", href: "#about", variant: "outline" },
    ],

    overview: {
      title: "Simplicity that elevates the everyday",
      description:
        "Optimized for function and calm — this kitchen blends crafted storage, gentle textures, and easy maintenance.",
      imageSrc: "/assets/featureProjects/Section.png",
      detailsLeft: [
        { label: "Location", value: "North Jakarta" },
        { label: "Service", value: "Interior Styling" },
        { label: "Plot Area", value: "980 sq. ft." },
        { label: "Facing", value: "North-East" },
        { label: "Vastu", value: "Aligned" },
        { label: "No. of room", value: "03" },
        { label: "No. of Car Parking", value: "01" },
      ],
      detailsRight: [
        { label: "Build-up Area", value: "1600 sq. ft." },
        { label: "Start Year", value: "2023" },
        { label: "Completion Year", value: "2023" },
        { label: "Project Cost", value: "₹18,50,000/-" },
        { label: "Vastu", value: "Aligned" },
        { label: "Photo Credit", value: "Lorem Art" },
        { label: "Video Credit", value: "Lorem Art" },
      ],
    },

    gallery: [
      {
        name: "Bedrooms",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Guest Room" }],
      },
      {
        name: "Lobby Room",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Sofa Nook" }],
      },
      {
        name: "Dining Area",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Breakfast Bench" },
        ],
      },
      {
        name: "Outdoor",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Utility Balcony" },
        ],
      },
      {
        name: "Pool & Jacuzzi",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Soak Tub" }],
      },
      {
        name: "Washrooms",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Common Bath" },
        ],
      },
      {
        name: "Gardens",
        images: [
          { url: "/assets/gallery/bedroom-1.png", label: "Pocket Planters" },
        ],
      },
      {
        name: "Exterior",
        images: [{ url: "/assets/gallery/bedroom-1.png", label: "Block Face" }],
      },
    ],
  },
];

// quick lookup map
export const projectById = Object.fromEntries(
  featuredProjects.map((p) => [p.id, p])
);
