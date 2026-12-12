import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CotizadorStateService } from '../../data/cotizador-state.service';
import { Plan } from '../../domain/entities/plan.entity';
import { TotalCotizacion } from '../../domain/entities/cotizacion.entity';
import { calcularTotalMensual } from '../../domain/pricing';

@Component({
  selector: 'app-resumen',
  imports: [CurrencyPipe],
  templateUrl: './resumen.html',
  styleUrl: './resumen.scss',
})
export class ResumenPage implements OnInit {
  private readonly state = inject(CotizadorStateService);
  private readonly router = inject(Router);

  readonly usuario = this.state.usuario;
  readonly tipoCobertura = this.state.tipoCobertura;
  readonly personas = this.state.personas;
  readonly plan = signal<Plan | null>(null);
  readonly cotizacion = signal<TotalCotizacion | null>(null);

  ngOnInit(): void {
    const personas = this.state.personas();
    const plan = this.state.planSeleccionado();

    if (personas.length === 0) {
      void this.router.navigate(['/datos']);
      return;
    }
    if (!plan) {
      void this.router.navigate(['/planes']);
      return;
    }

    this.plan.set(plan);
    this.cotizacion.set(calcularTotalMensual(plan, personas));
  }

  etiquetaCobertura(): string {
    const tipo = this.tipoCobertura();
    const n = this.personas().length;
    if (tipo === 'solo-yo') return 'Solo para mí';
    if (tipo === 'con-pareja') return 'Con mi pareja';
    return `Con mi familia (${n} personas)`;
  }

  volver(): void {
    void this.router.navigate(['/planes']);
  }

  nuevaCotizacion(): void {
    this.state.reiniciar();
    void this.router.navigate(['/registro']);
  }
}
