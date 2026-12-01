import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { VehiculosService } from '../../services/vehiculos-service';
import { TarjetaVehiculo } from '../../shared/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  imports: [RouterLink, TarjetaVehiculo],
  selector: 'app-inicio',
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  private readonly vehiculosService = inject(VehiculosService);

  destacados = computed(() =>
    this.vehiculosService.vehiculos().filter((vehiculo) => vehiculo.destacado),
  );
}
