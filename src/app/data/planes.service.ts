import { Injectable } from '@angular/core';
import catalogo from './planes-ejemplo.json';
import { CatalogoPlanes, Plan, NivelPlan } from '../domain/entities/plan.entity';

/**
 * Fuente de datos simulada (frontend-only).
 * Consume el JSON local de /data como pide la prueba.
 */
@Injectable({ providedIn: 'root' })
export class PlanesService {
  private readonly catalogo = catalogo as CatalogoPlanes;

  getCatalogo(): CatalogoPlanes {
    return this.catalogo;
  }

  getPlanes(): Plan[] {
    return this.catalogo.planes;
  }

  getPlanPorId(id: string): Plan | undefined {
    return this.catalogo.planes.find((p) => p.id === id);
  }

  getPlanesPorNivel(nivel: NivelPlan): Plan[] {
    return this.catalogo.planes.filter((p) => p.nivel === nivel);
  }
}
