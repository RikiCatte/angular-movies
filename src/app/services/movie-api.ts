import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Movie} from '../models/Movie';

@Injectable({
  providedIn: 'root',
})

export class MovieApi {
  readonly BASE_API_URL: string = 'http://localhost:8000/api/v1';
  readonly MOVIE_API_ENDPOINT: string = '/movies'
  private http: HttpClient = inject(HttpClient);

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.BASE_API_URL}${this.MOVIE_API_ENDPOINT}`);
  }

  deleteMovie(movieId: number): Observable<Movie> {
    return this.http.delete<Movie>(`${this.BASE_API_URL}${this.MOVIE_API_ENDPOINT}/${movieId}/`);
  }
}

