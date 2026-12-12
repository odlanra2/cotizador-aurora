export type NivelPlan = 'Bronce' | 'Plata' | 'Oro' | 'Platino';

export interface ResumenPlan {
  deducible_anual: number;
  maximo_desembolso_anual: number;
  red: string;
}

export interface BeneficiosConsultas {
  medico_general: string;
  especialista: string;
  telemedicina: string;
}

export interface BeneficiosUrgenciasHospital {
  sala_de_emergencias: string;
  hospitalizacion: string;
  maternidad: string;
}

export interface BeneficiosMedicamentos {
  recetados: string;
}

export interface BeneficiosAdicionalesIncluidos {
  dental_basico: boolean;
  vision_basica: boolean;
}

export interface BeneficiosPlan {
  consultas: BeneficiosConsultas;
  urgencias_y_hospital: BeneficiosUrgenciasHospital;
  medicamentos: BeneficiosMedicamentos;
  adicionales_incluidos: BeneficiosAdicionalesIncluidos;
}

export interface TarifaMensual {
  edad_min: number;
  edad_max: number;
  no_fumador: number;
  fumador: number;
}

export interface Plan {
  id: string;
  aseguradora: string;
  nombre: string;
  nivel: NivelPlan;
  recargo_fumador_pct: number;
  resumen: ResumenPlan;
  beneficios: BeneficiosPlan;
  tarifas_mensuales: TarifaMensual[];
}

export interface CatalogoPlanes {
  _aviso: string;
  moneda: 'USD';
  reglas_de_precio: string[];
  planes: Plan[];
}
