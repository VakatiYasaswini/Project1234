import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  userName: string = '';
  role: string = '';

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.userName = this.userService.getUserName() || 'User';
    this.role = this.userService.getRole() || '';
  }
}