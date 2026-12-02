import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {MovieListResponse} from '../../models/Movie';

@Injectable({
  providedIn: 'root',
})

export class MovieApi {
  readonly BASE_API_URL: string = 'http://localhost:8000/api/v1/movies';
  readonly MOVIE_API_ENDPOINT: string = '/movies/'
  private http: HttpClient = inject(HttpClient);

  getMovieList(): Observable<MovieListResponse> {
    return this.http.get<MovieListResponse>(`${this.BASE_API_URL}${this.MOVIE_API_ENDPOINT}`);
  }
}
