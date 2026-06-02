export interface Empleado {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  cargo: string;
  departamentoId: number;
  salario: number;
  fechaIngreso: string;
  estado: 'activo' | 'inactivo' | 'vacaciones';
  foto?: string;
}
