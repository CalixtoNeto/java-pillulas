import { Routes } from '@angular/router';
import { DashboardPageComponent } from './features/dashboard/dashboard-page.component';
import { LessonPageComponent } from './features/lesson/lesson-page.component';
import { TrailPageComponent } from './features/trail/trail-page.component';
import { ProfilePageComponent } from './features/profile/profile-page.component';

export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'lesson/:id', component: LessonPageComponent },
  { path: 'trail', component: TrailPageComponent },
  { path: 'profile', component: ProfilePageComponent },
];
