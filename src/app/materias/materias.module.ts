import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { MateriasRoutingModule } from './materias-routing.module'
import { MateriasComponent } from './materias.component'
import { MateriaDetalleComponent } from './materia-detalle.component'

@NgModule({
  imports: [NativeScriptCommonModule, MateriasRoutingModule],
  declarations: [MateriasComponent, MateriaDetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class MateriasModule {}
