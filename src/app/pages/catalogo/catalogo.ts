import { Component, computed, inject, signal } from '@angular/core';

import { VehiculosService } from '../../services/vehiculos-service';
import { TarjetaVehiculo } from '../../shared/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  imports: [TarjetaVehiculo],
  selector: 'app-catalogo',
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private readonly vehiculosService = inject(VehiculosService);

  texto = signal('');
  categoria = signal('todas');
  decada = signal('todas');

  total = computed(() => this.vehiculosService.vehiculos().length);

  visibles = computed(() => {
    const texto = this.texto().trim().toLowerCase();
    const categoria = this.categoria();
    const decada = this.decada();

    return this.vehiculosService.vehiculos().filter((vehiculo) => {
      const nombre = `${vehiculo.marca} ${vehiculo.modelo}`.toLowerCase();
      const coincideTexto = nombre.includes(texto);
      const coincideCategoria = categoria === 'todas' || vehiculo.categoria === categoria;
      const inicioDecada = Math.floor(vehiculo.anio / 10) * 10;
      const coincideDecada = decada === 'todas' || inicioDecada === Number(decada);

      return coincideTexto && coincideCategoria && coincideDecada;
    });
  });

  limpiarFiltros(): void {
    this.texto.set('');
    this.categoria.set('todas');
    this.decada.set('todas');
  }
}
