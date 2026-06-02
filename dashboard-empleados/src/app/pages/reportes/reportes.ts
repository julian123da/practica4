import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpleadoService } from '../../services/empleado';
import { DepartamentoService } from '../../services/departamento';

@Component({
  selector: "app-reportes",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./reportes.html",
  styleUrl: "./reportes.scss"
})
export class Reportes implements OnInit {
  stats = signal<any>({});

  constructor(
    private empleadoService: EmpleadoService,
    private departamentoService: DepartamentoService
  ) {}

  ngOnInit() {
    const empleados = this.empleadoService.getAll();
    const deps = this.departamentoService.getAll();
    this.stats.set({
      total: empleados.length,
      activos: empleados.filter(e => e.estado === "activo").length,
      inactivos: empleados.filter(e => e.estado === "inactivo").length,
      vacaciones: empleados.filter(e => e.estado === "vacaciones").length,
      salarioPromedio: Math.round(empleados.reduce((a, b) => a + b.salario, 0) / empleados.length),
      salarioMax: Math.max(...empleados.map(e => e.salario)),
      salarioMin: Math.min(...empleados.map(e => e.salario)),
      porDepartamento: deps.map(d => ({
        nombre: d.nombre,
        cantidad: empleados.filter(e => e.departamentoId === d.id).length
      }))
    });
  }
}
