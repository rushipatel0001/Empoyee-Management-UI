import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.service';
import { TokenService } from '../../services/token.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  errorMessage = '';

  loginForm: any;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  login() {

    if (this.loginForm.invalid) {
      return;
    }

    this.authService.login(this.loginForm.value)
      .subscribe({

        next: (response: any) => {

          const token = response.data;

          this.tokenService.setToken(token);

          const role = this.tokenService.getRole();

          if (role === 'ROLE_ADMIN') {
            this.router.navigate(['/admin-dashboard']);
          }
          else {
            this.router.navigate(['/employee-dashboard']);
          }
        },

        error: (error) => {
          this.errorMessage = error.error.errMsg;
        }
      });
  }
}