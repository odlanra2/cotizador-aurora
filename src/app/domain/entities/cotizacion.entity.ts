import { Plan } from './plan.entity';
import { Persona, TipoCobertura } from './persona.entity';

export interface PrecioPersona {
  persona: Persona;
  edad: number;
  precioMensual: number;
}

export interface TotalCotizacion {
  totalMensual: number;
  desglose: PrecioPersona[];
}

export interface Cotizacion {
  tipoCobertura: TipoCobertura;
  personas: Persona[];
  planSeleccionado: Plan | null;
  /** Total mensual = suma del precio de cada persona incluida */
  totalMensual: number;
  desglose: PrecioPersona[];
}
