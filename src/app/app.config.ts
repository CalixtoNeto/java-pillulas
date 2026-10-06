import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';
import { rotas } from './presentation/app.routes';
import { LICAO_REPOSITORIO } from './application/ports/licao-repositorio';
import { JsonLocalLicaoRepositorio } from './infrastructure/json-local-licao-repositorio';

/**
 * Composition root: único lugar que conhece as implementações concretas.
 * Hash location dispensa fallback de SPA no GitHub Pages.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(rotas, withComponentInputBinding(), withHashLocation()),
    provideAnimationsAsync(),
    provideHttpClient(),
    { provide: LICAO_REPOSITORIO, useClass: JsonLocalLicaoRepositorio },
  ],
};
