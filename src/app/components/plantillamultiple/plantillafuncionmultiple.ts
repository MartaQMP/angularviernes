import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Plantilla } from '../../models/plantilla';
import { PlantillaService } from '../../service/plantilla-service';

@Component({
    selector: 'app-plantillafuncionmultiple',
    imports: [FormsModule],
    templateUrl: './plantillafuncionmultiple.html',
    styleUrl: './plantillafuncionmultiple.css',
})
export class Plantillafuncionmultiple {
    public funciones!: Array<string>;
    @ViewChild('selectfunciones') selectfunciones!: ElementRef;
    public datos: Array<Plantilla> = new Array<Plantilla>();
    public funcionesSeleccionadas: Array<string> = new Array<string>();

    constructor(private _service: PlantillaService) {}
    ngOnInit(): void {
        this._service.getFuncion().subscribe((response) => (this.funciones = response));
    }

    getFuncion(): void {
        let aux = new Array<string>;
        for (let option of this.selectfunciones.nativeElement.options) {
            if (option.selected === true) {
                aux.push(option.value);
            }
        }
        this.funcionesSeleccionadas = aux;
        let requestFunciones = this._service.crearRequestMultiple(this.funcionesSeleccionadas);
        this._service.getDatosFuncion(requestFunciones).then((response) => (this.datos = response));
    }
}
