import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import axios from 'axios';
import { Persona } from '../models/persona';

@Injectable({
    providedIn: 'root',
})
export class ServicePersonas {
    constructor(private _http: HttpClient) {}

    getPersonas(): Observable<any> {
        let request = 'api/personas';
        return this._http.get(environment.urlPersonas + request);
    }

    getPersonasAxios() {
        let request = 'api/personas';
        return axios.get(environment.urlPersonas + request);
    }

    async getPersonasFetch():Promise<any> {
        let request = 'api/personas';
        return  aw fetch(environment.urlPersonas + request);
        let data = await response.json;
        console.log(response);
        return data;
    }
}
