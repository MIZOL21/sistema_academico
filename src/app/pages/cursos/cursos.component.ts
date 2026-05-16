import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, 
    MatInputModule, MatButtonModule, MatIconModule, MatSelectModule
  ],
  templateUrl: './cursos.component.html',
  styleUrl: './cursos.component.css'
})
export class CursosComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  cursos: any[] = [];
  docentes: any[] = [];
  
  editMode = false;
  currentId: number | null = null;

  cursoForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    docente: ['', Validators.required],
    paralelo: ['', Validators.required]
  });

  colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.cursos = this.dataService.getItems('cursos');
    this.docentes = this.dataService.getItems('docentes');
  }

  getRandomColor(name: string): string {
    const sum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return this.colors[sum % this.colors.length];
  }

  onSubmit() {
    if (this.cursoForm.valid) {
      if (this.editMode && this.currentId) {
        this.dataService.updateItem('cursos', { id: this.currentId, ...this.cursoForm.value });
      } else {
        this.dataService.addItem('cursos', this.cursoForm.value);
      }
      this.resetForm();
      this.loadData();
    }
  }

  editItem(item: any) {
    this.editMode = true;
    this.currentId = item.id;
    this.cursoForm.patchValue({
      nombre: item.nombre,
      docente: item.docente,
      paralelo: item.paralelo
    });
  }

  deleteItem(id: number) {
    if (confirm('¿Está seguro de eliminar este curso?')) {
      this.dataService.deleteItem('cursos', id);
      this.loadData();
    }
  }

  resetForm() {
    this.editMode = false;
    this.currentId = null;
    this.cursoForm.reset();
  }
}
