import { Plan, TarifaMensual } from './entities/plan.entity';
import { Persona } from './entities/persona.entity';
import { PrecioPersona, TotalCotizacion } from './entities/cotizacion.entity';
import { calcularEdad } from '../util/utilidades';

export function obtenerTarifaPorEdad(plan: Plan, edad: number): TarifaMensual {
  const tarifa = plan.tarifas_mensuales.find((t) => edad >= t.edad_min && edad <= t.edad_max);
  if (!tarifa) {
    throw new Error(`No hay tarifa para la edad ${edad} en el plan ${plan.id}`);
  }
  return tarifa;
}

export function calcularPrecioPersona(
  plan: Plan,
  persona: Persona,
  fechaReferencia: Date = new Date(),
): PrecioPersona {
  const edad = calcularEdad(persona.fechaNacimiento, fechaReferencia);
  const tarifa = obtenerTarifaPorEdad(plan, edad);
  const precioMensual = persona.fuma ? tarifa.fumador : tarifa.no_fumador;
  return { persona, edad, precioMensual };
}

export function calcularTotalMensual(
  plan: Plan,
  personas: Persona[],
  fechaReferencia: Date = new Date(),
): TotalCotizacion {
  const desglose = personas.map((persona) => calcularPrecioPersona(plan, persona, fechaReferencia));
  const totalMensual = redondearMoneda(desglose.reduce((acc, item) => acc + item.precioMensual, 0));
  return { totalMensual, desglose };
}

function redondearMoneda(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}
