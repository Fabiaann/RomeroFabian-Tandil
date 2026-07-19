import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { Viaje } from '../interfaces/viaje';
import { ViajesService } from '../viajes.service';
import { CamionesService } from '../camiones.service';
import { SeleccionarCamion } from '../seleccionar-camion/seleccionar-camion';

@Component({
  selector: 'app-viajes',
  standalone: true,
  imports: [CommonModule, SeleccionarCamion],
  templateUrl: './viajes.html',
  styleUrl: './viajes.css',
})
export class Viajes implements OnInit {
  private viajesSubject = new BehaviorSubject<Viaje[]>([]);
  public viajes$ = this.viajesSubject.asObservable();
  public camiones$!: Observable<any[]>;
  public viajeSeleccionado: Viaje | null = null;

  constructor(
    private viajesService: ViajesService,
    private camionesService: CamionesService
  ) { }

  ngOnInit(): void {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    this.camiones$ = this.camionesService.getAll();
    this.viajesService.getAll().subscribe({
      next: (data) => this.viajesSubject.next(data.filter(v => !v.camion)),
      error: (err) => console.error('Error al cargar viajes:', err)
    });
  }

  public buscarCamion(viaje: Viaje): void {
    this.viajeSeleccionado = viaje;
  }

  public asignarCamionConfirmado(camionElegido: any): void {
    const viaje = this.viajeSeleccionado;

    if (!viaje?.id || !camionElegido) {
      console.error("Datos inválidos para la asignación");
      return;
    }

    camionElegido.disponible = false;

    this.camionesService.update(camionElegido).subscribe({
      next: () => this.actualizarViaje(viaje, camionElegido),
      error: (err) => console.error("Error al actualizar camión:", err)
    });
  }

  private actualizarViaje(viaje: Viaje, camion: any): void {
    const viajeActualizado = { ...viaje, camion };

    this.viajesService.update(viajeActualizado).subscribe({
      next: () => {
        const listaActual = this.viajesSubject.value.filter(v => v.id !== viaje.id);
        this.viajesSubject.next(listaActual);
        this.viajeSeleccionado = null;
      },
      error: (err) => console.error("Error al actualizar viaje:", err)
    });
  }

  public cancelarSeleccion(): void {
    this.viajeSeleccionado = null;
  }


}