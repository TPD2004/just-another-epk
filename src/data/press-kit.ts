
export interface SocialLink {
  platform: 'Instagram' | 'SoundCloud' | 'Mixcloud' | 'Spotify' | 'Email' | 'WhatsApp';
  url: string;
  label?: string;
}

export interface Mix {
  title: string;
  url: string; // URL for iframe or linking
  platform: 'SoundCloud' | 'Mixcloud';
  embedUrl?: string; // Optional specific embed URL if different
  description?: string;
  coverImage?: string;
}

export interface PressKit {
  artistName: string;
  tagline: string;
  bio: {
    short: string;
    full: string;
    highlights: string[];
  };
  stats: {
    label: string;
    value: string;
  }[];
  socials: SocialLink[];
  mixes: Mix[];
  media: {
    heroImage: string;
    profileImage: string;
    pressPhotos: { url: string; label: string }[];
  };
  contact: {
    email: string;
    phone?: string;
    bookingUrl?: string;
  };
  downloads: {
    label: string;
    url: string;
  }[];
}

export const PRESS_KIT: PressKit = {
  artistName: "Just Another",
  tagline: "Two Selectors. One Mission.",
  bio: {
    short: "Ciaran Formby & Tim Gultig. The founders and resident selectors of Just Another CPT, bringing high-energy house experiences to South Africa's dancefloors.",
    full: "Just Another is not just a DJ act; it’s a movement. Founded by Ciaran Formby and Tim Gultig, this Cape Town-based duo operates with a single mission: to curate the house music experiences they always wanted to hear. \n\nStarting as selectors and growing into event curators, they merge 6 years of technical experience with a deep understanding of the commercial floor. They don't just play tracks; they build the night, bringing the authentic sound of Cape Town's underground to the main stage.",
    highlights: [
      "Founders of Just Another CPT",
      "Residents at Top Cape Town Venues",
      "Specialists in House & Commercial Selection"
    ]
  },
  stats: [
    { label: "Based In", value: "Cape Town" },
    { label: "Style", value: "House / Commercial" },
    { label: "Experience", value: "6 Years" }
  ],
  socials: [
    { platform: "Instagram", url: "https://instagram.com/justanother.dj", label: "@justanother.dj" },
    { platform: "SoundCloud", url: "https://soundcloud.com/just-another-674363643", label: "SoundCloud" },
    // { platform: "WhatsApp", url: "https://wa.me/1234567890", label: "Book via WhatsApp" },
    { platform: "Email", url: "mailto:justanother.cpt@outlook.com", label: "justanother.cpt@outlook.com" }
  ],
  mixes: [
    {
      title: "Sunday Digs Jams",
      platform: "SoundCloud",
      url: "https://soundcloud.com/just-another-674363643/sunday-digs-jams",
      embedUrl: "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/just-another-674363643/sunday-digs-jams&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
      description: "A high-energy collection of this summer's biggest anthems."
    },
  ],
  media: {
    heroImage: "/images/hero-bg.jpg",
    profileImage: "/images/duo-main.jpg",
    pressPhotos: [
      { label: "Press Photo 1", url: "/images/press-1.jpg" },
      { label: "Press Photo 2", url: "/images/press-2.jpg" }
    ]
  },
  contact: {
    email: "justanother.cpt@outlook.com",
    // phone: "+1234567890"
  },
  downloads: [
    { label: "Technical Rider", url: "/downloads/technical-rider.pdf" },
    { label: "Press Kit (ZIP)", url: "/downloads/press-photos.zip" }
  ]
};
