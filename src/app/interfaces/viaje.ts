import { camion } from "./camion";

export interface Viaje {
  id:string;
  producto: string;
  tipoDeCarga: string;
  destino: string;
  origen: string;
  camion?: camion;
}