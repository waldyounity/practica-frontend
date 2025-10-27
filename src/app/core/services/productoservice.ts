import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Interfaz Producto
export interface Producto {
  id: number;
  nombre: string;
  precio: string;
  categoria_id: number;
  categoria?: { id: number; nombre: string } | null;
  created_at: string;
  updated_at: string;
}

// Interfaz Categoria
export interface Categoria {
  id: number;
  nombre: string;
  created_at: string;
  updated_at: string;
}

@Injectable({
  providedIn: 'root'
})
export class Productoservice {
  
  private base = 'http://127.0.0.1:8000/api/productos';
  private categoriasBase = 'http://127.0.0.1:8000/api/categorias';

  constructor(private http:HttpClient){

  }

  // Lista de productos tipada
  listaProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.base);
  }

  // Lista de categorías tipada
  listaCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.categoriasBase);
  }

  // Insertar producto tipado
  insertarProducto(producto: { nombre: string; precio: string; categoria_id: number }): Observable<Producto> {
    return this.http.post<Producto>(this.base, producto);
  }

}
