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
  selector: 'app-calificaciones',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatTableModule, 
    MatCardModule, MatInputModule, MatButtonModule, 
    MatIconModule, MatSelectModule
  ],
  templateUrl: './calificaciones.component.html',
  styleUrl: './calificaciones.component.css'
})
export class CalificacionesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  estudiantes: any[] = [];
  cursos: any[] = [];
  calificaciones: any[] = [];
  calificacionesList: any[] = [];
  
  editMode = false;
  currentId: number | null = null;
  
  displayedColumns: string[] = ['estudiante', 'curso', 'nota', 'estado', 'acciones'];

  calificacionForm: FormGroup = this.fb.group({
    estudianteId: ['', Validators.required],
    cursoId: ['', Validators.required],
    nota: ['', [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.estudiantes = this.dataService.getItems('estudiantes');
    this.cursos = this.dataService.getItems('cursos');
    this.calificaciones = this.dataService.getItems('calificaciones');
    
    this.calificacionesList = this.calificaciones.map(c => {
      const est = this.estudiantes.find(e => e.id === c.estudianteId);
      const cur = this.cursos.find(cu => cu.id === c.cursoId);
      return {
        ...c,
        estudianteNombre: est ? `${est.nombre} ${est.apellido}` : 'Desconocido',
        cursoNombre: cur ? cur.nombre : 'Desconocido'
      };
    });
  }

  calcularEstado(nota: number): string {
    return nota >= 70 ? 'Aprobado' : 'Reprobado';
  }

  onSubmit() {
    if (this.calificacionForm.valid) {
      const formVal = this.calificacionForm.value;
      const dataToSave = {
        ...formVal,
        estado: this.calcularEstado(formVal.nota)
      };

      if (this.editMode && this.currentId) {
        this.dataService.updateItem('calificaciones', { id: this.currentId, ...dataToSave });
      } else {
        this.dataService.addItem('calificaciones', dataToSave);
      }
      this.resetForm();
      this.loadData();
    }
  }

  editItem(item: any) {
    this.editMode = true;
    this.currentId = item.id;
    this.calificacionForm.patchValue({
      estudianteId: item.estudianteId,
      cursoId: item.cursoId,
      nota: item.nota
    });
  }

  deleteItem(id: number) {
    if (confirm('¿Está seguro de eliminar esta calificación?')) {
      this.dataService.deleteItem('calificaciones', id);
      this.loadData();
    }
  }

  resetForm() {
    this.editMode = false;
    this.currentId = null;
    this.calificacionForm.reset();
  }
}
