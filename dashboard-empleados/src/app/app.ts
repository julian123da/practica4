import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { Sidebar } from './components/sidebar/sidebar';

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterOutlet, CommonModule, Navbar, Sidebar],
  templateUrl: "./app.html",
  styleUrl: "./app.scss"
})
export class App {
  constructor(public router: Router) {}

  isLoginPage(): boolean {
    return this.router.url === "/login" || this.router.url === "/";
  }
}
