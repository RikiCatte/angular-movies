import {Component, inject, OnDestroy, OnInit, signal, WritableSignal} from '@angular/core';
import {Movie} from '../../models/Movie';
import {MovieApi} from './movie-api';
import {Subscription} from 'rxjs';
import {MovieItem} from '../movie-item/movie-item/movie-item';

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

  constructor() {
    this.getMovieList();
  }

  getMovieList() {
    this.subs.add(
      this.api.getMovieList().subscribe({
        next: (response: Movie[]) => {
          this.movieList.set(response);
        },
        error: (e: any) => {
          throw Error(`Error while accessing API ${e}`);
        },
      }),
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}
