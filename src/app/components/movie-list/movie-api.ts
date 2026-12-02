import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {MovieListResponse} from '../../models/Movie';

@Injectable({
  providedIn: 'root',
})

export class MovieApi {
  private http: HttpClient = inject(HttpClient);
  URL: string = 'http://localhost:8000/api/v1/movies/';

  getMovieList(): Observable<MovieListResponse> {
    return this.http.get<MovieListResponse>(this.URL);
  }
}
