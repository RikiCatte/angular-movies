import { Routes } from '@angular/router';
import {Login} from './auth/login/login';
import {MovieList} from './components/movie-list/movie-list';
import {Welcome} from './components/welcome/welcome';

export const routes: Routes = [
  { path: '', component: Welcome },
  {path: 'login', component: Login},
  {path: 'movies', component: MovieList}
];
