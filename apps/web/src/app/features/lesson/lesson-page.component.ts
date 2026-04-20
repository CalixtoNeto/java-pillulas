import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

interface Exercise {
  kind: 'quiz' | 'identify-error' | 'guided-refactor' | 'backend-scenario';
  prompt: string;
}

@Component({
  standalone: true,
  selector: 'jp-lesson-page',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './lesson-page.component.html',
})
export class LessonPageComponent {
  public readonly lessonId = signal<string>('1');
  public readonly exercises = signal<Exercise[]>([
    { kind: 'quiz', prompt: 'Qual estrutura evita N+1 no JPA?' },
    { kind: 'identify-error', prompt: 'Identifique a race condition no snippet.' },
    { kind: 'guided-refactor', prompt: 'Refatore para usar Optional e early return.' },
    { kind: 'backend-scenario', prompt: 'Desenhe endpoint resiliente para cobrança.' },
  ]);

  public constructor(route: ActivatedRoute) {
    route.params.subscribe((params: { id?: string }) => this.lessonId.set(params.id ?? '1'));
  }
}
