import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Plantilla } from '../models/plantilla';

@Injectable({
    providedIn: 'root',
})
export class PlantillaService {
    constructor(private _http: HttpClient) {}

    getFuncion(): Observable<Array<string>> {
        let request = 'api/plantilla/funciones';
        return this._http.get<Array<string>>(environment.urlPlantilla + request);
    }

    crearRequestMultiple(funciones: Array<string>): string {
        //EL es ES PARA ASI PODER USAR LA FUNCION GET DE ANTES
        //es?funcion=Enfermero&funcion=Enfermera
        let datos = 'es?';
        for (let funcion of funciones) {
            datos += 'funcion=' + funcion + '&';
        }
        datos = datos.substring(0, datos.length - 1);
        return datos;
    }

    getDatosFuncion(funcion: string): Promise<Array<Plantilla>> {
        let request = 'api/plantilla/plantillafuncion' + funcion;
        return fetch(environment.urlPlantilla + request).then((response) => response.json());
    }
}
