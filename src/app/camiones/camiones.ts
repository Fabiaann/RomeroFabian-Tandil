import { Component, OnInit } from '@angular/core';
import { CamionesService } from '../camiones.service';

import { camion } from '../interfaces/camion';

import { Observable } from 'rxjs';

import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-camiones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camiones.html',
  styleUrl: './camiones.css',
})
export class Camiones implements OnInit {


  camiones$!: Observable<camion[]>;

  constructor(
    private camionesService: CamionesService

  ) { }

  ngOnInit() {
    this.camiones$ = this.camionesService.getAll();
  }

  descargar(camion: camion) {
    camion.disponible = true;

    this.camionesService.update(camion).subscribe({
      next: () => {
        console.log('Camión disponible nuevamente');
      },
      error: (err) => console.error(err)
    });
  }


}