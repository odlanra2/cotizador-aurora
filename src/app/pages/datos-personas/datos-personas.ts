import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { CotizadorStateService } from '../../data/cotizador-state.service';
import { Persona, TipoCobertura } from '../../domain/entities/persona.entity';
import { fechaNacimientoValida } from '../../util/utilidades';

type PersonaForm = FormGroup<{
  etiqueta: import('@angular/forms').FormControl<string>;
  fechaNacimiento: import('@angular/forms').FormControl<string>;
  fuma: import('@angular/forms').FormControl<boolean | null>;
}>;



@Component({
  selector: 'app-datos-personas',
  imports: [ReactiveFormsModule],
  templateUrl: './datos-personas.html',
  styleUrl: './datos-personas.scss',
})
export class DatosPersonasPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly state = inject(CotizadorStateService);

  intentoEnviar = false;
  readonly hoy = new Date().toISOString().slice(0, 10);

  readonly formulario = this.fb.group({
    tipoCobertura: this.fb.nonNullable.control<TipoCobertura>('solo-yo', Validators.required),
    personas: this.fb.array<PersonaForm>([]),
  });

  get tipoCobertura() {
    return this.formulario.controls.tipoCobertura;
  }

  get personas() {
    return this.formulario.controls.personas;
  }

  ngOnInit(): void {
    const tipoGuardado = this.state.tipoCobertura();
    const personasGuardadas = this.state.personas();

    this.tipoCobertura.setValue(tipoGuardado);

    if (personasGuardadas.length > 0) {
      personasGuardadas.forEach((p) => this.personas.push(this.crearPersonaForm(p)));
      this.ajustarPersonasPorTipo(tipoGuardado, false);
    } else {
      this.ajustarPersonasPorTipo(tipoGuardado, true);
    }

    this.tipoCobertura.valueChanges.subscribe((tipo) => {
      this.ajustarPersonasPorTipo(tipo, true);
    });
  }

  private crearPersonaForm(persona?: Partial<Persona>): PersonaForm {
    return this.fb.group({
      etiqueta: this.fb.nonNullable.control(persona?.etiqueta ?? 'Tú'),
      fechaNacimiento: this.fb.nonNullable.control(persona?.fechaNacimiento ?? '', [
        Validators.required,
        fechaNacimientoValida,
      ]),
      fuma: this.fb.control<boolean | null>(persona?.fuma ?? null, Validators.required),
    });
  }

  private ajustarPersonasPorTipo(tipo: TipoCobertura, reiniciarValores: boolean): void {
    const actual = this.personas.length;

    if (tipo === 'solo-yo') {
      this.setPersonasCantidad(1, ['Tú'], reiniciarValores);
    } else if (tipo === 'con-pareja') {
      this.setPersonasCantidad(2, ['Tú', 'Pareja'], reiniciarValores);
    } else {
      if (actual < 2) {
        this.setPersonasCantidad(2, ['Tú', 'Dependiente 1'], reiniciarValores);
      } else {
        // Mantener personas existentes en familia
        for (let i = 0; i < this.personas.length; i++) {
          this.actualizarEtiqueta(i);
        }
      }
    }
  }

  private setPersonasCantidad(cantidad: number, etiquetas: string[], reiniciarValores: boolean): void {
    while (this.personas.length > cantidad) {
      this.personas.removeAt(this.personas.length - 1);
    }
    while (this.personas.length < cantidad) {
      this.personas.push(this.crearPersonaForm({ etiqueta: etiquetas[this.personas.length] }));
    }
    for (let i = 0; i < this.personas.length; i++) {
      this.personas.at(i).controls.etiqueta.setValue(etiquetas[i] ?? `Dependiente ${i - 1}`);
      if (reiniciarValores) {
        this.personas.at(i).controls.fechaNacimiento.setValue('');
        this.personas.at(i).controls.fuma.setValue(null);
        this.personas.at(i).controls.fechaNacimiento.markAsUntouched();
        this.personas.at(i).controls.fuma.markAsUntouched();
      }
    }
  }

  private actualizarEtiqueta(index: number): void {
    const etiqueta = index === 0 ? 'Tú' : `Dependiente ${index}`;
    this.personas.at(index).controls.etiqueta.setValue(etiqueta);
  }

  agregarDependiente(): void {
    if (this.tipoCobertura.value !== 'familia') return;
    const index = this.personas.length;
    this.personas.push(this.crearPersonaForm({ etiqueta: `Dependiente ${index}` }));
  }

  quitarDependiente(index: number): void {
    if (this.tipoCobertura.value !== 'familia') return;
    if (this.personas.length <= 2) return;
    if (index === 0) return;
    this.personas.removeAt(index);
    for (let i = 1; i < this.personas.length; i++) {
      this.actualizarEtiqueta(i);
    }
  }

  puedeQuitar(index: number): boolean {
    return this.tipoCobertura.value === 'familia' && index > 0 && this.personas.length > 2;
  }

  campoInvalido(index: number, campo: 'fechaNacimiento' | 'fuma'): boolean {
    const control = this.personas.at(index).controls[campo];
    return control.invalid && (control.touched || this.intentoEnviar);
  }

  volver(): void {
    void this.router.navigate(['/registro']);
  }

  onSubmit(): void {
    this.intentoEnviar = true;
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const tipoCobertura = this.tipoCobertura.value;
    const personas: Persona[] = this.personas.controls.map((control) => {
      const raw = control.getRawValue();
      return {
        etiqueta: raw.etiqueta,
        fechaNacimiento: raw.fechaNacimiento,
        fuma: raw.fuma === true,
      };
    });

    this.state.setTipoCobertura(tipoCobertura);
    this.state.setPersonas(personas);
    void this.router.navigate(['/planes']);
  }
}
