import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Vehiculo } from '../../models/vehiculo';

@Component({
  imports: [RouterLink],
  selector: 'app-tarjeta-vehiculo',
  templateUrl: './tarjeta-vehiculo.html',
  styleUrl: './tarjeta-vehiculo.scss',
})
export class TarjetaVehiculo {
  vehiculo = input.required<Vehiculo>();
}
