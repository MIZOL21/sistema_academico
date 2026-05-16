import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() {
    this.initMockData();
  }

  private initMockData() {
    if (!localStorage.getItem('estudiantes')) {
      localStorage.setItem('estudiantes', JSON.stringify([
        { id: 1, nombre: 'Juan', apellido: 'Pérez', curso: 'Desarrollo Web', edad: 20, estado: 'Activo' },
        { id: 2, nombre: 'Ana', apellido: 'Gómez', curso: 'Bases de Datos', edad: 22, estado: 'Activo' }
      ]));
    }
    if (!localStorage.getItem('docentes')) {
      localStorage.setItem('docentes', JSON.stringify([
        { id: 1, nombre: 'Carlos Ruiz', especialidad: 'Ingeniería de Software', telefono: '0999999999', estado: 'Activo' }
      ]));
    }
    if (!localStorage.getItem('cursos')) {
      localStorage.setItem('cursos', JSON.stringify([
        { id: 1, nombre: 'Desarrollo Web Avanzado', docente: 'Carlos Ruiz', paralelo: 'A' },
        { id: 2, nombre: 'Bases de Datos', docente: 'María López', paralelo: 'B' }
      ]));
    }
    if (!localStorage.getItem('matriculas')) {
      localStorage.setItem('matriculas', JSON.stringify([]));
    }
    if (!localStorage.getItem('asistencias')) {
      localStorage.setItem('asistencias', JSON.stringify([]));
    }
    if (!localStorage.getItem('calificaciones')) {
      localStorage.setItem('calificaciones', JSON.stringify([]));
    }
  }

  // Generic CRUD
  getItems(key: string): any[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  saveItems(key: string, items: any[]): void {
    localStorage.setItem(key, JSON.stringify(items));
  }

  addItem(key: string, item: any): void {
    const items = this.getItems(key);
    item.id = new Date().getTime(); // generate simple unique ID
    items.push(item);
    this.saveItems(key, items);
  }

  updateItem(key: string, updatedItem: any): void {
    const items = this.getItems(key);
    const index = items.findIndex(i => i.id === updatedItem.id);
    if (index !== -1) {
      items[index] = updatedItem;
      this.saveItems(key, items);
    }
  }

  deleteItem(key: string, id: number): void {
    let items = this.getItems(key);
    items = items.filter(i => i.id !== id);
    this.saveItems(key, items);
  }
}
