import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-inscripcion',
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {
  private readonly formBuilder = inject(FormBuilder);

  readonly anioMinimo = 1900;
  // Restamos 31 porque el vehículo debe superar los 30 años.
  readonly anioMaximo = new Date().getFullYear() - 31;

  mensajeConfirmacion = signal('');

  formulario = this.formBuilder.group({
    participante: this.formBuilder.group({
      nombre: ['', Validators.required],
      apellidos: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]],
      dni: ['', Validators.required],
    }),
    vehiculo: this.formBuilder.group({
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      anio: this.formBuilder.control<number | null>(null, [
        Validators.required,
        Validators.min(this.anioMinimo),
        Validators.max(this.anioMaximo),
      ]),
      categoria: ['', Validators.required],
      matricula: [
        '',
        [Validators.required, Validators.pattern(/^[A-Z0-9-]{5,10}$/i)],
      ],
      potencia: this.formBuilder.control<number | null>(null, Validators.required),
    }),
    aceptarBases: [false, Validators.requiredTrue],
  });

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();

    // Guardamos el resumen antes de vaciar el formulario.
    this.mensajeConfirmacion.set(
      `Inscripción simulada para ${datos.participante.nombre} ${datos.participante.apellidos}: ${datos.vehiculo.marca} ${datos.vehiculo.modelo}.`,
    );

    this.formulario.reset();
  }
}
