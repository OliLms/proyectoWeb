import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../services/producto';
import { Producto } from '../models/producto'; 
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';


@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css']
})
export class CatalogoComponent implements OnInit {
  productos: Producto[] = [];
  private platformId = inject(PLATFORM_ID);

  constructor(private productoService: ProductoService) {}

  async ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.productos = await this.productoService.getProductos();
    }
  }
  
}