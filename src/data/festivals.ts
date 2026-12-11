export interface Festival {
  id: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
}

export const festivals = [
  {
    id: "dinagyang",
    name: "Dinagyang Festival",
    category: "City festival",
    summary: "A vibrant celebration and an important part of Iloilo City’s cultural calendar.",
    description: "Learn about the community and traditions behind the celebration, and check official channels for dates and visitor information.",
    image: {
      src: "/images/festivals/dinagyang-festival.jpg",
      alt: "Dinagyang Festival performers in colorful traditional costumes",
    },
  },
  {
    id: "paraw-regatta",
    name: "Paraw Regatta",
    category: "Maritime celebration",
    summary: "A sailing celebration that reflects Iloilo’s connection to the sea.",
    description: "Explore the stories behind this water-based celebration and confirm current event details before you go.",
    image: {
      src: "/images/festivals/paraw.avif",
      alt: "Paraw sailing boats participating in a regatta",
    },
  },
  {
    id: "jaro-fiesta",
    name: "Jaro Fiesta",
    category: "District fiesta",
    summary: "A cherished community celebration rooted in Jaro's local traditions.",
    description: "Discover the district's religious and community festivities, and check local announcements for dates and visitor guidance.",
    image: {
      src: "/images/festivals/jaro-fiesta.jpg",
      alt: "A flower-covered religious float carried through a crowd during the Jaro Fiesta",
    },
  },
  {
    id: "molo-fiesta",
    name: "Molo Fiesta",
    category: "District fiesta",
    summary: "A neighborhood celebration reflecting the heritage and community life of Molo.",
    description: "Explore local traditions in this historic district and follow parish and community guidance for current event details.",
    image: {
      src: "/images/festivals/molo-fiesta.jpg",
      alt: "Molo Fiesta participants in ceremonial uniforms carry crossed arches above a woman in a blue gown",
    },
  },
] satisfies Festival[];
