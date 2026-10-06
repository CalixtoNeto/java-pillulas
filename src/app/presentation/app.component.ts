import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavegacaoComponent } from './shared/components/navegacao.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavegacaoComponent],
  template: `
    <app-navegacao />
    <main class="min-h-screen bg-java-dark pt-16">
      <router-outlet />
    </main>
  `,
})
export class AppComponent {}
