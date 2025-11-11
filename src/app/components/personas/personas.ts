import { Component, OnInit } from '@angular/core';
import { Persona } from '../../models/persona';
import { ServicePersonas } from '../../service/personas';

@Component({
    selector: 'app-personas',
    imports: [],
    templateUrl: './personas.html',
    styleUrl: './personas.css',
})
export class Personas implements OnInit {
    public personas!: Array<Persona>;

    constructor(private _service: ServicePersonas) {}

    ngOnInit(): void {
        //NATIVO
        /* this._service.getPersonas().subscribe((response) => {
            this.personas = response;
        }); */

        //AXIOS
        /* this._service.getPersonasAxios().then((response) => {
            this.personas = response.data;
        }); */

        //FETCH
        this._service.getPersonasFetch().then((response) => {
            this.personas = response;
        });
    }
}
