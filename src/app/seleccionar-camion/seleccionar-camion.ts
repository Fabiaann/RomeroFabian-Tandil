import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-seleccionar-camion',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './seleccionar-camion.html',
  styleUrl: './seleccionar-camion.css',
})
export class SeleccionarCamion {

  @Input() tipoDeCargaViaje: string | undefined = ''; 
  @Input() listaCamiones: any[] | null = [];

  @Output() CamionSeleccionado = new EventEmitter<any>(); 

  seleccionar(camion: any) {
    this.CamionSeleccionado.emit(camion); 
  }
}