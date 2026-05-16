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
  selector: 'app-docentes',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatTableModule, 
    MatCardModule, MatInputModule, MatButtonModule, 
    MatIconModule, MatSelectModule
  ],
  templateUrl: './docentes.component.html',
  styleUrl: './docentes.component.css'
})
export class DocentesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);

  docentes: any[] = [];
  filteredDocentes: any[] = [];
  displayedColumns: string[] = ['nombre', 'especialidad', 'telefono', 'estado', 'acciones'];
  
  editMode = false;
  currentId: number | null = null;

  docenteForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    especialidad: ['', Validators.required],
    telefono: ['', Validators.required],
    estado: ['Activo', Validators.required]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.docentes = this.dataService.getItems('docentes');
    this.filteredDocentes = [...this.docentes];
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredDocentes = this.docentes.filter(doc => 
      doc.nombre.toLowerCase().includes(filterValue) || 
      doc.especialidad.toLowerCase().includes(filterValue)
    );
  }

  onSubmit() {
    if (this.docenteForm.valid) {
      if (this.editMode && this.currentId) {
        this.dataService.updateItem('docentes', { id: this.currentId, ...this.docenteForm.value });
      } else {
        this.dataService.addItem('docentes', this.docenteForm.value);
      }
      this.resetForm();
      this.loadData();
    }
  }

  editItem(item: any) {
    this.editMode = true;
    this.currentId = item.id;
    this.docenteForm.patchValue({
      nombre: item.nombre,
      especialidad: item.especialidad,
      telefono: item.telefono,
      estado: item.estado
    });
  }

  deleteItem(id: number) {
    if (confirm('¿Está seguro de eliminar este docente?')) {
      this.dataService.deleteItem('docentes', id);
      this.loadData();
    }
  }

  resetForm() {
    this.editMode = false;
    this.currentId = null;
    this.docenteForm.reset({ estado: 'Activo' });
  }
}
