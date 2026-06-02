import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EmpleadoService } from '../../../services/empleado';
import { DepartamentoService } from '../../../services/departamento';
import { Empleado } from '../../../models/empleado.model';

@Component({
  selector: "app-empleado-form",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./empleado-form.html",
  styleUrl: "./empleado-form.scss"
})
export class EmpleadoForm implements OnInit {
  esEdicion = false;
  departamentos = signal<any[]>([]);
  empleado: Empleado = {
    id: 0, nombre: "", apellido: "", email: "", telefono: "",
    cargo: "", departamentoId: 0, salario: 0, fechaIngreso: "", estado: "activo"
  };

  constructor(
    private empleadoService: EmpleadoService,
    private departamentoService: DepartamentoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.departamentos.set(this.departamentoService.getAll());
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.esEdicion = true;
      const emp = this.empleadoService.getById(Number(id));
      if (emp) this.empleado = { ...emp };
    }
  }

  guardar() {
    if (this.esEdicion) {
      this.empleadoService.update(this.empleado);
    } else {
      this.empleadoService.create(this.empleado);
    }
    this.router.navigate(["/empleados"]);
  }
}
