import { Injectable } from '@angular/core';
import { Viaje } from './interfaces/viaje';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
const URL = 'https://6a5c070e64f700df5bd7aa2d.mockapi.io/api/v1/viaje';

@Injectable({
  providedIn: 'root',
})
export class ViajesService {

  constructor(private http: HttpClient,
    private router: Router
  ) {

  }

  public getAll(): Observable<Viaje[]> {

    return this.http.get<Viaje[]>(URL).pipe(tap(data => console.log("Viajes API:", data))
    );

  }



  public update(viajeModificado: Viaje): Observable<Viaje> {
    return this.http.put<Viaje>(
      `${URL}/${viajeModificado.id}`,
      viajeModificado
    );
  }


  private viajeSeleccionado?: Viaje;



  setViajeSeleccionado(viaje: Viaje) {
    this.viajeSeleccionado = viaje;
  }

  getViajeSeleccionado() {
    return this.viajeSeleccionado;
  }






  private viajesSubject = new BehaviorSubject<Viaje[]>([]);
  viajes$ = this.viajesSubject.asObservable();


  public asignarCamion(viaje: Viaje): void {

    this.http.put(`${URL}/${viaje.id}`, viaje).subscribe({
      next: () => {
        this.getAll().subscribe(data => this.viajesSubject.next(data));
      },
      error: (err) => console.error("Error al asignar:", err)
    });
  }

  public resetearAsignaciones(): void {
    this.http.get<Viaje[]>(URL).subscribe(viajes => {
      viajes.forEach(v => {
        if (v.camion) {

          const viajeSinCamion = { ...v, camion: null };
          this.http.put(`${URL}/${v.id}`, viajeSinCamion).subscribe(() => {

            this.getAll().subscribe(data => this.viajesSubject.next(data));
            this.router.navigate(['/viajes']);
          });

        }
      });
    });
  }

}