import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: "app-login",
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: "./login.html",
  styleUrl: "./login.scss"
})
export class Login {
  username = "";
  password = "";
  error = signal("");

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    if (this.authService.login(this.username, this.password)) {
      this.router.navigate(["/dashboard"]);
    } else {
      this.error.set("Usuario o contrasena incorrectos");
    }
  }
}
