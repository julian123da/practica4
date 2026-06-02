import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: "app-navbar",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./navbar.html",
  styleUrl: "./navbar.scss"
})
export class Navbar {
  constructor(public authService: AuthService) {}
  logout() { this.authService.logout(); }
}
