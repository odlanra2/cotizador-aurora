import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CotizadorStateService } from '../../data/cotizador-state.service';
import { PlanesService } from '../../data/planes.service';
import { NivelPlan, Plan } from '../../domain/entities/plan.entity';
import { calcularTotalMensual } from '../../domain/pricing';

interface PlanCotizado {
  plan: Plan;
  totalMensual: number;
}

@Component({
  selector: 'app-planes',
  imports: [CurrencyPipe],
  templateUrl: './planes.html',
  styleUrl: './planes.scss',
})
export class PlanesPage implements OnInit {
  private readonly planesService = inject(PlanesService);
  private readonly state = inject(CotizadorStateService);
  private readonly router = inject(Router);

  readonly niveles: NivelPlan[] = ['Bronce', 'Plata', 'Oro', 'Platino'];
  readonly filtrosNivel = signal<NivelPlan[]>([]);
  readonly planesCotizados = signal<PlanCotizado[]>([]);
  readonly idsComparacion = signal<string[]>([]);
  readonly planSeleccionadoId = signal<string | null>(null);
  readonly mensajeError = signal<string>('');

  readonly personas = this.state.personas;
  readonly usuario = this.state.usuario;
  readonly tipoCobertura = this.state.tipoCobertura;

  readonly planesFiltrados = computed(() => {
    const filtros = this.filtrosNivel();
    const planes = this.planesCotizados();
    if (filtros.length === 0) return planes;
    return planes.filter((p) => filtros.includes(p.plan.nivel));
  });

  readonly planesComparados = computed(() => {
    const ids = this.idsComparacion();
    return this.planesCotizados().filter((p) => ids.includes(p.plan.id));
  });

  ngOnInit(): void {
    const personas = this.state.personas();
    if (personas.length === 0) {
      void this.router.navigate(['/datos']);
      return;
    }

    const cotizados = this.planesService.getPlanes().map((plan) => ({
      plan,
      totalMensual: calcularTotalMensual(plan, personas).totalMensual,
    }));
    this.planesCotizados.set(cotizados);

    const seleccionado = this.state.planSeleccionado();

    if (seleccionado) {

      this.planSeleccionadoId.set(seleccionado.id);
    }
  }

  seleccionarTodos(): void {
    this.filtrosNivel.set([]);
  }

  estaNivelActivo(nivel: NivelPlan): boolean {
    return this.filtrosNivel().includes(nivel);
  }

  toggleNivel(nivel: NivelPlan): void {
    const actual = this.filtrosNivel();
    if (actual.includes(nivel)) {
      this.filtrosNivel.set(actual.filter((n) => n !== nivel));
    } else {
      this.filtrosNivel.set([...actual, nivel]);
    }
  }

  estaEnComparacion(id: string): boolean {
    return this.idsComparacion().includes(id);
  }

  toggleComparacion(id: string): void {
    this.mensajeError.set('');
    const actual = this.idsComparacion();
    if (actual.includes(id)) {
      this.idsComparacion.set(actual.filter((x) => x !== id));
      return;
    }
    if (actual.length >= 3) {
      this.mensajeError.set('Puedes comparar hasta 3 planes a la vez.');
      return;
    }
    this.idsComparacion.set([...actual, id]);
  }

  seleccionarPlan(id: string): void {
    this.planSeleccionadoId.set(id);
    this.mensajeError.set('');
  }

  etiquetaCobertura(): string {
    const tipo = this.tipoCobertura();
    const n = this.personas().length;
    if (tipo === 'solo-yo') return 'Solo para mí (1 persona)';
    if (tipo === 'con-pareja') return 'Con mi pareja (2 personas)';
    return `Con mi familia (${n} personas)`;
  }

  volver(): void {
    void this.router.navigate(['/datos']);
  }

  continuar(): void {
    const id = this.planSeleccionadoId();
    const plan = this.planesCotizados().find((p) => p.plan.id === id)?.plan;
    if (!plan) {
      this.mensajeError.set('Selecciona un plan para continuar.');
      return;
    }
    this.state.setPlanSeleccionado(plan);
    void this.router.navigate(['/resumen']);
  }
}
