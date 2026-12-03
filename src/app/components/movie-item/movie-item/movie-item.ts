import {Component, EventEmitter, input, InputSignal, Output} from '@angular/core';
import {Movie} from '../../../models/Movie';

@Component({
  imports: [],
  selector: 'app-movie-item',
  styleUrl: './movie-item.css',
  templateUrl: './movie-item.html',
})
export class MovieItem {
  movie: InputSignal<Movie> = input.required();
  @Output() deleteMovieEvent: EventEmitter<Movie> = new EventEmitter();

  deleteMovie() {
    this.deleteMovieEvent.emit(this.movie());
  }
}
