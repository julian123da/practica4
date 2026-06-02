import { Injectable } from '@angular/core';
import { Departamento } from '../models/departamento.model';

@Injectable({ providedIn: 'root' })
export class DepartamentoService {
  private departamentos: Departamento[] = [
    { id: 1, nombre: 'Tecnologia', descripcion: 'Desarrollo y soporte tecnico', jefeId: 3, totalEmpleados: 3 },
    { id: 2, nombre: 'Diseno', descripcion: 'UX/UI y branding', jefeId: 2, totalEmpleados: 1 },
    { id: 3, nombre: 'Finanzas', descripcion: 'Contabilidad y presupuesto', jefeId: 4, totalEmpleados: 1 }
  ];
  getAll(): Departamento[] { return this.departamentos; }
  getById(id: number): Departamento | undefined { return this.departamentos.find(d => d.id === id); }
}
