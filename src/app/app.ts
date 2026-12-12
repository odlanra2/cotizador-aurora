import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly pasos = [
    { numero: 1, etiqueta: 'Tu usuario', ruta: '/registro' },
    { numero: 2, etiqueta: 'Tus datos', ruta: '/datos' },
    { numero: 3, etiqueta: 'Planes', ruta: '/planes' },
    { numero: 4, etiqueta: 'Resumen', ruta: '/resumen' },
  ];
}
