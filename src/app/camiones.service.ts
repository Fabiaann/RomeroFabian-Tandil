import { Injectable } from '@angular/core';
import { camion } from './interfaces/camion';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Camiones } from './camiones/camiones';

const URL = 'https://6a5c070e64f700df5bd7aa2d.mockapi.io/api/v1/Camion';


@Injectable({
  providedIn: 'root',
})
export class CamionesService {



  constructor(private http: HttpClient) {

  }



  public getAll(): Observable<camion[]> {
    return this.http.get<camion[]>(URL);
  }

  public update(camionModificado: camion): Observable<camion> {
    return this.http.put<camion>(
      `${URL}/${camionModificado.id}`,
      camionModificado
    );
  }



}
