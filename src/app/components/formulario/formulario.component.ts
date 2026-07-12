import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent implements OnInit {
  reservaForm: FormGroup;
  reservas: any[] = []; // array para almacenar los datos de las reservas

  constructor(private fb: FormBuilder) {
    //Campos requeridos
    this.reservaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      especialidad: ['', Validators.required],
      fecha: ['', Validators.required]
    });
  }

  //Recuperamos los datos del localStorage
  ngOnInit(): void {
    this.cargarReservas();
  }

  //Guardar en localStorage
  guardarReserva(): void {
    if (this.reservaForm.valid) {
      // Agrega nueva reserva al array de reservas
      this.reservas.push(this.reservaForm.value);
      
      // guarda el array actualizado en el localStorage
      localStorage.setItem('reservasMedico', JSON.stringify(this.reservas));
      
      // limpia el formulario después de guardar
      this.reservaForm.reset();
    } else {
      // Si faltan datos muestra los errores en pantalla
      this.reservaForm.markAllAsTouched();
    }
  }

  //Lee los datos del localStorage y los carga en el array de reservas
  cargarReservas(): void {
    const data = localStorage.getItem('reservasMedico');
    if (data) {
      this.reservas = JSON.parse(data);
    }
  }
}