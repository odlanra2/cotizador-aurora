export type TipoCobertura = 'solo-yo' | 'con-pareja' | 'familia';

export interface Persona {
  /** Nombre para mostrar en el resumen (ej. "Tú", "Pareja", "Hijo 1") */
  etiqueta: string;
  fechaNacimiento: string; // ISO date (YYYY-MM-DD) proveniente del input type="date"
  fuma: boolean;
}
