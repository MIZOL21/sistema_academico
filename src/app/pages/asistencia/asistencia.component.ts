import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-asistencia',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatTableModule, 
    MatCardModule, MatInputModule, MatButtonModule, 
    MatIconModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule
  ],
  templateUrl: './asistencia.component.html',
  styleUrl: './asistencia.component.css'
})
export class AsistenciaComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  estudiantes: any[] = [];
  cursos: any[] = [];
  asistencias: any[] = [];
  asistenciasList: any[] = [];
  today = new Date();
  
  displayedColumns: string[] = ['fecha', 'estudiante', 'curso', 'estado', 'acciones'];

  asistenciaForm: FormGroup = this.fb.group({
    fecha: [this.today, Validators.required],
    estudianteId: ['', Validators.required],
    cursoId: ['', Validators.required],
    estado: ['Presente', Validators.required]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.estudiantes = this.dataService.getItems('estudiantes');
    this.cursos = this.dataService.getItems('cursos');
    this.asistencias = this.dataService.getItems('asistencias');
    
    this.asistenciasList = this.asistencias.map(a => {
      const est = this.estudiantes.find(e => e.id === a.estudianteId);
      const cur = this.cursos.find(c => c.id === a.cursoId);
      return {
        ...a,
        estudianteNombre: est ? `${est.nombre} ${est.apellido}` : 'Desconocido',
        cursoNombre: cur ? cur.nombre : 'Desconocido'
      };
    }).sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  }

  onSubmit() {
    if (this.asistenciaForm.valid) {
      const formVal = this.asistenciaForm.value;
      const nuevaAsistencia = {
        ...formVal,
        fecha: new Date(formVal.fecha).toISOString()
      };
      this.dataService.addItem('asistencias', nuevaAsistencia);
      this.asistenciaForm.reset({ estado: 'Presente', fecha: this.today });
      this.loadData();
    }
  }

  deleteItem(id: number) {
    if (confirm('¿Está seguro de eliminar este registro?')) {
      this.dataService.deleteItem('asistencias', id);
      this.loadData();
    }
  }
}
