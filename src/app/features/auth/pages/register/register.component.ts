import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { User } from '../../models/user';
import { AuthService } from '../../services/auth.service';

export function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (password !== confirmPassword) {
    return { passwordsMismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

  constructor(private authService: AuthService) {}

  myForm = new FormGroup(
    {
      username: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl('', [Validators.required]),
    },
    { validators: passwordMatchValidator }
  );
 emailExists: boolean = true;
  onSubmit() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }
   
    const formValue = this.myForm.getRawValue();

    const user: User = {
      username: formValue.username!,
      email: formValue.email!,
      password: formValue.password!,
    };

    this.authService.checkEmailExists(user.email).subscribe({
  next: (users) => {

    if (users.length > 0) {
      this.emailExists = false;
      console.log('Email already exists');
      return;
    }

    this.emailExists = true;

    this.authService.register(user).subscribe({
      next: (res) => {
        console.log('Registered successfully ✅', res);
        this.myForm.reset();
      },
      error: (err) => {
        console.log('Register error ❌', err);
      }
    });

  },
  error: (err) => {
    console.log('Check email error ❌', err);
  }
});
  }
}