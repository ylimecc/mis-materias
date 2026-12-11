import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule, registerElement } from '@nativescript/angular'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'

import { MateriasRoutingModule } from './materias-routing.module'
import { MateriasComponent } from './materias.component'
import { MateriaDetalleComponent } from './materia-detalle.component'

registerElement('PullToRefresh', () => PullToRefresh)

@NgModule({
  imports: [NativeScriptCommonModule, MateriasRoutingModule],
  declarations: [MateriasComponent, MateriaDetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class MateriasModule {}
