import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { VehiculosService } from '../../services/vehiculos-service';

@Component({
  imports: [RouterLink],
  selector: 'app-ficha',
  templateUrl: './ficha.html',
  styleUrl: './ficha.scss',
})
export class Ficha {
  private readonly vehiculosService = inject(VehiculosService);

  id = input('');
  vehiculo = computed(() => this.vehiculosService.obtenerPorId(Number(this.id())));
}
