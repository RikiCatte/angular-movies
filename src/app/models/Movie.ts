import { StreamingChannel } from './StreamingChannel';

export interface Movie {
  id: number;
  title: string;
  subtitle?: string | null;
  director: string;
  description: string;
  platforms: number[];
  platforms_details: StreamingChannel[];
}

// Payload accettato dal backend per la creazione di un film:
// l'id e i dettagli delle piattaforme sono generati dal server.
export type NewMovie = Pick<
  Movie,
  'title' | 'director' | 'description' | 'platforms'
> & {
  subtitle?: string | null;
};
