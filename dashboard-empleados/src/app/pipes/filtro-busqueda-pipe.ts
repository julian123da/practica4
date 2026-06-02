import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filtroBusqueda',
})
export class FiltroBusquedaPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
