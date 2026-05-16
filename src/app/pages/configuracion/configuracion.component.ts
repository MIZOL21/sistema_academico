import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule, 
    MatInputModule, MatButtonModule, MatIconModule, 
    MatDividerModule, MatSlideToggleModule
  ],
  templateUrl: './configuracion.component.html',
  styleUrl: './configuracion.component.css'
})
export class ConfiguracionComponent implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  avatarUrl = 'https://ui-avatars.com/api/?name=Admin&background=2563eb&color=fff&size=120';
  
  perfilForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required]
  });

  ngOnInit() {
    this.perfilForm.patchValue({
      nombre: this.authService.getUserName()
    });
  }

  saveProfile() {
    if (this.perfilForm.valid) {
      const newName = this.perfilForm.value.nombre;
      this.authService.updateUserName(newName);
      alert('Perfil actualizado correctamente. Recarga la página para ver los cambios en el Header.');
    }
  }

  changeAvatar() {
    // Simular cambio de avatar generando uno nuevo con UI-Avatars
    const newColor = Math.floor(Math.random()*16777215).toString(16);
    this.avatarUrl = `https://ui-avatars.com/api/?name=${this.perfilForm.value.nombre}&background=${newColor}&color=fff&size=120`;
  }

  toggleTheme(event: any) {
    if (event.checked) {
      document.body.style.setProperty('--bg-color', '#0f172a');
      document.body.style.setProperty('--white', '#1e293b');
      document.body.style.setProperty('--text-dark', '#f8fafc');
      document.body.style.setProperty('--text-muted', '#94a3b8');
      document.body.style.setProperty('--border-color', '#334155');
    } else {
      document.body.style.setProperty('--bg-color', '#f1f5f9');
      document.body.style.setProperty('--white', '#ffffff');
      document.body.style.setProperty('--text-dark', '#0f172a');
      document.body.style.setProperty('--text-muted', '#64748b');
      document.body.style.setProperty('--border-color', '#e2e8f0');
    }
  }
}
