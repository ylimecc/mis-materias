import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { MateriasComponent } from './materias.component'
import { MateriaDetalleComponent } from './materia-detalle.component'

const routes: Routes = [
  { path: '', component: MateriasComponent },
  { path: 'detalle/:id', component: MateriaDetalleComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class MateriasRoutingModule {}
