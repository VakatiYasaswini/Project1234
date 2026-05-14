import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  emailId: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private userService: UserService, private router: Router) { }

  onLogin(): void {
    this.errorMessage = '';
    this.loading = true;

    this.userService.login({ emailId: this.emailId, password: this.password }).subscribe({
      next: (response: any) => {
        this.userService.saveToken(response.token, response.role, response.emailId, response.userName);
        this.loading = false;
        // Redirect based on user role
        if (response.role === 'Admin') {
          this.router.navigate(['/admin/events']);
        } else {
          this.router.navigate(['/participant/events']);
        }
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Invalid email or password. Please try again.';
      }
    });
  }
}