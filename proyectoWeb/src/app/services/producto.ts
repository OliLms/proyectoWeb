import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../models/producto';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  constructor(private http: HttpClient) {}

  async getProductos(): Promise<Producto[]> {
    const xmlText = await firstValueFrom(
      this.http.get('assets/productos.xml', { responseType: 'text' })
    );

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    const nodos = Array.from(xmlDoc.getElementsByTagName('producto'));
    const productos: Producto[] = [];

    for (const nodo of nodos) {
      const idNode = nodo.getElementsByTagName('id')[0];
      const nombreNode = nodo.getElementsByTagName('nombre')[0];
      const precioNode = nodo.getElementsByTagName('precio')[0];
      const descripcionNode = nodo.getElementsByTagName('descripcion')[0];
      const imagenNode = nodo.getElementsByTagName('imagen')[0];

      if (idNode && nombreNode && precioNode && descripcionNode && imagenNode) {
        productos.push({
          id: Number(idNode.textContent ?? '0'),
          nombre: nombreNode.textContent ?? '',
          precio: Number(precioNode.textContent ?? '0'),
          descripcion: descripcionNode.textContent ?? '',
          imagen: imagenNode.textContent ?? ''
        });
      }
    }
    return productos;
  }

}
