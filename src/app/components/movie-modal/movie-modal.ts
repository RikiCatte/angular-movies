import {Component, InputSignal, input, Output, EventEmitter} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {StreamingChannel} from '../../models/StreamingChannel';
import {NewMovie} from '../../models/Movie';

@Component({
  imports: [
    ReactiveFormsModule
  ],
  selector: 'app-movie-modal',
  styleUrl: './movie-modal.css',
  templateUrl: './movie-modal.html',
})
export class MovieModal {
  addMovieForm: FormGroup;
  channelList: InputSignal<StreamingChannel[]> = input.required<StreamingChannel[]>();
  @Output() addMovieEvent: EventEmitter<NewMovie> = new EventEmitter();

  constructor(private formBuilder: FormBuilder) {
    this.addMovieForm = this.formBuilder.group({
      title: [''],
      director: [''],
      description: [''],
      streamingChannel: ['---'],
    })
  }

  onSubmit() {
    const { title, director, description, streamingChannel } =
      this.addMovieForm.value;

    // Il backend usa il nome "platforms" e si aspetta un array di id:
    // il select del form espone un solo canale alla volta.
    const movie: NewMovie = {
      title,
      director,
      description,
      platforms:
        streamingChannel && streamingChannel !== '---'
          ? [Number(streamingChannel)]
          : [],
    };

    this.addMovieEvent.emit(movie);
  }
}
