import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, BaseChartDirective],
  providers: [provideCharts(withDefaultRegisterables())],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private dataService = inject(DataService);

  totalEstudiantes = 0;
  totalDocentes = 0;
  totalCursos = 0;
  totalMatriculas = 0;

  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    }
  };

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false
  };

  public barChartData: ChartData<'bar'> = {
    labels: ['Desarrollo Web', 'Bases de Datos', 'Redes', 'IA'],
    datasets: [
      { data: [25, 30, 15, 20], label: 'Estudiantes', backgroundColor: '#2563eb', borderRadius: 4 }
    ]
  };

  public pieChartData: ChartData<'doughnut'> = {
    labels: ['Presentes', 'Ausentes', 'Justificados'],
    datasets: [{
      data: [85, 10, 5],
      backgroundColor: ['#10b981', '#ef4444', '#f59e0b']
    }]
  };

  ngOnInit() {
    this.totalEstudiantes = this.dataService.getItems('estudiantes').length;
    this.totalDocentes = this.dataService.getItems('docentes').length;
    this.totalCursos = this.dataService.getItems('cursos').length;
    this.totalMatriculas = this.dataService.getItems('matriculas').length;
  }
}
