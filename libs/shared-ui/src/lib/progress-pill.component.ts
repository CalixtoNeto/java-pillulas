import { Component, input } from '@angular/core';

@Component({
  selector: 'jp-progress-pill',
  standalone: true,
  template: `<span class="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">{{ label() }}</span>`,
})
export class ProgressPillComponent {
  public readonly label = input.required<string>();
}
