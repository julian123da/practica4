import { Injectable } from '@angular/core';
import { Empleado } from '../models/empleado.model';

@Injectable({ providedIn: 'root' })
export class EmpleadoService {
  private empleados: Empleado[] = [
    { id: 1, nombre: 'Carlos', apellido: 'Garcia', email: 'carlos@empresa.com', telefono: '3001234567', cargo: 'Desarrollador', departamentoId: 1, salario: 3500000, fechaIngreso: '2022-01-15', estado: 'activo' },
    { id: 2, nombre: 'Maria', apellido: 'Lopez', email: 'maria@empresa.com', telefono: '3109876543', cargo: 'Disenadora', departamentoId: 2, salario: 3000000, fechaIngreso: '2021-06-01', estado: 'activo' },
    { id: 3, nombre: 'Andres', apellido: 'Martinez', email: 'andres@empresa.com', telefono: '3205556677', cargo: 'Gerente', departamentoId: 1, salario: 6000000, fechaIngreso: '2020-03-10', estado: 'vacaciones' },
    { id: 4, nombre: 'Laura', apellido: 'Torres', email: 'laura@empresa.com', telefono: '3154443322', cargo: 'Contadora', departamentoId: 3, salario: 4000000, fechaIngreso: '2023-02-20', estado: 'activo' },
    { id: 5, nombre: 'Pedro', apellido: 'Ramirez', email: 'pedro@empresa.com', telefono: '3008889900', cargo: 'Soporte', departamentoId: 1, salario: 2500000, fechaIngreso: '2023-08-01', estado: 'inactivo' }
  ];
  getAll(): Empleado[] { return this.empleados; }
  getById(id: number): Empleado | undefined { return this.empleados.find(e => e.id === id); }
  create(empleado: Empleado): void { empleado.id = this.empleados.length + 1; this.empleados.push(empleado); }
  update(empleado: Empleado): void { const i = this.empleados.findIndex(e => e.id === empleado.id); if (i !== -1) this.empleados[i] = empleado; }
  delete(id: number): void { this.empleados = this.empleados.filter(e => e.id !== id); }
}
