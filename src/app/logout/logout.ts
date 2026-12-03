import {Component, inject} from '@angular/core';
import {Auth} from '../auth/auth';
import {Subscription} from 'rxjs';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup} from '@angular/forms';
import {HttpErrorResponse} from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-logout',
  styleUrl: './logout.css',
  templateUrl: './logout.html',
})
export class Logout {
  private api: Auth = inject(Auth);
  private subs: Subscription = new Subscription();
  private router = inject(Router);

  loginForm: FormGroup;
  constructor(private formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.group({
      username: [''],
      password: ['']
    });
  }

  onLogout() {
    this.subs.add(
      this.api.logout().subscribe({
        next: () => {
          localStorage.removeItem('token');
          this.router.navigateByUrl('/login');
        },
        error: (e: HttpErrorResponse) => {
          throw Error(`Error while accessing API ${e}`);
        },
      }),
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}
