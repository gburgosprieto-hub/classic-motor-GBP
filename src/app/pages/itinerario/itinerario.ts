import { Component, computed, inject } from '@angular/core';

import { EtapasService } from '../../services/etapas-service';

@Component({
  selector: 'app-itinerario',
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss',
})
export class Itinerario {
  private readonly etapasService = inject(EtapasService);

  etapas = this.etapasService.etapas;

  totalEtapas = computed(() => this.etapas().length);

  kmTotales = computed(() =>
    this.etapas().reduce((total, etapa) => total + etapa.distanciaKm, 0),
  );
}
