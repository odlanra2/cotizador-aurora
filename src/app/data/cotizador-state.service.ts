import { Injectable, computed, signal } from '@angular/core';
import { Usuario } from '../domain/entities/usuario.entity';
import { Persona, TipoCobertura } from '../domain/entities/persona.entity';
import { Plan } from '../domain/entities/plan.entity';

/**
 * Estado simulado en navegador para el flujo del cotizador.
 * No persiste contraseña. Solo mantiene datos mínimos del flujo.
 */
@Injectable({ providedIn: 'root' })
export class CotizadorStateService {
  private readonly _usuario = signal<Usuario | null>(null);
  private readonly _tipoCobertura = signal<TipoCobertura>('solo-yo');
  private readonly _personas = signal<Persona[]>([]);
  private readonly _planSeleccionado = signal<Plan | null>(null);

  readonly usuario = this._usuario.asReadonly();
  readonly tipoCobertura = this._tipoCobertura.asReadonly();
  readonly personas = this._personas.asReadonly();
  readonly planSeleccionado = this._planSeleccionado.asReadonly();

  readonly estaRegistrado = computed(() => this._usuario() !== null);

  registrarUsuario(usuario: Usuario): void {
    // Solo nombre y correo; la contraseña no se almacena.
    this._usuario.set({ nombre: usuario.nombre.trim(), correo: usuario.correo.trim() });
  }

  setTipoCobertura(tipo: TipoCobertura): void {
    this._tipoCobertura.set(tipo);
  }

  setPersonas(personas: Persona[]): void {
    this._personas.set(personas);
  }

  setPlanSeleccionado(plan: Plan | null): void {
    this._planSeleccionado.set(plan);
  }

  reiniciar(): void {
    this._usuario.set(null);
    this._tipoCobertura.set('solo-yo');
    this._personas.set([]);
    this._planSeleccionado.set(null);
  }
}
