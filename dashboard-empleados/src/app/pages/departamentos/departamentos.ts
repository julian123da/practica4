import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DepartamentoService } from '../../services/departamento';
import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: "app-departamentos",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./departamentos.html",
  styleUrl: "./departamentos.scss"
})
export class Departamentos implements OnInit {
  departamentos = signal<any[]>([]);

  constructor(
    private departamentoService: DepartamentoService,
    private empleadoService: EmpleadoService
  ) {}

  ngOnInit() {
    this.departamentos.set(this.departamentoService.getAll());
  }

  getEmpleados(depId: number): number {
    return this.empleadoService.getAll().filter(e => e.departamentoId === depId).length;
  }
}
