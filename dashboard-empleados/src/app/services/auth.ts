import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Usuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usuarios: Usuario[] = [
    { id: 1, username: 'admin', password: '1234', rol: 'admin', nombre: 'Administrador' },
    { id: 2, username: 'usuario', password: '1234', rol: 'usuario', nombre: 'Juan Perez' }
  ];
  constructor(private router: Router) {}
  login(username: string, password: string): boolean {
    const user = this.usuarios.find(u => u.username === username && u.password === password);
    if (user) { localStorage.setItem('usuario', JSON.stringify(user)); return true; }
    return false;
  }
  logout(): void { localStorage.removeItem('usuario'); this.router.navigate(['/login']); }
  isLoggedIn(): boolean { return !!localStorage.getItem('usuario'); }
  getUsuario(): Usuario | null { const d = localStorage.getItem('usuario'); return d ? JSON.parse(d) : null; }
}
