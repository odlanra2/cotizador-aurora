import { Routes } from '@angular/router';
import { registroCompletadoGuard } from './shared/registro.guard';

export const routes: Routes = [
  {
    path: 'registro',
    loadComponent: () =>
      import('./pages/registro/registro').then((m) => m.RegistroPage),
    title: 'Crear usuario | Aurora Salud',
  },
  {
    path: 'datos',
    canActivate: [registroCompletadoGuard],
    loadComponent: () =>
      import('./pages/datos-personas/datos-personas').then((m) => m.DatosPersonasPage),
    title: 'Tus datos | Aurora Salud',
  },
  {
    path: 'planes',
    canActivate: [registroCompletadoGuard],
    loadComponent: () => import('./pages/planes/planes').then((m) => m.PlanesPage),
    title: 'Planes | Aurora Salud',
  },
  {
    path: 'resumen',
    canActivate: [registroCompletadoGuard],
    loadComponent: () => import('./pages/resumen/resumen').then((m) => m.ResumenPage),
    title: 'Resumen de cotización | Aurora Salud',
  },
  { path: '', pathMatch: 'full', redirectTo: 'registro' },
  { path: '**', redirectTo: 'registro' },
];
