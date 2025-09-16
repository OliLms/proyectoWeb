import { Component, signal } from '@angular/core';
import { RouterOutlet, Routes, provideRouter } from '@angular/router';
import { CatalogoComponent } from './catalogo/catalogo';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CatalogoComponent,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected readonly title = signal('proyecto-arte');
}
export const routes: Routes = [
  { path: 'catalogo', component: CatalogoComponent },
  { path: '', redirectTo: '/catalogo', pathMatch: 'full' }
];
