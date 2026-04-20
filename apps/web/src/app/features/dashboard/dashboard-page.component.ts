import { Component, computed, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { NgFor } from '@angular/common';

@Component({
  standalone: true,
  selector: 'jp-dashboard-page',
  imports: [MatCardModule, MatProgressBarModule, NgFor],
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPageComponent {
  public readonly xp = signal<number>(420);
  public readonly streak = signal<number>(8);
  public readonly progress = signal<number>(53);
  public readonly trails = signal<string[]>(['Fundamentos', 'Performance', 'Concorrência', 'Exceptions']);
  public readonly badges = signal<string[]>(['Java Scout', 'Thread Tamer', 'Exception Hero']);
  public readonly xpLevel = computed<string>(() => `Nível ${Math.floor(this.xp() / 100)}`);
}
