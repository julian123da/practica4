import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estadoEmpleado',
})
export class EstadoEmpleadoPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
