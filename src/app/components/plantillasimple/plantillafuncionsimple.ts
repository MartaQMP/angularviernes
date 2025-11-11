import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Plantilla } from '../../models/plantilla';
import { PlantillaService } from '../../service/plantilla-service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-plantillafuncionsimple',
    imports: [FormsModule],
    templateUrl: './plantillafuncionsimple.html',
    styleUrl: './plantillafuncionsimple.css',
})
export class Plantillafuncionsimple implements OnInit {
    public funciones!: Array<string>;
    @ViewChild('selectfuncion') selectfuncion!: ElementRef;
    public datos: Array<Plantilla> = new Array<Plantilla>();

    constructor(private _service: PlantillaService) {}
    ngOnInit(): void {
        this._service.getFuncion().subscribe((response) => (this.funciones = response));
    }

    getFuncion(): void {
        let funcion = this.selectfuncion.nativeElement.value;
        this._service.getDatosFuncion('/' + funcion).then((response) => (this.datos = response));
    }
}
