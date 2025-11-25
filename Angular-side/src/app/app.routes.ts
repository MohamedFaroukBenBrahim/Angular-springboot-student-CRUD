import { Routes } from '@angular/router';
import { StudentComponent } from './student/student.component';
import { StudentEditComponent } from './student-edit/student-edit.component';
import { StudentAddComponent } from './student-add/student-add.component';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './Login/login.component';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
  // Public pages
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protected pages
  { path: 'student', component: StudentComponent, canActivate: [authGuard] },
  { path: 'student/edit/:id', component: StudentEditComponent, canActivate: [authGuard] },
  { path: 'student/add', component: StudentAddComponent, canActivate: [authGuard] },

  // 404 fallback (optional)
  { path: '**', redirectTo: 'login' }
];
