import { RenderMode, ServerRoute } from '@angular/ssr';
import { Routes } from '@angular/router';
import { CatalogoComponent } from './catalogo/catalogo';
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
const routes: Routes = [
  { path: 'catalogo', component: CatalogoComponent },
  { path: '', redirectTo: '/catalogo', pathMatch: 'full' }
];
