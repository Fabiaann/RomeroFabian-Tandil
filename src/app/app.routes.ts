import { Routes } from '@angular/router';
import { Viajes } from './viajes/viajes';
import { Camiones } from './camiones/camiones';
import { Asignaciones } from './asignaciones/asignaciones';

export const routes: Routes = [
  { path: '', redirectTo: 'viajes', pathMatch: 'full' },
  { path: 'viajes', component: Viajes },
  { path: 'camiones', component: Camiones },
  { path: 'asignaciones', component: Asignaciones }
];