import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], // Importamos las herramientas de formularios y CommonModule para usar *ngIf y *ngFor
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  loginForm: FormGroup;

  // Inyectamos FormBuilder para crear el formulario y Router para la redirección
  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      usuario: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  // al presionar el botón
  ingresar() {
    if (this.loginForm.valid) {
      // Redirigir al formulario si el login es exitoso
      this.router.navigate(['/formulario']);
    } else {
      // Si hay errores, forzamos a que se muestren en pantalla
      this.loginForm.markAllAsTouched();
    }
  }
}