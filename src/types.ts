export interface MovieTheme {
  base: string;
  accent: string;
  surface: string;
  frameStyle: string; // Used for the video player frame
}

export interface ImageGallery {
  id: string;
  url: string;
  alt: string;
}

export interface Character {
  id: string;
  name: string;
  movie: string;
  quote: string;
  description: string;
  imageUrl: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Movie {
  id: string;
  title: string;
  year: number;
  director: string;
  boxOffice: string;
  tagline: string;
  synopsis: string;
  theme: MovieTheme;
  posterUrl: string;
  bgUrl: string;
  trailerId: string; // YouTube ID
  teaserId: string;  // YouTube ID
  cast: string[];
  gallery: ImageGallery[];
}
