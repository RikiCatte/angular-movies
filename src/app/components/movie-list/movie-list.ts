import {Component, inject, signal, WritableSignal} from '@angular/core';
import {Movie} from '../../models/Movie';
import {MovieApi} from '../../services/movie-api';
import {Subscription} from 'rxjs';
import {MovieItem} from '../movie-item/movie-item/movie-item';
import {HttpErrorResponse} from '@angular/common/http';
import {StreamingChannel} from '../../models/StreamingChannel';

@Component({
  selector: 'app-movie-list',
  imports: [
    MovieItem
  ],
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList {
  private api: MovieApi = inject(MovieApi);
  private subs: Subscription = new Subscription();
  movieList: WritableSignal<Movie[]> = signal([]);
  channelList: WritableSignal<StreamingChannel[]> = signal([]);

  constructor() {
    this.getMovieList();
  }

  getMovieList() {
    this.subs.add(
      this.api.getMovieList().subscribe({
        next: (response: Movie[]) => {
          this.movieList.set(response);
          // il parametro next accetta una funzione anomima che viene eseguita
          // ogni volta che si riceve un dato dall'Observable
        },
        error: (e: any) => {
          throw Error(`Error while accessing API ${e}`);
          // il parametro error accetta una funzione anonima che ci permette
          // di gestire gli errori che solleva l'Observable
        },
      }),
    );
  }

  deleteMovie(movieId: number) {
    this.subs.add(
      this.api.deleteMovie(movieId).subscribe({
        complete: () => {
          this.getMovieList();
          // in questo modo quando finisce la richiesta di eliminazione
          // viene chiamato complete() e verrà aggiornato l'elenco di film sul FE
          // QUINDI: complete accetta una funzione anonima che viene eseguita solo se
          // l'observable è stato soddisfatto e di fatto lui non emetterà più dati
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Error while accessing API: ${e.status} - ${e.message}`);
        }
      })
    );
  }

  getChannelList() {
    this.subs.add(
      this.api.getChannelList().subscribe({
        complete: () => {
          this.getChannelList();
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Error while accessing API ${e}`);
        }
      })
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}
