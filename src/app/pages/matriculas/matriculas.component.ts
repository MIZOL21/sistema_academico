import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-matriculas',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatTableModule, 
    MatCardModule, MatButtonModule, MatIconModule, MatSelectModule
  ],
  templateUrl: './matriculas.component.html',
  styleUrl: './matriculas.component.css'
})
export class MatriculasComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  estudiantes: any[] = [];
  cursos: any[] = [];
  matriculas: any[] = [];
  matriculasList: any[] = []; // Con nombres
  
  displayedColumns: string[] = ['estudiante', 'curso', 'fecha', 'acciones'];

  matriculaForm: FormGroup = this.fb.group({
    estudianteId: ['', Validators.required],
    cursoId: ['', Validators.required]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.estudiantes = this.dataService.getItems('estudiantes');
    this.cursos = this.dataService.getItems('cursos');
    this.matriculas = this.dataService.getItems('matriculas');
    
    // Mapear nombres para la tabla
    this.matriculasList = this.matriculas.map(m => {
      const est = this.estudiantes.find(e => e.id === m.estudianteId);
      const cur = this.cursos.find(c => c.id === m.cursoId);
      return {
        ...m,
        estudianteNombre: est ? `${est.nombre} ${est.apellido}` : 'Desconocido',
        cursoNombre: cur ? `${cur.nombre} (${cur.paralelo})` : 'Desconocido'
      };
    });
  }

  onSubmit() {
    if (this.matriculaForm.valid) {
      const nuevaMatricula = {
        ...this.matriculaForm.value,
        fecha: new Date().toISOString()
      };
      this.dataService.addItem('matriculas', nuevaMatricula);
      this.matriculaForm.reset();
      this.loadData();
    }
  }

  deleteItem(id: number) {
    if (confirm('¿Está seguro de anular esta matrícula?')) {
      this.dataService.deleteItem('matriculas', id);
      this.loadData();
    }
  }
}
