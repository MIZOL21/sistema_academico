import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { EstudiantesComponent } from './pages/estudiantes/estudiantes.component';
import { DocentesComponent } from './pages/docentes/docentes.component';
import { CursosComponent } from './pages/cursos/cursos.component';
import { MatriculasComponent } from './pages/matriculas/matriculas.component';
import { AsistenciaComponent } from './pages/asistencia/asistencia.component';
import { CalificacionesComponent } from './pages/calificaciones/calificaciones.component';
import { ConfiguracionComponent } from './pages/configuracion/configuracion.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: '', 
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'estudiantes', component: EstudiantesComponent },
      { path: 'docentes', component: DocentesComponent },
      { path: 'cursos', component: CursosComponent },
      { path: 'matriculas', component: MatriculasComponent },
      { path: 'asistencia', component: AsistenciaComponent },
      { path: 'calificaciones', component: CalificacionesComponent },
      { path: 'configuracion', component: ConfiguracionComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
