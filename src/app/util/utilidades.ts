import { AbstractControl, ValidationErrors } from '@angular/forms';

export function calcularEdad(fechaNacimiento: string | Date, referencia: Date = new Date()): number {
  const nacimiento =
    typeof fechaNacimiento === 'string' ? new Date(`${fechaNacimiento}T00:00:00`) : new Date(fechaNacimiento);
  const hoy = new Date(referencia);
  hoy.setHours(0, 0, 0, 0);

  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }
  return edad;
}

export function fechaNacimientoValida(control: AbstractControl<string>): ValidationErrors | null {
  const valor = control.value;
  if (!valor) return null;

  const fecha = new Date(`${valor}T00:00:00`);
  if (Number.isNaN(fecha.getTime())) return { fechaInvalida: true };

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  if (fecha > hoy) return { fechaFutura: true };

  const edad = calcularEdad(fecha, hoy);
  if (edad < 0) return { fechaInvalida: true };
  if (edad > 120) return { edadFueraDeRango: true };

  return null;
}
