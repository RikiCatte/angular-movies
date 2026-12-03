import {Component, inject} from '@angular/core';
import {Auth} from '../auth';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Subscription} from 'rxjs';
import {Movie} from '../../models/Movie';
import {HttpErrorResponse} from '@angular/common/http';
import {Router} from '@angular/router';

@Component({
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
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

  onLogin() {
      this.subs.add(
        this.api.login(
          this.loginForm.value.username,
          this.loginForm.value.password,
        ).subscribe({
          next: (response: LoginResponse) => {
            console.log(response);
            localStorage.setItem('token', response.key);
            this.router.navigateByUrl('');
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
