import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado';
import { DepartamentoService } from '../../services/departamento';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: "app-empleados",
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DecimalPipe],
  templateUrl: "./empleados.html",
  styleUrl: "./empleados.scss"
})
export class Empleados implements OnInit {
  empleados = signal<Empleado[]>([]);
  busqueda = "";
  filtroEstado = "";

  constructor(
    private empleadoService: EmpleadoService,
    private departamentoService: DepartamentoService
  ) {}

  ngOnInit() {
    this.empleados.set(this.empleadoService.getAll());
  }

  get empleadosFiltrados(): Empleado[] {
    return this.empleados().filter(e => {
      const coincideBusqueda =
        e.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
        e.apellido.toLowerCase().includes(this.busqueda.toLowerCase()) ||
        e.cargo.toLowerCase().includes(this.busqueda.toLowerCase());
      const coincideEstado = this.filtroEstado ? e.estado === this.filtroEstado : true;
      return coincideBusqueda && coincideEstado;
    });
  }

  getDepartamento(id: number): string {
    return this.departamentoService.getById(id)?.nombre ?? "Sin departamento";
  }

  eliminar(id: number) {
    if (confirm("Seguro que deseas eliminar este empleado?")) {
      this.empleadoService.delete(id);
      this.empleados.set(this.empleadoService.getAll());
    }
  }

  getBadgeClass(estado: string): string {
    switch (estado) {
      case "activo": return "badge bg-success";
      case "inactivo": return "badge bg-danger";
      case "vacaciones": return "badge bg-warning text-dark";
      default: return "badge bg-secondary";
    }
  }
}
