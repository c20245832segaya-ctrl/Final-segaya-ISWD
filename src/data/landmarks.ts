export interface Landmark {
  id: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  image: {
    src: string;
    alt: string;
    credit: string;
    source?: string;
    license?: string;
    licenseUrl?: string;
  };
}

export const landmarks = [
  {
    id: "calle-real",
    name: "Calle Real Heritage Zone",
    category: "Heritage district",
    summary: "A historic streetscape and a natural starting point for exploring Iloilo's built heritage.",
    description: "Take time to notice the character of Calle Real and the historic streetscape around it.",
    image: {
      src: "/images/landmarks/calle-real.jpg",
      alt: "The historic Villanueva Building along Calle Real in Iloilo City",
      credit: "Johngaje92",
      source: "https://commons.wikimedia.org/wiki/File:Villanueva_Building_(Calle_Real)_in_Iloilo_City.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    id: "molo-church",
    name: "Molo Church",
    category: "Heritage church",
    summary: "One of Iloilo City's best-known heritage churches, in the heart of Molo.",
    description: "Make room to appreciate this landmark church and the life of the surrounding community.",
    image: {
      src: "/images/landmarks/molo-church.jpg",
      alt: "Molo Church and the plaza bandstand in Iloilo City",
      credit: "Patrickroque01",
      source: "https://commons.wikimedia.org/wiki/File:Molo_Church,_Molo_Plaza_Bandstand_(Molo,_Iloilo_City;_01-26-2023).jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    id: "jaro-cathedral",
    name: "Jaro Cathedral",
    category: "Cathedral",
    summary: "A landmark cathedral and an important stop on a city heritage visit.",
    description: "Visit with care and follow local guidance, as this is an active place of worship.",
    image: {
      src: "/images/landmarks/jaro-cathedral.jpg",
      alt: "The facade of Jaro Cathedral",
      credit: "Americana22ount",
      source: "https://commons.wikimedia.org/wiki/File:Jaro_Cathedral_Facade.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  {
    id: "river-esplanade",
    name: "Iloilo River Esplanade",
    category: "Riverside public space",
    summary: "A riverside public space offering another way to experience the city.",
    description: "Follow the river and enjoy a different pace alongside the city's heritage landmarks.",
    image: {
      src: "/images/landmarks/river-esplanade.jpg",
      alt: "A view of the Iloilo River and the Esplanade",
      credit: "Cpparreno",
      source: "https://commons.wikimedia.org/wiki/File:Iloilo_River_Esplanade.JPG",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    },
  },
] satisfies Landmark[];
