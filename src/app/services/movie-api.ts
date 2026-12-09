import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Movie, NewMovie} from '../models/Movie';
import {StreamingChannel} from '../models/StreamingChannel';

@Injectable({
  providedIn: 'root',
})

export class MovieApi {
  readonly BASE_API_URL: string = 'http://localhost:8000/api/v1';
  readonly MOVIE_API_ENDPOINT: string = '/movies';
  readonly STREAMINGCHANNELS_API_ENDPOINT: string = '/sc';
  private http: HttpClient = inject(HttpClient);

  // GET http://localhost:8000/api/v1/movies/
  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.BASE_API_URL}${this.MOVIE_API_ENDPOINT}/`);
  }

  // POST http://localhost:8000/api/v1/movies/X/
  deleteMovie(movieId: number): Observable<Movie> {
    return this.http.delete<Movie>(`${this.BASE_API_URL}${this.MOVIE_API_ENDPOINT}/${movieId}/`);
  }

  // GET http://localhost:8000/api/v1/sc/
  getChannelList(): Observable<StreamingChannel[]> {
    return this.http.get<StreamingChannel[]>(`${this.BASE_API_URL}${this.STREAMINGCHANNELS_API_ENDPOINT}/`)
  }

  // POST http://localhost:8000/api/v1/movies/
  addMovie(movie: NewMovie) {
    return this.http.post<Movie>(`${this.BASE_API_URL}${this.MOVIE_API_ENDPOINT}/`, movie);
  }
}

