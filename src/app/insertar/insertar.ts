import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Productoservice } from '../core/services/productoservice';
import { HttpErrorResponse } from '@angular/common/http';

// Definición de la interfaz Producto para tipado seguro
interface Producto {
  id: number;
  nombre: string;
  precio: string;
  categoria_id: number;
  categoria?: { id: number; nombre: string } | null;
  created_at: string;
  updated_at: string;
}

@Component({
  selector: 'app-insertar-producto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insertar.html',
  styleUrls: ['./insertar.css']
})
export class Insertar {

  categorias: { id: number; nombre: string }[] = [];

  // Objeto para el formulario
  nuevoProducto: { nombre: string; precio: string; categoria_id: number | null } = {
    nombre: '',
    precio: '',
    categoria_id: null
  };

  constructor(private productoService: Productoservice) {
    this.listarCategorias();
  }

  // Listar categorías desde el backend
  listarCategorias(): void {
    this.productoService.listaCategorias().subscribe({
      next: (data: { id: number; nombre: string }[]) => {
        this.categorias = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Error al cargar categorías', err);
      }
    });
  }

  // Insertar un nuevo producto
insertarProducto(): void {
  if (!this.nuevoProducto.nombre || !this.nuevoProducto.precio || !this.nuevoProducto.categoria_id) {
    console.warn('Formulario incompleto');
    return;
  }

  this.productoService.insertarProducto({
    nombre: this.nuevoProducto.nombre,
    precio: this.nuevoProducto.precio,
    categoria_id: this.nuevoProducto.categoria_id!   // <-- aquí el cambio
  }).subscribe({
    next: (data: Producto) => {
      console.log('Producto insertado:', data);
      // Resetear formulario
      this.nuevoProducto = { nombre: '', precio: '', categoria_id: null };
    },
    error: (err: HttpErrorResponse) => {
      console.error('Error al insertar producto', err);
    }
  });
}
}
