import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  invalidCredentials: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  myForm = new FormGroup({

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ])

  });

  onSubmit() {

    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    this.invalidCredentials = false;

    const formValue = this.myForm.getRawValue();

    this.authService.login(
      formValue.email!,
      formValue.password!
    ).subscribe({

      next: (users) => {

        if (users.length === 0) {
          this.invalidCredentials = true;
          return;
        }

        const user = users[0];

        localStorage.setItem(
          'user',
          JSON.stringify(user)
        );

        this.router.navigate(['/articles']);
      },

      error: (err) => {
        console.log('Login Error', err);
      }

    });
  }
}