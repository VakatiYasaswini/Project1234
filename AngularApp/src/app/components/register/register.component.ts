import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  emailId: string = '';
  userName: string = '';
  password: string = '';
  successMessage: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private userService: UserService, private router: Router) { }

  onRegister(): void {
    this.errorMessage = '';
    this.successMessage = '';
    this.loading = true;

    this.userService.register({ emailId: this.emailId, userName: this.userName, password: this.password }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Registration successful! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Registration failed. This email may already be registered.';
      }
    });
  }
}