import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmpleadoService } from '../../services/empleado';
import { DepartamentoService } from '../../services/departamento';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  totalEmpleados = signal(0);
  empleadosActivos = signal(0);
  empleadosInactivos = signal(0);
  empleadosVacaciones = signal(0);
  totalDepartamentos = signal(0);
  empleadosRecientes = signal<Empleado[]>([]);

  constructor(private empleadoService: EmpleadoService, private departamentoService: DepartamentoService) {}

  ngOnInit() {
    const empleados = this.empleadoService.getAll();
    this.totalEmpleados.set(empleados.length);
    this.empleadosActivos.set(empleados.filter((e: Empleado) => e.estado === 'activo').length);
    this.empleadosInactivos.set(empleados.filter((e: Empleado) => e.estado === 'inactivo').length);
    this.empleadosVacaciones.set(empleados.filter((e: Empleado) => e.estado === 'vacaciones').length);
    this.totalDepartamentos.set(this.departamentoService.getAll().length);
    this.empleadosRecientes.set(empleados.slice(0, 4));
  }

  getBadgeClass(estado: string): string {
    switch (estado) {
      case 'activo': return 'badge bg-success';
      case 'inactivo': return 'badge bg-danger';
      case 'vacaciones': return 'badge bg-warning text-dark';
      default: return 'badge bg-secondary';
    }
  }
}
