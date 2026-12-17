// tipos dos dados que vêm da api do tvmaze
export interface ShowImage {
  medium: string;
  original: string;
}

export interface ShowNetwork {
  id: number;
  name: string;
}

// uma série, tal como vem de /shows?page=0 e de /shows/:id
export interface Show {
  id: number;
  name: string;
  genres: string[];
  status: string;
  language: string | null;
  runtime: number | null;
  premiered: string | null;
  ended: string | null;
  officialSite: string | null;
  rating: { average: number | null };
  network: ShowNetwork | null;
  image: ShowImage | null;
  summary: string | null;
}

// resultado de /search/shows?q=texto vem com este formato
export interface ShowSearchResult {
  score: number;
  show: Show;
}
