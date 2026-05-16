import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatTableModule, 
    MatCardModule, MatInputModule, MatButtonModule, 
    MatIconModule, MatSelectModule
  ],
  templateUrl: './estudiantes.component.html',
  styleUrl: './estudiantes.component.css'
})
export class EstudiantesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  estudiantes: any[] = [];
  filteredEstudiantes: any[] = [];
  cursos: any[] = [];
  displayedColumns: string[] = ['nombreCompleto', 'curso', 'edad', 'estado', 'acciones'];
  
  editMode = false;
  currentId: number | null = null;

  estudianteForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    curso: ['', Validators.required],
    edad: ['', [Validators.required, Validators.min(1)]],
    estado: ['Activo', Validators.required]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.estudiantes = this.dataService.getItems('estudiantes');
    this.cursos = this.dataService.getItems('cursos');
    this.filteredEstudiantes = [...this.estudiantes];
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredEstudiantes = this.estudiantes.filter(est => 
      est.nombre.toLowerCase().includes(filterValue) || 
      est.apellido.toLowerCase().includes(filterValue) ||
      est.curso.toLowerCase().includes(filterValue)
    );
  }

  onSubmit() {
    if (this.estudianteForm.valid) {
      if (this.editMode && this.currentId) {
        this.dataService.updateItem('estudiantes', { id: this.currentId, ...this.estudianteForm.value });
      } else {
        this.dataService.addItem('estudiantes', this.estudianteForm.value);
      }
      this.resetForm();
      this.loadData();
    }
  }

  editItem(item: any) {
    this.editMode = true;
    this.currentId = item.id;
    this.estudianteForm.patchValue({
      nombre: item.nombre,
      apellido: item.apellido,
      curso: item.curso,
      edad: item.edad,
      estado: item.estado
    });
  }

  deleteItem(id: number) {
    if (confirm('¿Está seguro de eliminar este estudiante?')) {
      this.dataService.deleteItem('estudiantes', id);
      this.loadData();
    }
  }

  resetForm() {
    this.editMode = false;
    this.currentId = null;
    this.estudianteForm.reset({ estado: 'Activo' });
  }
}
