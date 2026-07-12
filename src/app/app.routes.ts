import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { FormularioComponent } from './components/formulario/formulario.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }, // Redirige por defecto al Login
  { path: 'inicio', component: InicioComponent },
  { path: 'formulario', component: FormularioComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: 'inicio' } // Si se escribe una ruta que no existe, vuelve al Login
];