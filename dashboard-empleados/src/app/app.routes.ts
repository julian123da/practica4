import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Empleados } from './pages/empleados/empleados';
import { EmpleadoForm } from './pages/empleados/empleado-form/empleado-form';
import { EmpleadoDetalle } from './pages/empleados/empleado-detalle/empleado-detalle';
import { Departamentos } from './pages/departamentos/departamentos';
import { Reportes } from './pages/reportes/reportes';
import { NotFound } from './pages/not-found/not-found';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: "", redirectTo: "login", pathMatch: "full" },
  { path: "login", component: Login },
  { path: "dashboard", component: Dashboard, canActivate: [authGuard] },
  { path: "empleados", component: Empleados, canActivate: [authGuard] },
  { path: "empleados/nuevo", component: EmpleadoForm, canActivate: [authGuard] },
  { path: "empleados/editar/:id", component: EmpleadoForm, canActivate: [authGuard] },
  { path: "empleados/:id", component: EmpleadoDetalle, canActivate: [authGuard] },
  { path: "departamentos", component: Departamentos, canActivate: [authGuard] },
  { path: "reportes", component: Reportes, canActivate: [authGuard] },
  { path: "**", component: NotFound }
];
