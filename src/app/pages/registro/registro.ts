import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CotizadorStateService } from '../../data/cotizador-state.service';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class RegistroPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly state = inject(CotizadorStateService);

  readonly formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    correo: ['', [Validators.required, Validators.email]],
    contrasena: ['', [Validators.required, Validators.minLength(8)]],
  });

  intentoEnviar = false;

  get nombre() {
    return this.formulario.controls.nombre;
  }
  get correo() {
    return this.formulario.controls.correo;
  }
  get contrasena() {
    return this.formulario.controls.contrasena;
  }

  campoInvalido(campo: 'nombre' | 'correo' | 'contrasena'): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && (control.touched || this.intentoEnviar);
  }

  onSubmit(): void {
    this.intentoEnviar = true;
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const { nombre, correo } = this.formulario.getRawValue();
    // Registro simulado: no se persiste la contraseña.
    this.state.registrarUsuario({ nombre, correo });
    this.formulario.controls.contrasena.reset();
    void this.router.navigate(['/datos']);
  }
}
