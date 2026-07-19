import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; 
import { ViajesService } from '../viajes.service';
import { Viaje } from '../interfaces/viaje';

@Component({
  selector: 'app-asignaciones',
  templateUrl: './asignaciones.html',
  styleUrl: './asignaciones.css',
})
export class Asignaciones implements OnInit {

  asignaciones: Viaje[] = [];

  constructor(
    public viajesService: ViajesService,
    private cdr: ChangeDetectorRef 
  ) { }

  ngOnInit() {
    this.viajesService.getAll().subscribe({
      next: (data) => {
        this.asignaciones = data.filter(v => v.camion != null);
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error:', err)
    });
  }



}