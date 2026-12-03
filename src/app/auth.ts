import {inject, Service} from '@angular/core';
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';

@Service()
export class Auth {
  readonly API_URL: string = 'http://localhost:8000/api/v1/dj-rest-auth';
  private http: HttpClient = inject(HttpClient);
  constructor() {}
  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login/`, {
      username: username,
      password: password
    });
  };
  logout(): Observable<object> {
    return this.http.post(`${this.API_URL}/logout/`, {});
  };
}
