import { Routes } from '@angular/router';
import { CatalogoComponent } from './catalogo/catalogo';

export const routes: Routes = [
 {
    path: 'catalogo',
    loadComponent: () =>
      import('./catalogo/catalogo').then(m => m.CatalogoComponent)
  },
  {
    path: '',
    redirectTo: '/catalogo',
    pathMatch: 'full'
  }


];