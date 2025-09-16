import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';


@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  constructor(private http: HttpClient) {}

  getProductos(): Observable<Producto[]> {
    return this.http.get('assets/productos.xml', { responseType: 'text' }).pipe(
      map((xmlString: string) => {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlString, 'application/xml');
        const productosXml = Array.from(xml.getElementsByTagName('producto'));
        return productosXml.map(p => ({
          id: +p.getElementsByTagName('id')[0].textContent!,
          nombre: p.getElementsByTagName('nombre')[0].textContent!,
          precio: +p.getElementsByTagName('precio')[0].textContent!,
          descripcion: p.getElementsByTagName('descripcion')[0].textContent!,
          imagen: p.getElementsByTagName('imagen')[0].textContent!
        }));
      })
    );
  }
}