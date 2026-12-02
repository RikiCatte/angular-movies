export interface Movie {
  id: number;
  title: string;
  description: string;
}

export interface MovieListResponse {
  results: Movie[];
}
