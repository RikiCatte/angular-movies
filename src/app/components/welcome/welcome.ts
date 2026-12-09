import {Component, computed, signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-welcome',
  styleUrl: './welcome.css',
  templateUrl: './welcome.html',
})
export class Welcome {
  private readonly token = signal<string | null>(
    typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null
  );

  readonly isLoggedIn = computed(() => Boolean(this.token()));

  refreshAuthState(): void {
    if (typeof localStorage !== 'undefined') {
      this.token.set(localStorage.getItem('token'));
    }
  }
}
