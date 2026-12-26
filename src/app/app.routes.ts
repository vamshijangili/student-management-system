import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentManagement } from './components/student-management/student-management';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'students', component: StudentManagement },
  { path: '**', redirectTo: 'dashboard' }
];