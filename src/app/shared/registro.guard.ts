import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CotizadorStateService } from '../data/cotizador-state.service';

export const registroCompletadoGuard: CanActivateFn = () => {
  const state = inject(CotizadorStateService);
  const router = inject(Router);

  if (state.estaRegistrado()) {
    return true;
  }

  return router.createUrlTree(['/registro']);
};
