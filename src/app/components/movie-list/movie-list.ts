import {Component, inject, signal, WritableSignal} from '@angular/core';
import {Movie, MovieListResponse} from '../../models/Movie';
import {MovieApi} from './movie-api';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-movie-list',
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
        next: (response: MovieListResponse) => {
          this.movieList.set(response.results);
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
